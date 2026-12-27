import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animals } from "./data/animals";
import { photos, type Photo } from "./data/photos";
import { places } from "./data/places";
import type { ZoneId } from "./data/types";
import { zones } from "./data/zones";
import { photoCount, photoMB, savePhotos, useSavedPhotos } from "./lib/fotos";
import { go } from "./lib/route";
import { Bar, Icon, Page } from "./ui";

const CC = "https://creativecommons.org/";
/** The deed of the exact licence and version, or the page of the file when there is none, as with the public domain. */
function licenceUrl(p: Photo) {
  if (/^CC0/i.test(p.lic)) return `${CC}publicdomain/zero/1.0/deed.es`;
  const [, kind, version, country] = p.lic.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/i) ?? [];
  return kind ? `${CC}licenses/${[kind, version, country].filter(Boolean).join("/").toLowerCase()}/deed.es` : p.url;
}
const isFree = (p: Photo) => /^dominio/i.test(p.lic);
const siteOf = (p: Photo) => (/wikimedia\.org/.test(p.url) ? "Wikimedia Commons" : "iNaturalist");
/** Keeps "CC BY 4.0" on one line. */
const lic = (p: Photo) => (isFree(p) ? "dominio público" : p.lic).replace(/ /g, "\u00a0");
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A picture that says so when it cannot be loaded, and tries again once there is a connection. */
function Picture({ p, alt, eager }: { p: Photo; alt: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const [tall, setTall] = useState(false);
  useEffect(() => {
    if (!bad) return;
    const again = () => setBad(false);
    addEventListener("online", again);
    return () => removeEventListener("online", again);
  }, [bad]);
  if (bad) return <span className="photo-off" role="img" aria-label={`${alt}. No disponible`}>{navigator.onLine ? "No se ha podido cargar esta foto" : "Sin conexión. Esta foto no está guardada en el móvil"}</span>;
  return <img className={tall ? "tall" : undefined} src={p.src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} onLoad={(e) => setTall(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)} onError={() => setBad(true)} />;
}

export function PhotoStrip({ id, name }: { id: string; name: string }) {
  const list = photos[id];
  const [at, setAt] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const leaving = useRef(false);

  useEffect(() => {
    // Reloaded with a photo open: drop the history entry it had left behind.
    if (history.state?.photo) { history.replaceState(null, ""); history.back(); }
    const onPop = () => { leaving.current = false; setAt(null); };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  // The open photo is a step in the history, so the phone's back button closes it.
  const open = (i: number, from: HTMLButtonElement) => { opener.current = from; history.pushState({ photo: true }, ""); setAt(i); };
  const close = useCallback(() => {
    if (leaving.current) return;
    if (history.state?.photo) { leaving.current = true; history.back(); } else setAt(null);
  }, []);
  const shown = at !== null;
  useEffect(() => { if (!shown) opener.current?.focus({ preventScroll: true }); }, [shown]);

  if (!list) return null;
  return (
    <section className="photos">
      <h2>Fotos reales</h2>
      <ul className="photo-strip" aria-label={`Fotos de ${name}`}>
        {list.map((p, i) => (
          <li key={p.n}><figure>
            <button className="print" onClick={(e) => open(i, e.currentTarget)} aria-label={`Ampliar la foto ${i + 1} de ${list.length}: ${p.cap}`}><Picture p={p} alt="" /></button>
            <figcaption>{p.cap}<small>Foto: {p.by}, {lic(p)}</small></figcaption>
          </figure></li>
        ))}
      </ul>
      {at !== null && <Viewer list={list} name={name} start={at} onClose={close} />}
    </section>
  );
}

function Viewer({ list, name, start, onClose }: { list: Photo[]; name: string; start: number; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(start);
  /** Where a button press is taking us; while it lasts, scrolling does not move the caption. */
  const heading = useRef<number | null>(null);

  useLayoutEffect(() => {
    const d = box.current!, t = track.current!;
    d.showModal();
    t.scrollLeft = start * t.clientWidth;
    return () => d.close();
  }, [start]);

  // Turning the phone keeps the same photo in view.
  const now = useRef(i);
  now.current = i;
  useEffect(() => {
    const t = track.current!;
    let w = t.clientWidth;
    const seen = new ResizeObserver(() => { if (t.clientWidth !== w) { w = t.clientWidth; t.scrollLeft = now.current * w; } });
    seen.observe(t);
    return () => seen.disconnect();
  }, []);

  const move = (to: number) => {
    const t = track.current!;
    if (to < 0 || to >= list.length) return;
    heading.current = to;
    setI(to);
    t.scrollTo({ left: to * t.clientWidth, behavior: calm() ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const t = track.current!;
    const x = t.scrollLeft / t.clientWidth;
    if (heading.current !== null) { if (Math.abs(x - heading.current) < 0.02) heading.current = null; return; }
    setI(Math.min(list.length - 1, Math.max(0, Math.round(x))));
  };
  const p = list[i];
  return (
    <dialog ref={box} className="viewer" aria-label={`Fotos de ${name}`}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClose={() => { if (!box.current?.open) onClose(); }}
      onKeyDown={(e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); move(i + d); } }}>
      <header><b>{name}</b><button className="round" onClick={onClose} aria-label="Cerrar" autoFocus><Icon name="close" /></button></header>
      <div className="viewer-track" ref={track} tabIndex={-1} onScroll={onScroll} onPointerDown={() => { heading.current = null; }} onWheel={() => { heading.current = null; }}>
        {list.map((q, k) => <div key={q.n} aria-hidden={k !== i}><Picture p={q} alt={`${name}, foto ${k + 1} de ${list.length}`} eager /></div>)}
      </div>
      <footer>
        <div className="viewer-text" aria-live="polite">
          <p>{p.cap}</p>
          <small>Foto: {p.by}, {lic(p)}{p.place && `. ${p.place}`}</small>
        </div>
        <p className="viewer-links"><a href={p.url} target="_blank" rel="noreferrer">Ver en {siteOf(p)}</a><a href={licenceUrl(p)} target="_blank" rel="noreferrer">{isFree(p) ? "Dominio público" : <>Licencia {lic(p)}</>}</a></p>
        {list.length > 1 && <nav aria-label="Pasar fotos">
          <button className="round" aria-label="Foto anterior" aria-disabled={i === 0} onClick={() => move(i - 1)}><Icon name="back" /></button>
          <span>{i + 1} de {list.length}</span>
          <button className="round next" aria-label="Foto siguiente" aria-disabled={i === list.length - 1} onClick={() => move(i + 1)}><Icon name="back" /></button>
        </nav>}
      </footer>
    </dialog>
  );
}

const PROBLEM = {
  space: "No queda sitio en el móvil. Liberad espacio y volved a intentarlo.",
  network: "Comprobad la conexión y volved a intentarlo: seguirá donde se quedó.",
  old: "Hay una versión nueva de la guía. Actualizadla y volved a intentarlo.",
  unsupported: "Este navegador no permite guardar las fotos. Probad con la app instalada en la pantalla de inicio.",
};

export function SavePhotos() {
  const s = useSavedPhotos();
  if (!photoCount) return null;
  const done = s.saved >= photoCount;
  const left = photoCount - s.saved;
  return (
    <section className="save-photos">
      <h2>Fotos de animales y edificios</h2>
      {done
        ? <p className="saved" role="status"><Icon name="check" />Las {photoCount} fotos están guardadas. Se ven sin conexión.</p>
        : <>
          <p className="note">Son {photoCount} fotos{photoMB > 0 && `, unos ${photoMB} MB`}. Mejor con wifi, antes de salir.{!s.busy && s.saved > 0 && ` Ya hay ${s.saved} guardadas.`}</p>
          {s.busy
            ? <><Bar value={s.saved} max={photoCount} label="Fotos guardadas" /><p className="note">Guardando {s.saved} de {photoCount}</p></>
            : <button className="big" onClick={() => void savePhotos()}>{s.saved > 0 ? `Guardar las ${left} que faltan` : "Guardar las fotos para verlas sin conexión"}</button>}
          <p role="status">{!s.busy && s.problem && <span className="alert">{s.problem === "network" && `Faltan ${left} fotos. `}{PROBLEM[s.problem]}</span>}</p>
        </>}
      <button className="row" onClick={() => go("viaje/creditos")}><b>Créditos de las fotos</b><span>Autores y licencia</span></button>
    </section>
  );
}

/** One foldable list per stage. */
function CreditList({ title, items, zone }: { title: string; items: { id: string; name: string }[]; zone: ZoneId }) {
  const mine = items.filter((a) => photos[a.id]);
  if (!mine.length) return null;
  return (
    <details className="pill credits" data-zone={zone}>
      <summary>{title}<small>{mine.reduce((n, a) => n + photos[a.id].length, 0)} fotos</small></summary>
      {mine.map((a) => (
        <div key={a.id}>
          <h3>{a.name}</h3>
          <ul>{photos[a.id].map((p) => (
            <li key={p.n}>
              <div><a href={p.url} target="_blank" rel="noreferrer">{p.by}</a><a className="lic" href={licenceUrl(p)} target="_blank" rel="noreferrer">{lic(p)}</a></div>
              <span>{p.cap}</span>
            </li>
          ))}</ul>
        </div>
      ))}
    </details>
  );
}

export function Creditos() {
  const landmarks = places.some((p) => photos[p.id]);
  return (
    <Page title="Créditos de las fotos" back="viaje">
      <p className="intro">Son de personas que las han compartido en {landmarks ? "iNaturalist y Wikimedia Commons" : "iNaturalist"}.</p>
      <p>Fotos recortadas y reducidas para esta guía. El nombre del autor lleva a la foto original y, al lado, está su licencia.</p>
      {landmarks && <p>Las versiones recortadas de las fotos con licencia CC&nbsp;BY-SA se comparten con esa misma licencia.</p>}
      <p className="credit-links"><a href="https://www.inaturalist.org/" target="_blank" rel="noreferrer">iNaturalist</a>{landmarks && <a href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">Wikimedia Commons</a>}</p>
      <h2>Animales</h2>
      {zones.map((z) => <CreditList key={z.id} title={z.name} zone={z.id} items={animals.filter((a) => a.home === z.id).map((a) => ({ id: a.id, name: a.commonName }))} />)}
      {landmarks && <><h2>Edificios</h2><CreditList title="Buenos Aires" zone="buenos-aires" items={places} /></>}
    </Page>
  );
}
