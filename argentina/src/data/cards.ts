import type { Card } from "./types";
import { animals } from "./animals";
import { places } from "./places";

export const animalCards: Card[] = animals.map((a) => ({ ...a, also: `${a.commonNameEn} ${a.scientificName}` }));
export const placeCards: Card[] = places.map((p, i) => ({
  id: p.id, commonName: p.name, home: "buenos-aires", num: animals.length + 1 + i, see: 6, distinguish: p.look, funFacts: p.facts, sizeClass: 4, kind: "lugar", also: `${p.barrio} ${p.author}`,
}));
/** Everything in the guide: 39 animals and the landmarks of Buenos Aires. */
export const cards: Card[] = [...animalCards, ...placeCards];
export const cardById: Record<string, Card> = Object.fromEntries(cards.map((c) => [c.id, c]));
/** Interiors and streets have no outline worth guessing. */
export const outlines = cards.filter((c) => c.id !== "ateneo-grand-splendid" && c.id !== "caminito");
