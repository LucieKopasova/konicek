---
name: verify
description: How to run and drive the Koníček app in the built-in browser to verify a change (build, preview server, viewport, what to click).
---

# Verifying Koníček

## Run it

- Port 5173 is often taken by a dev server from another chat (Vite refuses with
  "Found another Vite dev process"). Use the production preview instead:
  1. `npm run build` (rebuild after every change; preview serves `dist/`, no HMR)
  2. `preview_start` with name `konicek-preview` (defined in the parent
     `AI-jam/.claude/launch.json`; this session reads that file, not
     `konicek/.claude/launch.json`) → http://localhost:4173/konicek/ (the build uses base `/konicek/` for GitHub Pages; dev stays at `/`)
- Mobile first: `resize_window` 375×812. Also check 375×600 (short phone) and
  1280×800 (desktop: content is a centred `max-w-md` column).
- Single SVG: open `http://localhost:4173/kone/<id>.svg`.

## Drive it

- Card state, read without screenshots:
  `[document.querySelector('header p').textContent, document.querySelector('article h2').textContent]`
  → e.g. `["💘Shody (1)", "Trojan, 3200"]`.
- Buttons: `find` "Líbí se mi" (♥) / "Ne, díky" (✕); labels include the horse name.
- Keys: ArrowRight = ♥, ArrowLeft = ✕; modifier combos and key repeat are ignored.
- Deck order follows `src/data/horses.ts`; after the last horse comes the
  "Došli koně!" screen with "Začít znovu" (keeps matches, clears decisions).
  `likesYou: true` → Bára, Trojan, Hvězda, Doubek, Lucka, Daisy, Max.
- ♥ on a `likesYou` horse opens the native `<dialog>` "Je to shoda!"; arrows
  are ignored while it is open, Esc / "Hledat dál" closes it.
- Drag: `left_click_drag` across the card (>110 px) decides; a short drag
  springs back. The leaving card stays in the DOM ~0.4 s, so read the last
  `main article h2` after a short wait.
- State persists in `localStorage` under `konicek:deck:v1`. Start clean with
  `localStorage.clear(); location.reload()`.
- If port 4173 is taken by another chat's preview, use `konicek-preview-alt`
  (port 4175, `--bypass-lock`).

## Gotchas

- Screenshots right after a card change catch the 260 ms pop-in animation (faded
  card); wait ~1 s or use `zoom`.
