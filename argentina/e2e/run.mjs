/**
 * End-to-end check of the built app on a phone-sized screen.
 *   npm run build && npm run e2e:argentina
 * Serves dist/ exactly as GitHub Pages does, under /namibia-wildlife/.
 * SHOTS=folder also saves a screenshot of every screen.
 * DIST=folder checks another build instead of dist/ (it needs the same layout, with argentina/ inside).
 */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const dist = process.env.DIST ?? fileURLToPath(new URL("../../dist", import.meta.url));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    if (!path.startsWith("/namibia-wildlife/")) throw 0;
    let file = join(dist, normalize(path.slice("/namibia-wildlife".length)));
    if (statSync(file).isDirectory()) file = join(file, "index.html");
    const body = readFileSync(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch { res.writeHead(404).end("404"); }
});
await new Promise((r) => server.listen(0, r));
const NAMIBIA = `http://localhost:${server.address().port}/namibia-wildlife/`;
const BASE = `${NAMIBIA}argentina/`;
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const browser = await chromium.launch();
const problems = [];
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: "es-ES", timezoneId: "America/Argentina/Buenos_Aires", acceptDownloads: true };

async function openIn(mine, opts = {}) {
  const ctx = await browser.newContext({ ...PHONE, serviceWorkers: "block", ...opts });
  // Nothing may leave the machine during the test.
  await ctx.route((u) => u.hostname !== "localhost", (r) => r.abort());
  mine.push(ctx);
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  page.on("pageerror", (e) => problems.push(`${page.url()} ${e.message}`));
  page.on("console", (m) => m.type() === "error" && !/ERR_FAILED|ERR_INTERNET/.test(m.text()) && problems.push(`${page.url()} ${m.text()}`));
  return page;
}
const visit = async (page, path, hoy = "2026-12-27") => { await page.goto(`${BASE}?hoy=${hoy}#/${path}`); await page.waitForLoadState("networkidle"); };
const shot = (page, name, fullPage = false) => SHOTS && page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage });
const saved = (page, key) => page.evaluate((k) => JSON.parse(localStorage.getItem(`argentina-wildlife:${k}`) ?? "{}"), key);

let passed = 0, failed = 0;
const queue = [];
/** Each test gets its own phones, so several can run at once. */
const test = (name, fn) => { if (!process.env.ONLY || name.includes(process.env.ONLY)) queue.push([name, fn]); };
async function worker() {
  for (let job; (job = queue.shift()); ) {
    const mine = [];
    try { await job[1]((o) => openIn(mine, o)); passed++; console.log(`  ok  ${job[0]}`); }
    catch (e) { failed++; console.log(`FAIL  ${job[0]}\n      ${String(e.message).split("\n").slice(0, 12).join("\n      ")}`); }
    for (const c of mine) await c.close();
  }
}

const ROUTES = ["", "sobre", "album", "animal/jaguar", "animal/rufous-hornero", "lugar/obelisco", "lugar/teatro-colon", "lugar/nada", "animal/black-faced-ibis", "identificar", "juegos", "juegos/siluetas", "juegos/parecidos", "juegos/peso", "juegos/trivia", "juegos/mano-a-mano", "juegos/bingo", "juegos/aventura", "juegos/aventura/final", "viaje", "viaje/cuaderno", "viaje/pildoras", "viaje/videos", "viaje/consejos", "viaje/maleta", "viaje/pendientes", "viaje/diccionario", "viaje/copia", "capsula", "planb", "apuesta"];

for (const [width, style] of [[360, "explorador"], [390, "nordico"], [390, "explorador"], [390, "atlas"], [1280, "nordico"]])
  test(`every screen fits and is usable at ${width}px in ${style}`, async (open) => {
    const page = await open({ viewport: { width, height: width === 1280 ? 800 : 780 }, isMobile: width < 1000 });
    await page.addInitScript((s) => localStorage.setItem("argentina-wildlife:style", s), style);
    const bad = [];
    for (const [r, hoy] of [...ROUTES.map((r) => [r]), ["", "2027-03-14"], ["", "2027-03-17"], ["", "2027-03-23"], ["", "2027-04-02"]]) {
      await visit(page, r, hoy);
      await page.waitForTimeout(80);
      const found = await page.evaluate(() => {
        const out = [];
        const w = document.documentElement;
        if (w.scrollWidth > w.clientWidth) out.push(`scrolls sideways: ${w.scrollWidth} > ${w.clientWidth}`);
        if (document.querySelectorAll("h1").length !== 1) out.push("needs exactly one h1");
        for (const b of document.querySelectorAll("button, input, textarea, .tabs a, summary, label.check")) {
          if (b.closest("label.check") && b.tagName === "INPUT") continue;
          const q = b.getBoundingClientRect();
          if (b.closest(".task") !== null && b.matches("input")) continue; // its whole row is the target
          if (q.width && (q.height < 43.5 || q.width < 43.5)) out.push(`small target ${Math.round(q.width)}x${Math.round(q.height)}: ${b.className} ${b.textContent.slice(0, 25)}`);
          if (b.tagName === "BUTTON" && !(b.getAttribute("aria-label") || b.textContent.trim())) out.push(`unnamed button ${b.className}`);
          if (q.width && b.scrollWidth > b.clientWidth + 2 && !b.matches(".slide, .pack, input")) out.push(`text cut: ${b.className} ${b.textContent.slice(0, 30)}`);
        }
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          const e = walk.currentNode.parentElement;
          if (walk.currentNode.textContent.trim() && e.getClientRects().length && parseFloat(getComputedStyle(e).fontSize) < 13) out.push(`tiny text: ${walk.currentNode.textContent.slice(0, 30)}`);
        }
        // WCAG contrast of plain text on the nearest solid background.
        const rgb = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0]; return c.startsWith("color(srgb") ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : [m[0], m[1], m[2], m[3] ?? 1]; };
        const lum = (c) => { const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
        for (const e of document.querySelectorAll("p, li, h1, h2, h3, b, small, span, dt, dd, button, a, summary, label")) {
          if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || !e.getClientRects().length || e.closest(".hero, .sr, .pack, .poster, :disabled, [data-r=off], .update-toast")) continue;
          let b = e, bg; while (b && (bg = rgb(getComputedStyle(b).backgroundColor))[3] < 1) b = b.parentElement;
          const [x1, x2] = [lum(rgb(getComputedStyle(e).color).slice(0, 3)), lum((b ? bg : [255, 255, 255]).slice(0, 3))].sort((p, q) => q - p);
          const ratio = (x1 + 0.05) / (x2 + 0.05);
          if (ratio < 4.5) out.push(`low contrast ${ratio.toFixed(1)}: ${e.className} ${e.textContent.slice(0, 25)}`);
        }
        for (const i of document.querySelectorAll(".learn-art img, .plate img, .mid > img, .duel img, .pick img, .art img, .poster img")) {
          const a = i.getBoundingClientRect(), b = i.parentElement.getBoundingClientRect();
          if (a.height && (a.bottom > b.bottom + 1 || a.top < b.top - 1 || a.right > b.right + 1)) out.push(`picture spills out of its frame: ${i.src.split("/").pop()}`);
        }
        for (const i of document.images) if (i.complete && !i.naturalWidth && i.loading !== "lazy") out.push(`broken image ${i.src}`);
        return [...new Set(out)];
      });
      bad.push(...found.map((f) => `#/${r} ${hoy ?? ""} ${f}`));
      if (width === 390) await shot(page, `${style === "nordico" ? "" : `${style}-`}${(r || "hoy").replaceAll("/", "-")}${hoy ? `-${hoy}` : ""}`);
    }
    assert.deepEqual(bad, []);
  });

