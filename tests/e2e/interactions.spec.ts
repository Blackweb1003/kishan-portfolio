import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { expect, test } from "playwright/test";
import { profile } from "../../src/content/profile";
import { projectPages } from "./routes";

test("resume view opens a new PDF tab and download matches the approved file", async ({ page, context, request, baseURL }) => {
  const pdf = await readFile(join(process.cwd(), "public", profile.resume));
  await page.goto("/");
  const view = page.getByRole("link", { name: /View resume \(PDF\).*opens in a new tab/ });
  await expect(view).toHaveAttribute("href", profile.resume);
  await expect(view).toHaveAttribute("target", "_blank");
  const preview = context.waitForEvent("page");
  await view.click();
  const pdfPage = await preview;
  await expect(pdfPage).toHaveURL(new URL(profile.resume, baseURL).href);
  await expect(page).toHaveURL(/\/$/);

  const response = await request.get(profile.resume);
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toMatch(/^application\/pdf\b/);
  expect((await response.body()).equals(pdf)).toBe(true);

  const pending = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download resume (PDF)" }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe(basename(profile.resume));
  expect((await readFile(await download.path())).equals(pdf)).toBe(true);
});

test("contact uses the confirmed mail address and copies it by keyboard", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");

  const contact = page.getByRole("region", { name: "Contact" });
  const mail = contact.getByRole("link", { name: profile.email });
  await expect(mail).toHaveAttribute("href", `mailto:${profile.email}`);
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.links.linkedin);
  await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.links.github);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);

  const copy = contact.getByRole("button", { name: "Copy email" });
  await expect(copy).toBeVisible();
  await mail.focus();
  await page.keyboard.press("Tab");
  await expect(copy).toBeFocused();
  await expect(copy).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Space");
  await expect(contact.getByRole("status")).toHaveText("Email address copied.");
  await expect(copy).toBeFocused();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
});

test("clipboard permission failure shows manual copy instructions", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: () => Promise.reject(new DOMException("Denied", "NotAllowedError")),
    });
  });
  await page.goto("/#contact");
  const copy = page.getByRole("button", { name: "Copy email" });
  await copy.click();
  await expect(page.getByRole("status")).toHaveText(/Select and copy the email address/);
});

test("hero blueprint supports arrow keys and retains an accessible description", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("group", { name: "Explore a full-stack application" });
  const frontend = hero.getByRole("radio", { name: "Frontend" });
  const backend = hero.getByRole("radio", { name: "Backend" });
  const database = hero.getByRole("radio", { name: "Database" });
  await expect(frontend).toBeChecked();
  await frontend.focus();
  await page.keyboard.press("ArrowRight");
  await expect(backend).toBeFocused();
  await expect(backend).toBeChecked();
  await expect(backend).toHaveAccessibleDescription("Handles requests and applies application logic.");
  await expect(page.getByText("Handles requests and applies application logic.")).toBeVisible();
  await expect(page.getByText("Renders the interface and sends requests.")).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(database).toBeChecked();
});

for (const { path, title } of projectPages.filter(({ traceable }) => traceable)) {
  test(`${title} architecture can be traced with the keyboard`, async ({ page }) => {
    await page.goto(path);
    const diagram = page.getByRole("group", { name: "Trace the architecture flow" });
    const steps = diagram.getByRole("radio");
    await expect(steps.first()).toBeChecked();
    await steps.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(steps.nth(1)).toBeFocused();
    await expect(steps.nth(1)).toBeChecked();
    await expect(steps.nth(1)).toHaveAccessibleDescription(/\S/);
    await expect(steps.first()).not.toBeChecked();
  });
}

test.describe("mobile with reduced motion", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });

  test("touch navigation and hero selection work without entrance animation", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Full-Stack Developer", { exact: true })).toHaveCSS("animation-name", "none");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const hero = page.getByRole("group", { name: "Explore a full-stack application" });
    await hero.getByText("Backend", { exact: true }).tap();
    await expect(hero.getByRole("radio", { name: "Backend" })).toBeChecked();
    await page.getByRole("navigation").getByRole("link", { name: "Contact" }).tap();
    await expect(page.getByRole("region", { name: "Contact" })).toBeFocused();
    await expect(page.getByRole("navigation").getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "location");
  });
});

test.describe("JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("content, native diagram controls and contact links remain usable", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
    await expect(page.getByRole("button", { name: "Copy email" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /View resume \(PDF\)/ })).toHaveAttribute("href", profile.resume);
    await expect(page.getByRole("link", { name: "Download resume (PDF)" })).toHaveAttribute("download", "");
    await page.getByText("Database", { exact: true }).click();
    await expect(page.getByRole("radio", { name: "Database" })).toBeChecked();
    const work = page.getByRole("navigation").getByRole("link", { name: "Work" });
    await work.click();
    await expect(page.getByRole("region", { name: "Selected work" })).toBeFocused();
    await expect.poll(() => work.evaluate((link) => getComputedStyle(link, "::after").opacity)).toBe("1");
    await page.getByRole("link", { name: "Read case study: MERZADO" }).click();
    await expect(page).toHaveURL(/\/projects\/merzado$/);
    const firstStep = page.getByRole("group", { name: "Trace the architecture flow" }).getByRole("radio").first();
    await firstStep.focus();
    await page.keyboard.press("ArrowRight");
    await expect(firstStep).not.toBeChecked();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("MERZADO");
  });
});
