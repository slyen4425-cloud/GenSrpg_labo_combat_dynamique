// Real Chromium regression of the actual mounted 2.5D arena shadow painter.
import { createServer } from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { extname, resolve, sep } from "node:path";
import { once } from "node:events";

const root = process.cwd();
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp"
};
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const filename = resolve(root, "." + pathname);
    if (!filename.startsWith(root + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const contents = await readFile(filename);
    response.writeHead(200, {
      "Content-Type": mime[extname(filename)] ?? "application/octet-stream",
      "Cache-Control": "no-store"
    }).end(contents);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");

function browserBinary() {
  for (const candidate of [
    process.env.CHROME_PATH, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"
  ]) {
    if (candidate && spawnSync("which", [candidate]).status === 0) return candidate;
  }
  throw new Error("Chrome/Chromium required for real shadow-light smoke");
}

// Use a real-time Chromium session, not --dump-dom with virtual time.
// Virtual time advances JS timers without guaranteeing compositor/rAF frames.
// CDP only reads the fixture's final result; it never drives the contact
// sensor, advances animations, or simulates a collision.
const profile = await mkdtemp(join(tmpdir(), "shadow-light-chrome-"));
let browser, socket;
const errors = [];
let exitCode = null;
const deadline = Date.now() + 50000;
async function until(fn, description) {
  while (Date.now() < deadline) {
    if (exitCode !== null) throw Error("Chromium exited "+exitCode+": "+Buffer.concat(errors).toString().slice(-1400));
    const value = await fn();
    if (value) return value;
    await delay(50);
  }
  throw Error("Chromium smoke timed out: "+description);
}
try {
  const url = "http://127.0.0.1:" + server.address().port +
    "/tests/browser/shadow-light-fixture.html";
  browser = spawn(browserBinary(), [
    "--headless=new", "--no-sandbox", "--disable-gpu",
    "--disable-dev-shm-usage", "--disable-background-networking",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--no-first-run", "--disable-extensions",
    "--remote-debugging-port=0", "--user-data-dir="+profile,
    url
  ], { stdio: ["ignore", "ignore", "pipe"] });
  browser.stderr.on("data", buffer => errors.push(buffer));
  browser.on("exit", code => { exitCode=code ?? -1; });
  const port = await until(async () => {
    try { return (await readFile(join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0]; }
    catch (e) { if(e.code!=="ENOENT") throw e; return null; }
  }, "DevTools port");
  const target = await until(async () => {
    const response = await fetch("http://127.0.0.1:"+port+"/json/list",{signal:AbortSignal.timeout(2000)}).catch(()=>null);
    if (!response?.ok) return null;
    return (await response.json()).find(t=>t.type==="page"&&t.url===url);
  }, "fixture target");
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error("DevTools connection timeout")),5000);
    socket.addEventListener("open",()=>{clearTimeout(timer);resolve();},{once:true});
    socket.addEventListener("error",()=>{clearTimeout(timer);reject(Error("DevTools connection failed"));},{once:true});
  });
  let sequence=0;
  async function evaluate(expression) {
    const id=++sequence;
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{socket.removeEventListener("message",onMessage);reject(Error("DevTools evaluation timeout"));},3000);
      function onMessage(event) {
        const reply=JSON.parse(event.data);
        if(reply.id!==id)return;
        clearTimeout(timer);
        socket.removeEventListener("message",onMessage);
        if(reply.error||reply.result?.exceptionDetails)reject(Error(JSON.stringify(reply.error??reply.result.exceptionDetails)));
        else resolve(reply.result?.result?.value);
      }
      socket.addEventListener("message",onMessage);
      socket.send(JSON.stringify({id,method:"Runtime.evaluate",params:{expression,returnByValue:true}}));
    });
  }
  const probe = await until(()=>evaluate("document.body?.dataset.shadowProbe || null"),"fixture result");
  if (probe !== "ok:silhouette:flight:direction:contact:restore:editor") {
    throw Error("Real DOM mask/light/flying controls failed: "+probe);
  }
  console.log("Real Chrome shadow lighting: alpha projected and flying contact, standalone direction/restore, Capture editor injection without preview console.");
} finally {
  socket?.close();
  if (browser && exitCode===null) {
    const closed=once(browser,"close");
    browser.kill("SIGKILL");
    await closed;
  }
  server.close();
  await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100});
}
