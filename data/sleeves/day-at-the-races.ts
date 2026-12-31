import type { SleeveContent } from "@/data/types";

export const dayAtTheRacesSleeve: SleeveContent = {
  theme: "day-at-the-races",
  tagline: "All the things we cannot say quietly.",
  label: "EMI Records",
  catalogueNumber: "EMTC 104",
  audioFormat: "Stereo",
  releasedOn: "10 December 1976",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Tie Your Mother Down" },
            { title: "You Take My Breath Away" },
            { title: "Long Away" },
            { title: "The Millionaire Waltz" },
            { title: "You and I" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "Somebody to Love" },
            { title: "White Man" },
            { title: "Good Old-Fashioned Lover Boy" },
            { title: "Drowse" },
            { title: "Teo Torriatte (Let Us Cling Together)" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Following A Night at the Opera, Queen returned with another ambitious collection of songs. A Day at the Races combines elaborate harmonies, gospel influences, hard rock and deeply personal ballads.",
      "It is a record that moves effortlessly between confidence, longing and vulnerability.",
      "EMI issued it in Britain on 10 December 1976. Like its predecessor, the album was named after a Marx Brothers film. On Somebody to Love, Queen layered their voices to create the sound of a gospel choir.",
    ],
    source: {
      label: "Wikipedia, A Day at the Races",
      url: "https://en.wikipedia.org/wiki/A_Day_at_the_Races_(Queen_album)",
    },
  },
  credits: [
    { role: "Voice, piano", name: "Freddie Mercury" },
    { role: "Guitar, voice", name: "Brian May" },
    { role: "Drums, voice", name: "Roger Taylor" },
    { role: "Bass, voice", name: "John Deacon" },
    { role: "Producer", name: "Queen" },
    { role: "Engineer", name: "Mike Stone" },
  ],
  photographs: {
    opening: {
      src: "/images/atmosphere/a-day-at-the-races/friends-bench-brooms.webp",
      width: 1024,
      height: 693,
      alt: "Four people sitting on a bench holding brooms and buckets",
    },
  },
  listeningLinks: [
    {
      label: "Spotify",
      url: "https://open.spotify.com/album/0lmQ6rAGcChLjGXM52Qu3i",
    },
    {
      label: "Apple Music",
      url: "https://music.apple.com/us/album/a-day-at-the-races-deluxe-edition/6781024048",
    },
    {
      label: "Queen",
      url: "https://www.queenonline.com/news/a-day-at-the-races48-years-on",
    },
  ],
  sleeveFact:
    "On Somebody to Love, Mercury, May and Taylor multi-tracked their voices to suggest a gospel choir.",
  storyHeading: "To love and to be loved.",
  storyIntro:
    "A record about wanting, waiting and finding the courage to express what you feel. Sometimes playful, sometimes painfully sincere. Its quieter moments are just as important as its grandest declarations.",
  storyReferences: [
    {
      sourceId: "S049",
      chapter: 44,
      chapterTitle: "Christmas, 1976",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/84304276",
      layer: "in_scene",
      sceneNote: "A new Queen record is brought as a gift.",
    },
    {
      sourceId: "S024",
      chapter: 45,
      chapterTitle: "Tempo Rubato",
      track: "Teo Torriatte (Let Us Cling Together)",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/84552823",
      layer: "in_scene",
      sceneNote: "The last song on the album accompanies a bittersweet dance.",
    },
    {
      sourceId: "S026",
      chapter: 49,
      chapterTitle: "Well Fitted in Arts, Glorious in Arms",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/85667371",
      layer: "in_scene",
      sceneNote: "The record is offered as something long wanted to share.",
    },
    {
      sourceId: "E051",
      chapter: 51,
      chapterTitle: "Make an Abortion of It",
      track: "Good Old-Fashioned Lover Boy",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/86361244",
      layer: "epigraph",
      sceneNote:
        "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
    {
      sourceId: "S029",
      chapter: 64,
      chapterTitle: "Crescendo",
      track: "Tie Your Mother Down; Somebody to Love",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/89588641",
      layer: "in_scene",
      sceneNote:
        "The two sides of the album accompany a central turning point.",
    },
  ],
};
