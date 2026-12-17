// Extract transparent-background RGBA Apple iOS 26 Liquid Glass layer sprites from scene.html
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";

const [,, timelinePath, spritesDir] = process.argv;
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const SCENE_HTML = path.join(path.dirname(fileURLToPath(import.meta.url)), "scene.html");

const timeline = JSON.parse(fs.readFileSync(timelinePath, "utf-8"));
fs.mkdirSync(spritesDir, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function launchChrome(port) {
  const userDir = path.join(path.dirname(timelinePath), "_chrome_sprites");
  fs.mkdirSync(userDir, { recursive: true });
  const proc = spawn(CHROME, [
    "--headless=new", "--no-sandbox", "--hide-scrollbars", "--mute-audio",
    "--window-size=1920,1080", "--force-device-scale-factor=1",
    `--remote-debugging-port=${port}`, `--user-data-dir=${userDir}`, "about:blank"
  ], { stdio: "ignore" });

  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find(t => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return { proc, wsUrl: page.webSocketDebuggerUrl };
    } catch {}
    await sleep(180);
  }
  proc.kill();
  throw new Error("Chrome failed to start");
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => { this.ws.onopen = res; this.ws.onerror = rej; });
    this.ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id);
        this.pending.delete(m.id);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      }
    };
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

