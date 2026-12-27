import { useEffect, useState } from "react";
import { allPhotos } from "../data/photos";

/** Same name and same keys (plain URLs) as the runtime cache in vite.argentina.config.ts, so the service worker serves what the button saves. */
export const PHOTO_CACHE = "argentina-fotos";

declare const __PHOTO_BYTES__: number;
/** Real size of the photo files, measured when the app is built. */
export const photoMB = typeof __PHOTO_BYTES__ === "number" ? Math.max(1, Math.round(__PHOTO_BYTES__ / 1e6)) : 0;

/** "old": this copy of the app asks for photos the site no longer has, because a newer version is out. */
type Problem = "space" | "old" | "network" | "unsupported";
export type SaveState = { saved: number; busy: boolean; problem?: Problem };

// Lives outside the screen: the download goes on if you leave it, and coming back shows where it is.
let state: SaveState = { saved: 0, busy: false };
const listeners = new Set<(s: SaveState) => void>();
const set = (next: Partial<SaveState>) => { state = { ...state, ...next }; listeners.forEach((f) => f(state)); };

const absolute = (src: string) => new URL(src, location.href).href;
const wanted = () => [...new Set(allPhotos.map((p) => absolute(p.src)))];
export const photoCount = new Set(allPhotos.map((p) => p.src)).size;

async function missing(cache: Cache) {
  const have = new Set((await cache.keys()).map((r) => r.url));
  return wanted().filter((u) => !have.has(u));
}

async function refresh() {
  if (state.busy) return;
  if (!("caches" in window)) return set({ problem: "unsupported" });
  try {
    const left = await missing(await caches.open(PHOTO_CACHE));
    if (!state.busy) set({ saved: photoCount - left.length });
  } catch { set({ problem: "unsupported" }); }
}

export async function savePhotos() {
  if (state.busy) return;
  set({ busy: true, problem: undefined });
  let problem: Problem | undefined;
  // Four downloads at once: the most useful explanation wins, not the last one to arrive.
  const RANK: Problem[] = ["network", "old", "space", "unsupported"];
  const report = (p: Problem) => { if (!problem || RANK.indexOf(p) > RANK.indexOf(problem)) problem = p; };
  try {
    const cache = await caches.open(PHOTO_CACHE);
    // Pictures from an older version of the app only take up room.
    const current = new Set(wanted());
    for (const r of await cache.keys()) if (!current.has(r.url)) await cache.delete(r);
    const queue = await missing(cache);
    set({ saved: photoCount - queue.length });
    void navigator.storage?.persist?.().catch(() => false);
    const worker = async () => {
      for (let url; problem !== "space" && (url = queue.shift()); ) {
        try {
          const res = await fetch(url);
          if (res.status === 404 || res.status === 410) { report("old"); continue; }
          if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error(String(res.status));
          await cache.put(url, res);
          set({ saved: state.saved + 1 });
        } catch (e) { report((e as Error).name === "QuotaExceededError" ? "space" : "network"); }
      }
    };
    await Promise.all(Array.from({ length: 4 }, worker));
    set({ saved: photoCount - (await missing(cache)).length });
  } catch { problem = "unsupported"; }
  set({ busy: false, problem });
}

export function useSavedPhotos() {
  const [s, setS] = useState(state);
  useEffect(() => { listeners.add(setS); setS(state); void refresh(); return () => { listeners.delete(setS); }; }, []);
  return s;
}