test("a pack: learn three animals, answer, and the album gains colour", async (open) => {
  const page = await open();
  await visit(page, "");
  await page.click(".pack-cta");
  await page.locator(".pack").click({ force: true }); // it sways, so it is never "stable"
  const known = {};
  for (let i = 0; i < 3; i++) {
    known[await page.locator(".learn img").getAttribute("src")] = await page.locator(".learn h2").innerText();
    if (!i) await shot(page, "flow-pack-learn");
    await page.click(".sticky");
  }
  assert.equal(await page.locator(".pill[open]").count(), 1);
  await page.click(".sticky");
  for (let i = 0; i < 3; i++) {
    const name = known[await page.locator(".learn-art img").getAttribute("src")];
    assert.ok(name, "asks only about the animals just shown");
    await page.getByRole("button", { name, exact: true }).click();
    assert.equal(await page.locator(".verdict").innerText(), "Correcto.");
    if (!i) await shot(page, "flow-pack-question");
    await page.click(".sticky");
  }
  await page.locator(".answers button").first().click();
  await page.click(".sticky");
  assert.match(await page.locator(".score").innerText(), /[34] de 4/);
  assert.equal(await page.locator(".sticker.learned").count(), 3);
  await shot(page, "flow-pack-end");
  await visit(page, "");
  assert.match(await page.locator(".tally").innerText(), /^3/);
});

test("a wrong answer is corrected and does not colour the sticker", async (open) => {
  const page = await open();
  await visit(page, "sobre");
  await page.locator(".pack").click({ force: true }); // it sways, so it is never "stable"
  for (let i = 0; i < 4; i++) await page.click(".sticky");
  const right = await page.locator(".learn-art img").getAttribute("src");
  const id = right.match(/([a-z-]+)-[\w-]{8}\.(?:webp|svg)/)[1];
  for (const b of await page.locator(".answers button").all()) {
    await b.click();
    break;
  }
  const ok = (await page.locator(".verdict").innerText()) === "Correcto.";
  const learned = await saved(page, "learned");
  assert.equal(learned[id] ?? 0, ok ? 2 : 0);
});

test("marking an animal as seen sticks it, survives reload, and can be undone", async (open) => {
  const page = await open();
  await visit(page, "animal/guanaco");
  await page.click(".stick");
  assert.equal(await page.locator(".stick").getAttribute("aria-pressed"), "true");
  await page.waitForTimeout(700);
  await shot(page, "flow-seen");
  await page.reload();
  assert.match(await page.locator(".stick").innerText(), /Avistado/);
  await visit(page, "album");
  assert.equal(await page.locator('.sticker.seen[data-id="guanaco"]').count(), 1);
  await visit(page, "animal/guanaco");
  await page.click(".stick");
  assert.match(await page.locator(".stick").innerText(), /Marcar/);
});

test("the postcard downloads as a picture", async (open) => {
  const page = await open();
  await visit(page, "animal/toco-toucan");
  await page.evaluate(() => { navigator.canShare = undefined; });
  await page.click(".stick");
  const [d] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Compartir lámina" }).click()]);
  assert.match(d.suggestedFilename(), /\.(png|jpe?g)$/);
  assert.ok(statSync(await d.path()).size > 20000);
  if (SHOTS) await d.saveAs(join(SHOTS, "postal.png"));
});

