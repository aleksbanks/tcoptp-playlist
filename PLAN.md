# Plan: MVP

Goal: a mobile-first homepage and nine complete album pages, built on shared components. All pages are built; release checks remain. The full brief is in [README.md](./README.md).

Each stage ends with a review before the next one starts.

## Decisions

- The homepage is a digital version of the poster: one column on phones, 3 × 3 on wider screens.
- Quadrophenia is the pilot album. Its page and the homepage are approved before the other eight begin.
- The interface is the insert. No sheet or card floating on a background.
- The site is public.
- Every screen is designed for a phone first.
- Routes follow the brief (`/records/quadrophenia`).

## What each album has on Side B

Counts are references in `data/sleeves/`. "Other" is the “Heroes” refrain, which appears in both the epigraph and the chapter.

| Album | Scenes | Epigraphs | Other | Material for Side B |
|---|---|---|---|---|
| A Day at the Races | 4 | 1 | 0 | Rich |
| A Night at the Opera | 3 | 2 | 0 | Rich |
| Abbey Road | 3 | 2 | 0 | Rich |
| "Heroes" | 2 | 0 | 1 | Good |
| Diamond Dogs | 2 | 1 | 0 | Good |
| The Freewheelin' Bob Dylan | 2 | 0 | 0 | Good |
| Who's Next | 2 | 2 | 0 | Modest |
| Hunky Dory | 1 | 1 | 0 | Modest |
| Quadrophenia | 0 | 3 | 0 | Thin: epigraphs only |

Quadrophenia has no confirmed scene. Its Side B can honestly show three epigraphs, chapter links and visual atmosphere, but no story connections.

## Stage 1. Foundation: done

- [x] Permanent routes for all nine albums
- [x] Color, font and page-width tokens; fonts self-hosted with `next/font`
- [x] CSS Modules, with only tokens and resets left global
- [x] Album data separated from presentation
- [x] Shared sleeve components driven by data
- [x] Direct AO3 links for chapters 1, 53 and 82
- [x] A page title for each album

Themes, history and facts join the data model when the first page needs them.

## Stage 2. Homepage: ready for review

- [x] Poster header, caption order, spacing and quotes
- [x] One column on phones, 3 × 3 from 640 px
- [x] NFC badges, record numbers and "reserved" notes removed
- [x] Covers reduced from 3.5 MB to 0.8 MB in total

**Done when:** you approve it on a phone and on desktop.

## Stage 3. Quadrophenia: visual direction

- [x] Describe the editorial layout rules
- [x] Rebuild Side A as the original booklet, ready for review, following [design/creative-direction.md](./design/creative-direction.md)
- [x] Describe the opening, flip and object motion
- [x] Rework the flip and opening, following [design/motion/opening-and-flip.md](./design/motion/opening-and-flip.md)
- [x] Collect the Side B moodboard and describe its rules
- [x] Prototype Side B in three memories (train, rain, rehearsal room), with marked placeholders
- [x] Give each personal object one purpose
- [x] Choose the handwriting font: Patrick Hand, for short notes only
- [x] Prototype the easter egg: the last photograph turns over to answer "What sort of blue?"

**Done when:** the direction is approved. No further album work happens before this.

## Stage 4. Quadrophenia: content

- [x] Write the history and facts, with a source for each
- [x] Turn the analysis into Side B text in English
- [ ] Check every new quote against the text
- [ ] Select legally usable photographs, or keep marked placeholders

**Done when:** every quote and fact has a source, and every gap is labelled.

## Stage 5. Interaction

- [ ] Check the opening for a flash of Side A and remove it
- [x] Add shadows that change during the turn
- [x] Handle sides of different lengths: each side keeps its own height
- [ ] Add swipe if it does not interfere with scrolling
- [x] Build the approved easter egg

Paper sound stays out of the MVP unless requested.

**Done when:** the flow works by touch, mouse and keyboard, and with reduced motion.

## Stage 6. Checks and release

- [ ] Test on a real phone
- [ ] Check keyboard use, screen reader output, contrast and focus
- [ ] Measure mobile loading
- [ ] Settle the use of album covers on a public site
- [ ] Deploy and open all nine production URLs directly
- [ ] Write one NFC tag, test it through the poster, then write the other eight

**Done when:** a tap on the physical poster opens the right page.

## The other eight albums: built

Each album has its own theme and content, built on the shared components.

Kit copy for Hunky Dory, Diamond Dogs, “Heroes”, A Night at the Opera, Abbey Road, A Day at the Races, Who’s Next and The Freewheelin’ Bob Dylan is filed in `design/copy/`, with an EPUB check on each. The current text is in `data/sleeves/`.

## Needed from you

| What | Needed for |
|---|---|
| Photographs you have the right to publish | Stages 3–4 |
| Production domain | Stage 6, before any tag is written |

## Risks

- **NFC URLs are permanent.** Fix the domain before writing tags.
- **Image rights.** Album covers are copyrighted, and the site is public. Options are permission, a legal basis you are comfortable with, or original artwork in place of the covers.
- **Quote sources.** "What sort of blue?" is confirmed in chapter 92. The other two poster quotes still need a check against the text.
