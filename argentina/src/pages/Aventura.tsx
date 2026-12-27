import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { art } from "../data/art";
import { cardById, cards } from "../data/cards";
import { photos } from "../data/photos";
import { pills } from "../data/pills";
import { zoneById, zones } from "../data/zones";
import type { ZoneId } from "../data/types";
import type { Exercise, Lesson, Pic, View, World } from "../data/aventura/types";
import { advance, asPlates, build, current, freeze, isDone, isOpen, isReady, isRight, isSpecial, mark, mix, mustSee, needed, passed, reward, skip, start, thaw, worldDone, type Answer, type Item } from "../lib/aventura";
import { LEARNED_AT } from "../lib/engine";
import { go, today } from "../lib/route";
import { useStore } from "../lib/store";
import { Scene } from "../Scene";
import map from "../assets/scenes/mapa.svg?raw";
import { Bar, Icon, Page } from "../ui";

const files = import.meta.glob<{ default: World }>("../data/aventura/mundo-*.ts", { eager: true });
const worlds: World[] = Object.values(files).map((m) => m.default).filter(Boolean).sort((a, b) => a.num - b.num);
const lessonCount = worlds.reduce((n, w) => n + w.lessons.length, 0);

const HOME = "juegos/aventura";
const FINAL = "final";
/** What the route needs to know when you come back from a lesson. */
const trip = { opened: "", done: "", toEnd: false, fromRoute: false };

const GLYPH = {
  practica: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5.200-3.800-2.300 5.300-5.300 2.300 2.300-5.300Z",
  examen: "M12 3.500l2.400 1.700 2.900-.1.900 2.800 2.400 1.700-.9 2.800.9 2.800-2.400 1.700-.9 2.800-2.900-.1L12 21.300l-2.400-1.700-2.900.1-.9-2.800-2.400-1.700.9-2.800-.9-2.800 2.400-1.700.9-2.800 2.900.1ZM8.500 12.500l2.500 2.500 4.500-5",
  down: "M12 5v14m0 0 6-6m-6 6-6-6",
};
const Glyph = ({ name, size = 30 }: { name: keyof typeof GLYPH; size?: number }) => <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={GLYPH[name]} /></svg>;
/** One lesson can wait half done. Only on this phone: it is not part of the backup. */
const KEEP = "argentina-wildlife:av-pausa";
const paused = {
  get: (): unknown => { try { return JSON.parse(localStorage.getItem(KEEP) ?? "null"); } catch { return null; } },
  set: (v: unknown) => { try { if (v) localStorage.setItem(KEEP, JSON.stringify(v)); else localStorage.removeItem(KEEP); } catch { /* it will start again */ } },
};
/** The second tap of a double tap must not act on the screen that has just arrived. */
const CALM = 400;
const lastOf = <T,>(list: T[]) => list[list.length - 1];
const KIND = { leccion: "Lección", historia: "Historia", practica: "Práctica", examen: "Examen" };

const zoneOfPill = (id?: string) => pills.find((p) => p.id === id)?.zone;
/** Landscape of a story: its own stage, or the one of the world. The first world is about the whole trip, so it takes turns. */
const landOf = (w: World, l: Lesson, n = 0): { zone: ZoneId; view?: string } => ({ zone: zoneOfPill(l.pills?.[Math.min(n, l.pills.length - 1)]) ?? (w === worlds[0] ? zones[n % zones.length].id : w.zone), view: l.view });

/** The plate that stands for each lesson: one of its cards or pictures, never the same twice. Stories and the first glance get a landscape. */
const faces: Record<string, string> = {};
for (const w of worlds)
  for (const l of w.lessons) {
    if (l.view || (!l.cards && (l.kind === "historia" || w === worlds[0]))) continue;
    const shown = (l.steps ?? []).flatMap((x) => ("pic" in x && x.pic ? [x.pic.id] : x.t === "imagen" ? [x.answer] : []));
    const all = [...(l.cards ?? []), ...shown];
    const pick = all.find((id) => !Object.values(faces).includes(id)) ?? all[0];
    if (pick) faces[l.id] = pick;
  }

/** Round plate of a lesson: a drawing, a landscape for the stories, a sign for practice and exam. */
function Medal({ w, l, children }: { w: World; l: Lesson; children?: ReactNode }) {
  const pic = faces[l.id];
  return (
    <span className="av-medal" aria-hidden="true">
      {l.kind === "practica" || l.kind === "examen" ? <Glyph name={l.kind} /> : pic ? <img src={art[pic]} alt="" loading="lazy" /> : <span className="av-view"><Scene {...landOf(w, l)} /></span>}
      {children}
    </span>
  );
}

/** Ink postmark: the reward for a finished world. */
function Postmark({ w, size = 124 }: { w: World; size?: number }) {
  const id = `pm-${w.id}-${size}`;
  return (
    <svg className="av-mark" width={size} height={size} viewBox="0 0 124 124" aria-hidden="true">
      <defs><path id={id} d="M19 62a43 43 0 0 1 86 0" /></defs>
      <circle cx="62" cy="62" r="59" /><circle cx="62" cy="62" r="55.500" className="thin" /><circle cx="62" cy="62" r="35" className="thin" />
      <text className="ring"><textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{w.name}</textPath></text>
      <text className="num" x="62" y="75" textAnchor="middle">{w.num}</text>
      <path d="M27 92q5-4 10 0M87 92q5-4 10 0M36 101q5-4 10 0t10 0 10 0 10 0 10 0M46 110q5-4 10 0t10 0 10 0" className="thin" />
    </svg>
  );
}

