/**
 * End-to-end check of the real photos: page, full screen, and offline.
 *   npm run build && node argentina/e2e/fotos.mjs
 * DIST=folder checks another build of the Argentina app. SHOTS=folder saves screenshots.
 */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const dist = process.env.DIST ?? fileURLToPath(new URL("../../dist/argentina", import.meta.url));
const ROOT = "/namibia-wildlife/argentina/";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const PLACES = readFileSync(fileURLToPath(new URL("../src/data/places.ts", import.meta.url)), "utf8");
const pathOf = (id) => `${PLACES.includes(`"${id}"`) ? "lugar" : "animal"}/${id}`;
const FILES = readdirSync(join(dist, "assets/photos"));
let blocked = () => false; // lets a test break some photos
let gone = false; // blocked photos: 404 when true, a dropped connection when not
let served = 0;
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    if (blocked(path) && !gone) return req.socket.destroy();
    if (!path.startsWith(ROOT) || blocked(path)) throw 0;
    let file = join(dist, normalize(`/${path.slice(ROOT.length)}`));
    if (statSync(file).isDirectory()) file = join(file, "index.html");
    const body = readFileSync(file);
    if (path.includes("/assets/photos/")) served++;
    // Same headers that matter to the caches as GitHub Pages.
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream", vary: "Accept-Encoding", "cache-control": "no-store" }).end(body);
  } catch { res.writeHead(404).end("404"); }
});
await new Promise((r) => server.listen(0, r));
const BASE = `http://localhost:${server.address().port}${ROOT}`;
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const browser = await chromium.launch();
const problems = [];
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: "es-ES", serviceWorkers: "block" };
const DESK = { viewport: { width: 1280, height: 800 }, hasTouch: false, isMobile: false };
let passed = 0, failed = 0;

async function test(name, fn) {
  if (process.env.ONLY && !name.includes(process.env.ONLY)) return;
  const mine = [];
  const open = async (opts = {}) => {
    const ctx = await browser.newContext({ ...PHONE, ...opts });
    await ctx.route((u) => u.hostname !== "localhost", (r) => r.abort());
    mine.push(ctx);
    const page = await ctx.newPage();
    page.setDefaultTimeout(8000);
    page.on("pageerror", (e) => problems.push(`${page.url()} ${e.message}`));
    return page;
  };
  try { await fn(open); passed++; console.log(`  ok  ${name}`); }
  catch (e) { failed++; console.log(`FAIL  ${name}\n      ${String(e.message).split("\n").slice(0, 12).join("\n      ")}`); }
  blocked = () => false; gone = false;
  for (const c of mine) await c.close();
}
const visit = async (page, path, style = "explorador") => { await page.goto(`${BASE}?estilo=${style}#/${path}`); await page.waitForLoadState("networkidle"); };
const shot = (page, name) => SHOTS && page.screenshot({ path: join(SHOTS, `${name}.png`) });
const stored = (page) => page.evaluate(async () => (await (await caches.open("argentina-fotos")).keys()).length);
const counter = (page) => page.locator(".viewer nav span").innerText();
const settle = (page) => page.waitForTimeout(700);

/** Sideways scroll, small targets, tiny or faint text, in the page or in the open viewer. */
const audit = (page, scope) => page.evaluate((scope) => {
  const out = [];
  const w = document.documentElement;
  if (w.scrollWidth > w.clientWidth) out.push(`scrolls sideways: ${w.scrollWidth} > ${w.clientWidth}`);
  const rgb = (c) => { const m = c.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] ?? 1]; };
  const lum = (c) => { const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  for (const root of document.querySelectorAll(scope)) for (const e of [root, ...root.querySelectorAll("*")]) {
    if (!e.getClientRects().length) continue;
    const q = e.getBoundingClientRect(), css = getComputedStyle(e);
    if (e.matches("button, a, summary") && (q.width < 43.5 && e.tagName === "BUTTON" || q.height < 43.5)) out.push(`small target ${q.width}x${q.height} ${e.textContent.slice(0, 25)}`);
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    if (parseFloat(css.fontSize) < 13) out.push(`tiny text ${e.textContent.slice(0, 25)}`);
    let b = e, bg; while (b && (bg = rgb(getComputedStyle(b).backgroundColor))[3] < 1) b = b.parentElement;
    const [x, y] = [lum(rgb(css.color).slice(0, 3)), lum((b ? bg : [255, 255, 255]).slice(0, 3))].sort((p, q) => q - p);
    if ((x + 0.05) / (y + 0.05) < 4.5) out.push(`low contrast ${e.textContent.slice(0, 25)}`);
  }
  return [...new Set(out)];
}, scope);

