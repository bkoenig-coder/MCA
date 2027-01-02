import crypto from "crypto";
import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

dotenv.config();

let stripe: Stripe | null = null;

function getStripe() {
  if (!stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY environment variable is missing.");
    }
    if (key.startsWith('pk_')) {
      throw new Error("STRIPE_SECRET_KEY appears to be a Publishable Key instead of a Secret Key.");
    }
    stripe = new Stripe(key);
  }
  return stripe;
}

const app = express();

app.set('trust proxy', 1);

app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true,
  legacyHeaders: false,
  validate: {
    trustProxy: false,
    xForwardedForHeader: false,
  },
});

// 50kb: a long message in Cyrillic takes two bytes per letter
app.use(express.json({ limit: '100kb' }));
app.use("/api/", apiLimiter);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.hostinger.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: process.env.NODE_ENV === 'production',
  }
});

/**
 * Adds a subscriber to MailerLite (https://developers.mailerlite.com). It needs two settings:
 * MAILERLITE_API_KEY (required) and MAILERLITE_GROUP_ID (optional, the list people join).
 * Switch on "double opt-in" in the MailerLite account so every address is confirmed by email.
 */
async function addToMailerLite(email: string, lang?: string): Promise<"added" | "not-configured"> {
  const key = process.env.MAILERLITE_API_KEY;
  if (!key) return "not-configured";
  const body: Record<string, unknown> = { email };
  if (process.env.MAILERLITE_GROUP_ID) body.groups = [process.env.MAILERLITE_GROUP_ID];
  // optional: remember the language, so newsletters can be sent per language (create a text field named "language" in MailerLite, then set MAILERLITE_LANGUAGE_FIELD=1)
  if (process.env.MAILERLITE_LANGUAGE_FIELD === "1" && lang && ["en", "de", "mn", "tr"].includes(lang)) body.fields = { language: lang };
  const r = await fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    const detail = await r.text().catch(() => "");
    throw new Error(`MailerLite ${r.status}: ${detail.slice(0, 200)}`);
  }
  return "added";
}

const looksLikeEmail = (v: unknown): v is string => typeof v === "string" && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Makes visitor text safe to place inside HTML (e-mails, page tags). */
const escapeHtml = (v: unknown) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Trimmed text of limited length; anything that is not text becomes "". */
const textField = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** E-mails the team. Returns false when the message could not be sent, so callers never report a false success. */
async function notifyAdmin(subject: string, htmlContent: string, replyTo?: string): Promise<boolean> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("E-mail is not set up (SMTP_USER / SMTP_PASS missing): message not sent.");
    return false;
  }
  try {
    await transporter.sendMail({
      from: `"Website Notification" <${process.env.SMTP_USER}>`,
      to: "info@mongoliancenter.org",
      ...(replyTo ? { replyTo } : {}),
      subject: subject.replace(/[\r\n]+/g, " "),
      html: htmlContent
    });
    return true;
  } catch (e) {
    console.error("Error sending admin notification:", e);
    return false;
  }
}

// ---------- Chat helper ----------
// Uses Groq's free plan (GROQ_API_KEY). GEMINI_API_KEY also works, but Google allows only its PAID plan for
// websites with visitors in the EU. Without a key, or when the daily free limit is used up, the reply is
// null and the page shows its own prepared answer in the visitor's language.
const CHAT_LANGUAGES: Record<string, string> = { mn: "Mongolian (Cyrillic script)", de: "German", en: "English", tr: "Turkish" };

