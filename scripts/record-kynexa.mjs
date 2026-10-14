import { createReadStream, existsSync } from "node:fs";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const MIME_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".mp4", "video/mp4"],
  [".webp", "image/webp"],
]);

export const FPS = 60;

export function buildScrollStops() {
  return [
    0,
    0.05,
    0.13924,
    0.23715,
    0.34842,
    0.4787,
    0.6213,
    0.75158,
    0.86285,
    1,
  ];
}

export function loaderWaitOptions() {
  return { state: "hidden", timeout: 30_000 };
}

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// One scroll progress value per output frame: eased travel between stops,
// a hold at each stop, longer holds at the start and end.
export function buildFrameSchedule(
  stops = buildScrollStops(),
  fps = FPS,
  { travelMs = 1200, holdMs = 800, endHoldMs = 1500 } = {},
) {
  const frames = [];
  const count = (ms) => Math.round((ms / 1000) * fps);
  stops.forEach((stop, index) => {
    if (index > 0) {
      const from = stops[index - 1];
      const n = count(travelMs);
      for (let i = 1; i <= n; i++) {
        frames.push(from + (stop - from) * easeInOutCubic(i / n));
      }
    }
    const isEnd = index === 0 || index === stops.length - 1;
    for (let i = 0; i < count(isEnd ? endHoldMs : holdMs); i++) frames.push(stop);
  });
  return frames;
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit" });
    child.once("error", reject);
    child.once("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} exited with code ${code}`));
    });
  });
}

async function startStaticServer(rootDirectory) {
  const root = path.resolve(rootDirectory);
  const server = createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
    const requestedPath = pathname === "/" ? "/index.html" : pathname;
    const filePath = path.resolve(root, `.${requestedPath}`);

    if (!filePath.startsWith(`${root}${path.sep}`) || !existsSync(filePath)) {
      response.writeHead(404).end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": MIME_TYPES.get(path.extname(filePath)) ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    createReadStream(filePath).pipe(response);
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Unable to determine KYNEXA preview port");
  }

  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())),
  };
}

export async function recordKynexa() {
  const workspaceRoot = path.resolve(import.meta.dirname, "..");
  const kynexaRoot = path.resolve(workspaceRoot, "..", "3dwebgen", "robots", "site");
  const playwrightEntry = path.resolve(
    workspaceRoot,
    "..",
    "3dwebgen",
    "node_modules",
    "playwright",
    "index.mjs",
  );
  const outputDirectory = path.join(
    workspaceRoot,
    "public",
    "projects",
    "scroll-wizard",
  );

  if (!existsSync(path.join(kynexaRoot, "index.html"))) {
    throw new Error(`KYNEXA site not found at ${kynexaRoot}`);
  }
  if (!existsSync(playwrightEntry)) {
    throw new Error(`Playwright not found at ${playwrightEntry}`);
  }

  const frameCount = JSON.parse(
    await (await import("node:fs/promises")).readFile(path.join(kynexaRoot, "config.json"), "utf8"),
  ).frames.count;

  await mkdir(outputDirectory, { recursive: true });
  const captureDirectory = await mkdtemp(path.join(tmpdir(), "kynexa-capture-"));
  const preview = await startStaticServer(kynexaRoot);
  const { chromium } = await import(pathToFileURL(playwrightEntry).href);
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  // The engine draws the nearest *loaded* frame, so scrolling before the
  // preload finishes is what made the old capture stutter. Wait for every
  // scrub frame to arrive before touching the scroll position.
  let loadedFrames = 0;
  const preloaded = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Timed out preloading scrub frames")), 90_000);
    page.on("response", (response) => {
      if (response.ok() && /\/frames\/frame-\d+\.webp$/.test(response.url())) {
        loadedFrames += 1;
        if (loadedFrames >= frameCount) {
          clearTimeout(timer);
          resolve();
        }
      }
    });
  });

  try {
    await page.goto(preview.url, { waitUntil: "networkidle" });
    await page.waitForSelector("#loader", loaderWaitOptions());
    await preloaded;
    await page.waitForTimeout(500);

    // Fake clock: every captured frame advances page time by exactly one
    // frame, so the engine's smoothing and Lenis see a perfect 60 Hz no matter
    // how long each screenshot takes.
    await page.clock.install();
    const frameMs = 1000 / FPS;
    const schedule = buildFrameSchedule();

    for (const [index, progress] of schedule.entries()) {
      await page.evaluate((p) => {
        const maximumScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, maximumScroll * p);
      }, progress);
      await page.clock.runFor(frameMs);
      await page.screenshot({
        path: path.join(captureDirectory, `frame-${String(index).padStart(5, "0")}.jpg`),
        type: "jpeg",
        quality: 92,
        animations: "allow",
        caret: "hide",
      });
      if (index % 120 === 0) console.log(`captured ${index}/${schedule.length}`);
    }
  } finally {
    await page.close();
    await context.close();
    await browser.close();
    await preview.close();
  }

  const mp4Path = path.join(outputDirectory, "kynexa-demo.mp4");
  const posterPath = path.join(outputDirectory, "kynexa-poster.webp");

  await run("ffmpeg", [
    "-y",
    "-framerate",
    String(FPS),
    "-i",
    path.join(captureDirectory, "frame-%05d.jpg"),
    "-an",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "24",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    mp4Path,
  ]);
  await run("ffmpeg", [
    "-y",
    "-ss",
    "5",
    "-i",
    mp4Path,
    "-frames:v",
    "1",
    "-c:v",
    "libwebp",
    "-quality",
    "82",
    posterPath,
  ]);
  await rm(captureDirectory, { recursive: true, force: true });

  console.log(`Recorded ${mp4Path}`);
  console.log(`Created ${posterPath}`);
}

const isDirectRun = process.argv[1]
  ? path.resolve(process.argv[1]) === path.resolve(import.meta.filename)
  : false;

if (isDirectRun) {
  await recordKynexa();
}
