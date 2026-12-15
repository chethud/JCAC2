import sharp from "sharp";
import fs from "node:fs";
for (const file of fs
  .readdirSync("public/images")
  .filter((f) => /^\d+\.webp$/.test(f))) {
  const src = sharp("public/images/" + file).resize({
    width: 740,
    withoutEnlargement: true,
  });
  await src.webp({ quality: 78 }).toFile("public/images/s" + file);
  if (file === "50.webp")
    await src.avif({ quality: 53 }).toFile("public/images/hero.avif");
}