test("album: search, filters, and coming back to the same place", async (open) => {
  const page = await open();
  await visit(page, "album");
  assert.equal(await page.locator(".sticker").count(), 51);
  await page.fill("#q", "condor");
  assert.equal(await page.locator(".sticker").count(), 1);
  await page.fill("#q", "elefante");
  assert.match(await page.locator(".empty").innerText(), /elefante/);
  await page.fill("#q", "");
  await page.getByRole("button", { name: "Vistas", exact: true }).click();
  assert.equal(await page.locator(".sticker").count(), 0);
  await page.getByRole("button", { name: "Todas" }).click();
  await page.locator('[data-id="chilean-flamingo"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  const y = await page.evaluate(() => scrollY);
  assert.ok(y > 500);
  await page.click('[data-id="chilean-flamingo"]');
  await page.waitForSelector(".plate");
  assert.equal(await page.evaluate(() => scrollY), 0);
  await page.getByRole("button", { name: "Volver" }).click();
  await page.waitForSelector(".sheet");
  await page.waitForTimeout(150);
  assert.ok(Math.abs((await page.evaluate(() => scrollY)) - y) < 60);
});

test("a landmark can be opened from the guide and marked as visited", async (open) => {
  const page = await open();
  await visit(page, "album");
  await page.fill("#q", "obelisco");
  await page.click(".sticker");
  await page.click(".stick");
  assert.equal(await page.locator(".stick").innerText(), "Visitado");
  await page.reload();
  assert.equal(await page.locator(".stick").getAttribute("aria-pressed"), "true");
  await visit(page, "", "2027-03-18");
  assert.equal(await page.locator('.sticker.seen[data-id="obelisco"]').count(), 1);
});

test("the chosen style is remembered", async (open) => {
  const page = await open();
  await visit(page, "viaje");
  await page.getByRole("button", { name: "Atlas" }).click();
  await page.reload();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.style), "atlas");
});

test("pending tasks: ticking one on the home screen lasts, and the next one moves up", async (open) => {
  const page = await open();
  await visit(page, "");
  const first = await page.locator(".task b").first().innerText();
  await page.locator(".task").first().click();
  await page.reload();
  assert.equal(await page.locator(".task").count(), 3);
  assert.notEqual(await page.locator(".task b").first().innerText(), first);
  await visit(page, "viaje/pendientes");
  assert.equal(await page.locator(".task input:checked").count(), 1);
});

test("identifier: place, kind and colour lead to the flamingo", async (open) => {
  const page = await open();
  await visit(page, "identificar", "2027-03-25");
  await page.getByRole("button", { name: "Con plumas" }).click();
  await page.getByRole("button", { name: "rosa", exact: true }).click();
  await shot(page, "flow-identify", true);
  await page.locator(".results .pick").first().click();
  await page.waitForSelector(".plate");
  assert.match(await page.locator("h1").innerText(), /Flamenco/);
});

test("silhouettes: ten rounds and a record", async (open) => {
  const page = await open();
  await visit(page, "juegos/siluetas");
  for (let i = 0; i < 10; i++) {
    assert.equal(await page.locator(".learn-art img").getAttribute("alt"), "Silueta por reconocer");
    await page.locator(".answers button").first().click();
    if (i === 1) { await page.waitForTimeout(600); await shot(page, "flow-silhouette"); }
    await page.click(".sticky");
  }
  assert.match(await page.locator(".score").innerText(), /^\d+ de 10$/);
  await page.getByRole("button", { name: "Otra vez" }).click();
  assert.equal(await page.locator(".answers button").count(), 4);
});

test("look-alikes: eight rounds, always with the explanation", async (open) => {
  const page = await open();
  await visit(page, "juegos/parecidos");
  for (let i = 0; i < 8; i++) {
    await page.locator(".duel button").first().click();
    assert.ok((await page.locator(".lead").innerText()).length > 20);
    if (!i) await shot(page, "flow-lookalikes");
    await page.click(".sticky");
  }
  assert.match(await page.locator(".score").innerText(), /de 8/);
});

test("weights: a streak runs until the first miss", async (open) => {
  const page = await open();
  await visit(page, "juegos/peso");
  for (let i = 0; i < 60; i++) {
    await page.locator(".duel button").first().click();
    const ok = (await page.locator(".verdict").innerText()) === "Correcto.";
    if (!i) await shot(page, "flow-weight");
    await page.click(".sticky");
    if (!ok) break;
  }
  assert.match(await page.locator(".score").innerText(), /^\d+$/);
});

test("trivia: eight questions with their story", async (open) => {
  const page = await open();
  await visit(page, "juegos/trivia");
  for (let i = 0; i < 8; i++) {
    await page.locator(".answers button").nth(1).click();
    assert.ok((await page.locator(".lead").innerText()).length > 60);
    await page.click(".sticky");
  }
  assert.match(await page.locator(".score").innerText(), /de 8/);
});

test("two players: names, a miss blocks, first to five wins", async (open) => {
  const page = await open();
  await visit(page, "juegos/mano-a-mano");
  await page.fill("#name1", "Rojo");
  await page.fill("#name2", "Azul");
  await page.getByRole("button", { name: "Empezar" }).click();
  await shot(page, "flow-versus");
  const src = () => page.locator(".mid > img").getAttribute("src");
  const answer = async () => (await src()).match(/([a-z-]+)-[\w-]{8}\.(?:webp|svg)/)[1];
  const settle = (old) => page.waitForFunction((o) => document.querySelector(".mid > img")?.getAttribute("src") !== o, old);
  // Blue misses, then cannot correct; red takes the point.
  let id = await answer(), old = await src();
  const wrong = page.locator(`.h1 button:not([data-id="${id}"])`).first();
  await wrong.click();
  await page.locator(`.h1 button[data-id="${id}"]`).click({ force: true });
  assert.equal(await page.locator(".h1 strong").innerText(), "0");
  await page.click(`.h0 button[data-id="${id}"]`);
  assert.equal(await page.locator(".h0 strong").innerText(), "1");
  await settle(old);
  for (let i = 0; i < 4; i++) { id = await answer(); old = await src(); await page.click(`.h0 button[data-id="${id}"]`); if (i < 3) await settle(old); }
  assert.match(await page.locator(".winner").innerText(), /Gana Rojo/);
  await shot(page, "flow-versus-win");
  await page.getByRole("button", { name: "Revancha" }).click();
  assert.equal(await page.locator(".h0 strong").innerText(), "0");
});

