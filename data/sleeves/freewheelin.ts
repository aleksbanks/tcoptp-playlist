import type { SleeveContent } from "@/data/types";

export const freewheelinSleeve: SleeveContent = {
  theme: "freewheelin",
  tagline: "Words first.",
  label: "Columbia Records",
  catalogueNumber: "CS 8786",
  audioFormat: "Stereo",
  releasedOn: "27 May 1963",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Blowin’ in the Wind" },
            { title: "Girl from the North Country" },
            { title: "Masters of War" },
            { title: "Down the Highway" },
            { title: "Bob Dylan’s Blues" },
            { title: "A Hard Rain’s A-Gonna Fall" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "Don’t Think Twice, It’s All Right" },
            { title: "Bob Dylan’s Dream" },
            { title: "Oxford Town" },
            { title: "Talkin’ World War III Blues" },
            { title: "Corrina, Corrina" },
            { title: "Honey, Just Allow Me One More Chance" },
            { title: "I Shall Be Free" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "On his second studio album, Bob Dylan emerged as one of the most distinctive songwriters of his generation.",
      "With little more than a guitar, harmonica and voice, he moved between political protest, humour, heartbreak and quiet observation. The songs feel conversational, yet their questions reach far beyond the circumstances in which they were written.",
      "Columbia issued it in the United States on 27 May 1963. CBS issued it in Britain in November 1963. Eleven of the thirteen songs are Dylan’s own. The cover photograph shows Dylan walking through Greenwich Village with Suze Rotolo. Don Hunstein took it in February 1963.",
    ],
    source: { label: "Wikipedia, The Freewheelin’ Bob Dylan", url: "https://en.wikipedia.org/wiki/The_Freewheelin%27_Bob_Dylan" },
  },
  credits: [
    { role: "Voice, guitar, harmonica", name: "Bob Dylan" },
    { role: "Producer", name: "John Hammond" },
    { role: "Producer", name: "Tom Wilson" },
    { role: "Liner notes", name: "Nat Hentoff" },
    { role: "Cover photograph", name: "Don Hunstein" },
  ],
  photographs: {
    opening: {
      src: "/images/atmosphere/the-freewheelin-bob-dylan/record-shop-browsing.webp",
      width: 1024,
      height: 679,
      alt: "People browsing vinyl in a record shop aisle",
      caption: "Browsing the racks.",
    },
  },
  listeningLinks: [
    { label: "Spotify", url: "https://open.spotify.com/album/0o1uFxZ1VTviqvNaYkTJek" },
    { label: "Apple Music", url: "https://music.apple.com/us/album/the-freewheelin-bob-dylan/190758914" },
    { label: "Bob Dylan", url: "https://www.bobdylan.com/albums/freewheelin-bob-dylan/" },
  ],
  sleeveFact: "Don Hunstein photographed the cover on Jones Street in February 1963.",
  storyHeading: "For the part-time poets.",
  storyIntro: "There is a particular intimacy in listening to someone who seems to be thinking aloud. Dylan’s songs leave space for silence, uncertainty and the things that remain unfinished. This is the quieter corner of the archive. A place for words, memories and feelings that do not always need an explanation.",
  storyReferences: [
    {
      sourceId: "S001",
      chapter: 2,
      chapterTitle: "A Man’s Word",
      track: "A Hard Rain’s A-Gonna Fall",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/75650756",
      layer: "in_scene",
      sceneNote: "Remus remembers “A Hard Rain’s A-Gonna Fall,” the song connected to his last conversation with Hope in hospital. The album itself is not named in the chapter.",
    },
    {
      sourceId: "S039",
      chapter: 91,
      chapterTitle: "The Flour of Youth",
      track: "A Hard Rain’s A-Gonna Fall",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/103139982",
      layer: "in_scene",
      sceneNote: "Remus buys a battered copy of The Freewheelin’ Bob Dylan and returns to the song connected to Hope. Sirius is there to witness the first step towards healing.",
    },
  ],
  listeningNote: {
    label: "Listening note",
    title: "The same song, years apart",
    lines: [
      "Then: Hope’s hospital room.",
      "Now: Sirius beside him.",
      "Remus presses play.",
    ],
  },
};
