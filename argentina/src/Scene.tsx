import type { ZoneId } from "./data/types";
import { art } from "./data/art";
import iguazu from "./assets/scenes/iguazu.svg?raw";
import baires from "./assets/scenes/buenos-aires.svg?raw";
import patagonia from "./assets/scenes/patagonia.svg?raw";

/* A drawn landscape per stage: the falls, the domes of Buenos Aires, the Fitz Roy.
   Shapes only carry class names; every style paints them in styles.css or themes.css. */
const LAND: Record<ZoneId, string> = { iguazu, "buenos-aires": baires, patagonia };
const LEAD: Record<ZoneId, string> = { iguazu: "toco-toucan", "buenos-aires": "obelisco", patagonia: "guanaco" };

export function Scene({ zone, animals = true, lead }: { zone: ZoneId; animals?: boolean; lead?: string }) {
  const id = lead ?? LEAD[zone];
  return (
    <div className="scene" data-zone={zone} aria-hidden="true">
      <div className="land" dangerouslySetInnerHTML={{ __html: LAND[zone] }} />
      {animals && <div className={art[id].endsWith(".svg") || art[id].startsWith("data:image/svg") ? "lead-animal tall" : "lead-animal"}><img src={art[id]} alt="" /></div>}
    </div>
  );
}
