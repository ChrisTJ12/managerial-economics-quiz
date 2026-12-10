# Study guide cards: open/close spec

The focus panel is approved, with five changes: build it on native `<dialog>`, use a short fade and scale instead of a full morph from the card, turn the blur down on phones, give each open card a link address, and scroll an open search result to its first match. Keep the guide's current colors, type and boxes. This spec changes only the layout and the motion.

## 1. Collapsed grid
- One column, max width 1080px, centered, 24px side padding.
- 3 columns at 1100px and up, 2 columns from 720 to 1099px, 1 column below 720px. 16px gap.
- Every card is 136px tall, whatever its content. Cards never change size and the grid never reflows.
- Card contents, nothing else:
  - the number badge (existing style);
  - the title, 18px serif, clamped to 2 lines;
  - a one-line summary, 14px, secondary ink, clamped to 2 lines.
  - Leave out the chevron, tags and box labels.
- Style: flat, existing card fill, 1px hairline border, 12px radius, 20px padding.
  - Hover: the border darkens to ink at 40%. No lift and no shadow.
  - Focus: a 2px outline in the accent color, offset 2px.
- The whole card is one `<button>` (or an `<a href="#m3-8">`).
- Opening a card leaves the card where it was. Closing returns focus to that card.

## 2. Open panel (desktop)
- Use one shared `<dialog class="focus-panel">`, opened with `showModal()`. That gives you the focus trap, Esc to close and the top layer for free.
- Size: `width: min(920px, 100vw - 64px)` and `max-height: calc(100dvh - 64px)`. Center it. 16px radius, existing card fill, no border.
  - Shadow: `0 24px 64px rgba(0,0,0,.18)`. This is the only shadow on the page.
- **Header**, sticky inside the panel, 64px tall, 28px side padding, hairline on the bottom:
  - left: the number badge and the title (24px serif);
  - right: `‹` `›` and `×`, each a 36px circular icon button with no text and no border. They show a 6% ink fill on hover.
- **Body**, 28px padding, scrolls inside the panel (the page behind never scrolls):
  - Lead line on top, full width: the existing one-sentence intro.
  - Below it, two columns, `grid-template-columns: 1.6fr 1fr`, 28px gap, aligned to the top.
    - Left column: the diagram, then any prose or bullets.
    - Right column: the Formulas box, 16px gap, then the Definitions box. Use the existing boxes as they are.
  - Below 760px panel width, stack everything in one column: diagram, formulas, definitions.
- **Diagrams** (this fixes the overlap in the search screenshot):
  - SVG with a `viewBox` and `width: 100%; height: auto; max-height: 340px`.
  - Label sizes are fixed in CSS: axis and curve labels 14px, area labels 13px. Never scale them from the viewBox.
  - No content is positioned outside the column, and the panel itself has `overflow: hidden auto`.
- A panel is as tall as its content up to the max height, then it scrolls. The width is the same for every card, so they all feel the same size.

## 3. Motion
- Easing: `cubic-bezier(0.2, 0, 0, 1)` for everything. It reads as quick out, gentle settle.
- **Open:**
  - The backdrop fades from 0 to 1 over 200ms.
  - The panel goes from opacity 0, `scale(.97)` and `translateY(8px)` to its resting state over 240ms.
  - The panel body content fades in over 160ms, starting 60ms after the panel.
- **Close:** the reverse, 180ms. Remove the dialog after `transitionend`.
- **Prev and next:** the header stays put. The body crossfades with a 12px slide in the direction of travel: out over 120ms, then in over 180ms.
- Skip the morph from the card's position. It's fragile with varied content and adds little.
- With `prefers-reduced-motion`, use opacity only at 120ms, with no scale and no slide.

## 4. Backdrop
- Use `dialog::backdrop` with `background: rgba(20, 24, 33, .45)` and `backdrop-filter: blur(3px)`.
- Below 720px, use no blur. The sheet covers the page anyway, and blur is costly on iPhone.
- Clicking the backdrop closes the panel. Clicks inside the panel don't.
- Lock the page scroll while the panel is open: `html { overflow: hidden }` plus `scrollbar-gutter: stable`, so the page doesn't shift when the scrollbar disappears.

## 5. Mobile (below 720px)
- The panel becomes a full-screen sheet: `inset: 0; width: 100vw; height: 100dvh; max-height: none; border-radius: 0`.
- Respect the safe-area insets.
- It opens by sliding up from `translateY(24px)` with opacity 0, over 260ms. It closes the same way in reverse over 200ms.
- **Header**, 56px tall and sticky:
  - × on the left (thumb-safe, and it's the first thing people look for);
  - the title, 18px, truncated to 1 line;
  - `‹ ›` on the right.
- The body is a single column. Diagrams are full width, with a max height of 260px.
- Don't add swipe gestures. The buttons and the system back gesture are enough (see below).

## 6. Controls and state
- **Close:** ×, Esc, a click on the backdrop, or the browser Back button.
- **Prev and next:**
  - They stay within the current module and stop at the ends: the arrow at an end is disabled at 30% opacity, with no wrapping.
  - The keyboard `←` and `→` keys do the same while the panel is open.
  - Optional: a small "3 / 9" in the header, in secondary ink at 13px, to the left of the arrows.
- **Address:**
  - Opening a card pushes `#m3-8`. Back closes the panel, and loading a URL with a hash opens that card.
  - Prev and next use `replaceState`, so Back still closes the panel in one step.
- **Search:**
  - Search filters the grid only, and matching cards keep their fixed size.
  - The term is highlighted in each card's title and summary.
  - Opening a matched card highlights the term inside the panel and scrolls the panel body to the first match, leaving 80px above it.
  - The search bar stays above the grid. It is not part of the panel.
- **Expand all:** remove it. One card open at a time replaces it, and the search covers scanning.
