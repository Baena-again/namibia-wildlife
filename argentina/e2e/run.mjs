/**
 * End-to-end check of the built app on a phone-sized screen.
 *   npm run build && npm run e2e:argentina
 * Serves dist/ exactly as GitHub Pages does, under /namibia-wildlife/.
 * SHOTS=folder also saves a screenshot of every screen.
 */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const dist = fileURLToPath(new URL("../../dist", import.meta.url));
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

const ROUTES = ["", "sobre", "album", "animal/jaguar", "animal/rufous-hornero", "lugar/obelisco", "lugar/teatro-colon", "lugar/nada", "animal/black-faced-ibis", "identificar", "juegos", "juegos/siluetas", "juegos/parecidos", "juegos/peso", "juegos/trivia", "juegos/mano-a-mano", "juegos/bingo", "viaje", "viaje/cuaderno", "viaje/pildoras", "viaje/videos", "viaje/consejos", "viaje/maleta", "viaje/pendientes", "viaje/diccionario", "viaje/copia", "capsula", "planb", "apuesta"];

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

await Promise.all(Array.from({ length: 4 }, worker));

if (problems.length) { failed++; console.log(`FAIL  no errors in the console\n      ${[...new Set(problems)].join("\n      ")}`); }
else { passed++; console.log("  ok  no errors in the console"); }
console.log(`\n${passed} passed, ${failed} failed`);
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
