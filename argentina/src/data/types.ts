import type { Animal as BaseAnimal, Difficulty } from "../../../src/types";

export type ZoneId = "iguazu" | "buenos-aires" | "patagonia";
export type Kind = "pelo" | "pluma" | "escama";
/** 1 fits in a hand, 2 like a cat, 3 like a big dog, 4 bigger than that. */
export type SizeClass = 1 | 2 | 3 | 4;
export type Colour = "negro" | "blanco" | "gris" | "marron" | "rojizo" | "amarillo" | "verde" | "azul" | "rosa" | "manchas";

/** Same shape as a Namibia animal, plus what the album, identifier and games need. */
export type Animal = BaseAnimal & {
  commonNameEn: string;
  scientificName: string;
  description: string;
  distinguish: string;
  /** Look-alikes with no card of their own: every trait in `text` belongs to `name`, not to this animal. */
  others: { name: string; text: string }[];
  spottingTips: string;
  category: string;
  /** Sticker number in the album. */
  num: number;
  /** Album page the sticker belongs to. */
  home: ZoneId;
  zones: ZoneId[];
  difficulty: Difficulty;
  see: number;
  march: string;
  /** Representative adult weight, for "¿Quién pesa más?"; absent when no source gave one. */
  kg?: number;
  /** Rough real width of what the illustration shows, for the scale drawing. */
  imgCm: number;
  kind: Kind;
  sizeClass: SizeClass;
  colours: Colour[];
};

/** What lessons, silhouettes and the guide need, be it an animal or a landmark. */
export type Card = Pick<Animal, "id" | "commonName" | "home" | "num" | "see" | "distinguish" | "funFacts" | "sizeClass"> & {
  kind: Kind | "lugar";
  difficulty?: Difficulty;
  /** Extra words the search should match. */
  also: string;
};

export type Place = {
  id: string;
  name: string;
  barrio: string;
  year: string;
  author: string;
  description: string;
  /** One detail to look for on site. */
  look: string;
  facts: string[];
  measure: string;
  visit: string;
  when: string;
  lat: number;
  lon: number;
};

export type Zone = {
  id: ZoneId;
  name: string;
  short: string;
  dates: string;
  blurb: string;
  climate: string;
  /** Clickable area on the map, in % of the image. */
  polygon: [number, number][];
  /** Route pin on the map, in %. */
  pin: [number, number];
};