async function captureElement(cdp, selector, outName, pad = 28) {
  // Isolate only the target element on a completely transparent 1920x1080 canvas
  const rectRes = await cdp.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return null;
      // Hide everything except target and its ancestors/descendants
      document.querySelectorAll('#stage > *').forEach(n => n.style.visibility = 'hidden');
      document.querySelectorAll('#content *').forEach(n => n.style.visibility = 'hidden');
      let cur = el;
      while (cur && cur !== document.body) { cur.style.visibility = 'visible'; cur = cur.parentElement; }
      el.querySelectorAll('*').forEach(n => n.style.visibility = 'visible');
      // Force full opacity & neutral transform for clean sprite capture
      el.style.opacity = '1';
      el.style.transform = 'none';
      const content = document.getElementById('content');
      if (content) { content.style.opacity = '1'; content.style.transform = 'none'; }
      const r = el.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    })()`
  });
  const rect = rectRes.result?.value;
  if (!rect || rect.w <= 0 || rect.h <= 0) return null;

  const x = Math.max(0, Math.floor(rect.x - pad));
  const y = Math.max(0, Math.floor(rect.y - pad));
  const w = Math.min(1920 - x, Math.ceil(rect.w + pad * 2));
  const h = Math.min(1080 - y, Math.ceil(rect.h + pad * 2));

  const { data } = await cdp.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    clip: { x, y, width: w, height: h, scale: 1 }
  });
  fs.writeFileSync(path.join(spritesDir, outName), Buffer.from(data, "base64"));
  return { file: outName, x, y, w, h, rect };
}

async function main() {
  const t0 = Date.now();
  const { proc: chromeProc, wsUrl } = await launchChrome(Number(process.env.CDP_PORT || 9488));
  const cdp = new CDP(wsUrl);

  try {
    await cdp.send("Page.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false
    });
    await cdp.send("Emulation.setDefaultBackgroundColorOverride", {
      color: { r: 0, g: 0, b: 0, a: 0 }
    });
    await cdp.send("Page.navigate", { url: pathToFileURL(SCENE_HTML).href });
    await sleep(500);

    // Strip opaque background from html/body/#stage and hide orbs/grid/subDock/progressTrack
    await cdp.send("Runtime.evaluate", {
      expression: `
        const st = document.createElement('style');
        st.textContent = 'html,body,#stage{background:transparent!important}.orb,.grid-bg,#subDock,#progressTrack{display:none!important}.glass{background:linear-gradient(155deg,rgba(24,48,84,0.68) 0%,rgba(14,30,56,0.58) 55%,rgba(22,46,82,0.66) 100%)!important;backdrop-filter:none!important}.glass-soft{background:linear-gradient(155deg,rgba(22,44,78,0.64) 0%,rgba(13,27,52,0.54) 100%)!important;backdrop-filter:none!important}';
        document.head.appendChild(st);
        window.initEngine(${JSON.stringify(timeline)});
        window.renderFrame(60);
        true;
      `
    });

    const manifest = { brand: null, slides: [] };
    manifest.brand = await captureElement(cdp, ".brand-pill", "brand_pill.png", 18);
    console.log("  Captured brand_pill.png");

    for (let i = 0; i < timeline.slides.length; i++) {
      const s = timeline.slides[i];
      const settledFrame = Math.floor((s.startTime + Math.min(s.duration - 1.0, s.duration * 0.72)) * timeline.fps);
      await cdp.send("Runtime.evaluate", {
        expression: `
          document.querySelectorAll('#stage > *').forEach(n => n.style.visibility = 'visible');
          window.renderFrame(${settledFrame});
          document.querySelectorAll('#content *').forEach(n => { n.style.visibility = 'visible'; });
          true;
        `
      });

      const sm = { id: s.id, layout: s.layout, diagram: s.diagram, items: [] };
      const addItem = async (role, sel, fname, pad = 28) => {
        const info = await captureElement(cdp, sel, fname, pad);
        if (info) {
          if (role === "diagram" || role === "hero_right") {
            const r = await cdp.send("Runtime.evaluate", {
              returnByValue: true,
              expression: `(() => { const sv = document.querySelector(${JSON.stringify(sel + " svg")}); if (!sv) return null; const b = sv.getBoundingClientRect(); const vb = sv.viewBox.baseVal; return { x: b.left, y: b.top, w: b.width, h: b.height, vw: vb.width, vh: vb.height }; })()`
            });
            info.svgRect = r.result?.value || null;
          }
          sm.items.push({ role, ...info });
        }
      };

      const pfx = `s${String(s.id).padStart(2, "0")}`;
      if (s.layout === "hero") {
        // Restore visibility of pills inside heroLeft
        await cdp.send("Runtime.evaluate", {
          expression: `document.querySelectorAll('.hero-chip').forEach(c => { c.style.opacity='1'; c.style.transform='none'; }); true;`
        });
        await addItem("hero_left", "#heroLeft", `${pfx}_hero_left.png`, 36);
        await addItem("hero_right", "#heroRight", `${pfx}_hero_right.png`, 24);
      } else if (s.layout === "split_diagram") {
        await addItem("header", "#sHead", `${pfx}_head.png`, 16);
        await addItem("diagram", "#diagBox", `${pfx}_diag.png`, 36);
        for (let k = 0; k < s.cards.length; k++) {
          await addItem(`card_${k}`, `#ic_${k}`, `${pfx}_card_${k}.png`, 26);
        }
      } else if (s.layout === "split_metrics") {
        await addItem("header", "#sHead", `${pfx}_head.png`, 16);
        await addItem("diagram", "#diagBox", `${pfx}_diag.png`, 36);
        for (let k = 0; k < s.metrics.length; k++) {
          await addItem(`metric_${k}`, `#mc_${k}`, `${pfx}_metric_${k}.png`, 26);
        }
        for (let k = 0; k < s.cards.length; k++) {
          await addItem(`card_${k}`, `#ic_${k}`, `${pfx}_card_${k}.png`, 26);
        }
      } else if (s.layout === "pipeline") {
        await addItem("header", "#sHead", `${pfx}_head.png`, 16);
        // Capture clean glass shell of pipeStage without nodes/rail, and each node in inactive & active states!
        await cdp.send("Runtime.evaluate", {
          expression: `document.querySelectorAll('.pipe-node').forEach(n => n.classList.remove('active')); true;`
        });
        for (let k = 0; k < s.steps.length; k++) {
          await addItem(`node_off_${k}`, `#pn_${k}`, `${pfx}_node_off_${k}.png`, 22);
        }
        await cdp.send("Runtime.evaluate", {
          expression: `document.querySelectorAll('.pipe-node').forEach(n => n.classList.add('active')); true;`
        });
        for (let k = 0; k < s.steps.length; k++) {
          await addItem(`node_on_${k}`, `#pn_${k}`, `${pfx}_node_on_${k}.png`, 24);
        }
        for (let k = 0; k < s.compare.length; k++) {
          await addItem(`compare_${k}`, `#cc_${k}`, `${pfx}_compare_${k}.png`, 26);
        }
      } else if (s.layout === "clinical") {
        await addItem("header", "#sHead", `${pfx}_head.png`, 16);
        for (let k = 0; k < s.alerts.length; k++) {
          await addItem(`clin_${k}`, `#cl_${k}`, `${pfx}_clin_${k}.png`, 32);
        }
      } else if (s.layout === "outro") {
        await addItem("header", "#sHead", `${pfx}_head.png`, 16);
        for (let k = 0; k < s.summary.length; k++) {
          await addItem(`sum_${k}`, `#si_${k}`, `${pfx}_sum_${k}.png`, 24);
        }
        await addItem("hw", "#hwCard", `${pfx}_hw.png`, 36);
      }

      manifest.slides.push(sm);
      console.log(`  Slide ${s.id}: extracted ${sm.items.length} RGBA glass sprites`);
    }

    fs.writeFileSync(path.join(spritesDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf-8");
    console.log(`SPRITES DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  } finally {
    cdp.close();
    chromeProc.kill();
  }
}

main().catch(err => {
  console.error("SPRITE EXTRACT FAILED:", err);
  process.exit(1);
});
