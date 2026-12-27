import { useEffect, useRef, useState } from "react";
import { animals } from "../data/animals";
import { cardById, cards } from "../data/cards";
import { days } from "../data/itinerary";
import { pills } from "../data/pills";
import { advice, dictionary, packing } from "../data/trip";
import { art } from "../data/art";
import { videos, type Video } from "../data/videos";
import { zones } from "../data/zones";
import type { ZoneId } from "../data/types";
import map from "../assets/scenes/mapa.svg?raw";
import { localDay } from "../lib/engine";
import { go, today } from "../lib/route";
import { useStore } from "../lib/store";
import { Icon, Page, Sticker, Search } from "../ui";
import { Scene } from "../Scene";
import { SavePhotos } from "../Fotos";
import { StylePicker } from "../lib/style";
import { DayFacts, PillCard, Seg, Todo } from "./Hoy";

const zoneNow = (): ZoneId => days.find((d) => d.id === today())?.zone ?? "iguazu";

const MAP_ART = { iguazu: "toco-toucan", "buenos-aires": "congreso", patagonia: "guanaco" };

export function Viaje() {
  const [open, setOpen] = useState<ZoneId | null>(null);
  const LINKS = [
    ["pendientes", "Pendientes", "Lo que hay que cerrar antes de volar"],
    ["cuaderno", "Itinerario", "Día a día, con reservas y vuestro diario"],
    ["pildoras", "Historias", "Breves, para leer donde ocurrieron"],
    ["videos", "Vídeos", "De uno a cuatro minutos. Necesitan conexión"],
    ["consejos", "Consejos", "Horarios, entradas, dinero y emergencias"],
    ["maleta", "Maleta", "Selva, boda y glaciar en un solo equipaje"],
    ["diccionario", "Diccionario", "Argentino para españoles"],
    ["copia", "Pasar al otro móvil", "Copia y une las dos guías"],
  ];
  const z = zones.find((x) => x.id === open);
  return (
    <main className="page trip">
      <header className="bar"><h1>Viaje</h1></header>
      <div className="map">
        <div className="map-art" role="img" aria-label="Mapa de Argentina" dangerouslySetInnerHTML={{ __html: map }} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {zones.map((x) => (
            <polygon key={x.id} className="area" data-on={open === x.id} points={x.polygon.map((p) => p.join(",")).join(" ")} vectorEffect="non-scaling-stroke" role="button" tabIndex={0} aria-label={x.name}
              onClick={() => setOpen(x.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(x.id); } }} />
          ))}
        </svg>
        {/* Same proportions as the picture, so the line keeps its length while it draws itself. */}
        <svg viewBox="0 0 100 150" aria-hidden="true" className="over"><path className="route" pathLength="1" d="M76.5 24.4Q83.5 42.0 64.5 59.6Q60.5 98.0 21.6 120.4" /></svg>
        {zones.map((x, i) => <span key={x.id} className="pin" data-zone={x.id} data-on={open === x.id} style={{ left: `${x.pin[0]}%`, top: `${x.pin[1]}%` }}>{i + 1}</span>)}
        {zones.map((x) => <span key={x.id} className={`map-label at-${x.id}`} aria-hidden="true"><i><img src={art[MAP_ART[x.id]]} alt="" /></i>{x.name}</span>)}
      </div>
      {z && (
        <section className="zone-card" data-zone={z.id} aria-live="polite">
          <h2>{z.name}</h2><p>{z.dates}. {z.blurb}</p><p>{z.climate}</p>
          <div className="strip">{[...cards.filter((c) => c.home === z.id && c.kind === "lugar"), ...animals.filter((a) => a.zones.includes(z.id) && a.see >= 4)].map((a) => <Sticker key={a.id} a={a} />)}</div>
        </section>
      )}
      <div className="body">
        {!z && <p className="center">Tocad una etapa del mapa</p>}
        <div className="links">{LINKS.map(([to, n, t]) => <button key={to} className="row" onClick={() => go(`viaje/${to}`)}><b>{n}</b><span>{t}</span></button>)}</div>
        <SavePhotos />
        <h2>Estilo</h2>
        <p className="note">El mismo contenido, con tres aspectos.</p>
        <StylePicker />
      </div>
    </main>
  );
}

