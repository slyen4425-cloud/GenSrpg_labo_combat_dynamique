// Real Chromium smoke: the creature editor shows the real-time balance panel,
// compared with the published Monster Invoke bestiary (no npm dependency).
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { once } from "node:events";

const root = process.cwd();
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const filepath = resolve(root, "." + pathname);
    if (!filepath.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const body = await readFile(filepath);
    res.writeHead(200, { "content-type": types[extname(filepath)] ?? "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404).end(); }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");

function browserBinary() {
  for (const candidate of [process.env.CHROME_PATH, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"]) {
    if (candidate && spawnSync("which", [candidate]).status === 0) return candidate;
  }
  throw new Error("Chrome/Chromium required");
}
const url = "http://127.0.0.1:" + server.address().port + "/examples/dom-demo/capture-editor-v2.html";
const child = spawn(browserBinary(), ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
  "--disable-background-networking", "--no-first-run", "--disable-extensions", "--virtual-time-budget=20000", "--dump-dom", url],
  { stdio: ["ignore", "pipe", "pipe"] });
const chunks = [];
child.stdout.on("data", c => chunks.push(c));
const timer = setTimeout(() => child.kill("SIGKILL"), 90000);
await once(child, "close");
clearTimeout(timer);
server.close();
const dom = Buffer.concat(chunks).toString("utf8");
const fail = message => { console.error("FAIL:", message); process.exit(1); };
if (!dom.includes("data-creature-balance")) fail("balance panel missing from the creature editor");
const score = dom.match(/data-balance-score="(\d+)"/);
if (!score) fail("no live balance score rendered: " + (dom.match(/data-balance-summary="">([^<]{0,200})/)?.[1] ?? "?"));
if (!/Comparée à la moyenne de \d+ créatures déjà créées dans le bestiaire publié de Monster Invoke/.test(dom))
  fail("the comparison base must be the published bestiary");
if (!/data-creature-balance-badge="" data-verdict="(balanced|strong|weak)"/.test(dom) && !/data-verdict="(balanced|strong|weak)"[^>]*data-creature-balance-badge/.test(dom))
  fail("floating balance badge not shown");
console.log("OK balance panel score", score[1]);
