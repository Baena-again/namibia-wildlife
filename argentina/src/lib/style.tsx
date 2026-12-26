import { useState } from "react";

export const STYLES = [["explorador", "Explorador"], ["nordico", "Nórdico"], ["atlas", "Atlas"]] as const;
export type StyleId = (typeof STYLES)[number][0];
const KEY = "argentina-wildlife:style";
const PAPER: Record<StyleId, string> = { nordico: "#ffffff", explorador: "#fbf4ea", atlas: "#0f1517" };
const valid = (v: string | null): v is StyleId => STYLES.some(([id]) => id === v);

export function applyStyle(id: StyleId) {
  document.documentElement.dataset.style = id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PAPER[id]);
}

/** ?estilo=atlas wins, then the saved choice, then Explorador. */
export function startStyle() {
  let id = new URLSearchParams(location.search).get("estilo");
  try { if (!valid(id)) id = localStorage.getItem(KEY); } catch { /* storage blocked: default style */ }
  applyStyle(valid(id) ? id : "explorador");
}

export function StylePicker() {
  const [now, setNow] = useState(document.documentElement.dataset.style);
  return (
    <div className="styles" role="group" aria-label="Estilo de la app">
      {STYLES.map(([id, name]) => (
        <button key={id} aria-pressed={now === id} onClick={() => { applyStyle(id); setNow(id); try { localStorage.setItem(KEY, id); } catch { /* not saved */ } }}>{name}</button>
      ))}
    </div>
  );
}
