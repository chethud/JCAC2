import { chromium } from "@playwright/test";
import fs from "node:fs";
import sharp from "sharp";
const routes = [
  ...fs
    .readFileSync("public/sitemap.xml", "utf8")
    .matchAll(/<loc>(.*?)<\/loc>/g),
].map((m) => new URL(m[1]).pathname);
routes.splice(17, 0, "/search");
const b = await chromium.launch({ channel: "chrome" });
const base = "qa/museum";
fs.mkdirSync(base, { recursive: true });
let i = 0;
try {
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const page = await b.newPage({ reducedMotion: "reduce" });
      page.on("pageerror", (e) => console.log("ERROR", e.message));
      while (i < routes.length) {
        const route = routes[i++],
          file = route.slice(1).replaceAll("/", "-") || "home";
        if (process.argv[2] && !new RegExp(process.argv[2]).test(file))
          continue;
        await page.goto("http://localhost:5173" + route, {
          waitUntil: "domcontentloaded",
        });
        await page.waitForSelector(
          route.startsWith("/gallery/") ? "dialog[open] img" : "main h1",
          { timeout: 15000 },
        );
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.allSettled(
            [...document.images].map((im) => {
              im.loading = "eager";
              return im.decode();
            }),
          );
        });
        for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
          await page.setViewportSize({
            width,
            height: width < 700 ? 844 : 900,
          });
          const actual = await page.evaluate(
            () => document.documentElement.scrollWidth,
          );
          if (actual > width) console.log("overflow", route, width, actual);
          if (width === 390 || width === 1440) {
            const name = base + "/" + file + "-" + width + ".jpg";
            if(file==="visit"){await page.locator("iframe").scrollIntoViewIfNeeded();await page.waitForTimeout(4000);await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(350)} await page.screenshot({
              path: name,
              fullPage: !route.startsWith("/gallery/"),
              type: "jpeg",
              quality: 89,
              animations: "disabled",
            });
          }
        }
        console.log("ok", file);
      }
    }),
  );
} finally {
  await b.close();
}
for (const width of [390, 1440]) {
  const layers = [],
    ys = Array(8).fill(0);
  for (const r of routes) {
    const f = r.slice(1).replaceAll("/", "-") || "home",
      name = base + "/" + f + "-" + width + ".jpg";
    if (!fs.existsSync(name)) continue;
    const { data, info } = await sharp(name)
      .resize(115)
      .png()
      .toBuffer({ resolveWithObject: true });
    let top = Math.min(...ys),
      x = ys.indexOf(top);
    layers.push({ left: x * 120, top, input: data });
    ys[x] += info.height + 5;
  }
  await sharp({
    create: {
      width: 960,
      height: Math.max(...ys),
      channels: 3,
      background: "#bdbdbd",
    },
  })
    .composite(layers)
    .jpeg()
    .toFile(base + "/review-" + width + ".jpg");
}

