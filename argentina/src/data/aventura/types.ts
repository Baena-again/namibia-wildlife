import type { ZoneId } from "../types";

/** Picture next to a question: the drawing, its silhouette, or a real photo of that card. Photos exist only for animals. */
export type Pic = { id: string; as?: "dibujo" | "silueta" | "foto"; /** Which photo of the card, 1 by default: the only way to show a female or a young one. */ n?: number };

/** Landscape for a reading without a card: the route map or one of the painted scenes. */
export type View = "mapa" | "iguazu" | "buenos-aires" | "patagonia" | "perito-moreno";

export type Step =
  /** Reading card. Short: 60 words at most. */
  | { t: "leer"; title: string; text: string; pic?: Pic; view?: View }
  /** One right answer out of 3 or 4. `answer` is the index in `options`; the screen shuffles them. */
  | { t: "elige"; q: string; options: string[]; answer: number; pic?: Pic; why: string }
  /** Tap the right picture out of 2 to 4 cards. `answer` is one of `ids`. */
  | { t: "imagen"; q: string; ids: string[]; answer: string; as?: Pic["as"]; why: string }
  | { t: "vf"; q: string; answer: boolean; pic?: Pic; why: string }
  /** Join each left item with its right one; 3 or 4 pairs, no repeated text. */
  | { t: "parejas"; q: string; pairs: [string, string][]; why?: string }
  /** `items` in the right order, 3 or 4; the screen shuffles them. */
  | { t: "orden"; q: string; items: string[]; why: string }
  /** Sentence with one gap written as ___ . */
  | { t: "hueco"; text: string; options: string[]; answer: number; pic?: Pic; why: string };

export type Exercise = Exclude<Step, { t: "leer" }>;

export type Lesson = {
  id: string;
  /** "practica" and "examen" have no steps: the app builds them from the exercises of this world (practice puts missed ones first). */
  kind: "leccion" | "historia" | "practica" | "examen";
  title: string;
  /** What you will be able to do, one short line. */
  goal: string;
  /** Cards this lesson teaches: finishing it counts them as recognised. */
  cards?: string[];
  /** History pills this lesson teaches. */
  pills?: string[];
  /** Landscape for its readings without a picture, when it is not the usual one of the stage: "perito-moreno". */
  view?: string;
  steps?: Step[];
};

export type World = { id: string; num: number; name: string; /** One line under the name. */ text: string; zone: ZoneId; lessons: Lesson[] };
