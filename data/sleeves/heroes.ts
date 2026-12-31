import type { SleeveContent } from "@/data/types";

export const heroesSleeve: SleeveContent = {
  theme: "heroes",
  tagline: "Between love and uncertainty.",
  label: "RCA",
  catalogueNumber: "PL 12522",
  audioFormat: "Stereo",
  releasedOn: "14 October 1977",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Beauty and the Beast" },
            { title: "Joe the Lion" },
            { title: "“Heroes”" },
            { title: "Sons of the Silent Age" },
            { title: "Blackout" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "V-2 Schneider" },
            { title: "Sense of Doubt" },
            { title: "Moss Garden" },
            { title: "Neuköln" },
            { title: "The Secret Life of Arabia" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Recorded in West Berlin, “Heroes” is the second album in what became known as Bowie’s Berlin Trilogy. Working with Brian Eno and Tony Visconti, Bowie combined experimental electronic textures with some of his most emotionally powerful songwriting.",
      "The record moves between human warmth and unfamiliar, sometimes unsettling instrumental landscapes.",
      "It was recorded at Hansa Studio 2 in July and August 1977, close to the Berlin Wall, and is the only album of the trilogy made wholly in Berlin. RCA issued it in Britain on 14 October 1977. Robert Fripp’s guitar on the title track is feedback, not an E-bow.",
    ],
    source: { label: "Wikipedia, “Heroes”", url: "https://en.wikipedia.org/wiki/%22Heroes%22_(album)" },
  },
  credits: [
    { role: "Voice, instruments, producer", name: "David Bowie" },
    { role: "Producer", name: "Tony Visconti" },
    { role: "Treatments, keyboards", name: "Brian Eno" },
    { role: "Guitar on “Heroes”", name: "Robert Fripp" },
    { role: "Guitar", name: "Carlos Alomar" },
    { role: "Bass", name: "George Murray" },
    { role: "Drums", name: "Dennis Davis" },
    { role: "Studio", name: "Hansa, West Berlin" },
  ],
  listeningLinks: [
    { label: "Spotify", url: "https://open.spotify.com/album/4I5zzKYd2SKDgZ9DRf5LVk" },
    { label: "Apple Music", url: "https://music.apple.com/us/album/heroes-2017-remaster/1347894082" },
    { label: "David Bowie archive", url: "https://www.davidbowie.com/heroes" },
  ],
  sleeveFact: "Recorded at Hansa Studio in Berlin, close to the Wall. Robert Fripp played the guitar on the title track.",
  storyHeading: "Even if only for a little while.",
  storyIntro: "Of all the records in this collection, “Heroes” carries a particularly bittersweet possibility: that a moment can be extraordinary without being permanent. Love, distance, uncertainty and the desire to hold on to something good.",
  storyReferences: [
    {
      sourceId: "S033",
      chapter: 73,
      chapterTitle: "On Dating",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/93981694",
      layer: "in_scene",
      sceneNote: "A promotional copy of the new Bowie is given as a gift, and as a way to make contact again.",
    },
    {
      sourceId: "S036",
      chapter: 78,
      chapterTitle: "Champions, Heroes, and Everyone In Between",
      track: "Heroes",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/95826079",
      layer: "in_scene",
      sceneNote: "A live performance is watched on television. The record is not playing in the room.",
    },
    {
      sourceId: "S038",
      chapter: 85,
      chapterTitle: "Moony & Lu",
      track: "Heroes",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/98996670",
      layer: "narrative_refrain",
      sceneNote: "The title song appears in the chapter epigraph and returns throughout the closing scenes.",
    },
  ],
};
