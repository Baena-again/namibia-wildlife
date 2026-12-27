import { useMemo, useState } from "react";
import { animals, animalById } from "../data/animals";
import { cardById, cards } from "../data/cards";
import { placeById, places } from "../data/places";
import { art } from "../data/art";
import { confusables } from "../data/confusables";
import { videos } from "../data/videos";
import { zones, zoneById } from "../data/zones";
import type { Colour, Kind, SizeClass, ZoneId } from "../data/types";
import { days } from "../data/itinerary";
import { identify, isLearned, search } from "../lib/engine";
import { go, today } from "../lib/route";
import { useStore } from "../lib/store";
import { sharePostal } from "../lib/postal";
import { Scene } from "../Scene";
import { Bar, Icon, Page, Sticker, stateOf, Search } from "../ui";
import { VideoCard } from "./Viaje";

export function Album() {
  const s = useStore();
  const [q, setQ] = useState("");
  const [only, setOnly] = useState<"todas" | "new" | "learned" | "seen">("todas");
  const st = (id: string) => stateOf(s.seen[id]?.seen ?? false, isLearned(s.learned, id));
  const list = useMemo(() => search(cards, q), [q]).filter((a) => only === "todas" || st(a.id) === only);
  return (
    <main className="page album">
      <header className="bar"><h1>Guía de campo</h1><span className="spacer" /><button className="what" onClick={() => go("identificar")}><Icon name="eye" />¿Qué es?</button></header>
      <div className="tools">
        <Search id="q" label="Buscar animal o lugar" value={q} onChange={setQ} />
        <div className="chips" role="group" aria-label="Mostrar">
          {([["todas", "Todas"], ["new", "Nuevas"], ["learned", "Reconocidas"], ["seen", "Vistas"]] as const).map(([k, l]) => <button key={k} aria-pressed={only === k} onClick={() => setOnly(k)}>{l}</button>)}
        </div>
      </div>
      {list.length === 0 && <p className="body empty">{q ? `No hay nada que coincida con «${q}».` : "Aún no hay fichas aquí."}</p>}
      {zones.map((z) => {
        const mine = list.filter((a) => a.home === z.id);
        const all = cards.filter((a) => a.home === z.id);
        const n = all.filter((a) => s.seen[a.id]?.seen).length;
        return mine.length > 0 && (
          <section key={z.id} className="sheet" data-zone={z.id}>
            <Scene zone={z.id} />
            <div className="sheet-head"><h2>{z.name}</h2><p>{z.blurb}</p><Bar value={n} max={all.length} label={`Vistas en ${z.name}`} /><small>{n} de {all.length} vistas</small></div>
            {[mine.filter((a) => a.kind === "lugar"), mine.filter((a) => a.kind !== "lugar")].map((group, i) => group.length > 0 && (
              <div key={i}>
                {z.id === "buenos-aires" && <h3>{i ? "Animales" : "Lugares"}</h3>}
                <div className="stickers">{group.map((a) => <Sticker key={a.id} a={a} />)}</div>
              </div>
            ))}
          </section>
        );
      })}
    </main>
  );
}

const DIFF = { facil: "Fácil de ver", media: "Con suerte", dificil: "Muy difícil" };

function Scale({ id }: { id: string }) {
  const a = animalById[id];
  const small = a.imgCm < 60;
  // Pixels per cm chosen so that the bigger of the two fills the drawing.
  const ref = small ? { w: 9, h: 22 } : { w: 55, h: 170 };
  const k = Math.min(300 / (a.imgCm + ref.w + a.imgCm * 0.15), 150 / Math.max(ref.h, a.imgCm * 0.9));
  const top = Math.max(0, 160 - Math.max(ref.h * k, a.imgCm * k) - 8);
  return (
    <figure className="scale">
      <svg viewBox={`0 ${top} 320 ${170 - top}`} role="img" aria-label={`${a.commonName} comparado con ${small ? "un mate" : "una persona de 1,70 m"}`}>
        <path d="M0 160h320" stroke="currentColor" strokeWidth="2" />
        <g transform={`translate(${14} ${160 - ref.h * k}) scale(${(ref.h * k) / (small ? 110 : 170)})`} fill="currentColor">
          {small
            ? <path d="M6 62q19-8 38 0q12 24-4 44q-15 8-30 0Q-6 86 6 62ZM30 60 48 2l5 2-17 57Z" />
            : <path d="M27 0a13 13 0 1 1 0 26 13 13 0 0 1 0-26ZM12 30h30q10 1 11 12l3 46h-9l-4-36-1 40 2 78H31l-4-64-4 64H10l2-78-1-40-4 36h-9l3-46Q2 31 12 30Z" />}
        </g>
        <image href={art[id]} x={14 + ref.w * k + 14} y={0} width={a.imgCm * k} height={160} preserveAspectRatio="xMidYMax meet" />
      </svg>
      <figcaption>Tamaño aproximado junto a {small ? "un mate" : "una persona de 1,70 m"}. {a.size?.compare}.</figcaption>
    </figure>
  );
}