test("bingo: a line, a full card, and each stage keeps its own", async (open) => {
  const page = await open();
  await visit(page, "juegos/bingo", "2027-03-17");
  assert.equal(await page.locator('.seg [aria-pressed="true"]').innerText(), "Buenos Aires");
  for (const i of [0, 1, 2]) await page.locator(".bingo button").nth(i).click();
  assert.match(await page.locator(".verdict").innerText(), /Línea/);
  await shot(page, "flow-bingo");
  for (const i of [3, 4, 5, 6, 7, 8]) await page.locator(".bingo button").nth(i).click();
  assert.match(await page.locator(".verdict").innerText(), /^Bingo/);
  await page.locator(".seg button").nth(2).click();
  assert.match(await page.locator(".verdict").innerText(), /0 de 9/);
});

test("the bet: secret picks, then points for what is seen today", async (open) => {
  const page = await open();
  const today = await page.evaluate(() => new Date().toLocaleDateString("en-CA"));
  await visit(page, "apuesta", "2027-03-23");
  await page.clock.setFixedTime(new Date("2027-03-23T15:00:00-03:00"));
  assert.ok(today);
  for (let n = 0; n < 2; n++) {
    await page.getByRole("button", { name: "Elegir en secreto" }).first().click();
    for (const x of n ? ["Puma", "Huemul", "Guanaco"] : ["Cóndor andino", "Guanaco", "Zorro colorado"]) await page.locator(".pick").filter({ hasText: x }).first().click();
    await page.click(".sticky");
    if (!n) assert.equal(await page.locator(".bet .sticker").count(), 0, "first bet stays hidden");
  }
  assert.equal(await page.locator(".bet .sticker").count(), 6);
  await page.click('.bet [data-id="andean-condor"]');
  await page.click(".stick");
  await page.goBack();
  assert.match(await page.locator(".pts").first().innerText(), /[1-5] punto/);
  assert.match(await page.locator(".pts").nth(1).innerText(), /0 puntos/);
  assert.match(await page.locator(".lead").innerText(), /ceba el mate Jugador 2/);
  await shot(page, "flow-bet", true);
});

test("the capsule stays shut until the last day", async (open) => {
  const page = await open();
  await visit(page, "capsula");
  for (const n of [1, 2]) for (const q of [0, 1, 2]) await page.fill(`#cap-${n}-${q}`, `respuesta ${n}${q}`);
  await page.getByRole("button", { name: "Sellar la cápsula" }).click();
  assert.match(await page.locator(".sealed").innerText(), /88/);
  assert.ok(!(await page.locator("main").innerText()).includes("respuesta"));
  await shot(page, "flow-capsule");
  await visit(page, "capsula", "2027-03-25");
  assert.equal(await page.locator(".said").count(), 6);
});

test("diary: opens on today, keeps notes, packing list is remembered", async (open) => {
  const page = await open();
  await visit(page, "viaje/cuaderno", "2027-03-22");
  await page.waitForTimeout(200);
  const top = await page.locator(".day").nth(11).evaluate((e) => e.getBoundingClientRect().top);
  assert.ok(top > -5 && top < 300, `day 12 at ${top}`);
  await page.fill("#note-2027-03-22", "Hielo azul");
  await visit(page, "viaje/maleta");
  await page.locator(".check").first().click();
  await page.reload();
  assert.match(await page.locator(".intro").innerText(), /^1 de/);
  assert.equal((await saved(page, "journal"))["2027-03-22"], "Hielo azul");
});

test("map: tap and keyboard both open a stage", async (open) => {
  const page = await open();
  await visit(page, "viaje");
  await page.waitForTimeout(300);
  await page.getByRole("button", { name: /Iguaz/ }).first().click();
  assert.match(await page.locator(".zone-card h2").innerText(), /Iguaz/);
  await shot(page, "flow-map", true);
  await page.locator(".area").nth(2).press("Enter");
  assert.equal(await page.locator(".zone-card").getAttribute("data-zone"), "patagonia");
});

test("moving the album to another phone adds both together", async (open) => {
  const a = await open();
  await visit(a, "animal/puma"); await a.click(".stick");
  await visit(a, "viaje/copia");
  await a.evaluate(() => { navigator.canShare = undefined; });
  const [d] = await Promise.all([a.waitForEvent("download"), a.getByRole("button", { name: "Enviar mi copia" }).click()]);
  const b = await open();
  await visit(b, "animal/jaguar"); await b.click(".stick");
  await visit(b, "viaje/copia");
  await b.getByTestId("import").setInputFiles(await d.path());
  await b.getByText("Guías unidas.").waitFor();
  assert.deepEqual(Object.keys(await saved(b, "seen")).sort(), ["jaguar", "puma"]);
  await b.getByTestId("import").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from("{}") });
  await b.getByText(/guía de Argentina/).last().waitFor();
  assert.equal(Object.keys(await saved(b, "seen")).length, 2);
});

test("videos load only when asked, dictionary finds words", async (open) => {
  const page = await open();
  await visit(page, "viaje/videos");
  assert.equal(await page.locator("iframe").count(), 0);
  await page.locator(".poster").first().click();
  assert.match(await page.locator("iframe").getAttribute("src"), /youtube-nocookie\.com\/embed\/[\w-]{11}/);
  await visit(page, "viaje/diccionario");
  await page.fill("#dq", "bombilla");
  assert.equal(await page.locator(".words dt").count(), 1);
});

