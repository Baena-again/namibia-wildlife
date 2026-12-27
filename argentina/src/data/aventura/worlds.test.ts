import { describe, expect, it } from "vitest";
import { cardById, outlines } from "../cards";
import { animalById } from "../animals";
import { pills } from "../pills";
import { photos } from "../photos";
import type { World } from "./types";

const mods = import.meta.glob<{ default: World }>("./mundo-*.ts", { eager: true });
const pillIds = new Set(pills.map((p) => p.id));

describe.each(Object.entries(mods))("%s", (_, m) => {
  const w = m.default;
  it("has a sound shape", () => {
    expect(w.lessons.length).toBeGreaterThanOrEqual(7);
    expect(w.lessons[w.lessons.length - 1].kind).toBe("examen");
    expect(w.lessons.filter((l) => l.kind === "practica").length).toBeGreaterThanOrEqual(1);
    expect(new Set(w.lessons.map((l) => l.id)).size).toBe(w.lessons.length);
  });
  it.each(w.lessons.map((l) => [l.id, l] as const))("%s", (_id, l) => {
    l.cards?.forEach((c) => expect(cardById[c], c).toBeTruthy());
    l.pills?.forEach((p) => expect(pillIds.has(p), p).toBe(true));
    if (l.kind === "practica" || l.kind === "examen") return expect(l.steps).toBeUndefined();
    const st = l.steps!;
    expect(st.length).toBeGreaterThanOrEqual(7);
    expect(st.length).toBeLessThanOrEqual(12);
    expect(st[0].t).toBe("leer");
    expect(st[st.length - 1].t).not.toBe("leer");
    expect(new Set(st.filter((x) => x.t !== "leer").map((x) => x.t)).size).toBeGreaterThanOrEqual(3);
    for (const x of st) {
      const pic = "pic" in x ? x.pic : undefined;
      if (pic) { if (pic.n) { expect(pic.as).toBe("foto"); expect(photos[pic.id]?.some((f) => f.n === pic.n), `${pic.id}-${pic.n}`).toBe(true); } expect(cardById[pic.id], pic.id).toBeTruthy(); if (pic.as === "foto") expect(animalById[pic.id], pic.id).toBeTruthy(); if (pic.as === "silueta") expect(outlines.some((o) => o.id === pic.id), pic.id).toBe(true); }
      if (x.t === "leer") expect(x.text.split(/\s+/).length, x.title).toBeLessThanOrEqual(60);
      if (x.t === "elige" || x.t === "hueco") { expect(x.options.length).toBeGreaterThanOrEqual(3); expect(x.options.length).toBeLessThanOrEqual(4); expect(x.options[x.answer]).toBeTruthy(); expect(new Set(x.options).size).toBe(x.options.length); }
      if (x.t === "hueco") expect(x.text.split("___").length).toBe(2);
      if (x.t === "imagen") { expect(x.ids).toContain(x.answer); expect(new Set(x.ids).size).toBe(x.ids.length); expect(x.ids.length).toBeGreaterThanOrEqual(2); expect(x.ids.length).toBeLessThanOrEqual(4); x.ids.forEach((i) => { expect(cardById[i], i).toBeTruthy(); if (x.as === "foto") expect(animalById[i], i).toBeTruthy(); }); }
      if (x.t === "parejas") { expect(x.pairs.length).toBeGreaterThanOrEqual(3); expect(x.pairs.length).toBeLessThanOrEqual(4); expect(new Set(x.pairs.flat()).size).toBe(x.pairs.length * 2); }
      if (x.t === "orden") { expect(x.items.length).toBeGreaterThanOrEqual(3); expect(x.items.length).toBeLessThanOrEqual(4); }
    }
  });
});

it("the whole adventure teaches every card and every pill", () => {
  if (Object.keys(mods).length < 5) return;
  const ls = Object.values(mods).flatMap((m) => m.default.lessons);
  expect(Object.keys(cardById).filter((c) => !ls.some((l) => l.cards?.includes(c)))).toEqual([]);
  expect([...pillIds].filter((p) => !ls.some((l) => l.pills?.includes(p)))).toEqual([]);
  expect(new Set(ls.map((l) => l.id)).size).toBe(ls.length);
});
