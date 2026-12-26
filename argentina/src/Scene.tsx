import type { ZoneId } from "./data/types";
import { art } from "./data/art";

/* Three painted-paper landscapes, light always from the upper left. The animals
   standing in them are the real album illustrations. */

const Iguazu = () => (
  <>
    <defs>
      <linearGradient id="ig-sky" x2="0" y2="1"><stop stopColor="#ffd98a" /><stop offset="1" stopColor="#fff3cf" /></linearGradient>
      <linearGradient id="ig-water" x2="0" y2="1"><stop stopColor="#ffffff" /><stop offset="1" stopColor="#bfe3dc" /></linearGradient>
    </defs>
    <rect width="600" height="520" fill="url(#ig-sky)" />
    <circle cx="118" cy="92" r="44" fill="#ff9c33" />
    <path d="M0 168c60-34 96-8 150-24s86-30 150-8 92-14 160-6 92-18 140-2v90H0Z" fill="#7fb685" />
    <path d="M0 190c70-20 150-10 230-6s150-16 220-8 110-4 150 4v210H0Z" fill="#2f7d55" />
    <path d="M0 196h600v150c-90 20-180 6-300 12S90 366 0 350Z" fill="#8c3f25" />
    <path d="M0 196h600v26c-60 14-120-4-180 6s-140 4-210-4S70 234 0 226Z" fill="#2a6b48" />
    {[[40, 74], [128, 40], [182, 96], [296, 60], [372, 120], [506, 58]].map(([x, w], i) => (
      <g key={x}>
        <path d={`M${x} 206h${w}l6 ${150 + (i % 2) * 14}h-${w + 12}Z`} fill="url(#ig-water)" />
        <path d={`M${x + w * 0.2} 210v130M${x + w * 0.5} 210v140M${x + w * 0.8} 210v126`} stroke="#d8eeea" strokeWidth="5" fill="none" />
      </g>
    ))}
    <path d="M0 344c50-34 90-6 140-20s90-26 150-4 110-22 160-4 110-10 150 6v90H0Z" fill="#f4fbf6" />
    <path d="M0 384c80-26 170-14 260-6s230-22 340 2v140H0Z" fill="#0d6b45" />
    <path d="M0 452c120-30 220-8 330-14s190-14 270 4v78H0Z" fill="#b4502a" />
    <g fill="#0a4f35">
      <path d="M0 520V300c40 36 60 90 44 150 34-44 74-52 104-40-42 18-70 54-84 110Z" />
      <path d="M600 520V270c-46 40-66 100-46 164-40-40-84-44-114-26 46 14 78 52 92 112Z" />
    </g>
    <path d="M600 110c-70 4-120 20-168 58 60-18 110-22 168-16Z" fill="#5b3b23" />
    <path d="M600 96c-34-30-70-36-104-24 24 22 60 34 104 34ZM540 130c-10 34-34 52-66 54 4-30 28-52 66-54Z" fill="#1c7a4c" />
  </>
);

const BuenosAires = () => (
  <>
    <defs>
      <linearGradient id="ba-sky" x2="0" y2="1"><stop stopColor="#f7b32b" /><stop offset="1" stopColor="#ffe9b0" /></linearGradient>
    </defs>
    <rect width="600" height="520" fill="url(#ba-sky)" />
    <path d="M0 214h52v-46h44v30h40v-62h52v88h44v-52h40v66h110v-74h46v36h38v-70h50v56h42v-36h42v220H0Z" fill="#eb9040" />
    <path d="M0 262h70v-44h60v66h64v-36h40v60h134v-48h54v-40h62v64h56v-30h60v180H0Z" fill="#c9502f" />
    {[88, 108, 434, 456, 502].map((x) => <path key={x} d={`M${x} 236h9v14h-9ZM${x} 262h9v14h-9Z`} fill="#ffd98a" />)}
    <path d="m284 366 10-268 10-20 10 20 10 268Z" fill="#fffaf0" />
    <path d="m304 78 10 20 10 268h-20Z" fill="#e6cfae" />
    <path d="M300 106h4v8h-4Z" fill="#8d1f3c" />
    <path d="M0 360h600v160H0Z" fill="#5a2130" />
    <path d="M0 360h600v22H0Z" fill="#7a2c3c" />
    <g>
      <path d="M42 424h262v16H42Z" fill="#35101b" />
      <path d="M44 326q0-20 20-20h208q22 0 26 22l8 62v34H44Z" fill="#b3202c" />
      <path d="M44 372h260l2 18v10H44Z" fill="#17578c" />
      <path d="M60 322h44v36H60ZM112 322h44v36h-44ZM164 322h44v36h-44ZM216 322h42v36h-42ZM266 322h10q8 0 10 9l5 27h-25Z" fill="#dff0f2" />
      <path d="M60 322h16l-10 36h-6ZM112 322h16l-14 36h-2ZM164 322h16l-14 36h-2Z" fill="#fff" />
      <path d="M58 386c18-16 30 10 48-2s30-8 46 2 32 8 48-2 30-6 44 2" stroke="#f7c948" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[96, 256].map((x) => <g key={x}><circle cx={x} cy="428" r="20" fill="#24111a" /><circle cx={x} cy="428" r="9" fill="#f7c948" /></g>)}
    </g>
    <path d="M0 462c90-20 180-10 300-14s220-8 300 4v68H0Z" fill="#6f8f3a" />
    <path d="M470 520V348h22v172Z" fill="#4b2a1f" /><path d="M480 348h12v172h-12Z" fill="#6a3f2c" />
    <g stroke="#93ac4a" strokeWidth="5" fill="none" strokeLinecap="round">
      {[20, 44, 70, 540, 566, 588].map((x, i) => <path key={x} d={`M${x} 520q${i % 2 ? 12 : -10} -50 ${i % 2 ? 4 : -4} -${84 + (i % 3) * 16}`} />)}
    </g>
  </>
);

