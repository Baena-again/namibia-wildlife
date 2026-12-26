import { useEffect, useRef, type ReactNode } from "react";
import type { Animal, Card } from "./data/types";
import { art } from "./data/art";
import { isLearned } from "./lib/engine";
import { useStore } from "./lib/store";
import { go } from "./lib/route";

const PATHS = {
  hoy: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  album: "M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0ZM12 5.5V19",
  juegos: "M8.5 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h9M10 3.2 19.5 5a1 1 0 0 1 .8 1.2l-2.4 12a1 1 0 0 1-1.2.8L8.3 17.3a1 1 0 0 1-.8-1.2L9 4a1 1 0 0 1 1-.8Zm3.7 5.3 1.6 2.9-2.9 1.6-1.6-2.9Z",
  viaje: "m3 6.5 6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20ZM9 4v13.5M15 6.5V20",
  back: "M15 5l-7 7 7 7",
  search: "M20 20l-4.5-4.5M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  share: "M12 15V4m0 0L8 8m4-4 4 4M5 13v6h14v-6",
  play: "M8 5.5v13l11-6.5Z",
  umbrella: "M12 3v1.5M3 13a9 9 0 0 1 18 0c-1.5-1.6-3.6-1.6-4.5 0-1.2-1.6-3.3-1.6-4.5 0-1.2-1.6-3.3-1.6-4.5 0-.9-1.6-3-1.6-4.5 0ZM12 13v5.5a2 2 0 0 1-4 0",
  bed: "M3 19V6m0 9h18v4m0-4v-2.500a3 3 0 0 0-3-3h-7V15M9 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  close: "M6 6l12 12M18 6 6 18",
  phone: "M7 4h3l1.500 4-2 1.500a11 11 0 0 0 5 5l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2Z",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};
export type IconName = keyof typeof PATHS;
export const Icon = ({ name, size = 24 }: { name: IconName; size?: number }) => (
  <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>
);

export function Page({ title, back, zone, children, intro }: { title: string; back?: string; zone?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <main className="page" data-zone={zone}>
      <header className="bar">
        {back !== undefined && <button className="round" onClick={() => go(back)} aria-label="Volver"><Icon name="back" /></button>}
        <h1>{title}</h1>
      </header>
      <div className="body">{intro && <p className="intro">{intro}</p>}{children}</div>
    </main>
  );
}

export const stateOf = (seen: boolean, learned: boolean) => (seen ? "seen" : learned ? "learned" : "new");
const STATE_TEXT = { seen: "vista", learned: "reconocida", new: "nueva" };

export function Sticker({ a, onClick, label = true }: { a: Animal | Card; onClick?: () => void; label?: boolean }) {
  const s = useStore();
  const st = stateOf(s.seen[a.id]?.seen ?? false, isLearned(s.learned, a.id));
  return (
    <button className={`sticker ${st}`} data-zone={a.home} data-id={a.id} onClick={onClick ?? (() => go(`${a.kind === "lugar" ? "lugar" : "animal"}/${a.id}`))} aria-label={`${a.commonName}, ${STATE_TEXT[st]}`}>
      <span className="art"><img src={art[a.id]} alt="" loading="lazy" /></span>
      {label && <span className="name">{a.commonName}</span>}
      {a.difficulty === "dificil" && <span className="rare">Difícil</span>}
    </button>
  );
}

export const Bar = ({ value, max, label }: { value: number; max: number; label: string }) => (
  <div className="progress" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
    <i style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
  </div>
);

/** Search box with its own clear button, the same in every browser. */
export function Search({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="search"><Icon name="search" /><label className="sr" htmlFor={id}>{label}</label>
      <input id={id} type="search" placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} />
      {value && <button className="round" aria-label="Borrar búsqueda" onClick={() => { onChange(""); document.getElementById(id)?.focus(); }}><Icon name="close" /></button>}
    </div>
  );
}

/** Moves focus to a result or question when it changes, for keyboard and screen readers. */
export function useFocusOn<T extends HTMLElement>(dep: unknown) {
  const ref = useRef<T>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else ref.current?.focus({ preventScroll: true });
  }, [dep]);
  return ref;
}
