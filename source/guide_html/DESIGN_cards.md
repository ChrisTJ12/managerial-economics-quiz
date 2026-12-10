# Study guide cards: open/close spec

The guide uses one native `<dialog>` for all cards. Each card has its own link, and opening a search result scrolls to the first match.

## 1. Collapsed grid
- Center the grid and cap it at 1,240px.
- 3 columns at 1100px and up, 2 columns from 720 to 1099px, 1 column below 720px. 16px gap.
- Guide cards are 126px tall. Search cards are 136px tall to fit the result controls. Supplemental course cards share the module grid.
- Card contents, nothing else:
  - the number badge (existing style);
  - the title, 18px serif, clamped to 2 lines;
  - a one-line summary, 14px, secondary ink, clamped to 2 lines.
  - Leave out the chevron, tags and box labels.
- Style: flat, existing card fill, 1px hairline border, 12px radius, 16px padding.
  - Hover: the border darkens to ink at 40%. No lift and no shadow.
  - Focus: a 2px outline in the accent color, offset 2px.
- The whole card is one `<button>` (or an `<a href="#m3-8">`).
- Opening a card leaves the card where it was. Closing returns focus to that card.

## 2. Open panel (desktop)
- Use one shared `<dialog class="focus-panel">`, opened with `showModal()`. That gives you the focus trap, Esc to close and the top layer for free.
- Size: `width: min(1240px, 100vw - 48px)` and `max-height: calc(100dvh - 48px)`. Center it. 16px radius, existing card fill, no border.
  - Shadow: `0 24px 64px rgba(0,0,0,.18)`. This is the only shadow on the page.
- **Header**, sticky inside the panel, minimum height of 64px, hairline on the bottom:
  - left: the number badge and the title (24px serif);
  - right: `‹` `›` and `×`, each a 36px circular icon button with no text and no border. They show a 6% ink fill on hover.
- **Body**, 20–32px padding, scrolls inside the panel:
  - Keep the lead paragraph at a readable line length.
  - Below it, use two top-aligned columns at a 3:2 ratio.
    - Left column: the diagram, then any prose or bullets.
    - Right column: the Formulas box, 16px gap, then the Definitions box. Use the existing boxes as they are.
  - At viewport widths below 824px, stack the diagram, formulas, and definitions in one column.
- **Diagrams** (this fixes the overlap in the search screenshot):
  - SVG with a `viewBox` and `width: 100%; height: auto; max-height: 340px`.
  - Label sizes are fixed in CSS: axis and curve labels 14px, area labels 13px. Never scale them from the viewBox.
  - No content is positioned outside the column, and the panel itself has `overflow: hidden auto`.
- A panel is as tall as its content up to the max height, then it scrolls. The width is the same for every card, so they all feel the same size.

## 3. Motion
- **Open** gives the browser a frame to render the starting state, then eases in over 240ms with a 5px offset. Close fades out over 140ms. The backdrop fades with the panel.
- **Prev and next** update the contents immediately, followed by a 170ms fade. Repeated navigation cancels the previous fade.
- With `prefers-reduced-motion`, skip panel and card-change animations.

## 4. Backdrop
- Dim the page with `dialog::backdrop` using `background: rgba(20, 24, 33, .45)`.
- Clicking the backdrop closes the panel. Clicks inside the panel don't.
- Lock the page scroll while the panel is open: `html { overflow: hidden }` plus `scrollbar-gutter: stable`, so the page doesn't shift when the scrollbar disappears.

## 5. Mobile (below 720px)
- The panel becomes a full-screen sheet: `inset: 0; width: 100vw; height: 100dvh; max-height: none; border-radius: 0`.
- Respect the safe-area insets.
- **Header**, at least 56px tall and sticky:
  - × on the left (thumb-safe, and it's the first thing people look for);
  - the title at 18px, with wrapping for long titles;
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
