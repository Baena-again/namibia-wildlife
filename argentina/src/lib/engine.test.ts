import { describe, expect, it } from "vitest";
import { animals, animalById } from "../data/animals";
import { animalCards, cards } from "../data/cards";
import { animalOfDay, betScore, bingoLines, daysBetween, identify, isLearned, localDay, nextPack, options, score, search, shuffle, weightPair, type Learned } from "./engine";

/** Small deterministic generator, so failures can be repeated. */
const seeded = (n: number) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;

describe("aprender", () => {
  it("two right answers colour a sticker, a miss takes one back", () => {
    let l: Learned = {};
    l = score(l, "jaguar", true);
    expect(isLearned(l, "jaguar")).toBe(false);
    l = score(l, "jaguar", true);
    expect(isLearned(l, "jaguar")).toBe(true);
    l = score(score(l, "jaguar", false), "jaguar", false);
    expect(l.jaguar).toBe(0);
    expect(score(l, "jaguar", false).jaguar).toBe(0);
  });

  it("packs reach all 39 animals, never repeating before the album is full", () => {
    let l: Learned = {};
    const got: string[] = [];
    for (let i = 0; i < 13; i++) for (const a of nextPack(animals, l)) { got.push(a.id); l = score(l, a.id, true, 2); }
    expect(new Set(got).size).toBe(animals.length);
    expect(nextPack(animals, l)).toHaveLength(3);
  });

  it("Buenos Aires teaches its landmarks before its birds", () => {
    const pack = nextPack(cards, {});
    expect(pack.find((c) => c.home === "buenos-aires")!.kind).toBe("lugar");
  });

  it("a landmark is always asked among landmarks", () => {
    const p = cards.find((c) => c.kind === "lugar")!;
    expect(options(p, cards, 4).every((c) => c.kind === "lugar")).toBe(true);
  });

  it("the first pack visits the three stages", () => {
    expect(new Set(nextPack(animals, {}).map((a) => a.home)).size).toBe(3);
  });
});

describe("preguntas", () => {
  it("always include the answer once, with no repeats", () => {
    const rng = seeded(7);
    for (const a of animals)
      for (const n of [3, 4]) {
        const o = options(a, animals, n, rng);
        expect(o).toHaveLength(n);
        expect(new Set(o).size).toBe(n);
        expect(o).toContain(a);
      }
  });
  it("weight pairs are never close calls, nor use unknown weights", () => {
    const rng = seeded(11);
    let keep = undefined as (typeof animals)[number] | undefined;
    for (let i = 0; i < 400; i++) {
      const [a, b]: [typeof animals[number], typeof animals[number]] = weightPair(animals, rng, keep);
      expect(a.id).not.toBe(b.id);
      expect(Math.max(a.kg!, b.kg!) / Math.min(a.kg!, b.kg!)).toBeGreaterThanOrEqual(1.6);
      keep = b;
    }
  });
  it("shuffle keeps every element", () => {
    expect(shuffle([1, 2, 3, 4, 5], seeded(3)).sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

describe("¿qué estoy viendo?", () => {
  it("place and kind filter", () => {
    const r = identify(animals, { zone: "patagonia", kind: "pelo" });
    expect(r.map((a) => a.id)).toContain("guanaco");
    expect(r.every((a) => a.zones.includes("patagonia") && a.kind === "pelo")).toBe(true);
  });
  it("size and colour only re-order: a wrong clue never hides an animal", () => {
    const base = identify(animals, { zone: "patagonia", kind: "pluma" });
    const hinted = identify(animals, { zone: "patagonia", kind: "pluma", colour: "rosa", size: 3 });
    expect(hinted).toHaveLength(base.length);
    expect(hinted[0].id).toBe("chilean-flamingo");
  });
  it("every zone and kind the screen offers has at least one answer, reptiles in Patagonia aside", () => {
    for (const zone of ["iguazu", "buenos-aires", "patagonia"] as const)
      for (const kind of ["pelo", "pluma", "escama"] as const)
        if (!(zone === "patagonia" && kind === "escama")) expect(identify(animals, { zone, kind }).length).toBeGreaterThan(0);
  });
});

describe("buscar", () => {
  it("ignores accents and accepts English and Latin", () => {
    expect(search(animalCards, "condor").map((a) => a.id)).toEqual(["andean-condor"]);
    expect(search(animalCards, "CÓNDOR")).toHaveLength(1);
    expect(search(animalCards, "guanicoe")[0].id).toBe("guanaco");
    expect(search(animalCards, "toco toucan")[0].id).toBe("toco-toucan");
    expect(search(animalCards, "")).toHaveLength(animals.length);
    expect(search(cards, "recoleta")[0].id).toBe("cementerio-recoleta");
    expect(search(animalCards, "elefante")).toHaveLength(0);
  });
});

describe("apuesta y bingo", () => {
  it("pays by difficulty and only for animals seen that day", () => {
    const picks = ["guanaco", "puma", "culpeo-fox"];
    expect(betScore(picks, new Set(["guanaco", "puma"]), animals)).toBe(6);
    expect(betScore(picks, new Set(["jaguar"]), animals)).toBe(0);
    expect(animalById.puma.difficulty).toBe("dificil");
  });
  it("finds rows, columns, diagonals and full cards", () => {
    const m = (on: number[]) => Array.from({ length: 9 }, (_, i) => on.includes(i));
    expect(bingoLines(m([]))).toHaveLength(0);
    expect(bingoLines(m([3, 4, 5]))).toEqual([[3, 4, 5]]);
    expect(bingoLines(m([1, 4, 7]))).toHaveLength(1);
    expect(bingoLines(m([0, 4, 8]))).toHaveLength(1);
    expect(bingoLines(m([2, 4, 6]))).toHaveLength(1);
    expect(bingoLines(m([0, 1, 2, 3, 4, 5, 6, 7, 8]))).toHaveLength(8);
  });
});

describe("fechas", () => {
  it("counts days across daylight-saving changes", () => {
    expect(daysBetween("2026-12-26", "2027-03-11")).toBe(75);
    expect(daysBetween("2027-03-27", "2027-03-29")).toBe(2);
    expect(daysBetween("2027-03-12", "2027-03-11")).toBe(-1);
  });
  it("uses the local day, not UTC", () => {
    expect(localDay(new Date(2027, 2, 14, 23, 50))).toBe("2027-03-14");
  });
  it("shows every animal once in 39 days, also before the epoch", () => {
    const ids = Array.from({ length: 39 }, (_, i) => animalOfDay(animals, localDay(new Date(2027, 0, 1 + i))).id);
    expect(new Set(ids).size).toBe(39);
    expect(animalOfDay(animals, "2020-05-05")).toBeDefined();
  });
});