export function AnimalPage({ id }: { id: string }) {
  const s = useStore();
  const a = animalById[id];
  const [party, setParty] = useState(false);
  const [msg, setMsg] = useState("");
  if (!a) return <Page title="No está en la guía" back="album"><p>Ese animal no existe en esta edición.</p></Page>;
  const rec = s.seen[id];
  const seen = rec?.seen ?? false;
  const twins = confusables.filter((c) => c.a === id || c.b === id);
  const i = animals.indexOf(a);
  const near = (d: number) => animals[(i + d + animals.length) % animals.length];
  return (
    <main className="page animal" data-zone={a.home}>
      <header className="bar"><button className="round" onClick={() => history.length > 1 ? history.back() : go("album")} aria-label="Volver"><Icon name="back" /></button><span className="spacer" /><span className="tag">{zoneById[a.home].short}</span></header>
      <div className={`plate fit ${party ? "stuck" : ""}`}><img src={art[id]} alt={`Ilustración: ${a.commonName}`} /></div>
      <div className="body">
        <h1>{a.commonName}</h1>
        <p className="latin"><i>{a.scientificName}</i>{a.commonNameEn.toLowerCase() !== a.commonName.toLowerCase() && <span> · {a.commonNameEn}</span>}</p>
        <button className={`big stick ${seen ? "on" : ""}`} aria-pressed={seen} onClick={() => { s.toggleSeen(id); setParty(!seen); }}>
          <Icon name="check" />{seen ? "Avistado" : "Marcar avistamiento"}
        </button>
        {seen && <p className="when">{rec?.seenAt && new Date(rec.seenAt).toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" })}
          <button className="link" onClick={async () => setMsg(await sharePostal([cardById[id]]))}><Icon name="share" size={18} />Compartir lámina</button></p>}
        <p role="status">{msg}</p>
        <p className="lead">{a.description}</p>
        <section><h2>Cómo reconocerlo</h2><p>{a.distinguish}</p></section>
        <section className="field-tip"><h2>Dónde y cuándo buscarlo</h2><p>{a.spottingTips}</p>{a.march && <p>{a.march}</p>}
          <ul>{a.whereToSee.map((w) => <li key={w}>{w}</li>)}</ul></section>
        <dl className="facts"><div><dt>Tamaño</dt><dd>{a.size?.measure}</dd></div>{a.size?.weight && <div><dt>Peso</dt><dd>{a.size.weight}</dd></div>}<div><dt>Verlo</dt><dd>{DIFF[a.difficulty]}</dd></div><div><dt>Etapa</dt><dd>{a.zones.map((z) => zoneById[z].short).join(", ")}</dd></div></dl>
        <Scale id={id} />
        {twins.length > 0 && <section><h2>No lo confundas con</h2>{twins.map((c) => {
          const o = animalById[c.a === id ? c.b : c.a];
          return <button key={o.id} className="twin" onClick={() => go(`animal/${o.id}`)}><img src={art[o.id]} alt="" /><span><b>{o.commonName}</b>{c.diff}</span></button>;
        })}</section>}
        <section><h2>Curiosidades</h2><ul>{a.funFacts.map((f) => <li key={f}>{f}</li>)}</ul></section>
        {videos.filter((v) => v.animalIds.includes(id)).map((v) => <VideoCard key={v.id} v={v} />)}
        <nav className="two" aria-label="Más especies">
          <button className="row" onClick={() => go(`animal/${near(-1).id}`)}><small>Anterior</small><b>{near(-1).commonName}</b></button>
          <button className="row" onClick={() => go(`animal/${near(1).id}`)}><small>Siguiente</small><b>{near(1).commonName}</b></button>
        </nav>
      </div>
    </main>
  );
}

export function PlacePage({ id }: { id: string }) {
  const s = useStore();
  const p = placeById[id];
  if (!p) return <Page title="No está en la guía" back="album"><p>Ese lugar no existe en esta edición.</p></Page>;
  const seen = s.seen[id]?.seen ?? false;
  const near = (d: number) => places[(places.indexOf(p) + d + places.length) % places.length];
  return (
    <main className="page animal" data-zone="buenos-aires">
      <header className="bar"><button className="round" onClick={() => history.length > 1 ? history.back() : go("album")} aria-label="Volver"><Icon name="back" /></button><span className="spacer" /><span className="tag">{p.barrio}</span></header>
      <div className="plate fit"><img src={art[id]} alt={`Dibujo: ${p.name}`} /></div>
      <div className="body">
        <h1>{p.name}</h1>
        <p className="latin">{p.year}, {p.author}</p>
        <button className={`big stick ${seen ? "on" : ""}`} aria-pressed={seen} onClick={() => s.toggleSeen(id)}><Icon name="check" />{seen ? "Visitado" : "Marcar como visitado"}</button>
        <p className="lead">{p.description}</p>
        <section className="field-tip"><h2>En qué fijarse</h2><p>{p.look}</p></section>
        <section><h2>Visita</h2><p>{p.visit}</p><p>{p.when}</p>
          <p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, Buenos Aires`)}`} target="_blank" rel="noreferrer">Abrir en Maps</a></p></section>
        <section><h2>Lo que no se ve</h2><ul>{p.facts.map((f) => <li key={f}>{f}</li>)}</ul></section>
        <dl className="facts"><div><dt>Medida</dt><dd>{p.measure}</dd></div><div><dt>Barrio</dt><dd>{p.barrio}</dd></div></dl>
        <nav className="two" aria-label="Más lugares">
          <button className="row" onClick={() => go(`lugar/${near(-1).id}`)}><small>Anterior</small><b>{near(-1).name}</b></button>
          <button className="row" onClick={() => go(`lugar/${near(1).id}`)}><small>Siguiente</small><b>{near(1).name}</b></button>
        </nav>
      </div>
    </main>
  );
}

