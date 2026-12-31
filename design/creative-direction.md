# Creative direction

Working summary of the Visual Direction Kit, the poster and the original sleeves. The reference images themselves are not kept in the repository.

- **Homepage:** a digital version of the physical poster, not a record shop.
- **Side A:** the interface is the original insert. It is never an insert placed inside a modern card.
- **Side B:** a private memory found inside the sleeve.

Every visual device needs a function: a ticket leads to a chapter, a photograph turns over, a note unfolds.

## Folders

| Folder | Contents |
|---|---|
| `motion/` | Storyboards and reduced-motion behaviour |
| `copy/` | Kit text for each album, with an EPUB check. Not for printing as-is; the current text is in `data/sleeves/` |

## 01. Poster

Source: the physical poster.

Take from it: type hierarchy, palette, cover proportions and spacing, white space, metadata and quotes.

- 3 × 3 on wider screens, one column on phones. Readability wins over literal scaling.
- The whole cover is a link, focus is visible, and nothing depends on hover.
- Accent `#8A322B` comes from the kit, not the poster. Use it sparingly.

## 02. Original record sleeves

Reference for Side A: text density, typography, tracklists, photographs and composition.

| Album | What the original does | What to take |
|---|---|---|
| Hunky Dory | Sepia figure on pale paper, handwritten tracklist and credits, notes in brackets, text running up the side. The inner sleeve is brown with torn pale paper shapes | Handwriting as the main voice, rotated notes, torn-paper text blocks |
| "Heroes" | Black sheet, small white type, songs separated by thin slanting rules, centred titles | Black page, thin rules, a lot of empty black |
| A Night at the Opera | Cream gatefold, double frame with ornamented corners, script titles over small sans columns, tinted portraits | Frame, script titles, narrow columns, four small tinted portraits |
| Quadrophenia | Pale grey paper, one unbroken column of prose, a terrace photograph under a large empty sky, full-page black-and-white photographs, narrow serif columns with boxed side numbers | See below |

### Quadrophenia, Side A

1. The page itself is the pale grey paper, edge to edge. No dark surround, no card and no shadow around a sheet.
2. The title is small, tightly set Baskerville capitals over a large empty sky, as on the terrace photograph.
3. Photographs take the full width and alternate with dense text pages, following the booklet's rhythm.
4. The tracklist is set in narrow serif columns with a boxed number for each of the four sides.
5. The album history becomes one dense column of prose, like the gatefold.

On a phone this is a vertical sequence of booklet pages.

## 03. The world of Cadence

Emotional reference for Side B: everyday England, not tourist London with Big Ben. Slightly imperfect photographs, film grain, music, youth, friendship, rain and the feeling of remembering.

| Theme | What to take |
|---|---|
| Friendship | Close, frontal, unposed. Boredom and small jokes, no big gestures |
| Music | Cables on the floor, crowded racks, harsh flash and strip light |
| Rain | Wet pavement, reflections, people seen from behind |
| Brighton | Pale empty sky, shingle, small figures |
| Travel | Motion blur, light leaks, the dark window edge as a frame |

Rules drawn from them:

- **Black and white leads.** Colour is rare and belongs to one memory at a time: the ochre train window or the violet wet street.
- **Imperfection comes from the photograph.** Crop, blur, grain and uneven exposure. No sepia filter, fake scratches or decorative tape.
- **Snapshots, not a collage.** One large photograph at a time, with white borders and small differences in size and angle.
- **Nobody is a character.** The people are real strangers. Never caption them as Remus, Sirius or anyone else from the story.

### Quadrophenia, Side B

The three confirmed epigraphs give the page its order. Each pairing follows the subject of the song, not a scene from the story.

| Epigraph | Memory | Object and action |
|---|---|---|
| Ch. 1, "5.15" | A train to the coast | Train ticket, opens chapter 1 |
| Ch. 53, "Love Reign O'er Me" | Rain on an ordinary street | Photograph, turns over to the chapter note |
| Ch. 82, "The Punk and the Godfather" | A band in a rehearsal room | Photograph beside the epigraph and chapter link |

The page ends on a pale sky and a beach. Side A and Side B share that empty sky: it opens the booklet and closes the memory.

**Easter egg.** "What sort of blue?" is written in the sky of the last photograph. Turning it over reveals "A very specific kind." The reverse credits chapter 92, “Blue”.

Short notes use Patrick Hand. Longer text stays in the booklet serif.

### Bowie albums

Kit text is in `copy/hunky-dory.md`, `copy/diamond-dogs.md` and `copy/heroes.md`. Side A of each must still follow that album’s own insert. Side B of each must still show only confirmed chapters, and keep epigraphs separate from scenes.

| Album | Confirmed in the story | Kit object | Object rule |
|---|---|---|---|
| Hunky Dory | Ch. 62 epigraph “Changes”. Ch. 82 scene: they listen to the record on the floor | Folded handwritten poetry behind a photograph | Unfolds to chapter 82 facts. Handwriting is the sleeve’s own voice |
| Diamond Dogs | Ch. 10 scene (“Sweet Thing”; “Rebel Rebel”). Ch. 31 scene, album only. Ch. 38 epigraph “Sweet Thing” | Torn music magazine clipping, note on the reverse | Reverse holds chapter 10 facts. One clipping, not a collage |
| “Heroes” | Ch. 73 promo copy as a gift. Ch. 78 they watch a live performance on television. Ch. 85 title song in the epigraph and between scenes | Promotional sleeve stamped Not for Sale | Opens chapter 73. The stamp is the only extra mark. The chapter 85 epigraph has no printed credit |

