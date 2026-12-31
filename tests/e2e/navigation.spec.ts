import { expect, test } from "playwright/test";
import { projectPages } from "./routes";

test("homepage has keyboard skip navigation and working primary links", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Kishan\s+Malkam/);

  const skip = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const navigation = page.getByRole("navigation", { name: "Primary" });
  for (const [name, id] of [["Work", "work"], ["About", "about"], ["Skills", "skills"], ["Contact", "contact"]]) {
    await navigation.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeFocused();
  }
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#top$/);
  await expect(page.getByRole("banner")).toBeFocused();
});

test("selected work gives four projects feature cards and lists five compact case studies", async ({ page }) => {
  await page.goto("/#work");
  const work = page.getByRole("region", { name: "Selected work" });
  await expect(work.getByRole("article").getByRole("heading")).toHaveText([
    "DentDesk", "QueueFlow", "RoomSync", "Smart Resume Analyzer",
  ]);
  const links = work.getByRole("region", { name: "More projects" }).getByRole("link");
  const compactTitles = ["MERZADO", "OpusTracker", "SnippetVault", "FindIt", "PulseCheck"];
  await expect(links).toHaveCount(compactTitles.length);
  for (const [index, title] of compactTitles.entries()) {
    await expect(links.nth(index)).toHaveAccessibleName(`Read case study: ${title}`);
  }
});

for (const { path, title, status, traceable, demo } of projectPages) {
  test(`${title} opens from Selected Work and on direct visits`, async ({ page }) => {
    await page.goto("/");
    const cardLink = page.getByRole("link", { name: `Read case study: ${title}` });
    await expect(cardLink).toHaveAttribute("href", path);
    await cardLink.click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.getByText(status, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Validation and limitations/i })).toBeVisible();
    const source = page.getByRole("link", { name: /View source/ });
    const live = page.getByRole("link", { name: /Open live application/ });
    if (demo) {
      await expect(live).toHaveAttribute("href", demo.url);
      await expect(page.getByText(demo.access)).toBeVisible();
      await expect(page.getByText(/no recruiter demo account/i)).toBeVisible();
      await expect(source).toHaveCount(0);
      await expect(page.getByText("Private source", { exact: true })).toBeVisible();
    } else {
      await expect(live).toHaveCount(0);
      await expect(page.getByText("No public demo linked.", { exact: true })).toBeVisible();
    }

    if (traceable) {
      if (!demo) await expect(source).toHaveAttribute("href", /^https:\/\/github\.com\//);
      await expect(page.getByRole("heading", { name: "Technical architecture" })).toBeVisible();
    } else {
      await expect(page.getByText("Private source", { exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Product scope" })).toBeVisible();
      await expect(source).toHaveCount(0);
      await expect(page.getByRole("radio")).toHaveCount(0);
    }

    expect((await page.reload())?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await page.getByRole("link", { name: "Back to selected work" }).first().click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.getByRole("region", { name: "Selected work" })).toBeFocused();
  });
}

test("unregistered project returns a noindex 404 with a keyboard recovery link", async ({ page }) => {
  const response = await page.goto("/projects/unknown-project");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  expect(await page.locator('meta[name="robots"]').evaluateAll((tags) => tags.some(
    (tag) => tag.getAttribute("content")?.includes("noindex"),
  ))).toBe(true);
  const recovery = page.getByRole("link", { name: "Back to selected work" });
  await recovery.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.getByRole("region", { name: "Selected work" })).toBeFocused();
});