test("a broken link or corrupt storage never leaves a blank screen", async (open) => {
  const page = await open();
  await visit(page, "animal/unicornio");
  assert.match(await page.locator("h1").innerText(), /No está/);
  await page.evaluate(() => { for (const k of ["seen", "learned", "notes", "best"]) localStorage.setItem(`argentina-wildlife:${k}`, "{roto"); });
  await visit(page, "album"); await page.reload();
  assert.equal(await page.locator(".sticker").count(), 51);
});

test("works with no connection once opened, every picture included", async (open) => {
  const page = await open({ serviceWorkers: "allow" });
  await visit(page, "");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(async () => { for (const k of await caches.keys()) if ((await (await caches.open(k)).keys()).length > 50) return true; });
  await page.reload();
  await page.context().setOffline(true);
  await page.reload();
  await visit(page, "album");
  const broken = await page.evaluate(async () => {
    const imgs = [...document.images]; imgs.forEach((i) => { i.loading = "eager"; });
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
    return imgs.filter((i) => !i.naturalWidth).length;
  });
  assert.equal(broken, 0);
  await visit(page, "viaje");
  assert.ok(await page.locator(".map-art svg").evaluate((i) => i.getBoundingClientRect().width > 0));
  await visit(page, "juegos/aventura");
  await page.click(".av-stop[data-now]");
  await play(page); await play(page);
});

test("Namibia still works, and does not swallow the Argentina link", async (open) => {
  const page = await open({ serviceWorkers: "allow" });
  await page.goto(NAMIBIA);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForTimeout(800);
  await page.reload();
  const title = await page.title();
  assert.match(title, /Namibia/i);
  assert.ok(await page.evaluate(() => !!navigator.serviceWorker.controller));
  await page.goto(BASE);
  assert.match(await page.title(), /Argentina/);
  await page.waitForSelector(".pack-cta");
  await page.goto(NAMIBIA);
  assert.equal(await page.title(), title);
});

/* ---- adventure: the lessons are read from the source, so the test knows the right answers ---- */
const { transformWithEsbuild } = await import("vite");
const dir = new URL("../src/data/aventura/", import.meta.url);
const worlds = await Promise.all(readdirSync(dir).filter((f) => /^mundo-\d+\.ts$/.test(f)).sort().map(async (f) => {
  const { code } = await transformWithEsbuild(readFileSync(new URL(f, dir), "utf8"), f);
  return (await import(`data:text/javascript,${encodeURIComponent(code)}`)).default;
}));
const steps = worlds.flatMap((w) => w.lessons.flatMap((l) => (l.steps ?? []).map((x) => ({ ...x, lesson: l.id, world: w }))));
const flat = (s) => s.replace(/\s+/g, " ").trim();
const doneUpTo = (n) => Object.fromEntries(worlds.slice(0, n).flatMap((w) => w.lessons.map((l) => [`av:${l.id}`, 1])));
const setBest = (page, best) => page.addInitScript((b) => { if (!localStorage.getItem("argentina-wildlife:best")) localStorage.setItem("argentina-wildlife:best", JSON.stringify(b)); }, best);

/** The step on screen, found by its text and its options. */
async function onScreen(page) {
  await page.waitForSelector(".av-step h2");
  const seen = await page.evaluate(() => {
    const h = document.querySelector(".av-step h2").cloneNode(true);
    h.querySelectorAll(".sr").forEach((e) => e.remove());
    return { t: document.querySelector(".av-ask-body")?.dataset.t ?? "leer", h: h.textContent, opts: [...document.querySelectorAll(".answers button > span:not(.sr), .answers button:not(:has(span)), .av-plates button")].map((b) => b.dataset.id ?? b.textContent).sort().join("|") };
  });
  const text = (x) => flat(x.t === "leer" ? x.title : x.t === "hueco" ? x.text.replace("___", "") : x.q);
  const opts = (x) => (x.t === "vf" ? ["Falso", "Verdadero"] : x.t === "imagen" ? [...x.ids] : x.t === "orden" ? [...x.items] : x.t === "parejas" ? x.pairs.flat() : [...(x.options ?? [])]).sort().join("|");
  const x = steps.find((y) => y.t === seen.t && text(y) === flat(seen.h) && (y.t === "leer" || opts(y) === seen.opts));
  assert.ok(x, `unknown screen: ${JSON.stringify(seen)}`);
  return x;
}
/** The app ignores taps for 400 ms after each change of screen; a faster clock keeps the long tests short. */
const hurry = async (page) => { page.calm = 30; await page.addInitScript(() => { const now = performance.now.bind(performance); performance.now = () => now() * 20; }); };
/** Answers (well or badly), checks the verdict and moves on. Returns the step. */
async function play(page, right = true, peek = async () => {}) {
  const x = await onScreen(page);
  const main = page.locator(".av-foot .big");
  if (x.t !== "leer") {
    assert.ok(await main.isDisabled(), "nothing to check yet");
    const b = (t) => page.locator(".av-step").getByRole("button", { name: t, exact: true });
    if (x.t === "elige" || x.t === "hueco") await b(x.options[right ? x.answer : (x.answer + 1) % x.options.length]).click();
    if (x.t === "vf") await b(x.answer === right ? "Verdadero" : "Falso").click();
    if (x.t === "imagen") { assert.ok(!(await page.locator(".av-plates").innerText()).trim(), "plates have no names yet"); await page.click(`.av-plates [data-id="${right ? x.answer : x.ids.find((i) => i !== x.answer)}"]`); }
    if (x.t === "orden") for (const i of right ? x.items : [...x.items].reverse()) await page.locator(".answers button > span").getByText(i, { exact: true }).click();
    if (x.t === "parejas") for (let i = 0; i < x.pairs.length - 1; i++) for (const t of [x.pairs[i][0], x.pairs[right ? i : (i + 1) % x.pairs.length][1]]) await page.locator(".av-pairs button > span:not(.sr)").getByText(t, { exact: true }).click();
    await peek(x, "asked");
    await main.click();
    assert.equal(await page.locator(".av-verdict h3").innerText(), right ? "Correcto" : "No era eso", `${x.lesson}: ${x.q ?? x.text}`);
    if (x.why) assert.ok(flat(await page.locator(".av-verdict").innerText()).includes(flat(x.why)));
  }
  await page.waitForTimeout(page.calm ?? 420);
  await peek(x, "done");
  await main.click();
  return x;
}
const inLesson = (page) => page.locator(".av-progress").count();

