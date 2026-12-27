import { useState } from "react";
import { animals } from "../data/animals";
import { cardById, cards } from "../data/cards";
import { art } from "../data/art";
import { days, TRIP_END, TRIP_START } from "../data/itinerary";
import { todos } from "../data/todos";
import { planB } from "../data/trip";
import { pills } from "../data/pills";
import { zones, zoneById } from "../data/zones";
import type { ZoneId } from "../data/types";
import { animalOfDay, betScore, daysBetween, isLearned, localDay, nextPack, POINTS } from "../lib/engine";
import { go, today } from "../lib/route";
import { useStore } from "../lib/store";
import { sharePostal } from "../lib/postal";
import { Scene } from "../Scene";
import { Bar, Icon, Page, Sticker } from "../ui";
import { AventuraCard } from "./AventuraLazy";

export function DayFacts({ id }: { id: string }) {
  const d = days.find((x) => x.id === id);
  if (!d?.sunrise) return null;
  return (
    <p className="sky">
      <span><b>{d.sunrise}</b> sale el sol</span>
      <span><b>{d.sunset}</b> se pone</span>
      <span><b>{d.moon} %</b> de luna</span>
    </p>
  );
}

export function Hoy() {
  const s = useStore();
  const t = today();
  const left = daysBetween(t, TRIP_START);
  const day = days.find((d) => d.id === t);
  const over = t > TRIP_END;
  const learned = cards.filter((a) => isLearned(s.learned, a.id)).length;
  const seen = cards.filter((a) => s.seen[a.id]?.seen).length;
  const star = animalOfDay(animals, t);
  const pill = pills[(((daysBetween("2026-01-01", t) * 5) % pills.length) + pills.length) % pills.length];
  const [msg, setMsg] = useState("");

  if (day) {
    const star = cardById[day.lead ?? (day.placeIds ?? day.animalIds)[0]] as (typeof cards)[number] | undefined;
    const cast = [...(day.placeIds ?? []), ...day.animalIds].map((id) => cardById[id]);
    return (
      <main className="page home" data-zone={day.zone}>
        <section className="hero">
          <Scene zone={day.zone} view={day.view} />
          <div className="hero-text"><p className="cap">{day.label}, día {day.dayNumber} de {days.length}</p><h1>{day.title}</h1></div>
        </section>
        <div className="body">
          {star && <button className="specimen" onClick={() => go(`${star.kind === "lugar" ? "lugar" : "animal"}/${star.id}`)}><img src={art[star.id]} alt="" /><span>{star.commonName}</span></button>}
          <p className="lead">{day.summary}</p>
          <div className="quick">
            <button onClick={() => go("identificar")}><Icon name="eye" />¿Qué estoy viendo?</button>
            <button onClick={() => go("planb")}><Icon name="umbrella" />Plan B</button>
            {day.lodging?.query
              ? <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(day.lodging.query)}`} target="_blank" rel="noreferrer"><Icon name="bed" />Volver al hotel</a>
              : <button onClick={() => go(`viaje/cuaderno/${day.id}`)}><Icon name="viaje" />Itinerario</button>}
          </div>
          {day.warn && <p className="alert">{day.warn}</p>}
          <ul className="next">{day.plan.map((p) => <li key={p.text}><b>{p.time}</b><span>{p.text}</span></li>)}</ul>
          <DayFacts id={day.id} />
          <h2>{day.placeIds ? "Qué ver hoy" : "Qué buscar hoy"}</h2>
          <div className="stickers">{cast.map((a) => <Sticker key={a.id} a={a} />)}</div>
          <button className="row" onClick={() => go("apuesta")}><b>La apuesta de hoy</b><span>Tres animales cada uno. Quien pierda, ceba el mate.</span></button>
          <button className="row" onClick={() => go(`viaje/cuaderno/${day.id}`)}><b>Itinerario completo</b><span>Alojamiento, los demás días y vuestra nota.</span></button>
          <AventuraCard line />
          <PillCard id={(pills.filter((p) => p.zone === day.zone)[day.dayNumber % 9] ?? pill).id} />
        </div>
      </main>
    );
  }

  return (
    <main className="page home">
      <section className="hero carousel" aria-label="Las tres etapas">
        <div className="slides" tabIndex={0} role="group" aria-label="Desliza para recorrer el viaje">
          {zones.map((z) => (
            <button key={z.id} className="slide" data-zone={z.id} onClick={() => go("album")} aria-label={`${z.name}: abrir la guía`}>
              <Scene zone={z.id} /><span className="slide-name"><small className="when-left" aria-hidden="true">{over ? "Argentina, de vuelta" : left === 1 ? "Argentina, mañana" : `Argentina, en ${left} días`}</small>{z.name}<small>{z.dates}. {z.blurb}</small></span>
            </button>
          ))}
        </div>
        <div className="sr">
          {over ? <h1>Argentina, de vuelta</h1> : <h1>Argentina, {left === 1 ? "mañana" : <>en <b className="count">{left}</b> días</>}</h1>}
        </div>
      </section>
      <div className="body">
        {!over && <AventuraCard />}
        {over && (
          <>
            <p className="lead">Habéis visto {seen} de los {cards.length} animales y lugares de la guía.</p>
            <button className="big" onClick={async () => setMsg(await sharePostal(cards.filter((a) => s.seen[a.id]?.seen)))}><Icon name="share" />Crear la lámina del viaje</button>
            <p role="status">{msg}</p>
          </>
        )}
        {!over && <Todo limit={3} />}
        <section className="tally">
          <div><strong>{learned}</strong> reconocidas <Bar value={learned} max={cards.length} label="Fichas reconocidas" /></div>
          <div><strong>{seen}</strong> vistas <Bar value={seen} max={cards.length} label="Fichas vistas" /></div>
        </section>
        {!over && (
          <button className="pack-cta" onClick={() => go("sobre")}>
            <span><b>Repaso del día</b>Tres fichas, una historia y cuatro preguntas. Dos minutos.</span>
            <span className="trio" aria-hidden="true">{nextPack(cards, s.learned).map((a) => <i key={a.id} data-zone={a.home}><img src={art[a.id]} alt="" /></i>)}</span>
          </button>
        )}
        <button className="star" data-zone={star.home} onClick={() => go(`animal/${star.id}`)}>
          <img src={art[star.id]} alt="" />
          <span><small>La especie del día</small><b>{star.commonName}</b>{star.funFacts[0]}</span>
        </button>
        <PillCard id={pill.id} />
        <button className="row" onClick={() => go("capsula")}><b>Cápsula del tiempo</b><span>{t <= TRIP_START ? "Vuestras predicciones, selladas hasta el 25 de marzo." : "Ya se puede abrir."}</span></button>
      </div>
    </main>
  );
}

export function Todo({ limit }: { limit?: number }) {
  const s = useStore();
  const [frozen] = useState(() => todos.filter((t) => !s.packing[`todo:${t.id}`]).slice(0, limit));
  const list = limit ? frozen : todos;
  if (list.length === 0) return null;
  return (
    <section className="todo">
      {limit && <h2>Por hacer</h2>}
      {list.map((t) => (
        <label key={t.id} className="task"><input type="checkbox" checked={s.packing[`todo:${t.id}`] ?? false} onChange={() => s.tick("packing", `todo:${t.id}`)} />
          <span><b>{t.text}</b><small>{t.by}. {t.why}</small></span></label>
      ))}
      {limit && <button className="link" onClick={() => go("viaje/pendientes")}>Ver los {todos.length} pendientes</button>}
    </section>
  );
}

export function PillCard({ id, open = false }: { id: string; open?: boolean }) {
  const p = pills.find((x) => x.id === id)!;
  return (
    <details className="pill" data-zone={p.zone} open={open}>
      <summary><small>Historia, {zoneById[p.zone].short}</small>{p.title}</summary>
      <p>{p.text}</p><p className="where">{p.where}</p>
    </details>
  );
}

export function PlanB() {
  const day = days.find((d) => d.id === today());
  const [zone, setZone] = useState<ZoneId>(day?.zone ?? "iguazu");
  return (
    <Page title="Plan B" back="" zone={zone} intro="Elegid dónde estáis y qué se ha torcido.">
      <Seg value={zone} onChange={setZone} />
      {planB[zone].map((p) => <details className="pill" data-zone={zone} key={p.when}><summary>{p.when}</summary><p>{p.do}</p></details>)}
    </Page>
  );
}

export function Seg({ value, onChange }: { value: ZoneId; onChange: (z: ZoneId) => void }) {
  return (
    <div className="seg" role="group" aria-label="Etapa">
      {zones.map((z) => <button key={z.id} aria-pressed={value === z.id} data-zone={z.id} onClick={() => onChange(z.id)}>{z.short}</button>)}
    </div>
  );
}

const usePlayers = () => {
  const s = useStore();
  return ["1", "2"].map((n) => s.notes[`name${n}`]?.trim() || `Jugador ${n}`);
};

export function Names() {
  const s = useStore();
  return (
    <div className="two names">
      {["1", "2"].map((n) => (
        <label key={n}>Jugador {n}<input id={`name${n}`} value={s.notes[`name${n}`] ?? ""} maxLength={14} placeholder={`Jugador ${n}`} onChange={(e) => s.keep(`name${n}`, e.target.value)} /></label>
      ))}
    </div>
  );
}

export function Apuesta() {
  const s = useStore();
  const t = today();
  const day = days.find((d) => d.id === t) ?? days[0];
  const names = usePlayers();
  const [who, setWho] = useState<number | null>(null);
  const picks = [1, 2].map((n) => (s.notes[`bet:${day.id}:${n}`] ?? "").split(",").filter(Boolean));
  const seenToday = new Set(animals.filter((a) => {
    const r = s.seen[a.id];
    return r?.seen && r.seenAt && localDay(new Date(r.seenAt)) === day.id;
  }).map((a) => a.id));
  const pool = animals.filter((a) => a.zones.includes(day.zone));
  const sealed = picks.every((p) => p.length === 3);

  if (who !== null) {
    const mine = picks[who];
    const set = (ids: string[]) => s.keep(`bet:${day.id}:${who + 1}`, ids.join(","));
    return (
      <Page title={`Elige ${names[who]}`} back="apuesta" zone={day.zone} intro="Tres animales que creas que veréis hoy. Que no mire nadie.">
        <div className="picks">
          {pool.map((a) => (
            <button key={a.id} className="pick" aria-pressed={mine.includes(a.id)} disabled={mine.length === 3 && !mine.includes(a.id)}
              onClick={() => set(mine.includes(a.id) ? mine.filter((x) => x !== a.id) : [...mine, a.id])}>
              <img src={art[a.id]} alt="" />{a.commonName}<b>{POINTS[a.difficulty]} {POINTS[a.difficulty] === 1 ? "punto" : "puntos"}</b>
            </button>
          ))}
        </div>
        <button className="big sticky" disabled={mine.length !== 3} onClick={() => setWho(null)}>Sellar apuesta ({mine.length} de 3)</button>
      </Page>
    );
  }
  const pts = picks.map((p) => betScore(p, seenToday, animals));
  return (
    <Page title="La apuesta de hoy" back="" zone={day.zone} intro={`${day.label[0].toUpperCase()}${day.label.slice(1)}. Fácil vale 1 punto, medio 3 y difícil 5. Cuenta lo que marquéis como visto hoy. Quien pierda, ceba el mate.`}>
      <Names />
      {[0, 1].map((n) => (
        <section key={n} className="bet">
          <h2>{names[n]}</h2>
          {sealed ? (
            <><div className="stickers three">{picks[n].map((id) => <Sticker key={id} a={animals.find((a) => a.id === id)!} />)}</div><p className="pts"><b>{pts[n]}</b> {pts[n] === 1 ? "punto" : "puntos"}</p></>
          ) : picks[n].length === 3 ? <p>Apuesta sellada. Se verá cuando elijáis los dos.</p>
            : <button className="big" onClick={() => setWho(n)}>Elegir en secreto</button>}
        </section>
      ))}
      {sealed && <p className="lead">{pts[0] === pts[1] ? "De momento, empate: mate a medias." : `Ahora mismo ceba el mate ${names[pts[0] < pts[1] ? 0 : 1]}.`}</p>}
    </Page>
  );
}

const ASK = ["El primer animal que veremos será…", "Quien se quejará antes de la cuesta será…", "Lo que más me va a gustar será…"];

export function Capsula() {
  const s = useStore();
  const names = usePlayers();
  const isSealed = s.notes["capsule:sealed"] === "yes";
  const canOpen = today() >= "2027-03-25";
  const key = (n: number, q: number) => `capsule:${n}:${q}`;
  const full = [1, 2].every((n) => ASK.every((_, q) => s.notes[key(n, q)]?.trim()));
  if (isSealed && !canOpen)
    return (
      <Page title="Cápsula del tiempo" back="" zone="buenos-aires">
        <div className="sealed"><strong>{daysBetween(today(), "2027-03-25")}</strong><p>días para abrirla. Se abre sola el 25 de marzo, en vuestro último día en la Patagonia.</p></div>
      </Page>
    );
  return (
    <Page title="Cápsula del tiempo" back="" zone="buenos-aires" intro={isSealed ? "Esto es lo que pensabais antes de salir." : "Tres predicciones cada uno, antes de volar. Al sellarla no se puede leer hasta el 25 de marzo."}>
      {!isSealed && <Names />}
      {[1, 2].map((n) => (
        <section key={n}><h2>{names[n - 1]}</h2>
          {ASK.map((q, i) => isSealed
            ? <p key={q} className="said">{q} <b>{s.notes[key(n, i)] || "(en blanco)"}</b></p>
            : <label key={q} className="field">{q}<input id={`cap-${n}-${i}`} value={s.notes[key(n, i)] ?? ""} maxLength={80} onChange={(e) => s.keep(key(n, i), e.target.value)} /></label>)}
        </section>
      ))}
      {!isSealed && <button className="big" disabled={!full} onClick={() => s.keep("capsule:sealed", "yes")}>{full ? "Sellar la cápsula" : "Faltan respuestas para sellarla"}</button>}
    </Page>
  );
}
