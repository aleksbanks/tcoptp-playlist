# The Records of Cadence

An interactive musical archive inspired by the fanfiction *The Cadence of Part-Time Poets* by motswolo, the Marauders universe and British music culture of the 1960s and 70s.

The project joins a physical object, music, literature and the web. A 12 × 18 inch poster shows nine albums mentioned in the story. An NFC tag sits behind each cover, and touching it with a phone opens that album's page.

The final experience should feel like discovering someone's private record collection in 1970s Britain, a collection in which music and memories have become inseparable.

**Status:** the homepage and all nine album pages are built. See [PLAN.md](./PLAN.md) for the remaining release steps and [REVIEW.md](./REVIEW.md) for the review checklist.

## Getting started

```bash
npm install
npm run dev        # development server
npm run typecheck  # generate route types and run TypeScript
npm run build      # static export to out/
npm start          # serve out/ at http://127.0.0.1:3000 (requires Python 3)
```

## Deployment

`npm run build` writes a fully static site to `out/`. It needs Node.js 20.9 or later and no environment variables. Fonts are downloaded during the build and served from the site itself.

- **Vercel:** import the repository and keep the detected Next.js settings.
- **Any other static host:** build with `npm run build` and publish the `out/` directory at the root of a domain.

Each album page is its own `index.html`, so `/records/heroes` opens directly. Check all nine production URLs before writing NFC tags.

## Project structure

```text
app/
  page.tsx                  Homepage: the record collection
  records/[slug]/page.tsx   Album route, statically generated
  fonts.ts                  Self-hosted fonts through next/font
  globals.css               Design tokens and resets only
components/sleeve/          Two-sided insert: Sleeve (flip), shared objects and one folder per theme
hooks/useSleeveIntro.ts     First-visit opening
utils/sleeveIntro.ts        Saved visits, reduced motion and the script that runs before the first paint
utils/storyLayer.ts         Labels for epigraphs, scenes and author’s notes
data/
  albums.ts                 Nine albums and their permanent slugs
  posterQuotes.ts           Quotes from the bottom of the poster
  sleeves/                  Content of each album page
  types.ts                  Album and sleeve types
design/                     Creative direction, motion storyboard and original copy drafts
public/covers/              Album covers, 900 px WebP
public/placeholders/        Our own drawings, used on Quadrophenia Side A
public/images/atmosphere/   Photographs for the album pages; public licensing still needs to be checked before deployment
```

Each entry in `data/albums.ts` links to its content in `data/sleeves/`. Component styles live in CSS Modules next to each component.

## Creative direction

The site is a digital interpretation of physical objects: records that somebody collected, played and kept for years, leaving photographs, notes and memories inside the sleeves.

**Inspiration**

- British music culture of the 1960s and 70s
- Original vinyl sleeves and booklets
- Vintage British music magazines and independent record shops
- Analogue photography
- Handwritten letters and personal diaries
- Old concert tickets and newspaper clippings
- British seaside, rainy streets, railway stations and countryside

**Prefer** editorial design, expressive typography, justified asymmetry and natural textures.

**Avoid**

- Generic AI-generated aesthetics, SaaS-style layouts and generic hero sections
- Excessive rounded cards, gradients and glassmorphism
- Excessive decoration and unnecessary animation
- Artificially sentimental marketing copy

## Design system

The physical poster is the foundation of the design system. Each album has its own theme, and all pages belong to one collection.

| Token | Value |
|---|---|
| Paper | `#F2EDE3` |
| Ink | `#24221E` |
| Secondary text | `#6D685F` |
| Divider | `#B5ADA0` |
| Accent | `#8A322B` |

| Typeface | Use |
|---|---|
| Cormorant Garamond | Headings, album titles, literary quotes |
| DM Sans | Metadata, navigation, functional text |
| Courier Prime | Optional typewritten notes |
| Patrick Hand | Personal annotations, sparingly |

## Homepage: The Record Collection

The homepage is a digital version of the physical poster, not a record shop:

- The title, "A Musical Archive", and the credit to *The Cadence of Part-Time Poets* by motswolo
- Nine square covers, each with artist, year, title and chapters; the whole cover links to its album page
- The three literary quotes from the bottom of the poster

It is one column on phones and 3 × 3 from 640 px, where it takes the poster's proportions. See [design/creative-direction.md](./design/creative-direction.md).

### Poster quotes

> "And I... Well, I sort of missed having a poet for a boyfriend."
> "I'm far from a poet."
> "Part-time then."

> "Oh Moony," Sirius sighed, "you're the whole bloody sky."

> "What sort of blue?"
> "A very specific kind."

## Album collection

Listed in poster order. Routes are permanent once written to NFC tags.