test("adventure: a whole lesson, with a miss that comes back at the end", async (open) => {
  const page = await open();
  await visit(page, "");
  await page.click(".av-card");
  await page.waitForSelector(".av-stop[data-now]");
  assert.equal(await page.locator('.av-stop[aria-disabled="false"]').count(), 2, "first lesson and the exam of this world");
  await page.locator('.av-stop[data-s="shut"]').first().dispatchEvent("click"); // aria-disabled, but it still explains itself
  await page.waitForSelector(".av-why");
  await page.click(".av-stop[data-now]");
  await page.waitForSelector(".av-lesson");
  const first = worlds[0].lessons[0];
  let missed, last, n = 0;
  while (await inLesson(page)) {
    const x = await onScreen(page);
    const bad = !missed && x.t !== "leer";
    last = await play(page, !bad);
    if (bad) missed = last;
    n++;
  }
  assert.equal(n, first.steps.length + 1);
  assert.equal(last, missed, "the missed one is the last");
  const asked = first.steps.filter((x) => x.t !== "leer").length;
  assert.match(await page.locator(".lead").innerText(), new RegExp(`^${asked - 1} de ${asked}`));
  await page.waitForTimeout(420);
  await page.click(".av-foot .big");
  await page.waitForSelector(".av-stop[data-now]");
  await page.reload();
  await page.waitForSelector(".av-stop[data-now]");
  assert.equal(await page.locator('.av-stop[data-s="done"]').count(), 1);
  assert.equal(await page.locator(".av-stop[data-now]").getAttribute("data-lesson"), worlds[0].lessons[1].id);
  assert.equal(Object.entries(await saved(page, "best")).filter(([k, v]) => k.startsWith("av-x:") && v === 1).length, 1);
  await visit(page, "juegos");
  assert.match(await page.locator(".av-card").innerText(), /Seguir por donde ibas/);
});

test("adventure: finishing a lesson colours its cards in the guide", async (open) => {
  const page = await open();
  await hurry(page);
  const l = worlds[0].lessons.find((x) => x.cards?.length);
  await setBest(page, Object.fromEntries(worlds[0].lessons.slice(0, worlds[0].lessons.indexOf(l)).map((x) => [`av:${x.id}`, 1])));
  await visit(page, `juegos/aventura/${l.id}`);
  while (await inLesson(page)) await play(page);
  assert.equal(await page.locator(".av-won li").count(), l.cards.length);
  await visit(page, "album");
  for (const c of l.cards) assert.equal(await page.locator(`.sticker.learned[data-id="${c}"]`).count(), 1);
});

test("adventure: leaving half way asks first, also with the phone's back button", async (open) => {
  const page = await open();
  await visit(page, "juegos");
  await page.click(".av-card");
  await page.click(".av-stop[data-now]");
  await page.waitForSelector(".av-lesson");
  await page.goBack();
  await page.waitForSelector(".av-stop[data-now]"); // nothing done yet: no question
  await page.click(".av-stop[data-now]");
  await play(page); await play(page);
  await page.goBack();
  await page.getByRole("button", { name: "Seguir aquí" }).click();
  assert.equal(await page.locator("dialog").count(), 0);
  assert.equal(await inLesson(page), 1);
  await page.keyboard.press("Tab");
  await page.getByRole("button", { name: "Salir de la lección" }).click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("dialog").count(), 0);
  await page.goBack();
  await page.getByRole("button", { name: "Salir", exact: true }).click();
  await page.waitForSelector(".av-stop[data-now]");
  await page.goBack();
  await page.waitForSelector(".games");
});

test("adventure: practice brings missed ones first; every answer works by keyboard", async (open) => {
  const page = await open();
  await hurry(page);
  const w = worlds[0], p = w.lessons.findIndex((l) => l.kind === "practica");
  const before = w.lessons.slice(0, p).filter((l) => l.steps);
  const i = before[0].steps.findIndex((x) => x.t !== "leer");
  await setBest(page, { ...Object.fromEntries(w.lessons.slice(0, p).map((l) => [`av:${l.id}`, 1])), [`av-x:${before[0].id}:${i}`]: 1 });
  await visit(page, `juegos/aventura/${w.lessons[p].id}`);
  const x = await onScreen(page);
  assert.equal(x.q ?? x.text, before[0].steps[i].q ?? before[0].steps[i].text);
  let n = 0;
  while (await inLesson(page)) { await play(page); n++; }
  assert.equal(n, 8);
  assert.equal((await saved(page, "best"))[`av-x:${before[0].id}:${i}`], 2, "recovered");
  await visit(page, "juegos/aventura");
  await page.locator(".av-stop").first().press("Enter");
  await page.waitForTimeout(40);
  await page.locator(".av-foot .big").press("Enter");
  const y = await onScreen(page);
  if (y.t === "elige") {
    await page.getByRole("button", { name: y.options[y.answer], exact: true }).press("Space");
    await page.locator(".av-foot .big").press("Enter");
    assert.equal(await page.locator(".av-verdict h3").innerText(), "Correcto");
  }
});