await test("photos fit and read well in the three styles, 360 to 1280 px", async (open) => {
  const bad = [];
  for (const style of ["explorador", "nordico", "atlas"]) for (const width of [360, 390, 768, 1280]) {
    const page = await open({ viewport: { width, height: 800 }, isMobile: width < 700 });
    await visit(page, "animal/guanaco", style);
    await page.locator(".photos").scrollIntoViewIfNeeded();
    bad.push(...(await audit(page, ".photos, .others")).map((b) => `${style} ${width} page: ${b}`));
    await page.locator(".print").first().click();
    await settle(page);
    bad.push(...(await audit(page, ".viewer header, .viewer footer")).map((b) => `${style} ${width} viewer: ${b}`));
    const spill = await page.locator(".viewer-track img").first().evaluate((i) => { const a = i.getBoundingClientRect(), b = i.parentElement.getBoundingClientRect(); return !i.naturalWidth || a.top < b.top - 1 || a.bottom > b.bottom + 1 || a.width > b.width || Math.abs((a.width - 12) / (a.height - 12) - i.naturalWidth / i.naturalHeight) > 0.02; });
    if (spill) bad.push(`${style} ${width} the big photo is cut or stretched`);
    for (const r of ["viaje", "viaje/creditos"]) {
      await visit(page, r, style);
      for (const s of await page.locator(".credits summary").all()) await s.click();
      bad.push(...(await audit(page, r === "viaje" ? ".save-photos" : ".page .body")).map((b) => `${style} ${width} ${r}: ${b}`));
    }
    await page.context().close();
  }
  assert.deepEqual(bad, []);
});

await test("author and licence stand next to every photo, small and full screen", async (open) => {
  const page = await open({ reducedMotion: "reduce" });
  for (const id of new Set(FILES.map((f) => f.replace(/-\d-.*$/, "")))) {
    await visit(page, pathOf(id));
    const credits = await page.locator(".photo-strip li small").allInnerTexts();
    assert.equal(credits.length, FILES.filter((f) => f.startsWith(`${id}-`)).length, id);
    for (const [k, c] of credits.entries()) {
      assert.match(c, /^Foto: \S.*, (CC0|CC\sBY(-SA)?\s[2-4]\.[05]|dominio\spúblico)/, id);
      if (k) await page.click("[aria-label='Foto siguiente']"); else await page.locator(".print").first().tap();
      const big = page.locator(".viewer-text small");
      assert.ok((await big.innerText()).startsWith(c), `${id} ${k + 1}`);
      const b = await big.boundingBox();
      assert.ok(b.y > 0 && b.y + b.height <= 844, "credit on screen");
    }
  }
});

