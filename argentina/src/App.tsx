import { useRoute } from "./lib/route";
import { useStore } from "./lib/store";
import { Icon, type IconName } from "./ui";
import { Hoy, Capsula, PlanB, Apuesta } from "./pages/Hoy";
import { Album, AnimalPage, Identificar } from "./pages/Album";
import { Juegos, Siluetas, Parecidos, ManoAMano, Peso, Trivia, Bingo } from "./pages/Juegos";
import { Sobre } from "./pages/Sobre";
import { Viaje, Cuaderno, Videos, Pildoras, Consejos, Maleta, Diccionario, Copia } from "./pages/Viaje";

const TABS: { to: string; label: string; icon: IconName; owns: string[] }[] = [
  { to: "", label: "Hoy", icon: "hoy", owns: ["", "sobre", "capsula", "planb", "apuesta"] },
  { to: "album", label: "Álbum", icon: "album", owns: ["album", "animal", "identificar"] },
  { to: "juegos", label: "Juegos", icon: "juegos", owns: ["juegos"] },
  { to: "viaje", label: "Viaje", icon: "viaje", owns: ["viaje"] },
];

function View({ path }: { path: string[] }) {
  const [a = "", b] = path;
  if (a === "album") return <Album />;
  if (a === "animal") return <AnimalPage key={b} id={b} />;
  if (a === "identificar") return <Identificar />;
  if (a === "sobre") return <Sobre />;
  if (a === "capsula") return <Capsula />;
  if (a === "planb") return <PlanB />;
  if (a === "apuesta") return <Apuesta />;
  if (a === "juegos") {
    if (b === "siluetas") return <Siluetas />;
    if (b === "parecidos") return <Parecidos />;
    if (b === "mano-a-mano") return <ManoAMano />;
    if (b === "peso") return <Peso />;
    if (b === "trivia") return <Trivia />;
    if (b === "bingo") return <Bingo />;
    return <Juegos />;
  }
  if (a === "viaje") {
    if (b === "cuaderno") return <Cuaderno focus={path[2]} />;
    if (b === "videos") return <Videos />;
    if (b === "pildoras") return <Pildoras />;
    if (b === "consejos") return <Consejos />;
    if (b === "maleta") return <Maleta />;
    if (b === "diccionario") return <Diccionario />;
    if (b === "copia") return <Copia />;
    return <Viaje />;
  }
  return <Hoy />;
}

export default function App() {
  const path = useRoute();
  const { saved } = useStore();
  const root = path[0] ?? "";
  // The two-player board needs the whole screen.
  const full = root === "juegos" && path[1] === "mano-a-mano";
  return (
    <>
      {!saved && <p className="warn" role="alert">Este navegador no está guardando nada. Instala la app en la pantalla de inicio o usa otro navegador.</p>}
      <View path={path} />
      {!full && (
        <nav className="tabs" aria-label="Principal">
          {TABS.map((t) => (
            <a key={t.to} href={`#/${t.to}`} aria-current={t.owns.includes(root) ? "page" : undefined}>
              <Icon name={t.icon} />
              {t.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