const chatInstruction = (language: string) => `You are the friendly helper on the website of the Mongolian Center Austria (Вена дахь Монгол Төв), a small non-profit association in Vienna, founded in 2026.

Answer in the language of the question. If that is unclear, answer in ${CHAT_LANGUAGES[language] || "Mongolian (Cyrillic script)"}.
Keep it short: two to five sentences of plain text, without Markdown, lists or links.

What you know about the association:
- It shares Mongolian culture in Austria and brings people together through events, exhibitions and language courses. Dates are on the Events page.
- Membership: Student is free. Professional is 80 euros a year. Institutional is priced individually. People can apply on the Membership page now, but should not pay yet: the association will write to them once its own bank account is open.
- Donations: online donations are still being prepared. People who want to help can write to info@mongoliancenter.org.
- Contact: the Contact page or info@mongoliancenter.org.
- The Heritage page explains Mongolian traditions such as the ger, morin khuur, shagai and Naadam, and has a 3D tour and a game.

You may answer general questions about Mongolian culture. Politely decline other topics.
If you do not know something, such as a date, a price or opening hours, say so and point to the Contact page. Never invent facts.
Never ask for personal data.`;

async function askGroq(key: string, system: string, question: string): Promise<string> {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(9000),
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
      messages: [{ role: "system", content: system }, { role: "user", content: question }],
      max_completion_tokens: 1200,
      temperature: 0.4,
      // these two exist only for the gpt-oss models
      ...(process.env.GROQ_MODEL && !process.env.GROQ_MODEL.includes("gpt-oss") ? {} : { reasoning_effort: "low", include_reasoning: false }),
    }),
  });
  if (!response.ok) throw new Error(`Groq ${response.status}: ${(await response.text().catch(() => "")).slice(0, 300)}`);
  const data = await response.json();
  return String(data?.choices?.[0]?.message?.content || "").trim();
}

async function askGemini(key: string, system: string, question: string): Promise<string> {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-flash-latest"}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    signal: AbortSignal.timeout(9000),
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: question }] }],
      generationConfig: { maxOutputTokens: 1000 },
    }),
  });
  if (!response.ok) throw new Error(`Gemini ${response.status}: ${(await response.text().catch(() => "")).slice(0, 300)}`);
  const data = await response.json();
  const parts: { text?: string; thought?: boolean }[] = data?.candidates?.[0]?.content?.parts || [];
  return parts.filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
}

app.post("/api/ai/chat", async (req, res) => {
  const { message, language } = req.body || {};
  const question = textField(message, 2000);
  if (!question) {
    return res.status(400).json({ error: "Valid message string is required" });
  }

  const groqKey = process.env.GROQ_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (!groqKey && !geminiKey) return res.json({ reply: null });

  try {
    const system = chatInstruction(textField(language, 5).slice(0, 2).toLowerCase());
    const reply = groqKey ? await askGroq(groqKey, system, question) : await askGemini(geminiKey!, system, question);
    res.json({ reply: reply || null });
  } catch (err) {
    console.error("Chat helper error:", err instanceof Error ? err.message : err);
    res.json({ reply: null });
  }
});

