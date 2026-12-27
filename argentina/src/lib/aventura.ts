/** Pure logic of the adventure: what is open, what comes next, and when it counts. No React, no storage. */
import type { Exercise, Lesson, Pic, Step, World } from "../data/aventura/types";
import { shuffle, type Rng } from "./engine";

/**
 * Progress lives in the store's `best`, whose rule for joining two phones is "the higher number stays":
 *   av:<lesson>          1 once finished
 *   av-x:<lesson>:<n>    goes up by one when an exercise is missed and again when it is recovered,
 *                        so odd means "still owed to practice" and the latest state always wins.
 */
export type Best = Record<string, number>;
export const doneKey = (lesson: string) => `av:${lesson}`;
export const missKey = (lesson: string, step: number) => `av-x:${lesson}:${step}`;

export const EXAM = 12, PRACTICE = 8;
/** Ten out of twelve, and the same share if a world has fewer exercises. */
export const needed = (n: number) => Math.ceil((n * 10) / EXAM);

export const isDone = (best: Best, id: string) => (best[doneKey(id)] ?? 0) > 0;
export const owes = (best: Best, key: string) => (best[key] ?? 0) % 2 === 1;
export const worldDone = (best: Best, w: World) => w.lessons.every((l) => isDone(best, l.id));

/** The first thing not finished yet: the one highlighted on the route. Undefined when all is done. */
export function current(worlds: readonly World[], best: Best): { world: World; lesson: Lesson } | undefined {
  for (const world of worlds) {
    const lesson = world.lessons.find((l) => !isDone(best, l.id));
    if (lesson) return { world, lesson };
  }
}

/** Finished ones can be repeated; besides them, only the next one and the exam of the world you are in. */
export function isOpen(worlds: readonly World[], best: Best, id: string): boolean {
  const now = current(worlds, best);
  return isDone(best, id) || now?.lesson.id === id || !!now?.world.lessons.some((l) => l.id === id && l.kind === "examen");
}

/* ---- what a lesson asks ---- */

export type Item = { key: string; step: Step; again?: boolean };

const items = (l: Lesson): Item[] => (l.steps ?? []).map((step, i) => ({ key: missKey(l.id, i), step }));
const asks = (l: Lesson) => items(l).filter((x) => x.step.t !== "leer");

/** Missed exercises first, up to three of them still owed from earlier worlds; then others already seen in this one. */
export function practice(w: World, best: Best, rng: Rng = Math.random, before: readonly World[] = [], n = PRACTICE): Item[] {
  const seen = shuffle(w.lessons.filter((l) => isDone(best, l.id)).flatMap(asks), rng);
  const old = shuffle(before.flatMap((x) => x.lessons.flatMap(asks)).filter((x) => owes(best, x.key)), rng).slice(0, 3);
  const mine = seen.filter((x) => owes(best, x.key)).slice(0, n - old.length);
  return [...mine, ...old, ...seen.filter((x) => !mine.includes(x))].slice(0, n);
}

/** Random, but taking turns among the lessons, so no part of the world is left out. */
export function exam(w: World, rng: Rng = Math.random, n = EXAM): Item[] {
  const piles = shuffle(w.lessons.map((l) => shuffle(asks(l), rng)), rng);
  const out: Item[] = [];
  for (let round = 0; out.length < n && piles.some((p) => p.length > round); round++)
    for (const p of piles) if (p[round] && out.length < n) out.push(p[round]);
  return shuffle(out, rng);
}

export const build = (w: World, l: Lesson, best: Best, before: readonly World[] = [], rng: Rng = Math.random): Item[] =>
  l.kind === "examen" ? exam(w, rng) : l.kind === "practica" ? practice(w, best, rng, before) : items(l);

/* ---- a session: one screen after another ---- */

export type Session = { queue: Item[]; total: number; solved: number; /** Keys missed at the first try. */ missed: string[]; asked: number };
export const start = (queue: Item[]): Session => ({ queue, total: queue.length, solved: 0, missed: [], asked: queue.filter((x) => x.step.t !== "leer").length });

/** Moves on from the first item. A miss goes to the back of the queue, except in an exam. */
export function advance(s: Session, ok: boolean, comesBack: boolean): Session {
  const [now, ...rest] = s.queue;
  if (!now) return s;
  const missed = ok || s.missed.includes(now.key) ? s.missed : [...s.missed, now.key];
  if (!ok && comesBack) return { ...s, missed, queue: [...rest, { ...now, again: true }] };
  return { ...s, missed, queue: rest, solved: s.solved + 1 };
}