const KINDS: { k: Kind; label: string; img: string }[] = [
  { k: "pelo", label: "Con pelo", img: "south-american-coati" },
  { k: "pluma", label: "Con plumas", img: "southern-lapwing" },
  { k: "escama", label: "Reptil", img: "hilaires-turtle" },
];
const SIZES: [SizeClass, string][] = [[1, "Cabe en la mano"], [2, "Como un gato"], [3, "Como un perro"], [4, "Más grande"]];
const COLOURS: [Colour, string][] = [["negro", "#22222a"], ["blanco", "#ffffff"], ["gris", "#8d9299"], ["marron", "#7a5233"], ["rojizo", "#c2562a"], ["amarillo", "#f4c51d"], ["verde", "#54a336"], ["azul", "#2f4f9e"], ["rosa", "#f49a9a"], ["manchas", "radial-gradient(#22222a 28%,#e0a54f 32%)"]];

export function Identificar() {
  const [zone, setZone] = useState<ZoneId | undefined>(days.find((d) => d.id === today())?.zone);
  const [kind, setKind] = useState<Kind>();
  const [size, setSize] = useState<SizeClass>();
  const [colour, setColour] = useState<Colour>();
  const res = identify(animals, { zone, kind, size, colour });
  return (
    <Page title="¿Qué estoy viendo?" back="album" zone={zone}>
      <h2>¿Dónde estáis?</h2>
      <div className="seg" role="group" aria-label="Dónde">{zones.map((z) => <button key={z.id} data-zone={z.id} aria-pressed={zone === z.id} onClick={() => setZone(zone === z.id ? undefined : z.id)}>{z.short}</button>)}</div>
      <h2>¿Qué es?</h2>
      <div className="kinds">{KINDS.map((x) => <button key={x.k} aria-pressed={kind === x.k} onClick={() => setKind(kind === x.k ? undefined : x.k)}><img src={art[x.img]} alt="" />{x.label}</button>)}</div>
      {kind && <>
        <h2>¿Más pistas? <small>Solo cambian el orden</small></h2>
        <div className="chips" role="group" aria-label="Tamaño">{SIZES.map(([k, l]) => <button key={k} aria-pressed={size === k} onClick={() => setSize(size === k ? undefined : k)}>{l}</button>)}</div>
        <div className="swatches" role="group" aria-label="Color">{COLOURS.map(([c, v]) => <button key={c} aria-label={c === "marron" ? "marrón" : c} aria-pressed={colour === c} style={{ background: v }} onClick={() => setColour(colour === c ? undefined : c)} />)}</div>
      </>}
      {(zone || kind) && <>
        <h2 aria-live="polite">{res.length === 1 ? "Solo puede ser este" : `${res.length} candidatos`}</h2>
        <div className="picks results">{res.map((a) => <button key={a.id} className="pick" onClick={() => go(`animal/${a.id}`)}><img src={art[a.id]} alt="" />{a.commonName}</button>)}</div>
        <p className="note">Si ninguno encaja, puede ser uno de los muchos que no están en esta guía.</p>
      </>}
    </Page>
  );
}