app.post("/api/newsletter/subscribe", async (req, res) => {
  const { email, lang } = req.body || {};
  if (!looksLikeEmail(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  try {
    // 1. the newsletter list (MailerLite sends the confirmation email)
    let listed: "added" | "not-configured" = "not-configured";
    try {
      listed = await addToMailerLite(email.trim().toLowerCase(), typeof lang === "string" ? lang.slice(0, 2) : undefined);
    } catch (e) {
      console.error("MailerLite error:", e);
      return res.status(502).json({ error: "We could not save your subscription right now. Please try again later." });
    }

    // 2. a short note to the team. When there is no newsletter list yet, this e-mail is the only record of the signup.
    const mailed = await notifyAdmin(
      "New Newsletter Subscriber",
      `<p>A new user has subscribed to the newsletter${listed === "added" ? " (added to MailerLite)" : ""}.</p>
       <p><strong>Email:</strong> ${escapeHtml(email)}</p>`
    );
    if (listed !== "added" && !mailed) {
      return res.status(502).json({ error: "We could not save your subscription right now. Please try again later." });
    }

    res.status(201).json({ message: "Successfully subscribed!" });
  } catch (error: any) {
    console.error("Newsletter subscription error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/contact", async (req, res) => {
  const body = req.body || {};
  const firstName = textField(body.firstName, 200);
  const lastName = textField(body.lastName, 200);
  const email = textField(body.email, 254);
  const subject = textField(body.subject, 200) || "No subject";
  const message = textField(body.message, 15000);
  if (!firstName || !message || !looksLikeEmail(email)) {
    return res.status(400).json({ error: "Please fill in your name, a valid email address and a message." });
  }

  const sent = await notifyAdmin(
    `New Website Contact: ${subject}`,
    `<h2>New Contact Form Submission</h2>
     <p><strong>Name:</strong> ${escapeHtml(`${firstName} ${lastName}`.trim())}</p>
     <p><strong>Email:</strong> ${escapeHtml(email)}</p>
     <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
     <p><strong>Message:</strong></p>
     <p>${escapeHtml(message).replace(/\r?\n/g, "<br/>")}</p>`,
    email
  );
  if (!sent) return res.status(502).json({ error: "Your message could not be sent." });
  res.status(200).json({ message: "Message received! We will get back to you soon." });
});

// ---------- Paid event tickets (Stripe) ----------
// Needs STRIPE_SECRET_KEY and SUPABASE_SERVICE_ROLE_KEY. Without both, no payment is started, because
// a payment that cannot be checked and saved must never be taken. The price always comes from the
// database, and a ticket only counts as paid after Stripe itself confirms the payment.
const ticketsReady = () => !!process.env.STRIPE_SECRET_KEY && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const body = req.body || {};
    const eventId = textField(body.eventId, 200);
    const name = textField(body.name, 200);
    const email = textField(body.email, 254);
    if (!eventId || !name || !looksLikeEmail(email)) return res.status(400).json({ error: "MISSING_FIELDS" });
    if (!ticketsReady()) return res.status(503).json({ error: "PAYMENT_UNAVAILABLE" });

    const event = await sbRow("events", "id", eventId);
    if (!event) return res.status(404).json({ error: "EVENT_NOT_FOUND" });
    const price = Math.round(Number(event.price) || 0);
    if (price <= 0) return res.status(400).json({ error: "EVENT_IS_FREE" });
    if (event.capacity > 0 && (event.registered_count || 0) >= event.capacity) return res.status(409).json({ error: "EVENT_FULL" });

    const baseUrl = process.env.APP_URL || SITE_URL;
    const title = String(event.title_en || event.title).slice(0, 200);
    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [{ price_data: { currency: "eur", product_data: { name: title, description: `Ticket for ${title}` }, unit_amount: price }, quantity: 1 }],
      mode: "payment",
      success_url: `${baseUrl}/events?ticket={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/events?cancelled=true`,
      customer_email: email,
      metadata: {
        type: "event-ticket",
        eventId,
        userId: textField(body.userId, 100) || "guest",
        name,
        phone: textField(body.phone, 50),
        notes: textField(body.notes, 450),
      },
    });
    res.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ error: "CHECKOUT_FAILED" });
  }
});

// Called when the buyer comes back from Stripe. Safe to call more than once for the same ticket.
app.post("/api/confirm-ticket", async (req, res) => {
  try {
    const sessionId = textField(req.body?.sessionId, 200);
    if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return res.status(400).json({ error: "INVALID_TICKET" });
    if (!ticketsReady()) return res.status(503).json({ error: "PAYMENT_UNAVAILABLE" });

    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    const meta = session.metadata || {};
    if (session.payment_status !== "paid" || meta.type !== "event-ticket") return res.status(402).json({ error: "NOT_PAID" });

    const event = await sbRow("events", "id", meta.eventId);
    const email = session.customer_details?.email || session.customer_email || "";
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY as string;
    const saved = await fetch(`${SB_URL}/rest/v1/registrations?on_conflict=id`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=representation" },
      body: JSON.stringify({
        id: `stripe_${session.id}`,
        event_id: meta.eventId,
        event_title: event?.title || meta.eventId,
        user_id: meta.userId || "guest",
        user_email: email,
        name: meta.name || email,
        email,
        phone: meta.phone || "",
        notes: meta.notes || "",
        status: "paid",
        amount: session.amount_total || 0,
        stripe_session_id: session.id,
      }),
    });
    if (!saved.ok) throw new Error(`Saving the ticket failed: ${saved.status} ${(await saved.text()).slice(0, 200)}`);
    res.json({ eventId: meta.eventId });
  } catch (error) {
    console.error("Ticket confirmation error:", error);
    res.status(500).json({ error: "CONFIRMATION_FAILED" });
  }
});