await test("a landmark: its photos come after what to look for and link to where they come from", async (open) => {
  const bad = [];
  for (const [width, style] of [[360, "explorador"], [390, "nordico"], [1280, "atlas"]]) {
    const page = await open({ viewport: { width, height: 800 }, isMobile: width < 700 });
    await visit(page, "lugar/obelisco", style);
    assert.deepEqual((await page.locator("section h2").evaluateAll((l) => l.map((h) => h.textContent))).slice(0, 2), ["En qué fijarse", "Fotos reales"]);
    bad.push(...await audit(page, ".photos"));
    await page.locator(".print").first().click();
    await settle(page);
    bad.push(...await audit(page, ".viewer header, .viewer footer"));
    assert.equal(await page.locator(".viewer-links a").first().innerText(), "Ver en Wikimedia Commons");
    assert.match(await page.locator(".viewer-links a").first().getAttribute("href"), /^https:\/\/commons\.wikimedia\.org\//);
    await page.goBack();
    await page.waitForSelector(".viewer", { state: "detached" });
    assert.match(page.url(), /lugar\/obelisco/);
  }
  assert.deepEqual(bad, []);
});

await test("an animal without photos has no photo section", async (open) => {
  const page = await open();
  await visit(page, "viaje/creditos");
  for (const s of await page.locator(".credits summary").all()) await s.click();
  const named = await page.locator(".credits h3").allInnerTexts();
  await visit(page, "album");
  const all = await page.locator(".sticker[data-id]").evaluateAll((l) => l.map((e) => [e.dataset.id, e.querySelector(".name").textContent]));
  const without = all.filter(([, name]) => !named.includes(name)).map(([id]) => id);
  for (const id of without.slice(0, 3)) {
    await visit(page, pathOf(id));
    assert.equal(await page.locator(".photos").count(), 0);
    assert.equal(await page.locator("h1").count(), 1);
  }
});

await test("viewer: buttons, keys, Escape, back button, and focus returns", async (open) => {
  const page = await open(DESK);
  await visit(page, "album");
  await visit(page, "animal/guanaco");
  const second = page.locator(".print").nth(1);
  const total = await page.locator(".print").count();
  const focusBack = () => second.evaluate((b) => b === document.activeElement);
  await second.click();
  assert.equal(await counter(page), `2 de ${total}`);
  assert.equal(await page.locator(".viewer .round[aria-label=Cerrar]").evaluate((b) => b === document.activeElement), true);
  await page.click("[aria-label='Foto siguiente']");
  await settle(page);
  assert.equal(await counter(page), `3 de ${total}`);
  assert.equal(await page.locator(".viewer-track").evaluate((t) => t.scrollLeft / t.clientWidth), 2);
  await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft");
  await settle(page);
  assert.equal(await counter(page), `1 de ${total}`);
  assert.match(await page.locator(".viewer-links a").first().getAttribute("href"), /^https:\/\/www\.inaturalist\.org\/observations\/\d+/);
  assert.match(await page.locator(".viewer-links a").nth(1).getAttribute("href"), /creativecommons\.org/);
  for (let k = 0; k < 8; k++) { await page.keyboard.press("Tab"); assert.ok(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest(".viewer"))); }
  await page.keyboard.press("Escape");
  await page.waitForSelector(".viewer", { state: "detached" });
  assert.ok(await focusBack(), "focus after Escape");
  await second.click(); await page.goBack();
  await page.waitForSelector(".viewer", { state: "detached" });
  assert.ok(await focusBack(), "focus after back");
  assert.match(page.url(), /animal\/guanaco/);
  await second.click(); await page.locator("[aria-label=Cerrar]").dblclick({ noWaitAfter: true }).catch(() => {});
  await page.waitForSelector(".viewer", { state: "detached" });
  await page.waitForTimeout(200);
  assert.match(page.url(), /animal\/guanaco/, "closing twice does not leave the page");
  await second.click(); await page.reload(); await page.waitForTimeout(400);
  assert.equal(await page.locator(".viewer").count(), 0);
  assert.equal(await page.evaluate(() => history.state?.photo), undefined);
});

await test("viewer: swiping changes photo and caption, turning the phone keeps it", async (open) => {
  const page = await open();
  await visit(page, "animal/guanaco");
  await page.locator(".print").first().tap();
  await settle(page);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y: 380 }] });
  await touch("touchStart", 320);
  for (let x = 300; x >= 60; x -= 20) { await touch("touchMove", x); await page.waitForTimeout(12); }
  await touch("touchEnd");
  await settle(page);
  assert.match(await counter(page), /^2 de/, "swipe");
  await page.setViewportSize({ width: 844, height: 390 });
  await settle(page);
  assert.match(await counter(page), /^2 de/);
  assert.equal(await page.locator(".viewer-track").evaluate((t) => Math.round(t.scrollLeft / t.clientWidth * 100)), 100);
  await shot(page, "visor-apaisado");
});

await test("reduced motion: the viewer jumps instead of sliding", async (open) => {
  const page = await open({ reducedMotion: "reduce" });
  await visit(page, "animal/guanaco");
  await page.locator(".print").first().tap();
  await page.click("[aria-label='Foto siguiente']");
  assert.equal(await page.locator(".viewer-track").evaluate((t) => t.scrollLeft / t.clientWidth), 1);
});

