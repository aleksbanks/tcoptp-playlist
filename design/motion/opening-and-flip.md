# Opening, flip and objects

Motion explains that the page is a physical object. It is short, reversible and never delays reading. Based on the Visual Direction Kit.

## Opening: 1.3 s, first visit to each album

| Time | What happens |
|---|---|
| 0–250 ms | The original cover rests in the centre of the screen |
| 250–650 ms | The cover shifts aside and the paper edge of the insert appears |
| 650–1300 ms | The insert slides out and grows until its paper fills the screen |
| 1300 ms | Side A is still and readable. No sheet edge or background remains |

- A tap, scroll or key press skips to the end.
- Later visits open directly on Side A.
- Side A must not flash before the cover appears, so the first-visit check has to run before the first paint.

## Flip: 800 ms

| Time | What happens |
|---|---|
| 0–400 ms | The page turns on its vertical axis and a soft shadow crosses it |
| 400 ms | The page is edge-on and the sides swap |
| 400–800 ms | The other side arrives and the shadow leaves in the opposite direction |

- Only the visible screen turns, not the whole long page. A page several screens tall distorts in perspective and is heavy on phones.
- The new side opens at its top. Turning back returns to the previous reading position.
- Each side keeps its own height, which removes the empty space now left under Side B on phones.
- Focus moves to the heading of the visible side. The hidden side cannot be focused.
- The button is the main control. Swipe is optional and must not interfere with vertical scrolling or the browser's back gesture.

## Record button

- Spins without stopping while the pointer is over it, at 33⅓ rpm. It stops where it is when the pointer leaves.
- When pressed, it stays in its corner and turns over in step with the page. The other side carries the other letter.
- With reduced motion it does not spin and the letter changes immediately.

## Objects

| Object | Motion | Time |
|---|---|---|
| Photograph | Turns over in place | 500 ms |
| Folded note | Opens along its folds, pushing the text below down | 450 ms |
| Contact sheet frame | Grows to full width | 250 ms |
| Train and concert tickets | Shift slightly when pressed, then open the link | 120 ms |

Every object closes the way it opened.

## Reduced motion

With `prefers-reduced-motion` there is no opening, and sides and objects change state immediately. Content, order and focus stay the same.

## Rules

- One easing for paper: `cubic-bezier(0.2, 0.75, 0.22, 1)`.
- Animate `transform` and `opacity` only. The moving shadow is a gradient layer that changes opacity.
- No looping rain, moving grain, parallax or text appearing on scroll.
- No sound by default.
- The homepage stays still, like the poster.
