import axe from "axe-core";
import { expect, test } from "playwright/test";
import { profile } from "../../src/content/profile";
import { projectPages } from "./routes";

const pages = [
  { path: "/", title: `${profile.displayName} | ${profile.title}`, screenshots: 2 },
  ...projectPages.map(({ path, title, demo }) => ({
    path, title: `${title} | ${profile.displayName}`, screenshots: demo ? 2 : 0,
  })),
];
const viewportWidths = [320, 375, 390, 720, 768, 1024, 1440];

for (const { path, title, screenshots } of pages) {
  test(`${path} has metadata, readable headings and no overflow or accessibility violations`, async ({ page, baseURL }) => {
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") failures.push(message.text());
    });
    page.on("requestfailed", (request) => {
      failures.push(`${request.url()}: ${request.failure()?.errorText}`);
    });
    page.on("response", (response) => {
      if (response.url().startsWith(`${baseURL}/`) && response.status() >= 400) {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page).toHaveTitle(title);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /\S/);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
      "content", (await description.getAttribute("content"))!,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel="canonical"], meta[property="og:url"], meta[property="og:image"]')).toHaveCount(0);

    const main = page.getByRole("main");
    const captures = main.getByRole("img").filter({ visible: true });
    await expect(captures).toHaveCount(screenshots);
    await expect(main).toHaveCount(1);
    await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
    const headings = await main.getByRole("heading").evaluateAll((nodes) =>
      nodes.map((node) => Number(node.tagName[1])),
    );
    expect(headings[0]).toBe(1);
    for (const [index, level] of headings.entries()) {
      if (index > 0) expect(level).toBeLessThanOrEqual(headings[index - 1] + 1);
    }

    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: 900 });
      const { content, viewport } = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(content, `Horizontal overflow at ${width} CSS px`).toBeLessThanOrEqual(viewport);

      if (width === 320 || width === 1440) {
        for (const capture of await captures.all()) {
          await capture.scrollIntoViewIfNeeded();
          await expect(capture).toHaveAttribute("alt", /\S/);
          await expect(capture).toHaveAttribute("loading", "lazy");
          await expect(capture).toHaveAttribute("sizes", /vw/);
          await expect(capture).toHaveAttribute("srcset", /\/_next\/image\?/);
          await expect.poll(() => capture.evaluate((img: HTMLImageElement) => (
            img.complete && img.naturalWidth > 0 ? new URL(img.currentSrc).pathname : null
          ))).toBe("/_next/image");
          if (path !== "/") {
            await expect(capture.locator("xpath=ancestor::figure/figcaption")).toHaveText(/\S/);
            await expect(capture.locator("xpath=parent::a")).toHaveAttribute("href", /^\/projects\/.+\.webp$/);
            await expect(capture.locator("xpath=parent::a")).toHaveAttribute("target", "_blank");
          }
        }

        if (width === 320) await page.addScriptTag({ content: axe.source });
        const violations = await page.evaluate(async () => {
          const { axe } = window as Window & { axe?: typeof import("axe-core") };
          if (!axe) throw new Error("axe-core did not load");
          const { violations } = await axe.run({
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
          });
          return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
        });
        expect(violations, `Axe violations at ${width} CSS px`).toEqual([]);
      }
    }
    expect(failures).toEqual([]);
  });
}

test("preview exposes no sitemap URLs and protects public files from indexing", async ({ page, request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toMatch(/User-Agent: \*/i);
  expect(await robots.text()).toMatch(/Allow: \//i);
  expect(await robots.text()).not.toMatch(/Sitemap:/i);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toMatch(/<loc>/i);

  const resume = await request.get(profile.resume);
  expect(resume.headers()["x-robots-tag"]).toContain("noindex");
  expect(resume.headers()["x-powered-by"]).toBeUndefined();

  const projectImage = await request.get("/projects/queueflow/service-desk.webp");
  expect(projectImage.ok()).toBe(true);
  expect(projectImage.headers()["content-type"]).toMatch(/^image\/webp/);
  expect(projectImage.headers()["x-robots-tag"]).toContain("noindex");

  await page.goto("/");
  const faviconPath = await page.locator('link[rel="icon"]').getAttribute("href");
  expect(faviconPath).toMatch(/^\/icon\.svg/);
  const icon = await request.get(faviconPath!);
  expect(icon.ok()).toBe(true);
  expect(icon.headers()["content-type"]).toMatch(/^image\/svg\+xml/);

  const socialImage = await request.get("/social/portfolio.png");
  expect(socialImage.ok()).toBe(true);
  expect(socialImage.headers()["content-type"]).toMatch(/^image\/png/);
  const image = await socialImage.body();
  expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([1200, 630]);

  const optimizedImage = await request.get("/_next/image", {
    params: { url: "/social/portfolio.png", w: 640, q: 75 },
    headers: { accept: "image/webp" },
  });
  expect(optimizedImage.ok()).toBe(true);
  expect(optimizedImage.headers()["content-type"]).toMatch(/^image\/webp/);
  expect((await optimizedImage.body()).length).toBeLessThan(image.length);
});