/* ================= entrance from other screens ================= */

export function AventuraCard({ scene, line }: { scene?: boolean; line?: boolean }) {
  const s = useStore();
  if (!worlds.length) return null;
  const now = current(worlds, s.best);
  const done = worlds.flatMap((w) => w.lessons).filter((l) => isDone(s.best, l.id)).length;
  const zone = now?.world.zone ?? "patagonia";
  if (line) return now ? <button className="row" onClick={() => { trip.opened = ""; go(HOME); }}><b>Aventura</b><span>{done ? "Siguiente" : "Primera"} parada: «{now.lesson.title}».</span></button> : null;
  const last = worlds[worlds.length - 1];
  return (
    <button className="av-card av-w" data-zone={zone} onClick={() => { trip.opened = ""; go(HOME); }}>
      {scene && <span className="av-card-scene"><Scene zone={zone} /></span>}
      <span className="av-card-body">
        <Medal w={now?.world ?? last} l={now?.lesson ?? last.lessons[last.lessons.length - 1]} />
        <span className="av-card-text">
          <b>Aventura</b>
          {!done ? <span>De lo general a lo fino, en lecciones de dos minutos.</span>
            : now ? <span>Mundo {now.world.num}, {now.world.name}. Siguiente parada: «{now.lesson.title}».</span>
              : <span>Los {worlds.length} mundos, completos.</span>}
        </span>
      </span>
      {done > 0 && <Bar value={done} max={lessonCount} label="Lecciones hechas" />}
      <span className="big">{!done ? "Empezar" : now ? "Seguir por donde ibas" : "Ver la ruta"}</span>
    </button>
  );
}

/* ================= the route ================= */

export function Aventura({ id }: { id?: string }) {
  const s = useStore();
  if (!worlds.length) return <Page title="Aventura" back="juegos"><p className="empty">Todavía no hay lecciones.</p></Page>;
  if (!id) return <Ruta />;
  if (id === FINAL && !current(worlds, s.best)) return <Final />;
  const world = worlds.find((w) => w.lessons.some((l) => l.id === id));
  const lesson = world?.lessons.find((l) => l.id === id);
  return world && lesson ? <Puerta world={world} lesson={lesson} /> : <Cerrada />;
}

function Cerrada() {
  return (
    <Page title="Todavía no" back={HOME}>
      <p className="lead">Las lecciones se abren de una en una. Esta llegará cuando avancéis por la ruta.</p>
      <button className="big" onClick={() => go(HOME)}>Ir a la ruta</button>
    </Page>
  );
}

const ROW = 134, TOP = 84;
/** The path swings from side to side; every world starts and ends in the middle, so they join up. */
const SWING = [23, 36, 66, 77, 64, 34];
type Spot = { x: number; y: number };
/** The open stop has a bigger label, so what follows it moves down a little. */
const spots = (w: World, open = -1): Spot[] => w.lessons.map((_, i) => ({ x: i === w.lessons.length - 1 ? 50 : SWING[i % SWING.length], y: TOP + i * ROW + (i === w.lessons.length - 1 ? 26 : 0) + (open >= 0 && i > open ? 28 : 0) }));
const curve = (a: Spot, b: Spot, width: number) => {
  const [x1, x2] = [(a.x * width) / 100, (b.x * width) / 100], bend = (b.y - a.y) * 0.5;
  return `C${x1} ${a.y + bend} ${x2} ${b.y - bend} ${x2} ${b.y}`;
};

