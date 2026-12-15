import { chromium } from "@playwright/test";
import sharp from "sharp";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  p.on("pageerror", (e) => console.log(e.message));
  p.on("console", (e) => console.log(e.text().slice(0, 160)));
  p.on("response", async (r) => {
    if (r.status() >= 400) console.log(r.url(), (await r.text()).slice(0, 500));
  });
  await p.goto("http://localhost:5173");
  await p.waitForSelector(".cinema", { timeout: 3000 });
  await p.evaluate(() => document.fonts.ready);
  for (let width of [1440, 390, 320, 375, 768, 1024, 1280, 1920]) {
    await p.setViewportSize({ width, height: width < 700 ? 844 : 900 });
    console.log(
      width,
      await p.evaluate(() => document.documentElement.scrollWidth),
    );
    if ([1440, 390].includes(width)) {
      await p.evaluate(async () => {
        document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
        await Promise.allSettled([...document.images].map((i) => i.decode()));
      });
      if (width === 1440)
        await sharp(await p.screenshot({ fullPage: true }))
          .resize(160)
          .toFile("full.tmp.jpg");
      await p.screenshot({ path: width + ".png",fullPage:true });
      await sharp(width + ".png")
        .resize(width === 390 ? 265 : 800)
        .toFile(width + ".tmp.jpg");
    }
  }
} finally {
  await b.close();
}

