import { chromium } from "@playwright/test";
import sharp from "sharp";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  await p.goto("http://localhost:5173/");
  await p.waitForSelector(".cinema");
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.allSettled(
      [...document.images].map((i) => {
        i.loading = "eager";
        return i.decode();
      }),
    );
  });
  for (let width of [1440, 924, 390, 320, 768, 1024, 1280, 1920, 375]) {
    await p.setViewportSize({
      width,
      height: width === 924 ? 782 : width < 700 ? 844 : 900,
    });
    console.log(
      width,
      await p.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.scrollHeight,
      ]),
    );
    if ([390, 1440, 924].includes(width))
      await p.screenshot({
        path: "qa/heritage-" + width + ".png",
        fullPage: true,
      });
    if (process.argv[2] && [1440, 390, 924].includes(width))
      await sharp(await p.screenshot({ fullPage: true }))
        .resize(width === 390 ? 238 : width === 924 ? 500 : 760)
        .toFile(width + "view.tmp.jpg");
  }
} finally {
  await b.close();
}
