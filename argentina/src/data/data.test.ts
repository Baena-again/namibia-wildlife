import { describe, expect, it } from "vitest";
import { daysBetween } from "../lib/engine";
import { animals, animalById } from "./animals";
import { cards } from "./cards";
import { places } from "./places";
import { art } from "./art";
import { confusables } from "./confusables";
import { days, TRIP_END, TRIP_START } from "./itinerary";
import { pills } from "./pills";
import { advice, bingo, dictionary, packing, planB } from "./trip";
import { videos } from "./videos";
import { zones, zoneById } from "./zones";

const unique = (l: unknown[]) => new Set(l).size === l.length;

describe("álbum", () => {
  it("has 39 stickers numbered in order, each with its own picture", () => {
    expect(animals.map((a) => a.num)).toEqual(Array.from({ length: 39 }, (_, i) => i + 1));
    expect(Object.keys(art).sort()).toEqual(cards.map((c) => c.id).sort());
    expect(unique(animals.map((a) => a.commonName))).toBe(true);
  });
  it("every card is complete", () => {
    for (const a of animals) {
      for (const f of ["commonNameEn", "scientificName", "description", "distinguish", "spottingTips"] as const) expect(a[f], `${a.id}.${f}`).toBeTruthy();
      expect(a.funFacts.length, a.id).toBeGreaterThanOrEqual(2);
      expect(a.whereToSee.length, a.id).toBeGreaterThan(0);
      expect(a.size?.measure && a.size.compare, a.id).toBeTruthy();
      expect(a.zones, a.id).toContain(a.home);
      expect(a.imgCm).toBeGreaterThan(0);
    }
  });
  it("keeps look-alikes apart from the animal itself", () => {
    for (const a of animals) {
      expect(a.others.length, a.id).toBeLessThanOrEqual(3);
      expect(unique(a.others.map((o) => o.name)), a.id).toBe(true);
      for (const o of a.others) {
        expect(o.name.trim(), a.id).toBeTruthy();
        expect(o.text, `${a.id}: ${o.name}`).toMatch(/^[A-ZÁÉÍÓÚÑ].*\.$/);
        expect(animals.map((x) => x.commonName), `${a.id}: ${o.name} has a card`).not.toContain(o.name);
        expect(a.distinguish, `${a.id} talks about ${o.name}`).not.toContain(o.name);
      }
    }
  });
  it("never sends anyone to the closed walkway", () => {
    for (const a of animals) expect(`${a.spottingTips} ${a.whereToSee}`).not.toMatch(/Garganta/);
    for (const p of pills) expect(p.where).not.toMatch(/Garganta/);
  });
  it("look-alikes exist", () => {
    for (const c of confusables) { expect(animalById[c.a], c.a).toBeDefined(); expect(animalById[c.b], c.b).toBeDefined(); expect(c.a).not.toBe(c.b); }
  });
});

describe("lugares", () => {
  it("twelve complete landmarks, all inside the city", () => {
    expect(places).toHaveLength(12);
    for (const p of places) {
      for (const k of ["name", "barrio", "year", "author", "description", "look", "measure", "visit", "when"] as const) expect(p[k], `${p.id}.${k}`).toBeTruthy();
      expect(p.facts.length, p.id).toBeGreaterThanOrEqual(2);
      expect(p.lat).toBeGreaterThan(-34.71); expect(p.lat).toBeLessThan(-34.52);
      expect(p.lon).toBeGreaterThan(-58.54); expect(p.lon).toBeLessThan(-58.33);
    }
  });
  it("every landmark is planned on exactly one day", () => {
    expect(days.flatMap((d) => d.placeIds ?? []).sort()).toEqual(places.map((p) => p.id).sort());
  });
});

describe("viaje", () => {
  it("covers every date with no gaps", () => {
    expect(days[0].id).toBe(TRIP_START);
    expect(days[days.length - 1].id).toBe(TRIP_END);
    days.forEach((d, i) => { expect(d.dayNumber).toBe(i + 1); if (i) expect(daysBetween(days[i - 1].id, d.id)).toBe(1); });
  });
  it("labels match the real calendar", () => {
    for (const d of days) expect(d.label).toBe(new Date(`${d.id}T12:00:00Z`).toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).replace(",", ""));
  });
  it("suggests only animals found on that stage", () => {
    for (const d of days) for (const id of d.animalIds) { expect(animalById[id], id).toBeDefined(); expect(animalById[id].zones, `${d.id} ${id}`).toContain(d.zone); }
  });
  it("holds no booking codes", () => {
    const text = JSON.stringify({ days, advice });
    expect(text).not.toMatch(/localizador|\bPIN\b/);
    // Six mixed letters and digits look like a reference; AA9999 is a flight number.
    const codes = (text.match(/\b[A-Z0-9]{6}\b/g) ?? []).filter((c) => /\d/.test(c) && /[A-Z]/.test(c) && !/^[A-Z]{2}\d{4}$/.test(c));
    expect(codes).toEqual([]);
  });
});

describe("contenido", () => {
  it("has pills for every stage, each with a fair question", () => {
    for (const z of zones) expect(pills.filter((p) => p.zone === z.id).length).toBeGreaterThanOrEqual(6);
    expect(unique(pills.map((p) => p.id))).toBe(true);
    for (const p of pills) { expect(p.quiz.options).toHaveLength(3); expect(unique(p.quiz.options)).toBe(true); expect(p.quiz.options[p.quiz.answer], p.id).toBeTruthy(); }
  });
  it("videos are short, unique and well linked", () => {
    expect(unique(videos.map((v) => v.id))).toBe(true);
    for (const v of videos) { expect(v.id).toMatch(/^[\w-]{11}$/); expect(v.seconds).toBeLessThanOrEqual(300); expect(zoneById[v.zone]).toBeDefined(); for (const id of v.animalIds) expect(animalById[id]).toBeDefined(); }
  });
  it("bingo cards are 3×3, and lists have no duplicates", () => {
    for (const z of zones) { expect(bingo[z.id]).toHaveLength(9); expect(unique(bingo[z.id])).toBe(true); expect(planB[z.id].length).toBe(4); }
    expect(unique(dictionary.map((d) => d.word))).toBe(true);
    expect(unique(packing.flatMap((g) => g.items.map((i) => g.title + i)))).toBe(true);
  });
  it("map areas stay inside the picture", () => {
    for (const z of zones) for (const [x, y] of [...z.polygon, z.pin]) { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(100); expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(100); }
  });
});