function Ruta() {
  const s = useStore();
  const now = current(worlds, s.best);
  const all = worlds.flatMap((w) => w.lessons);
  const done = all.filter((l) => isDone(s.best, l.id)).length;
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [away, setAway] = useState<"up" | "down" | null>(null);
  const [fresh] = useState(() => trip.done);
  const [shut, setShut] = useState("");
  const [waiting] = useState(() => now && thaw(paused.get(), now.lesson.id, worlds));

  useLayoutEffect(() => {
    const fit = () => setWidth(box.current?.clientWidth ?? 0);
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  const show = useCallback((id: string | undefined, smooth = false) => {
    const node = id && document.querySelector(`[data-lesson="${id}"]`);
    if (!node) return;
    const at = node.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, scrollY + at.top + at.height / 2 - innerHeight * 0.52), behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
  }, []);

  // The router scrolls to the top on arrival; one frame later the route goes where you left it.
  useEffect(() => {
    if (trip.toEnd) { trip.toEnd = false; trip.done = ""; go(`${HOME}/${FINAL}`); return; }
    const back = trip.opened;
    const target = (trip.done || !back ? now?.lesson.id : undefined) ?? back;
    const f = requestAnimationFrame(() => {
      if (done || back) show(target);
      if (back) document.querySelector<HTMLElement>(`[data-lesson="${target}"]`)?.focus({ preventScroll: true });
      trip.done = "";
    });
    return () => cancelAnimationFrame(f);
  }, []); // eslint-disable-line

  useEffect(() => {
    const node = document.querySelector("[data-now]");
    if (!node) return;
    const watch = new IntersectionObserver(([e]) => setAway(e.isIntersecting ? null : e.boundingClientRect.top < 0 ? "up" : "down"));
    watch.observe(node);
    return () => watch.disconnect();
  }, [width]);

  const open = (l: Lesson) => {
    if (!isOpen(worlds, s.best, l.id)) { setShut(l.id); return; }
    trip.opened = l.id; trip.done = ""; trip.fromRoute = true;
    go(`${HOME}/${l.id}`);
  };

  return (
    <main className="page av">
      <header className="bar"><button className="round" onClick={() => go("juegos")} aria-label="Volver"><Icon name="back" /></button><h1>Aventura</h1><span className="note">{done} de {all.length}</span></header>
      <div className="av-road" ref={box}>
        {!done && <p className="av-start lead">Una ruta de lo más general a lo más fino. Cada parada se lee y se responde en dos o tres minutos.</p>}
        {!now && <div className="av-start"><p className="lead">Ruta completa. Todo sigue abierto para repasar.</p><button className="big" onClick={() => go(`${HOME}/${FINAL}`)}>Ver el final</button></div>}
        {worlds.map((w, k) => {
          const here = now?.world === w;
          const complete = worldDone(s.best, w);
          const next = here ? w.lessons.indexOf(now!.lesson) : complete ? w.lessons.length : -1;
          const at = spots(w, next);
          const height = lastOf(at).y + (now?.lesson === lastOf(w.lessons) ? 250 : 176);
          const count = w.lessons.filter((l) => isDone(s.best, l.id)).length;
          const points = [{ x: 50, y: 0 }, ...at, { x: 50, y: height }];
          const line = (from: number, to: number) => `M${(points[from].x * width) / 100} ${points[from].y}` + points.slice(from + 1, to + 1).map((p, i) => curve(points[from + i], p, width)).join("");
          const reached = complete ? points.length - 1 : next + 1;
          const isNew = fresh !== "" && here && next > 0 && w.lessons[next - 1].id === fresh;
          const twin = worlds.findIndex((x) => x.zone === w.zone) < k;
          return (
            <section key={w.id} className="av-w av-world" data-zone={w.zone} data-first={k === 0 ? "" : undefined} data-state={complete ? "done" : here ? "here" : "shut"} aria-labelledby={`${w.id}-name`}>
              <header className="av-head">
                <span className="av-num" aria-hidden="true">{w.num}</span>
                <h2 id={`${w.id}-name`}><small>Mundo {w.num}</small>{w.name}</h2>
                <span className="av-count">{count} de {w.lessons.length}</span>
                <span className="av-line" aria-hidden="true"><i style={{ width: `${(count / w.lessons.length) * 100}%` }} /></span>
              </header>
              <div className="av-intro">
                <p>{w.text}</p>
                {here && next < w.lessons.length - 1 && <button className="link" onClick={() => open(lastOf(w.lessons))}>{count ? "Ir directo al examen" : "Ya me lo sé: ir al examen"}</button>}
              </div>
              <div className="av-map" style={{ height, "--at": `${next < 0 ? 0 : complete ? height * 2 : at[next].y}px` } as CSSProperties}>
                {k === 0
                  ? <div className="av-land map" aria-hidden="true"><div className="map-art" dangerouslySetInnerHTML={{ __html: map }} /></div>
                  : <div className="av-land"><Scene zone={w.zone} view={twin && w.zone === "patagonia" ? "perito-moreno" : undefined} /></div>}
                {!complete && <div className="av-veil" aria-hidden="true" />}
                {width > 0 && (
                  <svg className="av-path" width={width} height={height} aria-hidden="true">
                    <path className="halo" d={line(0, points.length - 1)} />
                    <path className="todo" d={line(0, points.length - 1)} />
                    {reached > 0 && <path className="gone" d={line(0, isNew ? reached - 1 : reached)} />}
                    {isNew && <path className="gone draw" pathLength={1} d={line(reached - 1, reached)} />}
                  </svg>
                )}
                <ol>
                  {w.lessons.map((l, i) => {
                    const ok = isDone(s.best, l.id), mine = now?.lesson === l, can = isOpen(worlds, s.best, l.id);
                    const last = l.kind === "examen", { x, y } = at[i];
                    const half = last ? 62 : mine ? 48 : 39;
                    const style: CSSProperties = last ? { top: y - half } : { top: y, ...(x < 50 ? { left: `calc(${x}% - ${half}px)`, maxWidth: `calc(${100 - x}% + ${half - 14}px)` } : { right: `calc(${100 - x}% - ${half}px)`, maxWidth: `calc(${x}% + ${half - 14}px)` }) };
                    return (
                      <li key={l.id}>
                        <button className="av-stop" data-lesson={l.id} data-kind={l.kind} data-side={last ? "below" : x < 50 ? "right" : "left"} data-s={ok ? "done" : mine ? "now" : can ? "open" : "shut"} data-fresh={ok && l.id === fresh ? "" : undefined} data-now={mine ? "" : undefined} aria-disabled={!can} aria-current={mine ? "step" : undefined} style={style} onClick={() => open(l)}>
                          {last && ok ? <span className="av-medal"><Postmark w={w} /></span> : <Medal w={w} l={l}>{ok && <i className="av-tick"><Icon name="check" size={16} /></i>}</Medal>}
                          <span className="av-tag">
                            <span className="sr">{KIND[l.kind]}, parada {i + 1} de {w.lessons.length}: </span>
                            <b>{l.title}</b>
                            {mine && <><span>{l.goal}</span><em>{waiting ? "Seguir donde lo dejaste" : last ? "Hacer el examen" : "Empezar"}</em></>}
                            <span className="sr">{ok ? ". Hecha, se puede repetir" : can ? "" : ". Cerrada todavía"}</span>
                            {shut === l.id && <span className="av-why">{here ? `Antes, «${now!.lesson.title}».` : `Se abre al completar ${worlds[k - 1]?.name ?? "lo anterior"}.`}</span>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>
          );
        })}
      </div>
      <p className="sr" role="status">{shut && "Esa parada sigue cerrada."}</p>
      {away && <button className="av-back" data-dir={away} onClick={() => show(now?.lesson.id, true)} aria-label="Ir a donde ibas"><Glyph name="down" size={22} /></button>}
    </main>
  );
}

/* ================= a lesson ================= */

function Puerta({ world, lesson }: { world: World; lesson: Lesson }) {
  const s = useStore();
  // Decided on arrival: finishing the lesson must not change it under your feet.
  const [ok] = useState(() => isOpen(worlds, s.best, lesson.id));
  const [run, setRun] = useState(0);
  return ok ? <Leccion key={run} world={world} lesson={lesson} again={() => setRun(run + 1)} /> : <Cerrada />;
}

type Mark = { av: true; from: boolean; guard?: boolean };
const spot = () => ((history.state as Mark | null)?.av ? (history.state as Mark) : undefined);

/**
 * Leaving half way asks first, also with the phone's own back button: once there is progress an extra
 * history entry waits in front, so "back" lands on the same address and we can ask.
 */
function useExit(dirty: boolean, finished: boolean) {
  const [asking, setAsking] = useState(false);
  const leaving = useRef(false);
  const live = useRef({ dirty, finished });
  live.current = { dirty, finished };

  const leave = useCallback(() => {
    leaving.current = true;
    const at = spot();
    const home = () => location.replace(`#/${HOME}`);
    if (at?.from) history.go(at.guard ? -2 : -1);
    else if (at?.guard) { addEventListener("popstate", home, { once: true }); history.back(); } // opened from a link: drop the extra entry first
    else home();
  }, []);
  const guard = () => { const at = spot(); if (!at?.guard) history.pushState({ av: true, from: at?.from ?? false, guard: true } satisfies Mark, ""); };

  useEffect(() => {
    if (trip.fromRoute) { trip.fromRoute = false; history.replaceState({ av: true, from: true } satisfies Mark, ""); }
    const here = location.hash;
    const onPop = () => {
      if (leaving.current || location.hash !== here) return;
      if (spot()?.guard) return setAsking(false);
      if (live.current.finished || !live.current.dirty) leave();
      else setAsking(true);
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [leave]);
  useEffect(() => { if (dirty) guard(); }, [dirty]);

  return { asking, leave, stay: () => { setAsking(false); guard(); }, close: () => (dirty && !finished ? setAsking(true) : leave()) };
}

function Leccion({ world, lesson, again }: { world: World; lesson: Lesson; again: () => void }) {
  const s = useStore();
  const isExam = lesson.kind === "examen";
  const [half] = useState(() => thaw(paused.get(), lesson.id, worlds));
  const [ses, setSes] = useState(() => half?.ses ?? start(build(world, lesson, s.best, worlds.slice(0, worlds.indexOf(world)))));
  const [turn, setTurn] = useState(0);
  const [answer, setAnswer] = useState<Answer>();
  const [checked, setChecked] = useState<boolean | null>(null);
  const [slips, setSlips] = useState<Item[]>(half?.slips ?? []);
  const [lost, setLost] = useState(false);
  const stamp = useRef(performance.now());
  const saved = useRef(false);
  const item = ses.queue[0];
  const finished = !item;
  const exit = useExit(turn > 0, finished);

  useEffect(() => {
    if (!finished || saved.current) return;
    saved.current = true;
    paused.set(null);
    const r = reward(world, lesson, ses);
    if (!r.lessons.length) return;
    trip.done = lesson.id;
    trip.toEnd = !!current(worlds, s.best) && !current(worlds, { ...s.best, ...Object.fromEntries(r.lessons.map((l) => [`av:${l}`, 1])) });
    if (trip.toEnd && !s.notes["av:fecha"]) s.keep("av:fecha", today());
    r.lessons.forEach((l) => s.record(`av:${l}`, 1));
    r.cards.forEach((c) => s.answer(c, true, LEARNED_AT));
  }, [finished]); // eslint-disable-line

  // The answer must stay in sight above the correction, however small the phone.
  useLayoutEffect(() => {
    if (checked === null) return;
    // Its height, not its place: it is still sliding in.
    const foot = innerHeight - document.querySelector<HTMLElement>(".av-foot")!.offsetHeight - 12, head = document.querySelector(".av-top")!.getBoundingClientRect().bottom + 6;
    const span = (q: string) => { const b = [...document.querySelectorAll(`.av-step .answers ${q}, .av-step .av-plates ${q}`)].map((e) => e.getBoundingClientRect()); return b.length ? { top: Math.min(...b.map((v) => v.top)), bottom: Math.max(...b.map((v) => v.bottom)) } : undefined; };
    const both = span(":is([data-r=ok], [data-r=no])"), good = span("[data-r=ok]");
    const see = both && both.bottom - both.top <= foot - head ? both : good ?? both;
    if (see && see.bottom > foot) window.scrollBy({ top: see.bottom - foot, behavior: "instant" });
  }, [checked]);

  // Without its photo, a question that asks to look at it makes no sense: on to the next one.
  const blind = !!item && item.step.t !== "leer" && checked === null && mustSee(item.step) && (lost || !photoOf((item.step as { pic: Pic }).pic));
  useEffect(() => {
    if (!blind) return;
    setSes(skip(ses)); setSlips(slips.filter((y) => y.key !== item.key)); setAnswer(undefined); setLost(false); setTurn(turn + 1);
  }, [blind]); // eslint-disable-line

  if (!item) return <Fin world={world} lesson={lesson} ok={passed(lesson, ses)} hits={ses.asked - ses.missed.length} asked={ses.asked} slips={slips} onDone={exit.leave} again={again} />;

  const x = item.step;
  const reading = x.t === "leer";
  const pic = "pic" in x ? x.pic : undefined;
  const wantsPhoto = x.t === "imagen" ? x.as === "foto" : pic?.as === "foto" && !isSpecial(pic);
  const drawn = wantsPhoto && (lost || (x.t === "imagen" ? !allPhotos(x.ids) : !photoOf(pic!)));
  const say = (t: string) => (drawn ? asPlates(t) : t);
  const next = () => {
    if (!reading && checked === null) {
      const ok = isRight(x, answer!);
      const missed = !ok && !item.again ? [...slips, item] : slips;
      setChecked(ok); setSlips(missed);
      stamp.current = performance.now();
      if (!item.again) {
        const n = mark(s.best, item.key, ok);
        if (n !== undefined) s.record(item.key, n);
      }
      // Kept from the moment it is corrected: coming back never gives a second go at the same question.
      paused.set(freeze(lesson.id, advance(ses, ok, !isExam), missed));
      return;
    }
    if (performance.now() - stamp.current < CALM) return;
    stamp.current = performance.now();
    const after = advance(ses, reading || checked === true, !isExam);
    paused.set(freeze(lesson.id, after, slips));
    setSes(after);
    setAnswer(undefined); setChecked(null); setLost(false); setTurn(turn + 1);
    window.scrollTo(0, 0);
  };
  const story = reading ? (lesson.steps ?? []).filter((y) => y.t === "leer").indexOf(x) : 0;

  return (
    <main className="av-lesson av-w" data-zone={world.zone} data-first={world === worlds[0] ? "" : undefined}>
      <header className="av-top">
        <button className="round" onClick={exit.close} aria-label="Salir de la lección"><Icon name="close" /></button>
        <div className="av-progress" role="progressbar" aria-label="Avance" aria-valuenow={ses.solved} aria-valuemin={0} aria-valuemax={ses.total}><i style={{ width: `${((ses.solved + (checked ? 1 : 0)) / ses.total) * 100}%` }} /></div>
        <h1 className="sr">{lesson.title}</h1>
      </header>
      <div className="av-step" key={turn}>
        {reading ? <Lectura x={x} land={landOf(world, lesson, story)} /> : <Ejercicio x={x} say={say} drawn={drawn} onLost={() => setLost(true)} again={!!item.again} answer={answer} checked={checked} onAnswer={(a) => checked === null && setAnswer(a)} />}
      </div>
      <footer className="av-foot" data-ok={checked ?? undefined}>
        <div className="av-verdict" role="status">{!reading && checked !== null && <><h3>{checked ? "Correcto" : "No era eso"}</h3>{!checked && x.t !== "parejas" && x.t !== "orden" && <Solucion x={x} />}{x.why && <p>{say(x.why)}</p>}{x.t === "imagen" && wantsPhoto && !drawn && <p className="av-credit">Fotos: {x.ids.map((i) => `${photos[i][0].by} (${photos[i][0].lic})`).join("; ")}</p>}</>}</div>
        <button className="big" disabled={!reading && checked === null && !isReady(x, answer)} onClick={next}>{reading || checked !== null ? "Continuar" : "Comprobar"}</button>
      </footer>
      {exit.asking && <Salir exam={isExam} onStay={exit.stay} onLeave={exit.leave} />}
    </main>
  );
}

function Salir({ exam, onStay, onLeave }: { exam: boolean; onStay: () => void; onLeave: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  // Closing it before it leaves the page is what gives the focus back.
  useLayoutEffect(() => {
    const box = ref.current!;
    box.showModal();
    return () => { box.close(); if (document.activeElement === document.body) document.querySelector<HTMLElement>(".av-step h2")?.focus({ preventScroll: true }); };
  }, []);
  return (
    <dialog className="av-ask" ref={ref} aria-labelledby="av-ask" onCancel={(e) => { e.preventDefault(); onStay(); }}>
      <h2 id="av-ask">{exam ? "¿Dejar el examen?" : "¿Dejar la lección?"}</h2>
      <p>Lo hecho hasta aquí se guarda: podrás seguir donde lo dejaste.</p>
      <button className="big" onClick={onStay}>Seguir aquí</button>
      <button className="big alt" onClick={onLeave}>Salir</button>
    </dialog>
  );
}

/** Heading of each screen: takes the focus when it arrives, so a screen reader starts there. */
function Titulo({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <h2 ref={ref} tabIndex={-1} className={className}>{children}</h2>;
}

const photoOf = (p: Pic) => photos[p.id]?.find((f) => f.n === (p.n ?? 1)) ?? (p.n ? undefined : photos[p.id]?.[0]);

/** A drawing, its silhouette or a photo. If a photo won't load, the drawing takes its place, unless it would show another sex or age. */
function Imagen({ pic, hidden, drawn, onLost }: { pic: Pic; hidden?: boolean; drawn?: boolean; onLost?: () => void }) {
  const [lost, setLost] = useState(false);
  const photo = pic.as === "foto" && !lost && !drawn ? photoOf(pic) : undefined;
  const dark = pic.as === "silueta" && hidden;
  if (isSpecial(pic) && !photo) return null;
  const alt = !hidden ? cardById[pic.id]?.commonName ?? "" : photo ? "Foto por reconocer" : dark ? "Silueta por reconocer" : "Ilustración por reconocer";
  return (
    <figure className={`av-pic${photo ? " photo" : ""}`}>
      <img src={photo?.src ?? art[pic.id]} alt={alt} className={dark ? "shadow" : pic.as === "silueta" ? "reveal" : undefined} onError={photo ? () => { setLost(true); onLost?.(); } : undefined} />
      {photo && !hidden && <figcaption>Foto: {photo.by}, {photo.lic}</figcaption>}
    </figure>
  );
}

/** Small picture for the list of misses. */
function Miniatura({ pic }: { pic: Pic }) {
  const [lost, setLost] = useState(false);
  const photo = pic.as === "foto" && !lost ? photoOf(pic) : undefined;
  if (isSpecial(pic) && !photo) return null;
  return <img className={photo ? "photo" : undefined} src={photo?.src ?? art[pic.id]} alt={cardById[pic.id]?.commonName ?? ""} onError={photo ? () => setLost(true) : undefined} />;
}

/** The whole route on one map: where each stage is. */
const RutaMapa = () => (
  <div className="av-mapa" role="img" aria-label={`Mapa de Argentina con la ruta: ${zones.map((z, i) => `${i + 1}, ${z.name}`).join("; ")}`}>
    <div className="map">
      <div className="map-art" dangerouslySetInnerHTML={{ __html: map }} />
      <svg viewBox="0 0 100 150" aria-hidden="true"><path className="route" pathLength="1" d="M76.5 24.4Q83.5 42.0 64.5 59.6Q60.5 98.0 21.6 120.4" /></svg>
      {zones.map((z, i) => <span key={z.id} className="av-place" data-at={z.id} style={{ left: `${z.pin[0]}%`, top: `${z.pin[1]}%` }} aria-hidden="true"><i>{i + 1}</i><b>{z.name}</b></span>)}
    </div>
  </div>
);
const landOfView = (v: View) => ({ zone: (v === "perito-moreno" ? "patagonia" : v) as ZoneId, view: v });

function Lectura({ x, land }: { x: Extract<Item["step"], { t: "leer" }>; land: { zone: ZoneId; view?: string } }) {
  const [lost, setLost] = useState(false);
  return (
    <article className="av-read">
      {x.pic && !(isSpecial(x.pic) && (lost || !photoOf(x.pic))) ? <Imagen pic={x.pic} onLost={() => setLost(true)} /> : x.view === "mapa" ? <RutaMapa /> : <div className="av-strip"><Scene {...(x.view ? landOfView(x.view) : land)} /></div>}
      <Titulo>{x.title}</Titulo>
      {x.text.split(/\n+/).map((p) => <p key={p}>{p}</p>)}
    </article>
  );
}

function Solucion({ x }: { x: Exercise }) {
  if (x.t === "vf") return <p className="av-sol">Es {x.answer ? "verdadero" : "falso"}.</p>;
  if (x.t === "imagen") return <p className="av-sol">{cardById[x.answer]?.commonName}</p>;
  if (x.t === "orden") return <ol className="av-sol">{x.items.map((i) => <li key={i}>{i}</li>)}</ol>;
  if (x.t === "parejas") return <ul className="av-sol">{x.pairs.map(([a, b]) => <li key={a}>{a}: {b.replace(/ °/g, "\u00a0°")}</li>)}</ul>;
  return <p className="av-sol">{x.options[x.answer]}</p>;
}

type Play = { answer?: Answer; checked: boolean | null; onAnswer: (a: Answer) => void };
const look = (checked: boolean | null, right: boolean, mine: boolean) => (checked === null ? undefined : right ? "ok" : mine ? "no" : "off");

function Ejercicio({ x, again, say, drawn, onLost, ...play }: { x: Exercise; again: boolean; say: (t: string) => string; drawn: boolean; onLost: () => void } & Play) {
  const { answer, checked, onAnswer } = play;
  const hidden = checked === null;
  const opts = useMemo(() => mix(x.t === "elige" || x.t === "hueco" ? x.options : x.t === "imagen" ? x.ids : []), [x]);
  const pic = "pic" in x ? x.pic : undefined;
  return (
    <div className="av-ask-body" data-t={x.t} data-pic={pic ? "" : undefined}>
      {again && <p className="av-again">Repaso de un fallo</p>}
      {pic && <Imagen pic={pic} hidden={hidden} drawn={drawn} onLost={onLost} />}
      {x.t === "vf" && <p className="av-hint">¿Verdadero o falso?</p>}
      {x.t === "hueco" ? (
        <><p className="av-hint">Completa la frase</p>
          <Titulo className="av-gap">{say(x.text).split("___")[0]}<span data-r={look(checked, answer === x.answer, true)}>{typeof answer === "number" ? x.options[answer] : <span className="sr">hueco</span>}</span>{say(x.text).split("___")[1]}</Titulo></>
      ) : <Titulo>{say(x.q)}</Titulo>}

      {(x.t === "elige" || x.t === "hueco") && (
        <div className="answers" role="group" aria-label="Respuestas">
          {opts.map((o) => { const i = x.options.indexOf(o); return <button key={o} aria-pressed={answer === i} aria-disabled={!hidden} data-r={look(checked, i === x.answer, answer === i)} onClick={() => onAnswer(i)}>{o}</button>; })}
        </div>
      )}
      {x.t === "vf" && (
        <div className="answers pair" role="group" aria-label="Respuestas">
          {[true, false].map((v) => <button key={String(v)} aria-pressed={answer === v} aria-disabled={!hidden} data-r={look(checked, v === x.answer, answer === v)} onClick={() => onAnswer(v)}>{v ? "Verdadero" : "Falso"}</button>)}
        </div>
      )}
      {x.t === "imagen" && <Laminas x={x} ids={opts} real={x.as === "foto" && !drawn} onLost={onLost} {...play} />}
      {x.t === "orden" && <Orden x={x} {...play} />}
      {x.t === "parejas" && <Parejas x={x} {...play} />}
    </div>
  );
}

const allPhotos = (ids: string[]) => ids.every((i) => photos[i]?.[0]);

/** One missing photo would give the answer away, so either all are photos (`real`) or none is. */
function Laminas({ x, ids, real, onLost, answer, checked, onAnswer }: { x: Extract<Exercise, { t: "imagen" }>; ids: string[]; real: boolean; onLost: () => void } & Play) {
  return (
    <div className="av-plates" data-n={ids.length} role="group" aria-label="Láminas">
      {ids.map((id, k) => (
        <button key={id} className={real ? "photo" : undefined} aria-pressed={answer === id} aria-disabled={checked !== null} data-id={id} data-r={look(checked, id === x.answer, answer === id)} aria-label={checked === null ? `Lámina ${k + 1}` : cardById[id]?.commonName} onClick={() => onAnswer(id)}>
          <img src={real ? photos[id][0].src : art[id]} alt="" className={x.as === "silueta" ? (checked === null ? "shadow" : "reveal") : undefined} onError={real ? onLost : undefined} />
          {checked !== null && <span>{cardById[id]?.commonName}</span>}
        </button>
      ))}
    </div>
  );
}

/** Once checked, the list settles in its right order and says where each one had been put. */
function Orden({ x, answer, checked, onAnswer }: { x: Extract<Exercise, { t: "orden" }> } & Play) {
  const [list] = useState(() => mix(x.items));
  const mine = (answer as string[] | undefined) ?? [];
  if (checked !== null)
    return (
      <>
        <p className="av-hint">{checked ? "Así van, en orden" : "Este es el orden. Marcados, los que estaban en otro sitio"}</p>
        <ol className="answers numbered fixed">
          {x.items.map((o, i) => { const at = mine.indexOf(o); return <li key={o} data-r={at === i ? "ok" : "no"}><i>{i + 1}</i><span>{o}</span>{at !== i && <small>pusiste {at + 1}.º</small>}</li>; })}
        </ol>
      </>
    );
  return (
    <>
      <p className="av-hint">Tócalos en orden, del primero al último</p>
      <div className="answers numbered" role="group" aria-label="Elementos por ordenar">
        {list.map((o) => { const at = mine.indexOf(o); return <button key={o} aria-pressed={at >= 0} onClick={() => onAnswer(at >= 0 ? mine.filter((v) => v !== o) : [...mine, o])}><i>{at >= 0 ? at + 1 : ""}</i><span>{o}</span></button>; })}
      </div>
    </>
  );
}

/** Once checked, every row shows a true pair; the ones joined wrongly are marked. */
function Parejas({ x, answer, checked, onAnswer }: { x: Extract<Exercise, { t: "parejas" }> } & Play) {
  const [lefts] = useState(() => mix(x.pairs.map((p) => p[0])));
  const [rights] = useState(() => mix(lefts.map((l) => x.pairs.find((p) => p[0] === l)![1])));
  const [held, setHeld] = useState<[0 | 1, string] | null>(null);
  const mine = (answer as Record<string, string> | undefined) ?? {};
  const good = Object.fromEntries(x.pairs);
  const tap = (side: 0 | 1, v: string) => {
    const old = Object.keys(mine).find((l) => (side ? mine[l] === v : l === v));
    if (old) { const rest = { ...mine }; delete rest[old]; onAnswer(rest); setHeld([side, v]); return; }
    if (!held || held[0] === side) { setHeld(held?.[1] === v ? null : [side, v]); return; }
    const now = { ...mine, [side ? held[1] : v]: side ? v : held[1] };
    const freeL = lefts.filter((l) => !(l in now)), freeR = rights.filter((r) => !Object.values(now).includes(r));
    if (freeL.length === 1) now[freeL[0]] = freeR[0]; // the last pair makes itself
    setHeld(null); onAnswer(now);
  };
  const cell = (side: 0 | 1, v: string) => {
    const left = side ? lefts.find((l) => mine[l] === v) : v in mine ? v : undefined;
    const n = left === undefined ? 0 : lefts.indexOf(left) + 1;
    const up = held?.[0] === side && held[1] === v;
    return <button key={v} aria-pressed={up || n > 0} data-held={up ? "" : undefined} onClick={() => tap(side, v)}><span>{v}</span>{n > 0 && <i><span className="sr">pareja </span>{n}</i>}</button>;
  };
  if (checked !== null)
    return (
      <>
        <p className="av-hint">{checked ? "Bien unidas" : "Estas son las parejas. Marcadas, las que habías unido mal"}</p>
        <ul className="answers av-pairs fixed">
          {lefts.map((l) => <li key={l} data-r={mine[l] === good[l] ? "ok" : "no"}><span>{l}</span><span>{good[l]}</span></li>)}
        </ul>
      </>
    );
  // Row by row, so both sides of a line share the same height.
  return (
    <>
      <p className="av-hint">Toca uno de cada lado para unirlos</p>
      <div className="answers av-pairs" role="group" aria-label="Parejas">{lefts.flatMap((l, i) => [cell(0, l), cell(1, rights[i])])}</div>
    </>
  );
}

/* ================= endings ================= */

const Plates = ({ ids }: { ids: string[] }) => (
  <ul className="av-won">{ids.map((id, i) => cardById[id] && <li key={id} style={{ "--i": Math.min(i, 12) } as CSSProperties}><span><img src={art[id]} alt="" /></span>{cardById[id].commonName}</li>)}</ul>
);

function Fin({ world, lesson, ok, hits, asked, slips, onDone, again }: { world: World; lesson: Lesson; ok: boolean; hits: number; asked: number; slips: Item[]; onDone: () => void; again: () => void }) {
  const isExam = lesson.kind === "examen";
  const [born] = useState(() => performance.now());
  const calm = (then: () => void) => () => { if (performance.now() - born >= CALM) then(); };
  const won = isExam ? [...new Set(world.lessons.flatMap((l) => l.cards ?? []))] : lesson.cards ?? [];
  return (
    <main className="av-lesson av-w av-end" data-zone={world.zone} data-first={world === worlds[0] ? "" : undefined}>
      <div className="av-step">
        {ok && (isExam ? <Postmark w={world} size={168} /> : <div className="av-strip"><Scene {...landOf(world, lesson)} /><span className="av-seal"><Icon name="check" size={44} /></span></div>)}
        <h1 className="sr">{lesson.title}</h1>
        <Titulo>{!isExam ? lesson.title : ok ? `${world.name}, completo` : hits >= needed(asked) - 2 ? "Por poco" : "Todavía no"}</Titulo>
        <p className="lead">
          {isExam ? ok ? `Examen aprobado: ${hits} de ${asked}.` : `${hits} de ${asked}. Se aprueba con ${needed(asked)}. Esto es lo que ha fallado:`
            : hits === asked ? `${asked} de ${asked}, a la primera.` : `${hits} de ${asked} a la primera. El resto, después de repasarlo.`}
        </p>
        {ok && won.length > 0 && <><p className="note">{won.length === 1 ? "Ya está a color en la guía." : "Ya están a color en la guía."}</p><Plates ids={won} /></>}
        {!ok && <ul className="av-slips">{slips.map(({ key, step }) => {
          if (step.t === "leer") return null;
          const pic: Pic | undefined = step.t === "imagen" ? { id: step.answer, as: step.as } : "pic" in step ? step.pic : undefined;
          return <li key={key} data-pic={pic ? "" : undefined}>{pic && <Miniatura pic={pic} />}<div><b>{step.t === "hueco" ? step.text.replace("___", "…") : step.q}</b><Solucion x={step} />{step.why && <p>{step.why}</p>}{pic?.as === "foto" && photoOf(pic) && <small>Foto: {photoOf(pic)!.by}, {photoOf(pic)!.lic}</small>}</div></li>;
        })}</ul>}
      </div>
      <footer className="av-foot">
        {ok ? <button className="big" onClick={calm(onDone)}>Seguir la ruta</button>
          : <div className="two"><button className="big" onClick={calm(again)}>Otro intento</button><button className="big alt" onClick={calm(onDone)}>Volver a la ruta</button></div>}
      </footer>
    </main>
  );
}

function Final() {
  const s = useStore();
  const names = [1, 2].map((n) => s.notes[`name${n}`]?.trim()).filter(Boolean);
  const when = s.notes["av:fecha"];
  return (
    <main className="page av av-final">
      <header className="bar"><button className="round" onClick={() => go(HOME)} aria-label="Volver"><Icon name="back" /></button><h1>Fin de la ruta</h1></header>
      <section className="av-diploma av-w" data-zone="buenos-aires">
        <div className="av-frieze" aria-hidden="true">{zones.map((z) => <span key={z.id}><Scene zone={z.id} /></span>)}</div>
        <p className="note">Cuaderno de expedición</p>
        <h2>Argentina, de punta a punta</h2>
        {names.length > 0 && <p className="lead">{names.join(" y ")}</p>}
        <p>{worlds.length} mundos, {lessonCount} paradas y {cards.length} cartas reconocidas, entre {zoneById.iguazu.name}, {zoneById["buenos-aires"].name} y {zoneById.patagonia.name}.</p>
        <div className="av-marks">{worlds.map((w) => <span key={w.id} className="av-w" data-zone={w.zone} data-first={w === worlds[0] ? "" : undefined}><Postmark w={w} /></span>)}</div>
        {when && <p className="note">{new Date(`${when}T12:00:00`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</p>}
      </section>
      <section className="body">
        <h2>Las {cards.length} cartas</h2>
        <p>Todas a color. Falta verlas allí.</p>
        <div className="av-all">{cards.map((c) => <button key={c.id} data-zone={c.home} aria-label={c.commonName} onClick={() => go(`${c.kind === "lugar" ? "lugar" : "animal"}/${c.id}`)}><img src={art[c.id]} alt="" loading="lazy" /></button>)}</div>
        <button className="big" onClick={() => go("album")}>Ir a la guía</button>
      </section>
    </main>
  );
}
