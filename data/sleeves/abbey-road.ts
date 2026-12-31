import type { SleeveContent } from "@/data/types";

export const abbeyRoadSleeve: SleeveContent = {
  theme: "abbey-road",
  tagline: "One last walk together.",
  label: "Apple Records",
  catalogueNumber: "PCS 7088",
  audioFormat: "Stereo",
  releasedOn: "26 September 1969",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Come Together" },
            { title: "Something" },
            { title: "Maxwell’s Silver Hammer" },
            { title: "Oh! Darling" },
            { title: "Octopus’s Garden" },
            { title: "I Want You (She’s So Heavy)" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "Here Comes the Sun" },
            { title: "Because" },
            { title: "You Never Give Me Your Money" },
            { title: "Sun King" },
            { title: "Mean Mr. Mustard" },
            { title: "Polythene Pam" },
            { title: "She Came In Through the Bathroom Window" },
            { title: "Golden Slumbers" },
            { title: "Carry That Weight" },
            { title: "The End" },
            { title: "Her Majesty", note: "Unlisted on the original sleeve" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Abbey Road was the final album the Beatles recorded together as a group, although Let It Be was released later.",
      "From the unmistakable opening of Come Together to the interconnected songs of the second side, the album captures a band whose musical understanding remained remarkable even as their time together was coming to an end.",
      "Apple issued it in Britain on 26 September 1969. Let It Be followed in May 1970. The cover photograph was taken by Iain Macmillan outside EMI Studios on 8 August 1969. Her Majesty appears as a short hidden track at the end of the original album.",
    ],
    source: {
      label: "Wikipedia, Abbey Road",
      url: "https://en.wikipedia.org/wiki/Abbey_Road",
    },
  },
  credits: [
    { role: "Producer", name: "George Martin" },
    { role: "Engineer", name: "Geoff Emerick" },
    { role: "Cover photograph", name: "Iain Macmillan" },
    { role: "Cover design", name: "John Kosh" },
  ],
  listeningLinks: [
    {
      label: "Spotify",
      url: "https://open.spotify.com/album/0ETFjACtuP2ADo6LFhL6HN",
    },
    {
      label: "Apple Music",
      url: "https://music.apple.com/us/album/abbey-road-remastered-2009/6818128121",
    },
    { label: "The Beatles", url: "https://www.thebeatles.com/abbey-road" },
  ],
  sleeveFact:
    "The original front cover carried neither the band’s name nor the album title.",
  storyHeading: "Before we knew it was the last time.",
  storyIntro:
    "Some records become inseparable from the people we listened to them with. Abbey Road carries the warmth of familiar company alongside the knowledge that nothing stays quite the same forever.",
  storyReferences: [
    {
      sourceId: "S015",
      chapter: 15,
      chapterTitle: "Felix Felicis",
      track: "I Want You (She’s So Heavy)",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/77230751",
      layer: "in_scene",
      sceneNote:
        "The record is put on, and the song plays quietly in the room.",
    },
    {
      sourceId: "S048",
      chapter: 24,
      chapterTitle: "Come Together",
      track: "Come Together",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/79595737",
      layer: "in_scene",
      sceneNote: "The song is played and sung. It gives the chapter its title.",
    },
    {
      sourceId: "S030",
      chapter: 67,
      chapterTitle: "City Lights, London Nights",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/90732376",
      layer: "in_scene",
      sceneNote: "They visit the famous zebra crossing and recognise it from the cover.",
    },
    {
      sourceId: "E072",
      chapter: 72,
      chapterTitle: "Eight Days a Week",
      track: "Oh! Darling",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/93505201",
      layer: "epigraph",
      sceneNote:
        "An epigraph. The album is not named in the credit. An unnamed Beatles album plays in the chapter.",
    },
    {
      sourceId: "E099",
      chapter: 99,
      chapterTitle: "Wotcher!",
      track: "You Never Give Me Your Money",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/109268422",
      layer: "epigraph",
      sceneNote:
        "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
  ],
  contactSheetPhotographs: {
    S015: {
      src: "/images/atmosphere/abbey-road/chapter-15-felix-felicis.png",
      width: 1086,
      height: 1448,
      alt: "A record player, leather chair and floor lamp in a dim room",
    },
    S048: {
      src: "/images/atmosphere/abbey-road/chapter-24-come-together.png",
      width: 1024,
      height: 1536,
      alt: "A guitar and amplifier in a crowded lamp-lit room",
    },
    S030: {
      src: "/images/atmosphere/abbey-road/chapter-67-city-lights.png",
      width: 1024,
      height: 1536,
      alt: "A wet London street at dusk with a clock tower in the distance",
    },
    E072: {
      src: "/images/atmosphere/abbey-road/chapter-72-eight-days-a-week.png",
      width: 1086,
      height: 1448,
      alt: "An empty school corridor with lockers and sunlight on the floor",
    },
    E099: {
      src: "/images/atmosphere/abbey-road/chapter-99-wotcher.png",
      width: 1024,
      height: 1536,
      alt: "A cafe window on a wet street, with cups on a table inside",
    },
  },
};
