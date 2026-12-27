import { lazy, Suspense } from "react";
import { Page } from "../ui";

/** The adventure and its texts travel apart, so the app opens without waiting for them. */
const load = () => import("./Aventura");
const Screen = lazy(() => load().then((m) => ({ default: m.Aventura }), () => ({ default: Broken })));
const Card = lazy(() => load().then((m) => ({ default: m.AventuraCard }), () => ({ default: () => null })));

function Broken(_: { id?: string }) {
  return <Page title="Aventura" back="juegos"><p className="lead">No se ha podido abrir. Cierra la app y vuelve a entrar.</p></Page>;
}

export const Aventura = ({ id }: { id?: string }) => <Suspense fallback={<main className="page" aria-busy="true"><h1 className="sr">Aventura</h1></main>}><Screen id={id} /></Suspense>;
export const AventuraCard = (p: { scene?: boolean; line?: boolean }) => <Suspense fallback={<div className={p.line ? "row" : `av-card wait${p.scene ? " tall" : ""}`} aria-hidden="true" />}><Card {...p} /></Suspense>;
