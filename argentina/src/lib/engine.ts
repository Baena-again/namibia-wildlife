/** Pure game / album logic. No React, no storage: everything here is unit-tested. */
import type { Animal, Card, Colour, Kind, SizeClass, ZoneId } from "../data/types";

export type Rng = () => number;
/** Correct answers needed before a sticker turns to colour. */
export const LEARNED_AT = 2;
export type Learned = Record<string, number>;

export function shuffle<T>(list: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const isLearned = (l: Learned, id: string) => (l[id] ?? 0) >= LEARNED_AT;

/** Right answers move a sticker towards colour; a miss takes one step back. */
export function score(l: Learned, id: string, ok: boolean, step = 1): Learned {
  const now = l[id] ?? 0;
  return { ...l, [id]: ok ? Math.min(LEARNED_AT + 1, now + step) : Math.max(0, now - 1) };
}

/** `n` answers including the right one; wrong ones come from its own kind first. */
export function options<T extends Pick<Card, "id" | "kind" | "sizeClass">>(target: T, pool: readonly T[], n: number, rng: Rng = Math.random): T[] {
  const rest = shuffle(pool.filter((a) => a.id !== target.id), rng);
  const close = rest.filter((a) => a.kind === target.kind && a.sizeClass === target.sizeClass);
  const kin = rest.filter((a) => a.kind === target.kind && !close.includes(a));
  const others = rest.filter((a) => a.kind !== target.kind);
  return shuffle([target, ...[...close, ...kin, ...others].slice(0, n - 1)], rng);
}

/** The next sticker pack: unlearned animals first, the ones you will really see leading. */
export function nextPack<T extends Pick<Card, "id" | "home" | "see" | "num">>(all: readonly T[], learned: Learned, size = 3): T[] {
  const pending = all.filter((a) => !isLearned(learned, a.id));
  const source = pending.length ? pending : all;
  const ranked = [...source].sort((a, b) => b.see - a.see || a.num - b.num);
  // One from each album page when possible, so every pack feels like the whole trip.
  const pack: T[] = [];
  for (const z of ["iguazu", "buenos-aires", "patagonia"] as ZoneId[]) {
    const hit = ranked.find((a) => a.home === z);
    if (hit && pack.length < size) pack.push(hit);
  }
  for (const a of ranked) if (pack.length < size && !pack.includes(a)) pack.push(a);
  return pack;
}

/** Two animals whose weights are far enough apart to be a fair question. */
export function weightPair(all: readonly Animal[], rng: Rng = Math.random, keep?: Animal): [Animal, Animal] {
  const known = all.filter((x): x is Animal & { kg: number } => x.kg !== undefined);
  const a = known.find((x) => x.id === keep?.id) ?? shuffle(known, rng)[0];
  const fair = known.filter((b) => b.id !== a.id && Math.max(a.kg, b.kg) / Math.min(a.kg, b.kg) >= 1.6);
  const near = [...fair].sort((x, y) => Math.abs(Math.log(x.kg / a.kg)) - Math.abs(Math.log(y.kg / a.kg))).slice(0, 12);
  return [a, shuffle(near, rng)[0]];
}

export type Clues = { zone?: ZoneId; kind?: Kind; size?: SizeClass; colour?: Colour };

/**
 * Field identifier. Place and kind filter; size and colour only re-order,
 * because in bad light a wrong clue must never hide the right animal.
 */
export function identify(all: readonly Animal[], c: Clues): Animal[] {
  const pts = (a: Animal) =>
    (c.size ? 4 - 2 * Math.abs(a.sizeClass - c.size) : 0) + (c.colour && a.colours.includes(c.colour) ? 4 : 0);
  return all
    .filter((a) => (!c.zone || a.zones.includes(c.zone)) && (!c.kind || a.kind === c.kind))
    .sort((a, b) => pts(b) - pts(a) || b.see - a.see || a.num - b.num);
}

/** Points for the daily bet: the harder the animal, the more it pays. */
export const POINTS = { facil: 1, media: 3, dificil: 5 } as const;

/** Picks score only when that animal was marked seen on the day of the bet. */
export function betScore(picks: readonly string[], seenToday: ReadonlySet<string>, all: readonly Animal[]): number {
  return all.reduce((n, a) => n + (picks.includes(a.id) && seenToday.has(a.id) ? POINTS[a.difficulty] : 0), 0);
}

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function search<T extends Pick<Card, "commonName" | "also">>(all: readonly T[], q: string): T[] {
  const words = fold(q).split(/\s+/).filter(Boolean);
  const hits = (text: string) => { const t = fold(text); return words.every((w) => t.includes(w)); };
  const found = all.filter((a) => hits(`${a.commonName} ${a.also}`));
  // A match in the name goes before one in the district, author or Latin name.
  return [...found.filter((a) => hits(a.commonName)), ...found.filter((a) => !hits(a.commonName))];
}

/** Completed lines (rows, columns, diagonals) of a square bingo card. */
export function bingoLines(marks: readonly boolean[]): number[][] {
  const n = Math.sqrt(marks.length);
  const idx = Array.from({ length: n }, (_, i) => i);
  const all = [
    ...idx.map((r) => idx.map((c) => r * n + c)),
    ...idx.map((c) => idx.map((r) => r * n + c)),
    idx.map((i) => i * n + i),
    idx.map((i) => i * n + (n - 1 - i)),
  ];
  return all.filter((line) => line.every((i) => marks[i]));
}

/* ---- dates: plain YYYY-MM-DD strings in the traveller's own local day ---- */

export function localDay(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** Same animal for everyone on a given day, cycling through all of them. */
export function animalOfDay(all: readonly Animal[], day: string): Animal {
  const n = daysBetween("2026-01-01", day);
  return all[(((n * 7) % all.length) + all.length) % all.length];
}
