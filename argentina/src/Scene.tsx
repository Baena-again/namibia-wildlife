import type { ZoneId } from "./data/types";
import { art } from "./data/art";

/* Shaded relief of the real places, from public elevation data: the Iguazú
   canyon up to the Garganta, the Paraná delta and the Fitz Roy massif.
   Each style picks its own picture in CSS. */
const LEAD: Record<ZoneId, string> = { iguazu: "toco-toucan", "buenos-aires": "obelisco", patagonia: "guanaco" };

export function Scene({ zone, animals = true, lead }: { zone: ZoneId; animals?: boolean; lead?: string }) {
  return (
    <div className="scene" data-zone={zone} aria-hidden="true">
      <div className="relief" />
      {animals && <img className="lead-animal" src={art[lead ?? LEAD[zone]]} alt="" />}
    </div>
  );
}