## 04. Personal belongings

Reference for interactive elements and easter eggs. An object without a purpose is removed; none is decorative noise.

| Object | Purpose | What to take |
|---|---|---|
| Train ticket | Opens a chapter | Small buff card, serial number turned sideways at both ends, punched notches. The serial number is the chapter: 0001 |
| Concert ticket | Opens the music | Coloured paper, heavy condensed type, large outlined numeral printed over the text, torn corner. Block is the vinyl side, seat is the track |
| Photograph | Turns over to a note | White border, faded colour, slight rotation, handwritten caption beside it |
| Folded note | Unfolds to text | Blue ink, uneven lines, visible fold shadows, one sheet over another |
| Contact sheet | Enlarges the chosen frame | Black film strips, frame numbers, some frames sideways. Belongs to the Side A archive photographs |

Rules:

- One action per object, and the action is clear before it is tapped: a short visible label such as "Read chapter 1".
- At most one object per memory on a phone screen.
- Real buttons and links, reachable by keyboard. With reduced motion the object changes state without animation.
- Nothing essential is hidden. Chapter and listening links also exist as plain text.
- Handwriting is for short notes only. Longer text stays in the serif.
- Tickets carry confirmed facts only: chapter, track, side, title. No invented routes, dates, venues or prices.
- Draw our own tickets. Do not reproduce the British Rail logo, promoters' names or artists' logos.
- Do not reuse the names, addresses or letters of the private people in these references.

## 05. Editorial layout

Direct reference for page layout: large expressive type, thin rules, small captions under photographs, text columns, asymmetry and no familiar UI cards.

| Reference | What to take |
|---|---|
| NME, 1977, Clash feature | One photograph dominates the page; a bold statement sits directly under it; drop capitals start sections |
| NME, 1977–78 | Photographs tilted a few degrees and breaking the column edge; a headline partly covered by a photograph |
| Melody Maker, 1970–71 | Unequal columns, a headline wider than its text, tiny captions with a name in capitals |
| Melody Maker, 1977, news page | Dense small items separated only by rules; one black panel among paper columns |
| Mingus back cover, 1963 | Condensed title over a full-width rule, two text columns, a narrow column for sides and personnel, catalogue number in the corner |
| Love gatefold | Text following the outline of a large shape; a pale page facing a black one |
| Allman Brothers gatefold | Small portraits in flat colours set against a plain credits column |

Rules:

- **Scale.** Each screen has one dominant element, a title or a photograph. Everything else is clearly smaller.
- **Rules instead of boxes.** Blocks are separated by a thin line, a thick line or white space. No rounded corners, shadows, filled panels behind text or equal tiles. The poster grid on the homepage is the only regular grid.
- **Asymmetry.** Columns are unequal and photographs may run off one edge. On phones this comes from offsets and full-width photographs, not from squeezing columns.
- **Columns.** Running text is one column on phones and two or three on wide screens. Tracklists and credits may stay in two columns on a phone.
- **Captions.** Small sans directly under the photograph, 12 px or larger. They state the subject and source.
- **Density with legibility.** Running text is at least 16 px on phones. Density comes from tight spacing and long passages, not tiny type.
- **Tilt.** At most one tilted photograph per screen, by one to three degrees.
- **Statements.** A large pull quote is used only for a real, sourced quotation. Otherwise use a fact.

When references disagree, the album's own sleeve decides the typography and mood, and this section decides how the page is built. The bold newspaper grotesque therefore does not become a site-wide font.

### Applied to Quadrophenia, Side A

1. Opening: full-width sky, small tight serif capitals, a small caption line below.
2. History: a drop capital and one dense column on phones. On wide screens, two text columns and a narrow credits column, as on the Mingus back cover.
3. Photograph running off one edge, with a small caption.
4. Four sides: columns separated by thin rules, with a boxed side number.
5. Listening links as a plain line of text at the end of the credits.

## 06. Motion design

Storyboard: [motion/opening-and-flip.md](./motion/opening-and-flip.md). Opening 1.3 s on the first visit, flip 800 ms, no sound, and full reduced-motion behaviour.

## Do not copy from the kit mockups

- **Tracklist.** The Side A mockup is shortened and puts "The Punk and the Godfather" on side two. It closes side one.
- **Catalogue number.** The mockup shows 2406 110, which is the first disc only. The UK set is [Track 2657 013](https://www.discogs.com/release/1065082-The-Who-Quadrophenia), with discs 2406 110 and 2406 111.
- **Side B text.** "Dear Moony, music sounded different after..." and the London to Brighton ticket for chapter 53 are not in the EPUB analysis. Treat them as placeholders.

## Rights

| Files | Status |
|---|---|
| `public/covers/` | Original album covers. Permission for public use is unresolved |
| `public/images/atmosphere/` | Photographers and sources not recorded. Check licensing or replace before publishing. The Abbey Road frames are generated |

The original inserts are largely song lyrics, which are copyrighted. Take their density and layout, and fill it with our own history, facts and credits.