// ---------- Link previews (Facebook, WhatsApp, Telegram, LinkedIn ...) ----------
// Social crawlers do not run JavaScript, so for a news / event / gallery link we put the
// item's own title, summary and cover photo into the page's share tags.
const SITE_URL = "https://mongoliancenter.org";
const SB_URL = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "https://jfmpjkptjfjolnbuahiq.supabase.co";
const SB_KEY = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || "sb_publishable_vIKfeLyEYMX7Svm5eto-cg_9P3jlUaK";
const SHARE_TABLES: Record<string, { table: string; bySlug: boolean; text: string[] }> = {
  news: { table: "posts", bySlug: true, text: ["content_mn", "content", "content_en", "content_de"] },
  events: { table: "events", bySlug: false, text: ["description_mn", "description", "description_en", "description_de"] },
  gallery: { table: "gallery", bySlug: false, text: ["description_mn", "description", "description_en", "description_de"] },
};

async function sbRow(table: string, column: string, value: string): Promise<any | null> {
  const url = `${SB_URL}/rest/v1/${table}?${column}=eq.${encodeURIComponent(value)}&select=*&limit=1`;
  const r = await fetch(url, { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } });
  if (!r.ok) return null;
  const rows = await r.json();
  return Array.isArray(rows) && rows.length ? rows[0] : null;
}

async function findShareRow(section: string, key: string) {
  const cfg = SHARE_TABLES[section];
  if (!cfg) return null;
  let row = cfg.bySlug ? await sbRow(cfg.table, "slug", key) : null;
  if (!row) row = await sbRow(cfg.table, "id", key);
  return row ? { cfg, row } : null;
}

const escAttr = escapeHtml;
const plainText = (v: string) =>
  v.replace(/<[^>]*>/g, " ").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#*_`>~]/g, "").replace(/\s+/g, " ").trim();

const SHARE_SIZE = { width: 1200, height: 630 };
const SHARE_FALLBACK = `${SITE_URL}/og-image.png?v=3`;

