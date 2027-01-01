import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import app from "./api/server";

// Local server. The API itself lives in api/server.ts (the same code that runs on Vercel), so local
// and live can no longer behave differently. This file only adds the website around it.
const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const server = express();

  if (process.env.NODE_ENV === "production") {
    server.use(express.static(path.join(process.cwd(), "dist"), { index: false }));
    server.use(app);
  } else {
    server.use((req, res, next) => (req.path.startsWith("/api/") || req.path === "/sitemap.xml" ? app(req, res, next) : next()));
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    server.use(vite.middlewares);
  }

  server.listen(PORT, "0.0.0.0", () => console.log(`Server running on http://localhost:${PORT}`));
}

startServer();
