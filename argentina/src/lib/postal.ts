import type { Card } from "../data/types";
import { art } from "../data/art";

const COLOURS = { iguazu: ["#0c3326", "#e4ece0"], "buenos-aires": ["#4a1f27", "#f3e8e0"], patagonia: ["#10304a", "#e0eaf0"] };

const picture = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => no(new Error("No se pudo dibujar la postal."));
    i.src = src;
  });

/** Draws a 1080×1350 postcard: one animal, or the whole trip when given many. */
export async function drawPostal(list: Card[]): Promise<Blob> {
  await document.fonts.ready;
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext("2d")!;
  const one = list.length === 1 ? list[0] : null;
  const [dark, soft] = COLOURS[one?.home ?? "buenos-aires"];
  g.fillStyle = dark;
  g.fillRect(0, 0, 1080, 1350);
  g.fillStyle = "#ffffff";
  g.beginPath(); g.roundRect(50, 50, 980, 1250, 6); g.fill();
  g.fillStyle = soft;
  g.beginPath(); g.roundRect(84, 84, 912, 900, 2); g.fill();
  if (one) {
    const i = await picture(art[one.id]);
    const k = Math.min(780 / i.width, 780 / i.height);
    g.drawImage(i, 540 - (i.width * k) / 2, 534 - (i.height * k) / 2, i.width * k, i.height * k);
  } else {
    const cols = Math.max(2, Math.ceil(Math.sqrt(list.length)));
    const cell = 860 / cols;
    for (const [n, a] of list.entries()) {
      const i = await picture(art[a.id]);
      const k = (cell * 0.86) / Math.max(i.width, i.height);
      const x = 110 + (n % cols) * cell + cell / 2;
      const y = 104 + Math.floor(n / cols) * cell + cell / 2;
      g.drawImage(i, x - (i.width * k) / 2, y - (i.height * k) / 2, i.width * k, i.height * k);
    }
  }
  g.fillStyle = dark;
  g.textAlign = "center";
  const title = one ? one.commonName : "Argentina 2027";
  let size = 104;
  do g.font = `650 ${size}px "Schibsted Grotesk Variable", sans-serif`; while (g.measureText(title).width > 900 && (size -= 4) > 40);
  g.fillText(title, 540, 1110);
  g.fillStyle = "#14213a";
  g.font = '500 40px "Schibsted Grotesk Variable", sans-serif';
  g.fillText(one ? "Avistado en Argentina" : `${list.length} hallazgos, de la selva al glaciar`, 540, 1190);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("No se pudo crear la postal."))), "image/png"));
}

export async function sharePostal(list: Card[]): Promise<string> {
  try {
    const f = new File([await drawPostal(list)], "postal-argentina.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [f] })) {
      await navigator.share({ files: [f] });
      return "Postal enviada.";
    }
    const url = URL.createObjectURL(f);
    Object.assign(document.createElement("a"), { href: url, download: f.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return "Postal descargada.";
  } catch (e) {
    return (e as Error).name === "AbortError" ? "" : "No se pudo crear la postal.";
  }
}
