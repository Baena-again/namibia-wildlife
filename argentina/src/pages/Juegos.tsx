import { useEffect, useMemo, useRef, useState } from "react";
import { animals, animalById } from "../data/animals";
import { art } from "../data/art";
import { confusables } from "../data/confusables";
import { pills } from "../data/pills";
import { bingo } from "../data/trip";
import { days } from "../data/itinerary";
import type { Animal, ZoneId } from "../data/types";
import { bingoLines, isLearned, options, shuffle, weightPair } from "../lib/engine";
import { useStore } from "../lib/store";
import { go, today } from "../lib/route";
import { Confetti, Icon, Page, useFocusOn } from "../ui";
import { Names, Seg } from "./Hoy";
import { Answers } from "./Sobre";

const GAMES = [
  { to: "siluetas", name: "Siluetas", text: "Diez sombras. ¿A cuántas les pones nombre?", img: "south-american-coati", z: "iguazu", best: "de 10" },
  { to: "mano-a-mano", name: "Mano a mano", text: "Dos personas, un móvil en la mesa. Gana quien llegue a 5.", img: "monk-parakeet", z: "buenos-aires" },
  { to: "parecidos", name: "Parecidos", text: "Tres zorros y otros líos. Aprende el truco para distinguirlos.", img: "culpeo-fox", z: "patagonia", best: "de 8" },
  { to: "peso", name: "¿Quién pesa más?", text: "Sigue la racha hasta que falles.", img: "lowland-tapir", z: "iguazu", best: "seguidas" },
  { to: "trivia", name: "Trivia de viaje", text: "Historia y rarezas de las tres etapas.", img: "rufous-hornero", z: "buenos-aires", best: "de 8" },
  { to: "bingo", name: "Bingo", text: "Un cartón por etapa. Este se juega allí.", img: "guanaco", z: "patagonia" },
];

export function Juegos() {
  const s = useStore();
  return (
    <Page title="Juegos">
      <div className="games">
        {GAMES.map((g) => (
          <button key={g.to} className="game" data-zone={g.z} onClick={() => go(`juegos/${g.to}`)}>
            <img src={art[g.img]} alt="" className={g.to === "siluetas" ? "shadow" : ""} />
            <span><b>{g.name}</b>{g.text}{g.best && s.best[g.to] ? <em>Récord: {s.best[g.to]} {g.best}</em> : null}</span>
          </button>
        ))}
      </div>
    </Page>
  );
}

function End({ game, hits, total, again }: { game: string; hits: number; total?: number; again: () => void }) {
  const s = useStore();
  const [before] = useState(s.best[game] ?? 0);
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { s.record(game, hits); ref.current?.focus(); }, []); // eslint-disable-line
  const record = hits > before;
  return (
    <div className="end">
      {(record || hits === total) && hits > 0 && <Confetti />}
      <h2 className="score" ref={ref} tabIndex={-1}>{total ? `${hits} de ${total}` : hits}</h2>
      <p className="center">{hits === total ? "Impecable. Ni un guardaparques." : record && before > 0 ? `Nuevo récord. Antes: ${before}.` : before ? `Tu récord es ${Math.max(before, hits)}.` : "Primera marca puesta. Ahora, a superarla."}</p>
      <div className="two"><button className="big" onClick={again}>Otra vez</button><button className="big alt" onClick={() => go("juegos")}>Otros juegos</button></div>
    </div>
  );
}

const Count = ({ i, n }: { i: number; n: number }) => <div className="dots" role="img" aria-label={`Ronda ${i + 1} de ${n}`}>{Array.from({ length: n }, (_, k) => <i key={k} data-on={k <= i} />)}</div>;

/** What you know least comes first, so the game always teaches something. */
const deal = (learned: Record<string, number>, n: number): Animal[] =>
  [...shuffle(animals.filter((a) => !isLearned(learned, a.id))).slice(0, Math.ceil(n * 0.6)), ...shuffle(animals)].filter((a, i, l) => l.indexOf(a) === i).slice(0, n);

export function Siluetas() {
  const s = useStore();
  const make = () => shuffle(deal(s.learned, 10)).map((a) => ({ a, opts: options(a, animals, 4) }));
  const [qs, setQs] = useState(make);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const q = qs[i];
  if (!q) return <Page title="Siluetas" back="juegos" zone="iguazu"><End game="siluetas" hits={hits} total={10} again={() => { setQs(make()); setI(0); setHits(0); }} /></Page>;
  const good = q.opts.indexOf(q.a);
  return (
    <Page title="Siluetas" back="juegos" zone={picked === null ? "iguazu" : q.a.home}>
      <Count i={i} n={10} />
      <div className="learn-art"><img key={q.a.id} className={picked === null ? "shadow" : "reveal"} src={art[q.a.id]} alt={picked === null ? "Silueta de un animal" : q.a.commonName} /></div>
      <Answers opts={q.opts.map((o) => o.commonName)} good={good} picked={picked} onPick={(k) => { if (picked !== null) return; setPicked(k); s.answer(q.a.id, k === good); if (k === good) setHits(hits + 1); }} />
      {picked !== null && <><p>{q.a.funFacts[0]}</p><button className="big sticky" onClick={() => { setI(i + 1); setPicked(null); }}>{i < 9 ? "Siguiente" : "Ver resultado"}</button></>}
    </Page>
  );
}