const Patagonia = () => (
  <>
    <defs>
      <linearGradient id="pa-sky" x2="0" y2="1"><stop stopColor="#17578c" /><stop offset=".62" stopColor="#8cc3dd" /><stop offset="1" stopColor="#ffd9b8" /></linearGradient>
      <linearGradient id="pa-ice" x2="0" y2="1"><stop stopColor="#f6fdff" /><stop offset="1" stopColor="#79c6df" /></linearGradient>
    </defs>
    <rect width="600" height="520" fill="url(#pa-sky)" />
    <circle cx="470" cy="82" r="26" fill="#f6fbff" /><circle cx="480" cy="76" r="24" fill="#3674a3" opacity=".25" />
    <path d="M0 262 60 206l44 34 56-62 46 40 40-24 60 52 300-6v90H0Z" fill="#7ba5bf" />
    <path d="m120 330 44-76 20 10 34-110 14 14 18-52 26-36 22 40 12 74 20-18 24 62 26-16 74 108Z" fill="#8a5a4a" />
    <path d="m276 80 22 40 12 74 20-18 24 62 26-16 74 108H300l-14-90 8-70Z" fill="#5a3b42" />
    <path d="m276 80-26 36-18 52-14-14-34 110 26 8 18-58 16 14 16-66 20-34Z" fill="#ffa877" />
    <path d="m150 300 32-22 26 16 40-30 40 30 44-22 60 46Z" fill="#eef8fc" />
    <path d="M0 330c90-30 180-26 300-30s210-14 300 8v90H0Z" fill="url(#pa-ice)" />
    <path d="M0 330l16-16 14 14 20-20 18 16 26-22 18 18 24-20 20 14 26-20 22 16 28-16 20 16 30-18 22 18 28-18 20 16 32-14 24 18 28-14 26 18 30-12 24 16 28-10 36 14v70H0Z" fill="#dff4fb" />
    <g stroke="#58aecd" strokeWidth="3" fill="none">{[30, 82, 128, 190, 244, 300, 352, 410, 470, 530, 578].map((x, i) => <path key={x} d={`M${x} 330l${i % 2 ? 6 : -5} 34 ${i % 2 ? -8 : 7} 40`} />)}</g>
    <path d="M0 396h600v60H0Z" fill="#2f9aa8" /><path d="M40 412h90M190 424h120M380 410h150M460 432h90" stroke="#a9e2e2" strokeWidth="4" strokeLinecap="round" />
    <path d="M0 446c110-26 210-6 320-12s200-10 280 6v80H0Z" fill="#c79a3f" />
    <path d="M0 520c10-70 40-96 84-90 30 4 44 26 82 30s60 40 60 60Z" fill="#c8402a" /><path d="M0 520c14-40 40-58 72-52s50 30 80 52Z" fill="#8f2a24" />
    <path d="M600 520V420c-36-6-74 6-98 34s-36 40-60 66Z" fill="#6d6a6f" /><path d="M600 420c-36-6-74 6-98 34l44 6 54-20Z" fill="#a19da0" />
  </>
);

const CAST: Record<ZoneId, { id: string; w: number; x: number; y: number }[]> = {
  iguazu: [{ id: "toco-toucan", w: 27, x: 66, y: 9 }, { id: "south-american-coati", w: 34, x: 32, y: 58 }],
  "buenos-aires": [{ id: "rufous-hornero", w: 27, x: 64, y: 45 }, { id: "monk-parakeet", w: 21, x: 7, y: 8 }],
  patagonia: [{ id: "andean-condor", w: 25, x: 72, y: 42 }, { id: "guanaco", w: 29, x: 36, y: 51 }],
};
const DRAW = { iguazu: Iguazu, "buenos-aires": BuenosAires, patagonia: Patagonia };

export function Scene({ zone, animals = true }: { zone: ZoneId; animals?: boolean }) {
  const Draw = DRAW[zone];
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-in">
        <svg viewBox="0 0 600 520" preserveAspectRatio="xMidYMax slice"><Draw /></svg>
        {animals && CAST[zone].map((c) => (
          <img key={c.id} src={art[c.id]} alt="" style={{ width: `${c.w}%`, left: `${c.x}%`, top: `${c.y}%` }} />
        ))}
      </div>
    </div>
  );
}