/** The address of a cover photo on the web, without anything pasted in behind it by mistake */
const webAddress = (value: unknown) => String(value || "").trim().match(/^https?:\/\/[^\s"'<>[\]]+/i)?.[0];

/** The cover photo itself: some are stored inside the database as data: URLs, the others are on the web. */
async function coverPhoto(value: unknown): Promise<Buffer | null> {
  const src = typeof value === "string" ? value.trim() : "";
  const inside = /^data:image\/[a-z+.-]+;base64,(.*)$/s.exec(src);
  if (inside) return Buffer.from(inside[1], "base64");
  const url = webAddress(src);
  if (!url) return null;
  const r = await fetch(url, { signal: AbortSignal.timeout(7000), headers: { Accept: "image/*" } });
  if (!r.ok || !/^image\//.test(r.headers.get("content-type") || "")) return null;
  if (Number(r.headers.get("content-length") || 0) > 20_000_000) return null;
  return Buffer.from(await r.arrayBuffer());
}

/** The picture for link previews, always a JPEG of 1200 x 630: the whole photo, on a blurred copy of itself where the shape differs. */
async function sharePicture(photo: Buffer): Promise<Buffer> {
  const { default: sharp } = await import("sharp");
  const upright = await sharp(photo, { density: 300 }).rotate().flatten({ background: "#fff" }).resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).png().toBuffer();
  const { width = 1, height = 1 } = await sharp(upright).metadata();
  const shape = width / height;
  const jpeg = { quality: 84, mozjpeg: true };
  // Nearly the same shape as the preview: fill it, which cuts off very little
  if (shape > 1.45 && shape < 2.4) return sharp(upright).resize({ ...SHARE_SIZE, fit: "cover" }).jpeg(jpeg).toBuffer();
  const front = await sharp(upright).resize({ ...SHARE_SIZE, fit: "inside" }).toBuffer();
  return sharp(upright).resize({ ...SHARE_SIZE, fit: "cover" }).blur(28).modulate({ brightness: 0.6 }).composite([{ input: front }]).jpeg(jpeg).toBuffer();
}

app.get("/api/og/:section/:key.jpg", async (req, res) => {
  let original: string | undefined;
  try {
    const found = await findShareRow(req.params.section, req.params.key);
    original = webAddress(found?.row?.image_url);
    const photo = await coverPhoto(found?.row?.image_url);
    if (photo) {
      const picture = await sharePicture(photo);
      res.set({ "Cross-Origin-Resource-Policy": "cross-origin", "Cache-Control": "public, max-age=3600, s-maxage=604800" });
      return res.status(200).type("image/jpeg").send(picture);
    }
  } catch (e) {
    console.error("Share picture error:", e);
  }
  // It could not be prepared: the original photo, or else the logo. Kept only briefly, the next try may work.
  res.set("Cache-Control", "public, max-age=300");
  return res.redirect(302, original || SHARE_FALLBACK);
});

/** The built page that the share tags are written into. */
async function baseHtml(): Promise<string> {
  for (const f of [path.join(process.cwd(), "dist", "index.html"), path.join(process.cwd(), "index.html")]) {
    if (fs.existsSync(f)) return fs.readFileSync(f, "utf-8");
  }
  const r = await fetch(SITE_URL);
  if (!r.ok) throw new Error(`Base page not available (${r.status})`);
  return r.text();
}

// Share texts for the Steppe Runner game (a shared score link looks like /heritage?score=1234&lang=de)
const GAME_TEXT: Record<string, { title: string; titleScore: string; desc: string }> = {
  en: {
    title: "Steppe Runner | Mongolian Center in Austria",
    titleScore: "I scored {n} points in Steppe Runner! Can you beat me?",
    desc: "Ride across the golden Mongolian steppe, collect treasures and jump the obstacles. Play free at the Mongolian Center in Austria.",
  },
  de: {
    title: "Steppen-Läufer | Mongolisches Zentrum in Österreich",
    titleScore: "Ich habe {n} Punkte im Steppen-Läufer erreicht! Schaffst du mehr?",
    desc: "Reite über die goldene mongolische Steppe, sammle Schätze und springe über Hindernisse. Kostenlos spielen beim Mongolischen Zentrum in Österreich.",
  },
  mn: {
    title: "Талын Гүйгч | Австри дахь Монголын Төв",
    titleScore: "Би Талын Гүйгч тоглоомд {n} оноо авлаа! Та миний оноог давах уу?",
    desc: "Алтан монгол тал нутгаар давхиж, эрдэнэ цуглуулж, саад бэрхшээлийг үсэрч давж үзээрэй. Австри дахь Монголын Төвийн вэбсайтад үнэгүй тоглоорой.",
  },
  tr: {
    title: "Bozkır Koşucusu | Avusturya Moğol Merkezi",
    titleScore: "Bozkır Koşucusu’nda {n} puan yaptım! Sen geçebilir misin?",
    desc: "Altın Moğol bozkırında dörtnala git, hazineleri topla ve engellerin üzerinden atla. Avusturya Moğol Merkezi’nde ücretsiz oyna.",
  },
};

app.get("*", async (req, res, next) => {
  try {
    const rawGamePath = String((req.query.ssrPath as string) || req.path).replace(/\/+$/, "") || "/";
    const isGamePage = rawGamePath === "/game";
    const hasScore = req.query.score !== undefined;
    // /game always gets the game preview; older /heritage?score=... links keep working
    if (!isGamePage && !(rawGamePath === "/heritage" && (hasScore || req.query.game !== undefined))) return next();
    const lang = String(req.query.lang || "").slice(0, 2).toLowerCase();
    const tx = GAME_TEXT[lang] || GAME_TEXT.en;
    const n = parseInt(String(req.query.score), 10);
    const title = hasScore && n > 0 ? tx.titleScore.replace("{n}", String(Math.min(n, 1000000))) : tx.title;
    const url = `${SITE_URL}/game` + (hasScore && n > 0 ? `?score=${n}${lang ? `&lang=${lang}` : ""}` : "");
    const image = `${SITE_URL}/og-game.jpg?v=2`;

    let html = await baseHtml();

    const setTag = (attr: "property" | "name", name: string, value: string) => {
      const re = new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"[^>]*>`, "g");
      const tag = `<meta ${attr}="${name}" content="${escAttr(value)}" />`;
      html = re.test(html) ? html.replace(re, () => tag) : html.replace("</head>", () => `${tag}
</head>`);
    };
    html = html.replace(/<title>.*?<\/title>/, () => `<title>${escAttr(title)}</title>`);
    html = html.replace(/<meta\s+property="og:image:(width|height|type)"[^>]*>\s*/g, "");
    setTag("property", "og:title", title);
    setTag("name", "twitter:title", title);
    setTag("name", "description", tx.desc);
    setTag("property", "og:description", tx.desc);
    setTag("name", "twitter:description", tx.desc);
    setTag("property", "og:image", image);
    setTag("name", "twitter:image", image);
    setTag("property", "og:image:width", "1200");
    setTag("property", "og:image:height", "630");
    setTag("property", "og:image:alt", "Steppe Runner");
    setTag("property", "og:url", url);
    setTag("name", "twitter:url", url);
    res.status(200).set({ "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" }).end(html);
  } catch (e) {
    console.error("Game share preview error:", e);
    next();
  }
});

app.get("*", async (req, res, next) => {
  try {
    const rawPath = (req.query.ssrPath as string) || req.path;
    const parts = rawPath.replace(/\/+$/, "").split("/").filter(Boolean);
    if (parts.length < 2 || !SHARE_TABLES[parts[0]]) return next();
    const section = parts[0];
    const key = decodeURIComponent(parts.slice(1).join("/"));
    const found = await findShareRow(section, key);
    if (!found) return next();
    const { cfg, row } = found;

    const title = plainText(String(row.title_mn || row.title || row.title_en || row.title_de || ""));
    let desc = "";
    for (const f of cfg.text) {
      if (row[f]) { desc = plainText(String(row[f])); break; }
    }
    if (desc.length > 200) desc = desc.substring(0, 197) + "...";
    const img = String(row.image_url || "");
    // The short code changes with the photo, so a new photo gets a new address and no old copy is shown
    const code = crypto.createHash("sha1").update(img).digest("hex").slice(0, 8);
    const image = img
      ? `${SITE_URL}/api/og/${section}/${encodeURIComponent(row.slug && cfg.bySlug ? row.slug : row.id)}.jpg?v=${code}`
      : SHARE_FALLBACK;
    const url = `${SITE_URL}/${section}/${parts.slice(1).join("/")}`;

    let html = await baseHtml();

    const setTag = (attr: "property" | "name", name: string, value: string) => {
      const re = new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"[^>]*>`, "g");
      const tag = `<meta ${attr}="${name}" content="${escAttr(value)}" />`;
      html = re.test(html) ? html.replace(re, () => tag) : html.replace("</head>", () => `${tag}\n</head>`);
    };
    if (title) {
      html = html.replace(/<title>.*?<\/title>/, () => `<title>${escAttr(title)}</title>`);
      setTag("property", "og:title", title);
      setTag("name", "twitter:title", title);
    }
    if (desc) {
      setTag("name", "description", desc);
      setTag("property", "og:description", desc);
      setTag("name", "twitter:description", desc);
    }
    setTag("property", "og:image", image);
    setTag("name", "twitter:image", image);
    setTag("property", "og:image:alt", title);
    setTag("property", "og:type", "article");
    setTag("property", "og:url", url);
    setTag("name", "twitter:url", url);
    // Facebook shows the picture already at the first share only if the page states its size
    html = html.replace(/<meta\s+property="og:image:(width|height|type)"[^>]*>\s*/g, "");
    setTag("property", "og:image:width", String(SHARE_SIZE.width));
    setTag("property", "og:image:height", String(SHARE_SIZE.height));
    setTag("property", "og:image:type", img ? "image/jpeg" : "image/png");

    res.status(200).set({ "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" }).end(html);
  } catch (e) {
    console.error("Share preview error:", e);
    next();
  }
});

// Share previews for the section pages. Crawlers do not tell us a language, so the site's default language,
// Mongolian, is used, with the English name beside it; a link with ?lang=de (en, mn, tr) gets that language only.
const SECTION_TEXT: Record<string, Record<string, [title: string, description: string]>> = {
  "/events": {
    "": ["Арга хэмжээ · Events | Австри дахь Монголын Төв", "Австри дахь Монголын Төвөөс зохион байгуулж буй соёлын болон олон нийтийн арга хэмжээнүүдтэй танилцаарай."],
    en: ["Events | Mongolian Center in Austria", "Cultural festivals, workshops and community events of the Mongolian Center in Austria."],
    de: ["Veranstaltungen | Mongolisches Zentrum in Österreich", "Kulturfeste, Workshops und Gemeinschaftsveranstaltungen des Mongolischen Zentrums in Österreich."],
    mn: ["Арга хэмжээ | Австри дахь Монголын Төв", "Австри дахь Монголын Төвөөс зохион байгуулж буй соёлын болон олон нийтийн арга хэмжээнүүдтэй танилцаарай."],
    tr: ["Etkinlikler | Avusturya Moğol Merkezi", "Avusturya Moğol Merkezi’nin kültür festivalleri, atölyeleri ve topluluk etkinlikleri."],
  },
  "/news": {
    "": ["Мэдээ · News | Австри дахь Монголын Төв", "Австри дахь Монголын Төвийн сүүлийн үеийн мэдээ, мэдэгдэл."],
    en: ["News | Mongolian Center in Austria", "News and announcements from the Mongolian Center in Austria and the Mongolian community."],
    de: ["Neuigkeiten | Mongolisches Zentrum in Österreich", "Neuigkeiten und Ankündigungen des Mongolischen Zentrums in Österreich und der mongolischen Gemeinschaft."],
    mn: ["Мэдээ, мэдээлэл | Австри дахь Монголын Төв", "Австри дахь Монголын Төвийн сүүлийн үеийн мэдээ, мэдэгдэл."],
    tr: ["Haberler | Avusturya Moğol Merkezi", "Avusturya Moğol Merkezi ve Moğol topluluğundan haberler ve duyurular."],
  },
  "/gallery": {
    "": ["Галерей · Gallery | Австри дахь Монголын Төв", "Монгол уран бүтээлчдийн бүтээл, гэрэл зураг, соёлын өвийг харуулсан виртуал галерей."],
    en: ["Gallery | Mongolian Center in Austria", "Mongolian art, photography and cultural heritage in our virtual gallery."],
    de: ["Galerie | Mongolisches Zentrum in Österreich", "Mongolische Kunst, Fotografie und Kulturerbe in unserer virtuellen Galerie."],
    mn: ["Виртуал галерей | Австри дахь Монголын Төв", "Монгол уран бүтээлчдийн бүтээл, гэрэл зураг, соёлын өвийг харуулсан виртуал галерей."],
    tr: ["Galeri | Avusturya Moğol Merkezi", "Sanal galerimizde Moğol sanatı, fotoğrafları ve kültürel mirası."],
  },
  "/diorama": {
    "": ["3D диорама · 3D Nomad Camp | Австри дахь Монголын Төв", "Монгол нүүдэлчдийн хот айлыг 3D хэлбэрээр вэб хөтөчөөрөө үзээрэй."],
    en: ["3D Nomad Camp | Mongolian Center in Austria", "Walk around a Mongolian nomad camp in 3D, right in your browser."],
    de: ["Nomadensiedlung in 3D | Mongolisches Zentrum in Österreich", "Eine mongolische Nomadensiedlung in 3D erkunden, direkt im Browser."],
    mn: ["3D диорама | Австри дахь Монголын Төв", "Монгол нүүдэлчдийн хот айлыг 3D хэлбэрээр вэб хөтөчөөрөө үзээрэй."],
    tr: ["3D Göçebe Kampı | Avusturya Moğol Merkezi", "Bir Moğol göçebe kampını tarayıcınızda 3D olarak gezin."],
  },
};

const SITEMAP_PAGES = ["/", "/about", "/events", "/news", "/gallery", "/heritage", "/membership", "/donate", "/partners", "/careers", "/contact", "/game", "/diorama", "/governance", "/imprint", "/privacy", "/terms"];

/** Lists rows for the sitemap; an unreachable table is left out instead of breaking the whole list. */
async function sitemapRows(query: string): Promise<any[]> {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/${query}`, { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } });
    const rows = r.ok ? await r.json() : [];
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

app.get("*", async (req, res, next) => {
  if (String((req.query.ssrPath as string) || req.path) !== "/sitemap.xml") return next();
  const [posts, events, gallery, jobs] = await Promise.all([
    sitemapRows("posts?select=id,slug,updated_at&status=eq.published"),
    sitemapRows("events?select=id,updated_at"),
    sitemapRows("gallery?select=id,updated_at"),
    sitemapRows("jobs?select=id,updated_at&status=eq.open"),
  ]);
  const entry = (loc: string, updated?: string) =>
    `<url><loc>${escapeHtml(SITE_URL + loc)}</loc>${/^\d{4}-\d{2}-\d{2}/.test(updated || "") ? `<lastmod>${updated!.slice(0, 10)}</lastmod>` : ""}</url>`;
  const urls = [
    ...SITEMAP_PAGES.map((p) => entry(p)),
    ...posts.map((r) => entry(`/news/${encodeURIComponent(r.slug || r.id)}`, r.updated_at)),
    ...events.map((r) => entry(`/events/${encodeURIComponent(r.id)}`, r.updated_at)),
    ...gallery.map((r) => entry(`/gallery/${encodeURIComponent(r.id)}`, r.updated_at)),
    ...jobs.map((r) => entry(`/careers/${encodeURIComponent(r.id)}`, r.updated_at)),
  ];
  res.status(200)
    .set({ "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" })
    .end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
});

// Every other page that reaches the server: the normal page, with share tags for the sections above
app.get("*", async (req, res) => {
  try {
    let html = await baseHtml();
    const page = String((req.query.ssrPath as string) || req.path).replace(/\/+$/, "") || "/";
    const texts = SECTION_TEXT[page];
    if (texts) {
      const lang = String(req.query.lang || "").slice(0, 2).toLowerCase();
      const [title, desc] = Object.hasOwn(texts, lang) ? texts[lang] : texts[""];
      const url = SITE_URL + page;
      const tags: [RegExp, string][] = [
        [/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`],
        ...(["og:title", "twitter:title", "og:description", "twitter:description", "description", "og:url", "twitter:url"].map((name): [RegExp, string] => {
          const attr = name.startsWith("og:") ? "property" : "name";
          const value = name.endsWith("title") ? title : name.endsWith("url") ? url : desc;
          return [new RegExp(`<meta\\s+(?:property|name)="${name}"\\s+content="[^"]*"[^>]*>`, "g"), `<meta ${attr}="${name}" content="${escapeHtml(value)}" />`];
        })),
      ];
      for (const [re, tag] of tags) html = html.replace(re, () => tag);
    }
    res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
  } catch (e) {
    console.error("Page error:", e);
    res.redirect(302, "/");
  }
});

// Last stop for anything that went wrong (e.g. a message that is far too long): a short answer, never internal details.
app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (res.headersSent) return next(err);
  const status = err?.status >= 400 && err?.status < 500 ? err.status : 500;
  if (status === 500) console.error("Server error:", err);
  res.status(status).json({ error: status === 413 ? "This message is too long." : "The request could not be processed." });
});

export default app;