| Artist | Album | Year | Chapters | Route |
|---|---|---|---|---|
| David Bowie | Hunky Dory | 1971 | 62, 82 | `/records/hunky-dory` |
| David Bowie | Diamond Dogs | 1974 | 10, 31, 38 | `/records/diamond-dogs` |
| David Bowie | "Heroes" | 1977 | 73, 78, 85 | `/records/heroes` |
| Queen | A Night at the Opera | 1975 | 17, 18, 23, 42, 54 | `/records/a-night-at-the-opera` |
| The Beatles | Abbey Road | 1969 | 15, 24, 67, 72, 99 | `/records/abbey-road` |
| Queen | A Day at the Races | 1976 | 44, 45, 49, 51, 64 | `/records/a-day-at-the-races` |
| The Who | Who's Next | 1971 | 12, 39, 84, 96 | `/records/whos-next` |
| Bob Dylan | The Freewheelin' Bob Dylan | 1963 | 2, 91 | `/records/the-freewheelin-bob-dylan` |
| The Who | Quadrophenia | 1973 | 1, 53, 82 | `/records/quadrophenia` |

The routes above are the ones to write to tags.

## Album pages: The Inner Sleeve

Each album page is an interactive record insert with two sides.

### Opening

On the first visit, in roughly 1–1.5 seconds:

1. The original cover appears.
2. The paper insert slides out of the sleeve.
3. The sleeve moves aside.
4. Side A is revealed.

### Side A: The Music

Styled after the original vinyl release:

- Title, artist, year, label and, where relevant, original catalogue number
- Album artwork and archival photographs
- Tracklist grouped by the original vinyl sides (Quadrophenia is a double album with four)
- Brief history and interesting facts
- Spotify and Apple Music links

### Side B: The Story

More personal, as if the owner used the back of the insert to keep memories:

- Verified quotes, chapter references and direct AO3 chapter links
- Context of the musical references
- Connections between songs, scenes and characters
- Atmospheric photography, handwritten annotations, personal notes and visual fragments

### Turning the insert

The insert physically turns over; it should never read as ordinary tabs.

- CSS 3D perspective and `rotateY` through 180 degrees, about 800 ms
- Realistic changing shadows
- Visible, accessible flip control
- Optional swipe on mobile
- Optional paper rustle, off by default
- `prefers-reduced-motion` support

On mobile, long content flows naturally. Readability matters more than imitating the insert's exact dimensions.

## Album identities

These are visual directions, not verified interpretations of scenes in the story.

| Album | Direction |
|---|---|
| Hunky Dory | Warm paper, soft photography, poetry, elegant typography |
| Diamond Dogs | Theatrical, rebellious, music magazine cutouts, distressed textures |
| "Heroes" | Black and white, high contrast, restrained typography, negative space |
| A Night at the Opera | Cream paper, theatrical composition, subtle ornaments, classical elegance |
| Abbey Road | Documentary photography, everyday British life, understated design |
| A Day at the Races | Dark paper, gold accents, dramatic classical typography |
| Who's Next | Industrial photography, raw typography, British rock energy |
| The Freewheelin' Bob Dylan | Typewritten notes, newspaper layouts, poetry, letters, folk aesthetics |
| Quadrophenia | Black-and-white documentary photography, seaside, mod culture, rain, cinematic compositions, the original photographic booklet |

## Easter eggs

Each album page may hide one small, optional secret that belongs naturally to the composition: a folded letter, a photograph with a note on the back, a railway or concert ticket, a hidden quote, a record shop receipt, a newspaper clipping, a contact sheet or a diary fragment.

For example, the corner of a folded note shows from under a photograph. Tapping it unfolds the note and reveals extra content.

## NFC

- Each tag stores the permanent URL of one album.
- Visitors may land on an album page directly, so every page stands alone and links back to the full collection.
- URLs must stay stable after deployment. Write tags only once the production domain and routes are final.

## Content rules

- **Never invent** quotes, events, character connections or musical references.
- Literary content is checked against the EPUB of the story. `data/sleeves/` holds the current text. Mark missing information explicitly.
- Keep epigraphs and scenes separate: an epigraph does not mean the record plays in the chapter.
- Side B notes describe scenes and are not quotes. Check every quote against the text.
- The drafts in `design/copy/` record the original kit text and an earlier check.
- The site is public. Use legally available archival assets or clearly marked placeholders.

## Technical direction

- Next.js App Router, React and TypeScript
- Static generation, with no backend, authentication, database or CMS in the initial version
- CSS Modules or SCSS, theme-based styling, CSS animation where possible
- Reusable components, with structured album data separated from presentation
- Mobile-first, with priority on accessibility, performance, maintainability and fast mobile loading
- Possible deployment: Vercel

## Working approach

This is a collaborative creative project. Work in small iterations, present design decisions and prototypes for review, and discuss major visual or architectural changes before making them.
