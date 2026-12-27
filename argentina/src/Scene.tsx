import type { ZoneId } from "./data/types";
import iguazu from "./assets/scenes/iguazu.svg?raw";
import baires from "./assets/scenes/buenos-aires.svg?raw";
import patagonia from "./assets/scenes/patagonia.svg?raw";

/* A landscape per stage: the falls, the domes of Buenos Aires, the Fitz Roy. Animals and buildings never
   stand in it: at any readable size they would look like giants. They get their own framed plate.
   Shapes only carry class names; every style paints them in styles.css or themes.css. */
const LAND: Record<ZoneId, string> = { iguazu, "buenos-aires": baires, patagonia };
/* The painted version, used by the Explorador style; the drawn one stays for the other two. */
const PAINTED = import.meta.glob<string>("./assets/scenes/*.webp", { eager: true, import: "default" });

export function Scene({ zone, view }: { zone: ZoneId; view?: string }) {
  const painted = PAINTED[`./assets/scenes/${view ?? zone}.webp`];
  return (
    <div className={`scene${painted ? " has-paint" : ""}`} data-zone={zone} aria-hidden="true">
      <div className="land" dangerouslySetInnerHTML={{ __html: LAND[zone] }} />
      {painted && <img className="paint" src={painted} alt="" loading="lazy" />}
    </div>
  );
}
