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