test("adventure: failing an exam changes nothing; passing it skips the world", async (open) => {
  const page = await open();
  await hurry(page);
  await visit(page, "juegos/aventura");
  const w = worlds[0];
  await page.getByRole("button", { name: /ir al examen/ }).click();
  for (let i = 0; i < 12; i++) await play(page, i >= 3);
  assert.match(await page.locator(".lead").innerText(), /^9 de 12\. Se aprueba con 10/);
  assert.equal(await page.locator(".av-slips > li").count(), 3);
  assert.equal(Object.keys(await saved(page, "best")).filter((k) => k.startsWith("av:")).length, 0);
  assert.equal(await page.locator(".av-slips .av-sol").count(), 3);
  await page.waitForTimeout(40);
  await page.getByRole("button", { name: "Otro intento" }).click();
  for (let i = 0; i < 12; i++) await play(page, i >= 2);
  assert.match(await page.locator(".lead").innerText(), /aprobado: 10 de 12/);
  await page.waitForTimeout(40);
  await page.click(".av-foot .big");
  await page.waitForSelector(".av-stop[data-now]");
  assert.equal(await page.locator(".av-stop[data-now]").getAttribute("data-lesson"), worlds[1].lessons[0].id);
  assert.equal(await page.locator('.av-stop[data-s="done"]').count(), w.lessons.length);
  const learned = await saved(page, "learned");
  for (const c of w.lessons.flatMap((l) => l.cards ?? [])) assert.equal(learned[c], 2);
});

test("adventure: the last exam opens the ending with every card", async (open) => {
  const page = await open();
  await hurry(page);
  await setBest(page, doneUpTo(worlds.length - 1));
  await visit(page, "juegos/aventura");
  await page.getByRole("button", { name: /ir al examen/ }).click();
  await page.waitForSelector(".av-lesson");
  while (await inLesson(page)) await play(page);
  await page.waitForTimeout(40);
  await page.click(".av-foot .big");
  await page.waitForSelector(".av-diploma");
  assert.equal(await page.locator(".av-all button").count(), 51);
  assert.equal(await page.locator(".av-marks .av-mark").count(), worlds.length);
  await page.goBack();
  await page.waitForSelector(".av-road");
  assert.equal(await page.locator('.av-stop[data-s="done"]').count(), worlds.flatMap((x) => x.lessons).length);
});

