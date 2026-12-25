# Design principles

Elegant and calm, with clear Mongolian character. Design values are in `src/index.css`; use those names instead of new colour codes.

- **Colour:** white, cream and paper backgrounds; navy and indigo for depth; blue for highlights; gold as the accent.
- **Small gold text on a light background uses `brand-gold-deep`.** Plain `brand-gold` is too pale to read there.
- **Type:** Cormorant Garamond for headings, Plus Jakarta Sans for text, Noto Sans Mongolian for traditional script. Fonts are hosted with the site, never loaded from Google.
- **Traditional script** runs top to bottom, with columns from left to right.
- **Ornaments** (Ulzii knot, clouds, border pattern) come from the existing components. Use them to frame content, sparingly.
- **Motion** is soft and short, and respects the visitor's "reduce motion" setting. Nothing important may depend on it.
- **Text length:** German and Mongolian run longer than English. Check buttons and menus in both.
- **Phones:** no sideways scrolling, and touch targets of at least 44 px.
- **Heavy things load late.** Pages are lazy loaded; keep 3D code out of pages that do not use it.
