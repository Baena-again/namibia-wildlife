import { describe, expect, it } from "vitest";
import type { Exercise, Lesson, World } from "../data/aventura/types";
import { advance, asPlates, build, current, doneKey, exam, freeze, isDone, isOpen, isReady, isRight, mark, missKey, mix, mustSee, needed, owes, passed, practice, reward, skip, start, thaw, worldDone, type Best } from "./aventura";
import { EMPTY, exportJson, importJson, merge } from "./store";

const vf = (q: string): Exercise => ({ t: "vf", q, answer: true, why: "" });
const lesson = (id: string, n = 6): Lesson => ({ id, kind: "leccion", title: id, goal: "", cards: [`c-${id}`], steps: [{ t: "leer", title: id, text: "" }, ...Array.from({ length: n }, (_, i) => vf(`${id}${i}`))] });
const world = (num: number): World => ({ id: `w${num}`, num, name: "", text: "", zone: "iguazu", lessons: [lesson(`${num}a`), lesson(`${num}b`), { id: `${num}p`, kind: "practica", title: "", goal: "" }, lesson(`${num}c`), { id: `${num}x`, kind: "examen", title: "", goal: "" }] });
const W = [world(1), world(2)];
const did = (...ids: string[]): Best => Object.fromEntries(ids.map((i) => [doneKey(i), 1]));
const all = (w: World) => did(...w.lessons.map((l) => l.id));

describe("ruta", () => {
  it("opens one lesson at a time", () => {
    expect(current(W, {})?.lesson.id).toBe("1a");
    expect(["1a", "1b", "1p", "2a"].map((i) => isOpen(W, {}, i))).toEqual([true, false, false, false]);
    expect(isOpen(W, did("1a"), "1b")).toBe(true);
    expect(isOpen(W, did("1a"), "1a")).toBe(true);
  });
  it("lets you try the exam of the current world only", () => {
    expect(isOpen(W, {}, "1x")).toBe(true);
    expect(isOpen(W, {}, "2x")).toBe(false);
    expect(isOpen(W, all(W[0]), "2x")).toBe(true);
  });
  it("crosses to the next world and ends", () => {
    expect(current(W, all(W[0]))?.lesson.id).toBe("2a");
    expect(current(W, { ...all(W[0]), ...all(W[1]) })).toBeUndefined();
    expect(current([], {})).toBeUndefined();
  });
});

describe("sesión", () => {
  const l = W[0].lessons[0];
  it("brings a miss back at the end until it is right", () => {
    let s = start(build(W[0], l, {}));
    expect([s.total, s.asked]).toEqual([7, 6]);
    s = advance(s, true, true);
    const first = s.queue[0].key;
    s = advance(s, false, true);
    expect(s.solved).toBe(1);
    expect(s.queue.slice(-1)[0]).toMatchObject({ key: first, again: true });
    while (s.queue.length > 1) s = advance(s, true, true);
    s = advance(s, false, true);
    expect(s.queue).toHaveLength(1);
    s = advance(s, true, true);
    expect(s).toMatchObject({ queue: [], solved: 7, missed: [first] });
    expect(advance(s, true, true)).toBe(s);
    expect(reward(W[0], l, s)).toEqual({ lessons: ["1a"], cards: ["c-1a"] });
  });
  it("drops an exercise whose photo is missing without counting it", () => {
    const s = advance(start(build(W[0], l, {})), true, true);
    expect(skip(s)).toMatchObject({ total: 6, asked: 5, missed: [], solved: 1 });
    const pic = { id: "x", as: "foto" as const, n: 2 };
    const q = (text: string, p: object = pic): Exercise => ({ ...vf(text), pic: p }) as Exercise;
    expect(mustSee(q("Este pato es un macho."))).toBe(true);
    expect(mustSee(q("¿Quién incuba?"))).toBe(false);
    expect(mustSee(q("Este pato es un macho.", { id: "x", as: "foto" }))).toBe(false);
  });
  it("remembers what is owed until it is answered at the first try", () => {
    const k = missKey("1a", 1);
    const b: Best = {};
    expect(mark(b, k, true)).toBeUndefined();
    b[k] = mark(b, k, false)!;
    expect(owes(b, k)).toBe(true);
    expect(mark(b, k, false)).toBeUndefined();
    b[k] = mark(b, k, true)!;
    expect(owes(b, k)).toBe(false);
    b[k] = mark(b, k, false)!;
    expect(b[k]).toBe(3);
  });
});

describe("a medias", () => {
  const l = W[0].lessons[0];
  let s = start(build(W[0], l, {}));
  const bad = s.queue[1];
  s = advance(advance(s, true, true), false, true);
  const kept = JSON.parse(JSON.stringify(freeze("1a", s, [bad])));
  it("comes back exactly where it was", () => {
    expect(thaw(kept, "1a", W)).toEqual({ ses: s, slips: [bad] });
  });
  it("starts again if it is another lesson, damaged or out of date", () => {
    expect(thaw(kept, "1b", W)).toBeUndefined();
    expect(thaw(kept, "1a", [W[1]])).toBeUndefined();
    for (const x of [null, 3, "x", {}, { ...kept, queue: [null] }, { ...kept, total: 99 }]) expect(thaw(x, "1a", W)).toBeUndefined();
  });
});

