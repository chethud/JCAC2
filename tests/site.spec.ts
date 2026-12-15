import { test, expect } from "@playwright/test";
test.use({
  channel: "chrome",
  baseURL: "http://localhost:5173",
  reducedMotion: "reduce",
});
test("home navigation and gallery", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Next slide").click();
  await expect(page.locator(".visible-frame")).toHaveAttribute(
    "alt",
    "The Art of Movement",
  );
  await page.getByLabel("Open menu").click();
  await page.locator("dialog").getByText("Gallery").click();
  await page.locator(".gallery button").first().click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog[open]")).toContainText("Ananya");
  await page.keyboard.press("Escape");
  await page.getByLabel("Search", { exact: true }).click();
  await page.locator("main input").fill("kathak");
  await page.locator('main a[href="/academy/courses/kathak"]').click();
  await expect(page.locator("main form")).toBeVisible();
});
test("public routes and mobile navigation", async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page.locator('dialog a[href="/events"]').click();
  await expect(page.locator("h1")).toContainText("Culture in Motion");
  const urls = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) =>
      Array.from(new Set(links.map((a) => a.getAttribute("href")!))),
    );
  for (const url of urls) {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("main")).not.toContainText("404 ·");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      url,
    ).toBe(320);
  }
});
test("heritage homepage and newsletter", async ({ page }) => {
  for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await expect(page.locator(".cinema")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await expect(page.locator(".h-collection>a")).toHaveCount(3);
    await expect(page.locator(".visible-frame")).toHaveAttribute(
      "src",
      "/images/7.webp",
    );
    await page.getByLabel("Play", { exact: true }).click();
    await expect(page.getByLabel("Pause", { exact: true })).toBeVisible();
    await page.getByLabel("Pause", { exact: true }).click();
    await page.getByLabel("Previous slide").click();
    await expect(page.locator(".visible-frame")).toHaveAttribute(
      "src",
      "/images/41.webp",
    );
    await page.keyboard.press("ArrowRight");
    await expect(page.locator(".visible-frame")).toHaveAttribute(
      "src",
      "/images/7.webp",
    );
    await page.getByLabel("Newsletter email").fill("visitor@example.org");
    await page.getByRole("button", { name: "Newsletter", exact: true }).click();
    await expect(page.locator(".subscribe input[type=email]")).toHaveValue(
      "visitor@example.org",
    );
    await page.keyboard.press("Escape");
  }
});
test("heritage destinations", async ({ page }) => {
  test.setTimeout(150000);
  await page.goto("/");
  await page.waitForSelector(".cinema");
  for (const a of await page.locator('main a,footer a[href^="/"]').all()) {
    const href = await a.getAttribute("href");
    if (!href?.startsWith("/") || href === "/") continue;
    await a.click();
    await expect(page.locator("main")).not.toContainText("404 ·");
    await expect(page).toHaveURL("http://localhost:5173" + href);
    await page.goto("/");
  }
});
test("Full homepage sections, carousel and nested routes", async ({ page }) => {
  for (const width of [320, 390, 924, 1440]) {
    await page.setViewportSize({ width, height: 782 });
    await page.goto("/demo-2/");
    await expect(page.locator(".museum section")).toHaveCount(12);
    await page.getByLabel("Next feature").click();
    await expect(page.locator(".hero-art")).toContainText("Music");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.locator(".course-focus a").click();
    await expect(page).toHaveURL(/demo-2\/academy\/courses\/kathak/);
    await page.locator("header .brand").click();
    await expect(page.locator(".cover")).toBeVisible();
  }
});
test("Demo 2 academy, gallery, venues and workshops", async ({ page }) => {
  await page.goto("/demo-2/");
  await page.locator(".syllabus").getByText("Flute").click();
  await expect(page.locator(".course-focus h3")).toHaveText("Flute");
  await page.getByLabel("Next venue").click();
  await expect(page.locator(".space-copy h3")).toHaveText("Amphitheatre");
  await page.getByLabel("Previous venue").click();
  await expect(page.locator(".space-copy h3")).toHaveText("Vedika Auditorium");
  await expect(page.locator(".workshop-grid a")).toHaveCount(5);
  await page.locator(".photo-book .gallery button").first().click();
  await expect(page.locator("dialog[open]")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".postscript form")).toBeVisible();
});

test("hero touch, autoplay and keyboard focus", async ({ page }) => {
  test.setTimeout(40000);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const frame = page.locator(".visible-frame");
  await expect(frame).toHaveAttribute("src", "/images/50.webp", {
    timeout: 12500,
  });
  await page.locator(".hero-caption a").first().focus();
  await expect(
    page.getByRole("button", { name: "Play", exact: true }),
  ).toBeVisible();
  const hero = page.locator(".cinema");
  await hero.dispatchEvent("touchstart", {
    touches: [{ identifier: 1, clientX: 250, clientY: 190 }],
  });
  await hero.dispatchEvent("touchend", {
    changedTouches: [{ identifier: 1, clientX: 90, clientY: 188 }],
  });
  await expect(frame).toHaveAttribute("src", "/images/36.webp");
});

test("Academy information and filters", async ({ page }) => {
  await page.goto("/academy/music");
  await page.getByRole("button", { name: /Flute/ }).click();
  await expect(page.locator(".music-index article")).toContainText("Samrudh");
  await page.goto("/academy/fees");
  await expect(page.locator("tbody tr")).toHaveCount(8);
  await page.goto("/academy/schedule");
  await page.locator(".course-info select").selectOption("tabla");
  await expect(page.locator(".week a")).toHaveCount(2);
  await page.goto("/academy/faculty");
  await page
    .locator(".course-info button")
    .getByText("Dance", { exact: true })
    .count();
  await page.getByRole("button", { name: "Dance", exact: true }).click();
  await expect(page.locator(".teachers a")).toHaveCount(2);
});
test("Museum homepage carousel and enquiry links", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Next space").click();
  await expect(page.locator(".room-note")).toContainText("Amphitheatre");
  await page.locator(".room-note").getByText("Enquire").click();
  await expect(page.locator("#enquire form")).toBeVisible();
  await page.goto("/events/calendar");
  await page.getByLabel("Previous month").click();
  await page.getByLabel("Next month").click();
  await page.goto("/gallery");
  await expect(page.locator(".gallery button")).toHaveCount(20);
});
