import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { localDay } from "./engine";

/** A stray % in a typed address must not leave a blank screen. */
const decode = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };

/** Hash routing, so the phone's own back button works and links survive offline. */
const read = () => location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decode);

/** Scroll position per screen: closing an animal returns you to where you were. */
const scrolled: Record<string, number> = {};

export function useRoute(): string[] {
  const [path, setPath] = useState(read);
  useEffect(() => {
    history.scrollRestoration = "manual";
    let here = read().join("/");
    const onScroll = () => { if (read().join("/") === here) scrolled[here] = scrollY; };
    const onHash = () => {
      const from = here;
      const next = read();
      here = next.join("/");
      flushSync(() => setPath(next));
      const back = /^(animal|lugar)\//.test(from) && !/^(animal|lugar)\//.test(here);
      // A screen that scrolls itself on arrival (the diary) keeps its own position.
      if (back || !here.startsWith("viaje/cuaderno")) window.scrollTo(0, back ? scrolled[here] ?? 0 : 0);
    };
    addEventListener("hashchange", onHash);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("hashchange", onHash); removeEventListener("scroll", onScroll); };
  }, []);
  return path;
}

export const go = (to: string) => {
  location.hash = `#/${to}`;
};

/** Today, or a pretend day with ?hoy=2027-03-23 to preview the trip. */
export function today(): string {
  const fake = new URLSearchParams(location.search).get("hoy");
  return fake && /^\d{4}-\d{2}-\d{2}$/.test(fake) ? fake : localDay(new Date());
}