describe("práctica y examen", () => {
  it("practises eight things already seen, missed ones first", () => {
    const best = { ...did("1a", "1b"), [missKey("1b", 3)]: 1, [missKey("1a", 2)]: 3, [missKey("1a", 4)]: 2, [missKey("1c", 1)]: 1 };
    const p = practice(W[0], best);
    expect(p).toHaveLength(8);
    expect(new Set(p.slice(0, 2).map((x) => x.key))).toEqual(new Set([missKey("1b", 3), missKey("1a", 2)]));
    expect(p.some((x) => x.key.includes("1c") || x.step.t === "leer")).toBe(false);
  });
  it("brings back up to three misses owed from earlier worlds", () => {
    const best = { ...all(W[0]), ...did("2a", "2b"), ...Object.fromEntries([1, 2, 3, 4, 5].map((i) => [missKey("1c", i), 1])), [missKey("2a", 1)]: 1 };
    const p = practice(W[1], best, Math.random, [W[0]]);
    expect(p).toHaveLength(8);
    expect(p[0].key).toBe(missKey("2a", 1));
    expect(p.filter((x) => x.key.includes("1c"))).toHaveLength(3);
    const many = { ...best, ...Object.fromEntries(["2a", "2b"].flatMap((l) => [1, 2, 3, 4, 5, 6].map((i) => [missKey(l, i), 1]))) };
    expect(practice(W[1], many, Math.random, [W[0]]).filter((x) => x.key.includes("1c"))).toHaveLength(3);
    expect(practice(W[1], all(W[1]), Math.random, [W[0]]).some((x) => x.key.includes("av-x:1"))).toBe(false);
  });
  it("examines the whole world with twelve different exercises", () => {
    for (let i = 0; i < 20; i++) {
      const x = exam(W[0]);
      expect(new Set(x.map((e) => e.key)).size).toBe(12);
      for (const l of ["1a", "1b", "1c"]) expect(x.filter((e) => e.key.includes(l))).toHaveLength(4);
    }
    expect(exam({ ...W[0], lessons: [lesson("z", 3)] })).toHaveLength(3);
  });
  it("passes with ten, and then the world is done", () => {
    const x = W[0].lessons[4];
    const run = (bad: number) => { let s = start(build(W[0], x, {})); for (let i = 0; i < 12; i++) s = advance(s, i >= bad, false); return s; };
    expect(needed(12)).toBe(10);
    expect(run(3).queue).toEqual([]);
    expect(passed(x, run(3))).toBe(false);
    expect(reward(W[0], x, run(3)).lessons).toEqual([]);
    const r = reward(W[0], x, run(2));
    expect(r.cards).toEqual(["c-1a", "c-1b", "c-1c"]);
    expect(worldDone(did(...r.lessons), W[0])).toBe(true);
  });
});

describe("corrección", () => {
  it("knows right from wrong in every kind", () => {
    const o: Exercise = { t: "orden", q: "", items: ["a", "b", "c"], why: "" };
    const p: Exercise = { t: "parejas", q: "", pairs: [["a", "1"], ["b", "2"], ["c", "3"]] };
    expect(isRight(o, ["a", "b", "c"])).toBe(true);
    expect(isRight(o, ["a", "c", "b"])).toBe(false);
    expect(isReady(o, ["a", "b"])).toBe(false);
    expect(isRight(p, { c: "3", a: "1", b: "2" })).toBe(true);
    expect(isRight(p, { a: "2", b: "1", c: "3" })).toBe(false);
    expect(isReady(p, { a: "1" })).toBe(false);
    expect(isRight(vf(""), false)).toBe(false);
    expect(isReady(vf(""), false)).toBe(true);
    expect(isRight({ t: "elige", q: "", options: ["a", "b", "c"], answer: 0, why: "" }, 0)).toBe(true);
    expect(isRight({ t: "imagen", q: "", ids: ["x", "y"], answer: "y", why: "" }, "x")).toBe(false);
  });
  it("speaks of plates when there are no photos", () => {
    expect(asPlates("¿En cuál de estas fotos sale? Foto real de una.")).toBe("¿En cuál de estas láminas sale? Lámina de una.");
    expect(asPlates("Un fotógrafo")).toBe("Un fotógrafo");
  });
  it("never hands an order over already solved", () => {
    for (let i = 0; i < 50; i++) expect(mix(["a", "b", "c"])).not.toEqual(["a", "b", "c"]);
    expect(mix(["a", "b", "c"], () => 0.999)).toHaveLength(3);
  });
});

describe("dos móviles", () => {
  it("adds the progress of both, and the most recent state of each miss wins", () => {
    const k = missKey("1a", 1);
    const a = { ...EMPTY, best: { ...did("1a", "1b"), [k]: 1, peso: 4 } };
    const b = { ...EMPTY, best: { ...did("1a", "1p"), [k]: 2 } };
    const m = merge(a, b);
    expect(["1a", "1b", "1p", "1c"].map((i) => isDone(m.best, i))).toEqual([true, true, true, false]);
    expect(owes(m.best, k)).toBe(false);
    expect(m.best.peso).toBe(4);
    expect(merge(b, a).best).toEqual(m.best);
  });
  it("travels in the backup, and an old copy without adventure takes nothing away", () => {
    const mine = { ...EMPTY, best: did("1a") };
    expect(importJson(EMPTY, exportJson(mine, "x")).best).toEqual(mine.best);
    expect(importJson(mine, '{"app":"argentina-wildlife","version":1,"best":{"peso":3}}').best).toEqual({ ...mine.best, peso: 3 });
  });
});