export function Parecidos() {
  const s = useStore();
  const N = Math.min(8, confusables.length);
  const make = () => shuffle(confusables).slice(0, N).map((c) => ({ ask: Math.random() < 0.5 ? c.a : c.b, order: shuffle([c.a, c.b]), diff: c.diff }));
  const [qs, setQs] = useState(make);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [hits, setHits] = useState(0);
  const ref = useFocusOn<HTMLHeadingElement>(i);
  const q = qs[i];
  if (!q) return <Page title="Parecidos" back="juegos" zone="patagonia"><End game="parecidos" hits={hits} total={N} again={() => { setQs(make()); setI(0); setHits(0); }} /></Page>;
  return (
    <Page title="Parecidos" back="juegos" zone="patagonia">
      <Count i={i} n={N} />
      <h2 ref={ref} tabIndex={-1}>{animalById[q.ask].commonName}: ¿cuál es?</h2>
      <div className="duel">
        {q.order.map((id, k) => (
          <button key={id} data-id={id} aria-label={picked ? animalById[id].commonName : `Opción ${k + 1}`} aria-disabled={picked !== null} data-r={picked === null ? undefined : id === q.ask ? "ok" : id === picked ? "no" : "off"}
            onClick={() => { if (picked) return; setPicked(id); s.answer(q.ask, id === q.ask); if (id === q.ask) setHits(hits + 1); }}>
            <img src={art[id]} alt="" />{picked && <b>{animalById[id].commonName}</b>}
          </button>
        ))}
      </div>
      <p className="verdict" role="status">{picked && (picked === q.ask ? "¡Bien visto!" : "Era el otro.")}</p>
      {picked && <><p className="lead">{q.diff}</p><button className="big sticky" onClick={() => { setI(i + 1); setPicked(null); }}>{i < N - 1 ? "Siguiente" : "Ver resultado"}</button></>}
    </Page>
  );
}

export function Peso() {
  const [pair, setPair] = useState(() => weightPair(animals));
  const [picked, setPicked] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  const [over, setOver] = useState(false);
  const heavy = pair[0].kg! > pair[1].kg! ? pair[0] : pair[1];
  if (over) return <Page title="¿Quién pesa más?" back="juegos" zone="iguazu"><End game="peso" hits={run} again={() => { setPair(weightPair(animals)); setPicked(null); setRun(0); setOver(false); }} /></Page>;
  return (
    <Page title="¿Quién pesa más?" back="juegos" zone="iguazu">
      <p className="center">Racha: <b>{run}</b></p>
      <div className="duel">
        {pair.map((a) => (
          <button key={a.id} aria-disabled={picked !== null} data-id={a.id} data-r={picked === null ? undefined : a === heavy ? "ok" : a.id === picked ? "no" : "off"}
            onClick={() => { if (picked) return; setPicked(a.id); if (a === heavy) setRun(run + 1); }}>
            <img src={art[a.id]} alt="" /><b>{a.commonName}</b>{picked && <span>{a.size?.weight}</span>}
          </button>
        ))}
      </div>
      <p className="verdict" role="status">{picked && (picked === heavy.id ? "¡Correcto!" : `Pesa más: ${heavy.commonName}.`)}</p>
      {picked && <button className="big sticky" onClick={() => { if (picked === heavy.id) { setPair(weightPair(animals, Math.random, pair[1])); setPicked(null); } else setOver(true); }}>{picked === heavy.id ? "Seguir" : "Ver resultado"}</button>}
    </Page>
  );
}

export function Trivia() {
  const make = () => shuffle(pills).slice(0, 8);
  const [qs, setQs] = useState(make);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const ref = useFocusOn<HTMLHeadingElement>(i);
  const p = qs[i];
  if (!p) return <Page title="Trivia de viaje" back="juegos" zone="buenos-aires"><End game="trivia" hits={hits} total={8} again={() => { setQs(make()); setI(0); setHits(0); }} /></Page>;
  return (
    <Page title="Trivia de viaje" back="juegos" zone={p.zone}>
      <Count i={i} n={8} />
      <h2 ref={ref} tabIndex={-1} className="question">{p.quiz.q}</h2>
      <Answers opts={p.quiz.options} good={p.quiz.answer} picked={picked} onPick={(k) => { if (picked !== null) return; setPicked(k); if (k === p.quiz.answer) setHits(hits + 1); }} />
      {picked !== null && <><p className="lead">{p.text}</p><button className="big sticky" onClick={() => { setI(i + 1); setPicked(null); }}>{i < 7 ? "Siguiente" : "Ver resultado"}</button></>}
    </Page>
  );
}

