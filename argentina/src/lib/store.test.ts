import { beforeEach, describe, expect, it } from "vitest";
import { clean, EMPTY, exportJson, importJson, load, merge } from "./store";

beforeEach(() => localStorage.clear());

describe("copia de seguridad", () => {
  const full = { ...EMPTY, seen: { puma: { seen: true, seenAt: "2027-03-23T12:00:00.000Z" } }, learned: { puma: 2 }, journal: { "2027-03-23": "Viento" }, packing: { a: true }, bingo: { "iguazu:0": true }, best: { peso: 4 }, notes: { name1: "Ana" } };

  it("survives a round trip", () => {
    expect(importJson(EMPTY, exportJson(full, "2027-03-23T00:00:00Z"))).toEqual(full);
  });
  it("adds two phones together without losing anything", () => {
    const other = { ...EMPTY, seen: { jaguar: { seen: true }, puma: { seen: false } }, best: { peso: 9 }, learned: { puma: 1 }, journal: { "2027-03-23": "otra" }, bingo: { "iguazu:0": false, "iguazu:1": true } };
    const m = merge(full, other);
    expect(m.seen.puma.seen).toBe(true);
    expect(m.seen.jaguar.seen).toBe(true);
    expect(m.best.peso).toBe(9);
    expect(m.learned.puma).toBe(2);
    expect(m.journal["2027-03-23"]).toBe("Viento");
    expect(m.bingo).toEqual({ "iguazu:0": true, "iguazu:1": true });
  });
  it("rejects other files, including the Namibia backup", () => {
    expect(() => importJson(EMPTY, "hola")).toThrow(/válida/);
    expect(() => importJson(EMPTY, '{"app":"namibia-wildlife","seen":{}}')).toThrow(/guía de Argentina/);
    expect(() => importJson(EMPTY, "null")).toThrow();
  });
  it("drops malformed entries instead of crashing", () => {
    expect(clean({ seen: { a: 1, b: { seen: "x" }, c: { seen: true, seenAt: "nunca" } }, learned: { a: "2" }, journal: [], notes: { x: 1 } })).toEqual(EMPTY);
  });
});

describe("almacenamiento", () => {
  it("never reads the Namibia keys", () => {
    localStorage.setItem("namibia-wildlife:seen:v1", '{"lion":{"seen":true}}');
    expect(load()).toEqual(EMPTY);
  });
  it("starts clean when a key is corrupt", () => {
    localStorage.setItem("argentina-wildlife:seen", "{roto");
    localStorage.setItem("argentina-wildlife:best", '{"peso":3}');
    expect(load()).toEqual({ ...EMPTY, best: { peso: 3 } });
  });
});
