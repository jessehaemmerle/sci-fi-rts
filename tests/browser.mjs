// Plays the real page with mouse and keyboard: menu, build-up, battle, report.
// Needs Playwright with Chromium. Usage: node tests/browser.mjs [picture folder]
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shots = process.argv[2];
if (shots) mkdirSync(shots, { recursive: true });

// The staged build adds one export that places troops, so the battle does not take a quarter of an hour.
execFileSync("dev/build.sh", ["demo"], { cwd: root });
const page0 = readFileSync(join(root, "web/index.html"), "utf8");
writeFileSync(join(root, "target/demo.html"), page0.replace("%WASM%", () => readFileSync(join(root, "target/demo.wasm")).toString("base64"))
  .replace("%TEXTURES%", () => readFileSync(join(root, "assets/textures.bin")).toString("base64")));

const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const errors = [];
async function open(file, options = {}) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2, ...options });
  page.on("pageerror", e => errors.push(String(e)));
  page.on("console", m => m.type() === "error" && errors.push(m.text()));
  await page.goto("file://" + join(root, file));
  await screen(page, 1);
  return page;
}
const probe = page => page.evaluate(() => window.ichorProbe());
const screen = (page, n) => page.waitForFunction(n => window.ichorProbe?.()?.screen === n, n, { timeout: 60000 });
const until = (page, test, arg) => page.waitForFunction(test, arg, { timeout: 60000 });
const picture = async (page, name) => { if (shots) await page.screenshot({ path: join(shots, name + ".png") }); };
/** Clicks a point given in game pixels. */
const click = (page, x, y, o) => page.mouse.click(x * 2 + 1, y * 2 + 1, o);

// 1. The shipped file: menus, a first house and a first settler.
{
  const page = await open("dist/ichor.html");
  await page.waitForTimeout(600);
  await picture(page, "titel");
  await click(page, 460, 198);
  await screen(page, 3);
  await page.keyboard.press("Escape");
  await click(page, 460, 228);
  await screen(page, 4);
  await picture(page, "kodex");
  await page.keyboard.press("Escape");
  await click(page, 460, 168);
  await screen(page, 2);
  await picture(page, "auswahl");
  await click(page, 526, 327);
  await screen(page, 6);
  await page.waitForTimeout(800);
  await picture(page, "start");
  // No room yet: the colony centre refuses a settler.
  await page.keyboard.press("b");
  await page.keyboard.press("q");
  assert.equal((await probe(page)).food, 200);
  // An idle settler builds a house wherever it fits.
  await page.keyboard.press("Tab");
  await page.keyboard.press("q");
  await until(page, () => ichorProbe().menu === 1);
  await page.keyboard.press("q");
  await until(page, () => ichorProbe().mode === 3);
  for (const [x, y] of [[420, 120], [200, 120], [440, 200], [180, 200], [320, 230], [520, 150], [120, 150]]) {
    if ((await probe(page)).mode !== 3) break;
    await click(page, x, y);
    await page.waitForTimeout(120);
  }
  assert.equal((await probe(page)).wood, 170, "Das Wohnmodul kostet 30 Holz");
  await until(page, () => ichorProbe().cap === 10);
  await page.keyboard.press("b");
  await page.keyboard.press("q");
  await until(page, () => ichorProbe().used === 6);
  assert.equal(await page.evaluate(() => audio.state), "running");
  await page.keyboard.press("p");
  await until(page, () => ichorProbe().paused === 1);
  const { tick } = await probe(page);
  await page.waitForTimeout(400);
  assert.equal((await probe(page)).tick, tick, "Pause muss die Zeit anhalten");
  await page.close();
  console.log("ok  Menüs, Hausbau, Siedler, Ton, Pause");
}

// 2. A staged colony: a wall drawn with the mouse, then a battle fought until the report appears.
{
  const page = await open("target/demo.html");
  await page.mouse.move(640, 300);
  await page.keyboard.press("Enter");
  await screen(page, 2);
  await page.keyboard.press("Enter");
  await screen(page, 6);
  await page.keyboard.press("h");
  await page.evaluate(() => { game.e.ic_stage(game.h, 0); });
  await page.waitForTimeout(900);
  await picture(page, "siedlung");
  const { ore } = await probe(page);
  await page.keyboard.press("Tab");
  await page.keyboard.press("b");
  await page.keyboard.press("Tab");
  await page.keyboard.press("w");
  await until(page, () => ichorProbe().menu === 2);
  await page.keyboard.press("s");
  await until(page, () => ichorProbe().mode === 3);
  await page.mouse.move(500, 300);
  await page.mouse.down();
  await page.mouse.move(820, 300, { steps: 6 });
  await page.waitForTimeout(100);
  await picture(page, "mauer");
  await page.mouse.up();
  await until(page, o => ichorProbe().ore < o, ore);
  await page.evaluate(() => { game.e.ic_stage(game.h, 1); });
  await page.waitForTimeout(2600);
  await picture(page, "schlacht");
  await page.evaluate(() => { game.e.ic_stage(game.h, 3); });
  await page.waitForTimeout(200);
  await page.mouse.move(4, 40);
  await page.mouse.down();
  await page.mouse.move(1270, 540, { steps: 4 });
  await page.mouse.up();
  await until(page, () => ichorProbe().selected >= 10);
  await page.keyboard.press("a");
  await until(page, () => ichorProbe().mode === 1);
  await click(page, 320, 150);
  assert.equal((await probe(page)).mode, 0);
  // The rival keeps building; sweep the place until nothing stands.
  for (let k = 0; k < 40 && (await probe(page)).screen === 6; k++) {
    await page.waitForTimeout(2500);
    await page.keyboard.press("a");
    if ((await probe(page)).mode === 1) await click(page, [440, 200, 320][k % 3], [140, 140, 100][k % 3]);
  }
  await screen(page, 7);
  assert.equal((await probe(page)).winner, 0);
  await page.waitForTimeout(300);
  await picture(page, "ende");
  await click(page, 416, 288);
  await screen(page, 2);
  await page.close();
  console.log("ok  Mauerbau und Kampf bis zum Sieg");
}

// 3. Overlapping mouse buttons: the order goes through and nothing stays pressed.
{
  const page = await open("dist/ichor.html");
  await page.evaluate(() => {
    window.sent = [];
    const real = send;
    send = (...a) => { if (a[0]) window.sent.push(a[0]); real(...a); };
  });
  await page.mouse.move(700, 300);
  for (const [a, b] of [["left", "right"], ["middle", "left"]]) {
    await page.mouse.down({ button: a });
    await page.mouse.down({ button: b });
    await page.mouse.up({ button: a });
    await page.mouse.up({ button: b });
  }
  assert.deepEqual(await page.evaluate(() => sent), [1, 3, 2, 4, 1, 5, 2]);
  await page.close();
  console.log("ok  Überlappende Maustasten");
}

// 4. Touch on a small screen.
{
  const page = await open("dist/ichor.html", { viewport: { width: 844, height: 390 }, hasTouch: true });
  const box = await page.locator("canvas").boundingBox();
  assert.ok(box.x >= 0 && box.y >= 0 && box.width <= 844 && box.height <= 390.5, "Das Bild muss auf den Schirm passen");
  await page.touchscreen.tap(box.x + 460 * box.width / 640, box.y + 168 * box.height / 360);
  await screen(page, 2);
  await page.close();
  console.log("ok  Handy-Format und Tippen");
}

await browser.close();
assert.deepEqual(errors, []);
console.log("ok  keine Fehler in der Konsole");