test("adventure: a photo that will not load gives way to the drawing; the author shows only after answering", async (open) => {
  const page = await open();
  await hurry(page);
  const x = steps.find((y) => y.t === "imagen" && y.as === "foto" && /\bfotos?\b/.test(y.q));
  const lesson = worlds.flatMap((w) => w.lessons).find((l) => l.id === x.lesson);
  await setBest(page, doneUpTo(worlds.length));
  const until = async () => { for (const y of lesson.steps) { if (y.q === x.q) return; await play(page); } };
  await visit(page, `juegos/aventura/${lesson.id}`);
  await until();
  assert.match(await page.locator(".av-plates img").first().getAttribute("src"), /photos\//);
  assert.equal(await page.getByText(/CC BY/).count(), 0);
  await play(page, true, async (_, when) => { if (when === "done") assert.match(await page.locator(".av-credit").innerText(), /^Fotos: .+CC/); });
  await page.evaluate(() => localStorage.removeItem("argentina-wildlife:av-pausa"));
  await page.route(/assets\/photos\//, (r) => r.abort());
  await page.reload();
  await until();
  await page.waitForFunction(() => /l\u00e1mina/.test(document.querySelector(".av-step h2").textContent));
  assert.ok(!/foto/i.test(await page.locator(".av-step h2").innerText()));
  for (const i of await page.locator(".av-plates img").all()) assert.ok(!/photos\//.test(await i.getAttribute("src")));
});

test("adventure: a missing photo of a female or a young one is never replaced by the drawing", async (open) => {
  const page = await open();
  await hurry(page);
  await setBest(page, doneUpTo(worlds.length));
  await page.route(/assets\/photos\//, (r) => r.abort());
  const lesson = worlds.flatMap((w) => w.lessons).map((l) => [l, (l.steps ?? []).filter((x) => x.t !== "leer" && x.pic?.n > 1)]).sort((a, b) => b[1].length - a[1].length)[0];
  const ask = (x) => x.q ?? x.text, looks = lesson[1].filter((x) => /\best[ea] /i.test(ask(x)));
  assert.ok(looks.length > 1 && looks.length < lesson[1].length);
  await visit(page, `juegos/aventura/${lesson[0].id}`);
  const met = [];
  while (await inLesson(page)) { await page.waitForTimeout(120); if (!(await inLesson(page))) break; await play(page, true, async (x) => { if (x.pic?.n > 1) { met.push(ask(x)); assert.equal(await page.locator(".av-pic").count(), 0, ask(x)); } }); }
  for (const x of looks) assert.ok(!met.includes(ask(x)), `skipped: ${ask(x)}`);
  assert.equal(met.length > 0, true);
  const n = lesson[0].steps.filter((x) => x.t !== "leer").length - looks.length;
  assert.match(await page.locator(".lead").innerText(), new RegExp(`^${n} de ${n}`));
});

test("adventure: a double tap never skips a screen, and an update never covers the correction", async (open) => {
  const page = await open();
  await visit(page, "juegos/aventura");
  await page.click(".av-stop[data-now]");
  await page.waitForSelector(".av-lesson");
  const l = worlds[0].lessons[0], main = page.locator(".av-foot .big");
  await page.waitForTimeout(420);
  await main.dblclick();
  await page.waitForTimeout(50);
  assert.equal(await page.locator(".av-progress").getAttribute("aria-valuenow"), "1");
  await page.evaluate(() => { const d = document.createElement("div"); d.className = "update-toast"; document.body.append(d); });
  assert.ok(!(await page.locator(".update-toast").isVisible()));
  for (let i = 1; i < l.steps.length - 1; i++) await play(page);
  const x = l.steps.at(-1);
  await page.getByRole("button", { name: x.t === "vf" ? (x.answer ? "Verdadero" : "Falso") : x.options?.[x.answer], exact: true }).click();
  await main.click();
  await page.waitForTimeout(420);
  await main.dblclick();
  await page.waitForTimeout(150);
  assert.equal(await page.locator(".av-end").count(), 1, "the result stays");
});

test("adventure: a lesson left half way goes on where it was, also after a reload", async (open) => {
  const page = await open();
  await visit(page, "juegos/aventura");
  await page.click(".av-stop[data-now]");
  await play(page); await play(page, false); await play(page);
  const here = await page.locator(".av-step h2").innerText();
  await page.reload();
  assert.equal(await page.locator(".av-step h2").innerText(), here);
  await page.goBack();
  await page.waitForSelector(".av-road");
  assert.match(await page.locator(".av-stop[data-now]").innerText(), /Seguir donde lo dejaste/);
  await page.click(".av-stop[data-now]");
  let last; while (await inLesson(page) || !(await page.locator(".av-end").count())) last = await play(page);
  assert.equal(last, steps.filter((x) => x.lesson === worlds[0].lessons[0].id)[1], "the miss was not forgotten");
  assert.equal(await page.evaluate(() => localStorage.getItem("argentina-wildlife:av-pausa")), null);
});

test("adventure: focus follows the screen, and a finished route keeps its place", async (open) => {
  const page = await open();
  await hurry(page);
  await setBest(page, doneUpTo(worlds.length));
  await visit(page, "juegos/aventura");
  const l = worlds[2].lessons[4];
  await page.locator(`[data-lesson="${l.id}"]`).click();
  await page.waitForSelector(".av-lesson");
  const focused = () => page.evaluate(() => document.activeElement.dataset.lesson ?? document.activeElement.className + document.activeElement.tagName);
  assert.equal(await focused(), "H2");
  await play(page); await play(page);
  await page.getByRole("button", { name: "Salir de la lecci\u00f3n" }).click();
  await page.keyboard.press("Escape");
  assert.notEqual(await focused(), "BODY");
  await page.goBack();
  await page.getByRole("button", { name: "Salir", exact: true }).click();
  await page.waitForSelector(".av-road");
  await page.waitForTimeout(150);
  assert.ok((await page.evaluate(() => scrollY)) > 1000);
  assert.equal(await focused(), l.id);
});

test("adventure: opened from a link, leaving does not leave a trap in the history", async (open) => {
  const page = await open();
  await page.goto("about:blank");
  await visit(page, `juegos/aventura/${worlds[0].lessons[0].id}`);
  await play(page); await play(page);
  await page.getByRole("button", { name: "Salir de la lecci\u00f3n" }).click();
  await page.getByRole("button", { name: "Salir", exact: true }).click();
  await page.waitForSelector(".av-road");
  await page.goBack();
  await page.waitForTimeout(200);
  assert.equal(await page.locator(".av-lesson").count(), 0);
});

/** Every lesson of every world, answered from the source, and measured on a small phone. */
for (const w of worlds)
  test(`adventure: world ${w.num} can be played to the end on a small screen`, async (open) => {
    const page = await open({ viewport: { width: 360, height: 640 } });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await setBest(page, doneUpTo(w.num));
    await hurry(page);
    const bad = [];
    const measure = async (x, when) => {
      bad.push(...(await page.evaluate(() => {
        const out = [], d = document.documentElement;
        if (d.scrollWidth > d.clientWidth) out.push(`scrolls sideways ${d.scrollWidth}`);
        if (document.querySelectorAll("h1").length !== 1) out.push("needs exactly one h1");
        for (const b of document.querySelectorAll("button")) { const q = b.getBoundingClientRect(); if (q.height < 43.5 || q.width < 43.5) out.push(`small target ${b.textContent}`); if (b.scrollWidth > b.clientWidth + 2) out.push(`text cut: ${b.textContent}`); }
        const foot = document.querySelector(".av-foot").getBoundingClientRect().top, marks = [...document.querySelectorAll(".av-step .answers [data-r=ok], .av-step .av-plates [data-r=ok]")];
        if (marks.length && !document.querySelector(".fixed") && marks[0].getBoundingClientRect().bottom > foot) out.push("the right answer hides behind the correction");
        const fixed = document.querySelector(".fixed"); if (fixed && (fixed.getBoundingClientRect().bottom > foot || fixed.getBoundingClientRect().top < 50)) out.push(`the corrected list is not whole: ${Math.round(fixed.getBoundingClientRect().height)} over ${Math.round(foot)}`);
        for (const i of document.querySelectorAll(".av-step img")) { const h = i.alt; if (i.complete && !i.naturalWidth) out.push(`broken image ${i.src}`); if (document.querySelector(".av-ask-body") && !document.querySelector(".av-verdict h3") && h && !/por reconocer$/.test(h)) out.push(`the picture gives the answer: ${h}`); }
        return out;
      })).map((m) => `${x.lesson} ${when} "${(x.q ?? x.text ?? x.title).slice(0, 40)}": ${m}`));
    };
    for (const l of w.lessons.filter((y) => y.steps)) {
      await visit(page, `juegos/aventura/${l.id}`);
      for (let n = 0; await inLesson(page); n++) await play(page, n % 2 === 0 || (await page.locator(".av-again").count()) > 0, measure);
    }
    assert.deepEqual([...new Set(bad)], []);
  });

await Promise.all(Array.from({ length: 4 }, worker));

if (problems.length) { failed++; console.log(`FAIL  no errors in the console\n      ${[...new Set(problems)].join("\n      ")}`); }
else { passed++; console.log("  ok  no errors in the console"); }
console.log(`\n${passed} passed, ${failed} failed`);
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