await test("installing the app does not download the photos", async (open) => {
  assert.doesNotMatch(readFileSync(join(dist, "sw.js"), "utf8"), /assets\/photos\/[\w-]+\.webp/);
  served = 0;
  const page = await open({ serviceWorkers: "allow" });
  await visit(page, "");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForTimeout(800);
  assert.equal(served, 0);
});

await test("a photo already seen works offline; the others say why they are missing", async (open) => {
  const page = await open({ serviceWorkers: "allow" });
  await visit(page, "");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await visit(page, "animal/guanaco");
  await page.locator(".photos").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector(".print img")?.naturalWidth > 0);
  assert.ok(await stored(page) > 0, "seeing a photo keeps it");
  await page.context().setOffline(true);
  await page.reload();
  await page.locator(".photos").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector(".print img")?.naturalWidth > 0);
  await visit(page, "animal/puma");
  await page.locator(".photos").scrollIntoViewIfNeeded();
  assert.match(await page.locator(".photo-off").first().innerText(), /Sin conexión/);
  await page.waitForTimeout(300);
  await shot(page, "sin-conexion");
  await page.locator(".print").first().tap();
  assert.match(await page.locator(".viewer .photo-off").first().innerText(), /Sin conexión/);
  await page.goBack();
  await page.context().setOffline(false);
  await page.waitForFunction(() => document.querySelector(".print img")?.naturalWidth > 0);
});

await test("the button saves every photo, reports failures, and all of them show offline", async (open) => {
  const page = await open({ serviceWorkers: "allow" });
  await visit(page, "viaje");
  await page.evaluate(() => navigator.serviceWorker.ready);
  const button = page.locator(".save-photos .big");
  assert.match(await page.locator(".save-photos .note").first().innerText(), /unos \d+ MB/);
  await button.scrollIntoViewIfNeeded();
  await shot(page, "guardar");
  // Some photos fail: it says how many, and trying again finishes the job.
  const lost = new Set(FILES.slice(0, 7));
  blocked = (p) => lost.has(p.split("/").pop());
  await button.tap();
  await page.waitForSelector(".save-photos .alert", { timeout: 30000 });
  assert.match(await page.locator(".save-photos .alert").innerText(), /Faltan 7 fotos/);
  await shot(page, "guardar-fallo");
  // The same photos answer 404: that is a new version of the app, not the connection.
  gone = true;
  await button.tap();
  await page.getByText("Hay una versión nueva de la guía. Actualizadla y volved a intentarlo.").waitFor();
  blocked = () => false;
  await button.tap();
  await page.waitForSelector(".saved", { timeout: 30000 });
  assert.equal(await stored(page), FILES.length);
  await page.locator(".saved").scrollIntoViewIfNeeded();
  await shot(page, "guardadas");

  await page.reload(); // from here on the service worker is in charge
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await page.waitForSelector(".saved");
  served = 0;
  await page.context().setOffline(true);
  await page.reload();
  const ids = [...new Set(FILES.map((f) => f.replace(/-\d+-.*$/, "")))];
  let seen = 0;
  for (const id of ids) {
    await page.goto(`${BASE}#/${pathOf(id)}`);
    await page.waitForSelector(".photos");
    const r = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll(".print img")];
      imgs.forEach((i) => { i.loading = "eager"; });
      await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      return { ok: imgs.filter((i) => i.naturalWidth).length, all: document.querySelectorAll(".print").length };
    });
    assert.equal(r.ok, r.all, id);
    seen += r.ok;
  }
  assert.ok(seen >= FILES.length, `${seen} photos shown offline`);
  assert.equal(served, 0, "nothing came from the network");
  assert.equal(await stored(page), FILES.length, "the service worker adds no duplicates");
});

await test("running out of room is not blamed on the connection", async (open) => {
  const page = await open();
  await page.addInitScript(() => {
    const real = window.fetch;
    let n = 0;
    window.fetch = (...a) => (n++ === 0 ? real(...a) : new Promise((_, no) => setTimeout(() => no(new TypeError("offline")), 1000)));
    Cache.prototype.put = () => Promise.reject(new DOMException("full", "QuotaExceededError"));
  });
  await visit(page, "viaje");
  await page.locator(".save-photos .big").tap();
  assert.match(await page.locator(".save-photos .alert").innerText(), /No queda sitio/);
});

