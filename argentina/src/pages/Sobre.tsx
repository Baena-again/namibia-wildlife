import { useState } from "react";
import { cards } from "../data/cards";
import { art } from "../data/art";
import { pills, type Pill } from "../data/pills";
import type { Card } from "../data/types";
import { nextPack, options, shuffle } from "../lib/engine";
import { useStore } from "../lib/store";
import { go } from "../lib/route";
import { Scene } from "../Scene";
import { Page, Sticker, useFocusOn } from "../ui";
import { PillCard } from "./Hoy";

type Q = { kind: "animal"; a: Card; opts: Card[] } | { kind: "pill"; p: Pill };

export function Sobre() {
  const s = useStore();
  const make = () => {
    const pack = nextPack(cards, s.learned);
    const done = s.best.pills ?? 0;
    const pill = pills[done % pills.length];
    const qs: Q[] = [...shuffle(pack).map((a) => ({ kind: "animal" as const, a, opts: options(a, cards, 3) })), { kind: "pill", p: pill }];
    return { pack, pill, qs, done };
  };
  const [pack, setPack] = useState(make);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const focus = useFocusOn<HTMLHeadingElement>(`${open}${step}`);
  const q = pack.qs[step - 4];

  if (!open)
    return (
      <Page title="Lección" back="" zone={pack.pack[0].home}>
        <button className="pack" onClick={() => setOpen(true)}>
          <Scene zone={pack.pack[0].home} animals={false} />
          <span className="trio" aria-hidden="true">{pack.pack.map((a) => <img key={a.id} className="shadow" src={art[a.id]} alt="" />)}</span>
          <b>Tres fichas, una historia</b><small>Empezar</small>
        </button>
        <p className="note">Dos minutos. Las que reconozcáis pasan a color en la guía.</p>
      </Page>
    );

  const next = () => { setPicked(null); setStep(step + 1); };
  const dots = <div className="dots" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} data-on={i <= step} />)}</div>;

  if (step < 3) {
    const a = pack.pack[step];
    return (
      <Page title={`Ficha ${step + 1} de 3`} back="" zone={a.home}>
        {dots}
        <article className="learn" key={a.id}>
          <div className="learn-art"><img src={art[a.id]} alt={a.commonName} /></div>
          <h2 ref={focus} tabIndex={-1}>{a.commonName}</h2>
          <p><b>{a.kind === "lugar" ? "En qué fijarse." : "Cómo reconocerlo."}</b> {a.distinguish}</p>
          <p>{a.funFacts[0]}</p>
        </article>
        <button className="big sticky" onClick={next}>{step < 2 ? "Siguiente ficha" : "Y una historia"}</button>
      </Page>
    );
  }
  if (step === 3)
    return (
      <Page title="Una historia" back="" zone={pack.pill.zone}>
        {dots}<h2 ref={focus} tabIndex={-1} className="sr">{pack.pill.title}</h2>
        <PillCard id={pack.pill.id} open />
        <button className="big sticky" onClick={next}>A ver qué recuerdas</button>
      </Page>
    );
  if (q) {
    const isA = q.kind === "animal";
    const opts = isA ? q.opts.map((o) => o.commonName) : q.p.quiz.options;
    const good = isA ? q.opts.findIndex((o) => o.id === q.a.id) : q.p.quiz.answer;
    const choose = (i: number) => {
      if (picked !== null) return;
      setPicked(i);
      if (i === good) setHits(hits + 1);
      if (isA) s.answer(q.a.id, i === good, 2);
    };
    return (
      <Page title={`Pregunta ${step - 3} de 4`} back="" zone={isA ? q.a.home : q.p.zone}>
        {dots}
        {isA && <div className="learn-art"><img src={art[q.a.id]} alt="Ilustración por reconocer" /></div>}
        <h2 ref={focus} tabIndex={-1}>{isA ? "¿Cómo se llama?" : q.p.quiz.q}</h2>
        <Answers opts={opts} good={good} picked={picked} onPick={choose} />
        {picked !== null && <button className="big sticky" onClick={() => { if (step === 7) s.record("pills", pack.done + 1); next(); }}>{step < 7 ? "Siguiente" : "Ver resultado"}</button>}
      </Page>
    );
  }
  return (
    <Page title="Lección terminada" back="" zone="iguazu">
      <h2 ref={focus} tabIndex={-1} className="score">{hits} de 4</h2>
      <p className="center">{hits === 4 ? "Pleno. Las tres ya están a color en la guía." : hits === 0 ? "Volverán en la próxima lección." : "Las que has acertado cogen color. Las demás volverán en otra lección."}</p>
      <div className="stickers">{pack.pack.map((a) => <Sticker key={a.id} a={a} />)}</div>
      <div className="two">
        <button className="big" onClick={() => { setPack(make()); setStep(0); setHits(0); setOpen(false); }}>Otra lección</button>
        <button className="big alt" onClick={() => go("album")}>Ir a la guía</button>
      </div>
    </Page>
  );
}

export function Answers({ opts, good, picked, onPick }: { opts: string[]; good: number; picked: number | null; onPick: (i: number) => void }) {
  return (
    <>
      <div className="answers">
        {opts.map((o, i) => (
          <button key={o} onClick={() => onPick(i)} aria-disabled={picked !== null} data-r={picked === null ? undefined : i === good ? "ok" : i === picked ? "no" : "off"}>{o}</button>
        ))}
      </div>
      <p className="verdict" role="status">{picked === null ? "" : picked === good ? "Correcto." : `La respuesta: ${opts[good]}.`}</p>
    </>
  );
}
