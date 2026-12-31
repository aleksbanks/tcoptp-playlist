import type { SleeveContent } from "@/data/types";

export const nightAtTheOperaSleeve: SleeveContent = {
  theme: "night-at-the-opera",
  tagline: "Nothing ordinary about it.",
  label: "EMI Records",
  catalogueNumber: "EMTC 103",
  audioFormat: "Stereo",
  releasedOn: "21 November 1975",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Death on Two Legs" },
            { title: "Lazing on a Sunday Afternoon" },
            { title: "I’m in Love with My Car" },
            { title: "You’re My Best Friend" },
            { title: "’39" },
            { title: "Sweet Lady" },
            { title: "Seaside Rendezvous" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "The Prophet’s Song" },
            { title: "Love of My Life" },
            { title: "Good Company" },
            { title: "Bohemian Rhapsody" },
            { title: "God Save the Queen" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "A Night at the Opera is Queen at their most ambitious. Heavy rock sits alongside music hall, delicate acoustic arrangements, theatrical harmonies and elaborate studio experimentation.",
      "The album is extravagant without losing its sense of humour, and sentimental without losing its edge.",
      "EMI issued it in Britain on 21 November 1975. It takes its name from the 1935 Marx Brothers film. The elaborate vocal arrangements became one of the defining characteristics of Queen’s sound.",
    ],
    source: {
      label: "Wikipedia, A Night at the Opera",
      url: "https://en.wikipedia.org/wiki/A_Night_at_the_Opera_(Queen_album)",
    },
  },
  credits: [
    { role: "Voice, piano", name: "Freddie Mercury" },
    { role: "Guitar, voice", name: "Brian May" },
    { role: "Drums, voice", name: "Roger Taylor" },
    { role: "Bass", name: "John Deacon" },
    { role: "Producer", name: "Roy Thomas Baker and Queen" },
    { role: "Engineer", name: "Mike Stone" },
  ],
  photographs: {
    opening: {
      src: "/images/atmosphere/a-night-at-the-opera/brighton-pier-couple.webp",
      width: 1021,
      height: 1024,
      alt: "A couple standing on a seaside pier with ornate iron railings",
    },
  },
  listeningLinks: [
    {
      label: "Spotify",
      url: "https://open.spotify.com/album/6X9k3hSsvQck2OfKYdBbXr",
    },
    {
      label: "Apple Music",
      url: "https://music.apple.com/us/album/a-night-at-the-opera-deluxe-edition/6781024026",
    },
    {
      label: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/A_Night_at_the_Opera_(Queen_album)",
    },
  ],
  sleeveFact: "The album takes its name from the 1935 Marx Brothers film.",
  storyHeading: "The wonderful business of being young.",
  storyIntro:
    "Friendship, affection, ridiculousness and theatrical declarations of feeling. There is room for all of it on this record. Its contrast between humour and tenderness makes it a fitting companion to a story in which ordinary moments can become extraordinary memories.",
  storyReferences: [
    {
      sourceId: "S016",
      chapter: 17,
      chapterTitle: "Christmas, 1975",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/77510426",
      layer: "in_scene",
      sceneNote:
        "The record is put on a rescued turntable and plays until everyone falls asleep.",
    },
    {
      sourceId: "S046",
      chapter: 18,
      chapterTitle: "The B-side",
      track: "The Prophet’s Song; Bohemian Rhapsody",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/77821232",
      layer: "in_scene",
      sceneNote:
        "They listen to a Christmas present on the floor. Both songs play in the room.",
    },
    {
      sourceId: "E023",
      chapter: 23,
      chapterTitle: "Easter, 1976",
      track: "Lazing on a Sunday Afternoon",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/79233340",
      layer: "epigraph",
      sceneNote:
        "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
    {
      sourceId: "S023",
      chapter: 42,
      chapterTitle: "Winter Aches",
      track: "You’re My Best Friend",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/83618476",
      layer: "in_scene",
      sceneNote: "The song is sung along to the record. The author’s note confirms the song; the album is not named.",
    },
    {
      sourceId: "E054",
      chapter: 54,
      chapterTitle: "Charity Case",
      track: "You’re My Best Friend",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/87459673",
      layer: "epigraph",
      sceneNote:
        "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
  ],
};