await test("guide: the title fits on one line and the count follows the filter", async (open) => {
  for (const style of ["explorador", "nordico", "atlas"]) for (const width of [360, 390, 1280]) {
    const page = await open({ viewport: { width, height: 800 }, isMobile: width < 700 });
    await page.addInitScript(() => {
      localStorage.setItem("argentina-wildlife:learned", JSON.stringify({ jaguar: 9, ocelot: 9, "toco-toucan": 9 }));
      localStorage.setItem("argentina-wildlife:seen", JSON.stringify({ jaguar: { seen: true } }));
    });
    await visit(page, "album", style);
    const h = await page.locator("h1").evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); return { lines: r.getClientRects().length, spill: r.getBoundingClientRect().right > e.nextElementSibling.getBoundingClientRect().left, wide: document.documentElement.scrollWidth > innerWidth }; });
    assert.deepEqual(h, { lines: 1, spill: false, wide: false }, `${style} ${width}`);
    const tally = page.locator(".sheet-head small").first();
    assert.equal(await tally.innerText(), "3 reconocidas y 1 vista, de 14");
    await shot(page, `guia-${style}-${width}`);
    for (const [filter, text, n] of [["Reconocidas", "3 reconocidas, de 14", 3], ["Vistas", "1 vista, de 14", 1], ["Nuevas", "11 nuevas, de 14", 11]]) {
      await page.getByRole("button", { name: filter, exact: true }).click();
      assert.equal(await tally.innerText(), text);
      assert.equal(await page.locator(".sheet").first().locator(".sticker").count(), n);
    }
  }
});

await test("credits name every photo and link to its observation", async (open) => {
  const page = await open();
  await visit(page, "viaje");
  await page.getByText("Créditos de las fotos").click();
  await page.waitForURL(/viaje\/creditos/);
  for (const s of await page.locator(".credits summary").all()) await s.click();
  const rows = await page.locator(".credits li").evaluateAll((l) => l.map((e) => [...e.querySelectorAll("a")].map((a) => [a.textContent.replace(/\u00a0/g, " "), a.href])));
  assert.equal(rows.length, FILES.length);
  for (const [[by, url], [lic, deed]] of rows) {
    assert.ok(by.trim());
    assert.match(url, /^https:\/\/(www\.inaturalist\.org\/observations\/\d+|commons\.wikimedia\.org\/)/);
    const m = lic.match(/^CC (BY|BY-SA) ([\d.]+)$/);
    assert.equal(deed, m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/deed.es` : lic === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/deed.es" : (assert.equal(lic, "dominio público"), url));
  }
  if (rows.some(([, [lic]]) => lic.includes("BY-SA"))) assert.ok(await page.getByText("se comparten con esa misma licencia").isVisible());
  assert.ok(await page.getByText("Fotos recortadas y reducidas para esta guía").isVisible());
  await page.evaluate(() => scrollTo(0, 0));
  await shot(page, "creditos");
});

if (SHOTS) for (const style of ["explorador", "nordico", "atlas"]) for (const [size, opts] of [["movil", {}], ["escritorio", DESK]])
  await test(`pictures of ${style} ${size}`, async (open) => {
    const page = await open(opts);
    await visit(page, pathOf(process.env.CARD ?? "guanaco"), style);
    await page.locator(".photos h2").evaluate((h) => scrollTo(0, h.getBoundingClientRect().top + scrollY - 40));
    await settle(page);
    await shot(page, `ficha-${style}-${size}`);
    if (await page.locator(".others").count()) { await page.locator(".others").evaluate((h) => h.scrollIntoView({ block: "center" })); await shot(page, `otras-${style}-${size}`); }
    await page.locator(".print").nth(1).click();
    await settle(page);
    await shot(page, `visor-${style}-${size}`);
  });

if (!existsSync(join(dist, "index.html"))) problems.push("no build");
if (problems.length) { failed++; console.log(`FAIL  no errors in the page\n      ${[...new Set(problems)].join("\n      ")}`); }
console.log(`\n${passed} passed, ${failed} failed`);
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