const GOAL = 5;

export function ManoAMano() {
  const s = useStore();
  const [on, setOn] = useState(false);
  const make = () => { const a = shuffle(animals)[0]; return { a, opts: options(a, animals, 3) }; };
  const [q, setQ] = useState(make);
  const [pts, setPts] = useState([0, 0]);
  const [missed, setMissed] = useState<(string | null)[]>([null, null]);
  const [won, setWon] = useState<number | null>(null);
  const names = [0, 1].map((n) => s.notes[`name${n + 1}`]?.trim() || `Jugador ${n + 1}`);
  const over = pts.some((p) => p >= GOAL);
  const settled = won !== null || missed.every(Boolean);

  useEffect(() => {
    if (!settled || over) return;
    const t = setTimeout(() => {
      setQ((old) => { let n = make(); while (n.a.id === old.a.id) n = make(); return n; });
      setMissed([null, null]); setWon(null);
    }, 1900);
    return () => clearTimeout(t);
  }, [settled, over]);

  if (!on)
    return (
      <Page title="Mano a mano" back="juegos" zone="buenos-aires" intro="Dejad el móvil plano entre los dos, uno en cada extremo. Sale una silueta: quien toque antes su nombre se lleva el punto. Si fallas, esperas a la siguiente.">
        <Names />
        <button className="big" onClick={() => setOn(true)}>Empezar</button>
      </Page>
    );

  const tap = (n: number, o: Animal) => {
    if (settled || missed[n] || over) return;
    if (o.id === q.a.id) { setWon(n); setPts(pts.map((p, k) => (k === n ? p + 1 : p))); }
    else setMissed(missed.map((m, k) => (k === n ? o.id : m)));
  };
  const half = (n: number) => (
    <section className={`half h${n}`} aria-label={names[n]}>
      <p><b>{names[n]}</b><strong>{pts[n]}</strong></p>
      <div className="answers">
        {q.opts.map((o) => (
          <button key={o.id} onClick={() => tap(n, o)} data-id={o.id} aria-disabled={settled || !!missed[n]} data-r={settled && o.id === q.a.id ? "ok" : missed[n] === o.id ? "no" : settled || missed[n] ? "off" : undefined}>{o.commonName}</button>
        ))}
      </div>
    </section>
  );
  return (
    <main className="versus">
      {half(1)}
      <div className="mid">
        {over ? (
          <div className="winner"><b>Gana {names[pts[0] >= GOAL ? 0 : 1]}</b>
            <span><button onClick={() => { setPts([0, 0]); setMissed([null, null]); setWon(null); setQ(make()); }}>Revancha</button><button onClick={() => go("juegos")}>Salir</button></span></div>
        ) : (
          <><img className={settled ? "reveal" : "shadow"} src={art[q.a.id]} alt={settled ? q.a.commonName : "Silueta"} /><button className="round quit" onClick={() => go("juegos")} aria-label="Salir"><Icon name="back" /></button></>
        )}
      </div>
      {half(0)}
    </main>
  );
}

export function Bingo() {
  const s = useStore();
  const [zone, setZone] = useState<ZoneId>(days.find((d) => d.id === today())?.zone ?? "iguazu");
  const cells = bingo[zone];
  const marks = cells.map((_, i) => s.bingo[`${zone}:${i}`] ?? false);
  const lines = useMemo(() => bingoLines(marks), [marks.join()]);
  const full = marks.every(Boolean);
  const [party, setParty] = useState(0);
  const was = useRef({ zone, n: lines.length });
  useEffect(() => {
    if (was.current.zone === zone && lines.length > was.current.n) setParty((p) => p + 1);
    was.current = { zone, n: lines.length };
  }, [zone, lines.length]);
  return (
    <Page title="Bingo" back="juegos" zone={zone} intro="Tocad la casilla cuando ocurra. Tres en raya es línea.">
      {party > 0 && <Confetti key={party} />}
      <Seg value={zone} onChange={setZone} />
      <div className="bingo">
        {cells.map((c, i) => <button key={c} aria-pressed={marks[i]} data-line={lines.some((l) => l.includes(i))} onClick={() => s.tick("bingo", `${zone}:${i}`)}>{c}</button>)}
      </div>
      <p className="verdict" role="status">{full ? "¡Bingo! Cartón lleno." : lines.length ? `¡${lines.length === 1 ? "Línea" : `${lines.length} líneas`}! Seguid a por el bingo.` : `${marks.filter(Boolean).length} de 9`}</p>
    </Page>
  );
}
