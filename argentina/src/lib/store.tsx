import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { JournalState, PackingState, SeenState } from "../../../src/types";
import { mergeBackup, mergeJournal, toggleSeen } from "../../../src/lib/storage";
import { score, type Learned } from "./engine";

/** Own prefix: this app shares its origin with the Namibia one. */
const PREFIX = "argentina-wildlife:";
export const APP_ID = "argentina-wildlife";

export type Data = {
  seen: SeenState;
  learned: Learned;
  journal: JournalState;
  packing: PackingState;
  bingo: Record<string, boolean>;
  best: Record<string, number>;
  /** Free text kept by key: player names, daily bets and the time capsule. */
  notes: Record<string, string>;
};
export const EMPTY: Data = { seen: {}, learned: {}, journal: {}, packing: {}, bingo: {}, best: {}, notes: {} };
const KEYS = Object.keys(EMPTY) as (keyof Data)[];

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Keep only well-formed entries, so a damaged file or key can't break the app. */
export function clean(raw: unknown): Data {
  const src = isObj(raw) ? raw : {};
  const pick = <T,>(key: keyof Data, ok: (v: unknown) => boolean) =>
    Object.fromEntries(Object.entries(isObj(src[key]) ? (src[key] as object) : {}).filter(([, v]) => ok(v))) as Record<string, T>;
  const bool = (v: unknown) => typeof v === "boolean";
  const num = (v: unknown) => typeof v === "number" && Number.isFinite(v);
  return {
    seen: pick("seen", (v) => isObj(v) && bool(v.seen) && (v.seenAt === undefined || (typeof v.seenAt === "string" && !Number.isNaN(Date.parse(v.seenAt))))),
    learned: pick("learned", num),
    journal: pick("journal", (v) => typeof v === "string"),
    packing: pick("packing", bool),
    bingo: pick("bingo", bool),
    best: pick("best", num),
    notes: pick("notes", (v) => typeof v === "string"),
  };
}

export function load(): Data {
  const raw: Record<string, unknown> = {};
  for (const k of KEYS) {
    try {
      raw[k] = JSON.parse(localStorage.getItem(PREFIX + k) ?? "{}");
    } catch {
      raw[k] = {};
    }
  }
  return clean(raw);
}

export function exportJson(d: Data, now: string): string {
  return JSON.stringify({ app: APP_ID, version: 1, exportedAt: now, ...d }, null, 2);
}

/** Joins two phones: nothing already on this one is ever lost. */
export function merge(mine: Data, theirs: Data): Data {
  const or = (a: Record<string, boolean>, b: Record<string, boolean>) => {
    const out = { ...a };
    for (const [k, v] of Object.entries(b)) out[k] = out[k] || v;
    return out;
  };
  const max = (a: Record<string, number>, b: Record<string, number>) => {
    const out = { ...a };
    for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] ?? 0, v);
    return out;
  };
  return {
    seen: mergeBackup(mine.seen, theirs.seen),
    learned: max(mine.learned, theirs.learned),
    journal: mergeJournal(mine.journal, theirs.journal),
    packing: or(mine.packing, theirs.packing),
    bingo: or(mine.bingo, theirs.bingo),
    best: max(mine.best, theirs.best),
    notes: { ...theirs.notes, ...mine.notes },
  };
}

export function importJson(mine: Data, text: string): Data {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Ese archivo no es una copia válida.");
  }
  if (!isObj(raw) || raw.app !== APP_ID) throw new Error("Ese archivo no es una copia de la guía de Argentina.");
  return merge(mine, clean(raw));
}

type Store = Data & {
  saved: boolean;
  toggleSeen: (id: string) => void;
  answer: (id: string, ok: boolean, step?: number) => void;
  note: (day: string, text: string) => void;
  keep: (key: string, text: string) => void;
  tick: (list: "packing" | "bingo", key: string) => void;
  record: (game: string, value: number) => void;
  importText: (text: string) => void;
  exportText: () => string;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [d, set] = useState<Data>(load);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    try {
      for (const k of KEYS) localStorage.setItem(PREFIX + k, JSON.stringify(d[k]));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [d]);

  const store = useMemo<Store>(
    () => ({
      ...d,
      saved,
      toggleSeen: (id) => set((p) => ({ ...p, seen: toggleSeen(p.seen, id, new Date().toISOString()) })),
      answer: (id, ok, step) => set((p) => ({ ...p, learned: score(p.learned, id, ok, step) })),
      note: (day, text) => set((p) => ({ ...p, journal: { ...p.journal, [day]: text } })),
      keep: (key, text) => set((p) => ({ ...p, notes: { ...p.notes, [key]: text } })),
      tick: (list, key) => set((p) => ({ ...p, [list]: { ...p[list], [key]: !p[list][key] } })),
      record: (game, value) => set((p) => (value > (p.best[game] ?? 0) ? { ...p, best: { ...p.best, [game]: value } } : p)),
      importText: (text) => set(importJson(d, text)),
      exportText: () => exportJson(d, new Date().toISOString()),
    }),
    [d, saved],
  );
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
