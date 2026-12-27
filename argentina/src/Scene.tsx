import type { ZoneId } from "./data/types";
import { art } from "./data/art";
import { placeById } from "./data/places";
import iguazu from "./assets/scenes/iguazu.svg?raw";
import baires from "./assets/scenes/buenos-aires.svg?raw";
import patagonia from "./assets/scenes/patagonia.svg?raw";

/* A drawn landscape per stage: the falls, the domes of Buenos Aires, the Fitz Roy.
   Shapes only carry class names; every style paints them in styles.css or themes.css. */
const LAND: Record<ZoneId, string> = { iguazu, "buenos-aires": baires, patagonia };
/* The painted version, used by the Explorador style; the drawn one stays for the other two. */
const PAINTED = import.meta.glob<string>("./assets/scenes/*.webp", { eager: true, import: "default" });
const LEAD: Record<ZoneId, string> = { iguazu: "toco-toucan", "buenos-aires": "obelisco", patagonia: "guanaco" };

export function Scene({ zone, animals = true, lead }: { zone: ZoneId; animals?: boolean; lead?: string }) {
  const id = lead ?? LEAD[zone];
  const painted = PAINTED[`./assets/scenes/${zone}.webp`];
  return (
    <div className={`scene${painted ? " has-paint" : ""}`} data-zone={zone} aria-hidden="true">
      <div className="land" dangerouslySetInnerHTML={{ __html: LAND[zone] }} />
      {painted && <img className="paint" src={painted} alt="" loading="lazy" />}
      {animals && <div className={`lead-animal${placeById[id] ? " tall" : ""}`}><img src={art[id]} alt="" /></div>}
    </div>
  );
}
