import { abbeyRoadSleeve } from "@/data/sleeves/abbey-road";
import { dayAtTheRacesSleeve } from "@/data/sleeves/day-at-the-races";
import { diamondDogsSleeve } from "@/data/sleeves/diamond-dogs";
import { freewheelinSleeve } from "@/data/sleeves/freewheelin";
import { heroesSleeve } from "@/data/sleeves/heroes";
import { hunkyDorySleeve } from "@/data/sleeves/hunky-dory";
import { nightAtTheOperaSleeve } from "@/data/sleeves/night-at-the-opera";
import { quadropheniaSleeve } from "@/data/sleeves/quadrophenia";
import { whosNextSleeve } from "@/data/sleeves/whos-next";
import type { Album } from "@/data/types";

export const albums: Album[] = [
  { number: "08", artist: "David Bowie", title: "Hunky Dory", year: 1971, chapters: [62, 82], slug: "hunky-dory", cover: "/covers/08.webp", sleeve: hunkyDorySleeve },
  { number: "03", artist: "David Bowie", title: "Diamond Dogs", year: 1974, chapters: [10, 31, 38], slug: "diamond-dogs", cover: "/covers/03.webp", sleeve: diamondDogsSleeve },
  { number: "02", artist: "David Bowie", title: "“Heroes”", year: 1977, chapters: [73, 78, 85], slug: "heroes", cover: "/covers/02.webp", sleeve: heroesSleeve },
  { number: "04", artist: "Queen", title: "A Night at the Opera", year: 1975, chapters: [17, 18, 23, 42, 54], slug: "a-night-at-the-opera", cover: "/covers/04.webp", sleeve: nightAtTheOperaSleeve },
  { number: "07", artist: "The Beatles", title: "Abbey Road", year: 1969, chapters: [15, 24, 67, 72, 99], slug: "abbey-road", cover: "/covers/07.webp", sleeve: abbeyRoadSleeve },
  { number: "01", artist: "Queen", title: "A Day at the Races", year: 1976, chapters: [44, 45, 49, 51, 64], slug: "a-day-at-the-races", cover: "/covers/01.webp", sleeve: dayAtTheRacesSleeve },
  { number: "09", artist: "The Who", title: "Who’s Next", year: 1971, chapters: [12, 39, 84, 96], slug: "whos-next", cover: "/covers/09.webp", sleeve: whosNextSleeve },
  { number: "06", artist: "Bob Dylan", title: "The Freewheelin’ Bob Dylan", year: 1963, chapters: [2, 91], slug: "the-freewheelin-bob-dylan", cover: "/covers/06.webp", sleeve: freewheelinSleeve },
  { number: "05", artist: "The Who", title: "Quadrophenia", year: 1973, chapters: [1, 53, 82], slug: "quadrophenia", cover: "/covers/05.webp", sleeve: quadropheniaSleeve },
];

/** Finds an album by its permanent URL segment. */
export function findAlbum(slug: string): Album | undefined {
  return albums.find((album) => album.slug === slug);
}

/** Returns the permanent path of an album page. */
export function getAlbumPath(slug: string): string {
  return `/records/${slug}`;
}