export function Cuaderno({ focus }: { focus?: string }) {
  const s = useStore();
  const at = useRef<HTMLElement>(null);
  const target = focus ?? today();
  useEffect(() => { if (at.current) at.current.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0); }, [target]);
  return (
    <Page title="Itinerario" back="viaje" intro="Lo que pone «por confirmar» aún está sin cerrar.">
      <ol className="days">
        {days.map((d) => (
          <li key={d.id}>
            <article className="day" data-zone={d.zone} ref={d.id === target ? at : undefined}>
              <header><span className="daynum cap">{d.label}</span><h2>{d.title}</h2></header>
              <p>{d.summary}</p>
              {d.warn && <p className="alert">{d.warn}</p>}
              <ul className="plan">{d.plan.map((p) => <li key={p.text}><b>{p.time}</b><span>{p.text}</span></li>)}</ul>
              <p className="bed"><b>Dormir</b> {d.lodging ? <>{d.lodging.name}{d.lodging.phone && <> · <a href={`tel:${d.lodging.phone.replace(/[^+\d]/g, "")}`}>{d.lodging.phone}</a></>}{d.lodging.query && <> · <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.lodging.query)}`} target="_blank" rel="noreferrer">Abrir en Maps</a></>}</> : "Por confirmar"}</p>
              <DayFacts id={d.id} />
              <div className="strip">{[...(d.placeIds ?? []), ...d.animalIds].map((id) => <Sticker key={id} a={cardById[id]} />)}</div>
              <label className="field">Nuestra nota<textarea id={`note-${d.id}`} rows={3} value={s.journal[d.id] ?? ""} placeholder="Lo mejor de hoy…" onChange={(e) => s.note(d.id, e.target.value)} /></label>
            </article>
          </li>
        ))}
      </ol>
    </Page>
  );
}

const time = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;

export function VideoCard({ v }: { v: Video }) {
  const [on, setOn] = useState(false);
  const [offline, setOffline] = useState(false);
  return (
    <article className="video" data-zone={v.zone}>
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={v.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button className="poster" onClick={() => (navigator.onLine ? setOn(true) : setOffline(true))} aria-label={`Ver vídeo: ${v.title}`}>{v.animalIds[0] ? <img src={art[v.animalIds[0]]} alt="" /> : <Scene zone={v.zone} view={v.view} />}<Icon name="play" size={64} /><span>{time(v.seconds)}</span></button>
      )}
      <h3>{v.title}</h3><p>{v.why}</p>
      {offline && <p className="alert" role="status">Sin conexión. Guardadlo para cuando haya wifi.</p>}
      <p className="by">{v.channel} · <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">Abrir en YouTube</a></p>
    </article>
  );
}

export function Videos() {
  const [z, setZ] = useState<ZoneId>(zoneNow);
  return (
    <Page title="Vídeos" back="viaje" zone={z} intro="Mejor vistos antes de salir, con wifi.">
      <Seg value={z} onChange={setZ} />
      {videos.filter((v) => v.zone === z).map((v) => <VideoCard key={v.id} v={v} />)}
    </Page>
  );
}

export function Pildoras() {
  const [z, setZ] = useState<ZoneId>(zoneNow);
  return (
    <Page title="Historias" back="viaje" zone={z}>
      <Seg value={z} onChange={setZ} />
      {/* the tab already names the stage */}
      <div className="no-kicker">{pills.filter((p) => p.zone === z).map((p, i) => <PillCard key={p.id} id={p.id} open={i === 0} />)}</div>
      <button className="big" onClick={() => go("juegos/trivia")}>Ponerse a prueba</button>
    </Page>
  );
}

export function Consejos() {
  return (
    <Page title="Consejos" back="viaje" intro="Datos consultados en diciembre de 2026. Confirmad horarios y precios antes de ir.">
      {advice.map((g) => (
        <details key={g.title} className="pill" data-zone={g.zone} open={!!g.phones}>
          <summary>{g.title}</summary>
          {g.phones && <div className="phones">{g.phones.map(([n, what]) => <a key={what} href={`tel:${n.replace(/ /g, "")}`}><Icon name="phone" /><b>{n}</b><span>{what}</span></a>)}</div>}
          <ul>{g.items.map((i) => <li key={i.text}>{i.text} {i.url && <a href={i.url} target="_blank" rel="noreferrer">Fuente</a>}</li>)}</ul>
        </details>
      ))}
    </Page>
  );
}

export function Pendientes() {
  return <Page title="Pendientes" back="viaje"><Todo /></Page>;
}

export function Maleta() {
  const s = useStore();
  const all = packing.flatMap((g) => g.items.map((i) => `${g.title}:${i}`));
  return (
    <Page title="Maleta" back="viaje" intro={`${all.filter((k) => s.packing[k]).length} de ${all.length} cosas listas.`}>
      {packing.map((g) => (
        <section key={g.title} className="pack-list" data-zone={g.zone}><h2>{g.title}</h2>{g.note && <p>{g.note}</p>}
          {g.items.map((i) => { const k = `${g.title}:${i}`; return <label key={k} className="check"><input type="checkbox" checked={s.packing[k] ?? false} onChange={() => s.tick("packing", k)} /><span>{i}</span></label>; })}
        </section>
      ))}
    </Page>
  );
}

export function Diccionario() {
  const [q, setQ] = useState("");
  const list = dictionary.filter((d) => `${d.word} ${d.means}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Page title="Diccionario" back="viaje">
      <Search id="dq" label="Buscar palabra" value={q} onChange={setQ} />
      <dl className="words">{list.map((d) => <div key={d.word}><dt>{d.word}</dt><dd>{d.means}{d.eg && <i>«{d.eg}»</i>}</dd></div>)}</dl>
      {list.length === 0 && <p>Esa no está. Preguntad y apuntadla en vuestras notas.</p>}
    </Page>
  );
}

export function Copia() {
  const s = useStore();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  async function send() {
    const f = new File([s.exportText()], `album-argentina-${localDay(new Date())}.json`, { type: "application/json" });
    if (navigator.canShare?.({ files: [f] })) {
      try { await navigator.share({ files: [f], title: "Guía de Argentina" }); setMsg("Copia enviada."); return; }
      catch (e) { if ((e as Error).name === "AbortError") return; }
    }
    const url = URL.createObjectURL(f);
    Object.assign(document.createElement("a"), { href: url, download: f.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg("Copia descargada.");
  }
  return (
    <Page title="Pasar al otro móvil" back="viaje" intro="Cada móvil guarda su propia guía. Enviad la copia de uno al otro y abridla aquí: se suman, no se borra nada.">
      <div className="stack">
        <button className="big" onClick={send}><Icon name="share" />Enviar mi copia</button>
        <button className="big alt" onClick={() => file.current?.click()}>Unir una copia</button>
      </div>
      <input ref={file} type="file" accept="application/json,.json" hidden data-testid="import" onChange={async (e) => {
        const f = e.target.files?.[0]; e.target.value = "";
        if (!f) return;
        try { s.importText(await f.text()); setMsg("Guías unidas."); } catch (err) { setMsg((err as Error).message); }
      }} />
      <p role="status">{msg}</p>
      <p className="note">Hacedlo de vez en cuando también como copia de seguridad: si se borran los datos del navegador, se pierde el progreso.</p>
    </Page>
  );
}