/** Drops the exercise on screen as if it had never been there: it cannot be answered without its photo. */
export function skip(s: Session): Session {
  const [now, ...rest] = s.queue;
  return now ? { ...s, queue: rest, total: s.total - 1, asked: s.asked - 1, missed: s.missed.filter((k) => k !== now.key) } : s;
}

/** A female or a young one: the drawing shows something else, so it can never stand in for that photo. */
export const isSpecial = (p: Pic | undefined) => p?.as === "foto" && (p.n ?? 1) > 1;
/** "Este pato…" asks you to look; the rest can be answered from the words alone. */
export const mustSee = (x: Exercise) => "pic" in x && isSpecial(x.pic) && /(^|[\s¿(])est[eao]s?\s/i.test(x.t === "hueco" ? x.text : x.q);

/** A lesson left half way, small enough to keep in the phone: exercises go by key. */
export type Saved = Omit<Session, "queue"> & { id: string; queue: { key: string; again?: boolean }[]; slips: string[] };
export const freeze = (id: string, s: Session, slips: readonly Item[]): Saved => ({ ...s, id, queue: s.queue.map(({ key, again }) => ({ key, again })), slips: slips.map((x) => x.key) });

/** Back to a session, or nothing if it is another lesson, damaged, or its exercises no longer exist. */
export function thaw(raw: unknown, id: string, worlds: readonly World[]): { ses: Session; slips: Item[] } | undefined {
  const v = raw as Saved | null;
  if (typeof v !== "object" || v === null || v.id !== id || !Array.isArray(v.queue) || !Array.isArray(v.missed) || !Array.isArray(v.slips) || ![v.total, v.solved, v.asked].every(Number.isInteger)) return;
  const all = new Map(worlds.flatMap((w) => w.lessons.flatMap(items)).map((x) => [x.key, x]));
  const find = (key: string, again?: boolean) => { const x = all.get(key); return x && (again ? { ...x, again } : x); };
  const queue = v.queue.map((x) => find(x?.key, x?.again)), slips = v.slips.map((k) => find(k));
  if (v.solved + queue.length !== v.total || queue.includes(undefined) || slips.includes(undefined)) return;
  return { ses: { queue: queue as Item[], total: v.total, solved: v.solved, missed: v.missed, asked: v.asked }, slips: slips as Item[] };
}

/** New value for an exercise after its first answer in a session, or undefined if nothing changes. */
export function mark(best: Best, key: string, ok: boolean): number | undefined {
  return owes(best, key) === ok ? (best[key] ?? 0) + 1 : undefined;
}

export const passed = (l: Lesson, s: Session) => l.kind !== "examen" || s.asked - s.missed.length >= needed(s.asked);

/** What to write down at the end. Passing an exam gives the whole world as known. */
export function reward(w: World, l: Lesson, s: Session): { lessons: string[]; cards: string[] } {
  if (!passed(l, s)) return { lessons: [], cards: [] };
  const from = l.kind === "examen" ? w.lessons : [l];
  return { lessons: from.map((x) => x.id), cards: [...new Set(from.flatMap((x) => x.cards ?? []))] };
}

/* ---- one exercise ---- */

/** Index, picture id, true/false, items in order, or right side chosen for each left one. */
export type Answer = number | string | boolean | string[] | Record<string, string>;

export function isRight(x: Exercise, a: Answer): boolean {
  if (x.t === "orden") return Array.isArray(a) && a.length === x.items.length && x.items.every((v, i) => a[i] === v);
  if (x.t === "parejas") return typeof a === "object" && !Array.isArray(a) && x.pairs.every(([l, r]) => a[l] === r);
  return a === x.answer;
}

export function isReady(x: Exercise, a: Answer | undefined): boolean {
  if (a === undefined) return false;
  if (x.t === "orden") return (a as string[]).length === x.items.length;
  if (x.t === "parejas") return Object.keys(a).length === x.pairs.length;
  return true;
}

/** Shuffled, but never handed over already solved. */
export function mix(list: readonly string[], rng: Rng = Math.random): string[] {
  const out = shuffle(list, rng);
  return list.length > 1 && out.every((v, i) => v === list[i]) ? [...out.slice(1), out[0]] : out;
}

/** The question when its photos could not load and drawings took their place. Both words are feminine, so the rest agrees. */
export const asPlates = (text: string) =>
  text.replace(/\b(f)oto(?:graf[ií]a)?(s?)(?: real(?:es)?)?(?![a-záéíóúñ])/gi, (_, f: string, many: string) => `${f === "F" ? "L" : "l"}ámina${many}`);
