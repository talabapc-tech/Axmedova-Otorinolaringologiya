// Parallel Deterministic 1080p Chrome CDP -> FFmpeg video renderer (zero npm deps, Node v24 native WebSocket)
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";

const [,, timelinePath, masterWavPath, outMp4Path, posterPath, previewDir, ffmpegPath, modeFlag] = process.argv;
const PREVIEW_ONLY = modeFlag === "--preview-only";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const SCENE_HTML = path.join(path.dirname(fileURLToPath(import.meta.url)), "scene.html");

const timeline = JSON.parse(fs.readFileSync(timelinePath, "utf-8"));
const workDir = path.dirname(timelinePath);
fs.mkdirSync(path.dirname(outMp4Path), { recursive: true });
fs.mkdirSync(previewDir, { recursive: true });

const previewFrames = new Map();
for (const s of timeline.slides) {
  const midT = s.startTime + Math.min(s.duration - 1.2, Math.max(2.2, s.duration * 0.55));
  previewFrames.set(Math.floor(midT * timeline.fps), `slide_${String(s.id).padStart(2, "0")}.jpg`);
}
const posterFrame = Math.floor(2.4 * timeline.fps);

async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function launchChrome(port, profileId) {
  const userDir = path.join(workDir, `_chrome_p${profileId}`);
  fs.mkdirSync(userDir, { recursive: true });
  const proc = spawn(CHROME, [
    "--headless=new",
    "--no-sandbox",
    "--hide-scrollbars",
    "--mute-audio",
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--window-size=1920,1080",
    "--force-device-scale-factor=1",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDir}`,
    "about:blank"
  ], { stdio: "ignore" });

  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find(t => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return { proc, wsUrl: page.webSocketDebuggerUrl };
    } catch {}
    await sleep(180);
  }
  proc.kill();
  throw new Error(`Chrome DevTools port ${port} did not open`);
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.onopen = res;
      this.ws.onerror = rej;
    });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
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

function runFF(args) {
  return new Promise((resolve, reject) => {
    const p = spawn(ffmpegPath, ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
    p.on("close", code => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)));
    p.on("error", reject);
  });
}

async function renderSegment(workerId, startF, endF, segPath, tlJson, onTick) {
  const port = 9400 + workerId * 13 + Math.floor(Math.random() * 5);
  const { proc: chromeProc, wsUrl } = await launchChrome(port, workerId);
  const cdp = new CDP(wsUrl);

  const ff = spawn(ffmpegPath, [
    "-y", "-loglevel", "error",
    "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", String(timeline.fps), "-i", "pipe:0",
    "-c:v", "libx264", "-preset", "fast", "-crf", "17", "-pix_fmt", "yuv420p",
    segPath
  ], { stdio: ["pipe", "inherit", "inherit"] });

  const ffDone = new Promise((res, rej) => {
    ff.on("close", code => code === 0 ? res() : rej(new Error(`worker ${workerId} ffmpeg exited ${code}`)));
    ff.on("error", rej);
  });

  try {
    await cdp.send("Page.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false
    });
    await cdp.send("Page.navigate", { url: pathToFileURL(SCENE_HTML).href });
    await sleep(450);
    await cdp.send("Runtime.evaluate", { expression: `window.initEngine(${tlJson}); true;` });

    for (let f = startF; f < endF; f++) {
      await cdp.send("Runtime.evaluate", { expression: `window.renderFrame(${f});` });
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 92,
        fromSurface: true
      });
      const buf = Buffer.from(data, "base64");

      if (f === posterFrame) fs.writeFileSync(posterPath, buf);
      if (previewFrames.has(f)) {
        fs.writeFileSync(path.join(previewDir, previewFrames.get(f)), buf);
      }
      if (!ff.stdin.write(buf)) {
        await new Promise(r => ff.stdin.once("drain", r));
      }
      onTick();
    }

    ff.stdin.end();
    await ffDone;
  } finally {
    cdp.close();
    chromeProc.kill();
  }
}

async function main() {
  const tlJson = JSON.stringify(timeline);

  if (PREVIEW_ONLY) {
    const t0 = Date.now();
    const { proc: chromeProc, wsUrl } = await launchChrome(9399, 99);
    const cdp = new CDP(wsUrl);
    try {
      await cdp.send("Page.enable");
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false
      });
      await cdp.send("Page.navigate", { url: pathToFileURL(SCENE_HTML).href });
      await sleep(500);
      await cdp.send("Runtime.evaluate", { expression: `window.initEngine(${tlJson}); true;` });

      const t1 = Date.now();
      for (const [f, fname] of previewFrames.entries()) {
        await cdp.send("Runtime.evaluate", { expression: `window.renderFrame(${f});` });
        const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 92, fromSurface: true });
        fs.writeFileSync(path.join(previewDir, fname), Buffer.from(data, "base64"));
      }
      const perFrameMs = ((Date.now() - t1) / previewFrames.size).toFixed(0);
      console.log(`PREVIEW COMPLETE: ${previewFrames.size} frames in ${((Date.now() - t0)/1000).toFixed(1)}s (~${perFrameMs} ms/frame)`);
    } finally {
      cdp.close();
      chromeProc.kill();
    }
    return;
  }

  const total = timeline.totalFrames;
  const cpuCount = os.cpus().length;
  const numWorkers = Math.max(2, Math.min(6, Math.floor(cpuCount / 2) || 4));
  const chunk = Math.ceil(total / numWorkers);
  const t0 = Date.now();
  let doneFrames = 0;
  let lastLog = 0;

  console.log(`Rendering ${total} frames (${timeline.totalDuration.toFixed(1)}s @ ${timeline.fps}fps 1080p) using ${numWorkers} parallel Chrome workers...`);

  const segPaths = [];
  const tasks = [];
  for (let w = 0; w < numWorkers; w++) {
    const s = w * chunk;
    const e = Math.min(total, s + chunk);
    if (s >= e) continue;
    const segPath = path.join(workDir, `seg_${w}.mp4`);
    segPaths.push(segPath);
    tasks.push(renderSegment(w, s, e, segPath, tlJson, () => {
      doneFrames++;
      if (doneFrames - lastLog >= 250 || doneFrames === total) {
        lastLog = doneFrames;
        const sec = ((Date.now() - t0) / 1000).toFixed(1);
        const fpsEff = (doneFrames / Math.max(0.1, (Date.now() - t0) / 1000)).toFixed(1);
        const pct = ((doneFrames / total) * 100).toFixed(1);
        console.log(`  Progress: ${doneFrames}/${total} (${pct}%) — ${sec}s elapsed (${fpsEff} fps)`);
      }
    }));
  }

  await Promise.all(tasks);

  // Lossless concat segments + mux broadcast-normalized audio
  const concatFile = path.join(workDir, "video_segs.txt");
  fs.writeFileSync(concatFile, segPaths.map(p => `file '${path.basename(p)}'`).join("\n") + "\n", "utf-8");

  console.log("Muxing segments + audio into final 1080p MP4...");
  await runFF([
    "-f", "concat", "-safe", "0", "-i", concatFile,
    "-i", masterWavPath,
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
    "-shortest", "-movflags", "+faststart",
    outMp4Path
  ]);

  const mb = (fs.statSync(outMp4Path).size / (1024 * 1024)).toFixed(2);
  console.log(`SUCCESS: ${outMp4Path} (${mb} MB) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

main().catch(err => {
  console.error("RENDER FAILED:", err);
  process.exit(1);
});
