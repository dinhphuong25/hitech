# Coming Soon Page Overrides (`coming-soon` — Minimalist Card Shell)

> **PROJECT:** HiTech Asia
> **Updated:** 2026-11-28
> **Style (`ui-ux-pro-max`):** `Minimalism & Swiss Style` (`--variance 2 --motion 2 --density 3`)
> **Font Pairing (`ui-ux-pro-max`):** `Minimal Swiss` (`Inter` single family with weight hierarchy `400/500/600/700`, full `vietnamese` subset)

---

## 1. Visual & Layout Rules

- **Aesthetic:** Calm, monochrome slate-and-white (`#F8FAFC` canvas, `#FFFFFF` cards, `#0F172A` primary ink), zero neon gradients, generous whitespace.
- **Two-Column Floating Card Architecture:**
  1. **Left Navigation Card (`248px`):** 5 navigation sections (`Tổng quan`, `Dự án`, `Bài viết`, `Chia sẻ thủ thuật`, `Liên hệ`), segmented `Tiếng Việt / English` switcher with vector flags, and one high-contrast dark pill CTA (`#0F172A`).
  2. **Right Main Stage Card (`flex: 1`):** Clean rounded frame (`border-radius: 22px`, `1px solid #CBD5E1`) centering a warm vector writing illustration, soft amber status badge (`#FEF3C7` fill + `#78350F` text = `7.48:1`), and understated `"Coming soon..."` typography.
  3. **Minimal Footer:** Subtle top border with copyright on left and credit on right.

## 2. UX & Accessibility Guardrails (`ux-guidelines.csv`)

- **Deep Linking & Back Button:** Sidebar items sync with URL hash (`#overview`, `#projects`, `#articles`, `#tips`, `#contact`) via `history.pushState` + `popstate`.
- **Contrast (WCAG AA/AAA):**
  - `#0F172A` on `#FFFFFF` = `19.07:1`
  - `#475569` (`Coming soon...` & muted text) on `#FFFFFF` = `7.58:1`
  - `#78350F` on `#FEF3C7` (amber status badge) = `7.48:1`
  - `#FFFFFF` on `#0F172A` (dark pill button) = `19.07:1`
