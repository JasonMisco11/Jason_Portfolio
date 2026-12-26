import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("chat answers typed and suggested questions, then clears", async ({ page }) => {
  const input = page.getByRole("textbox", { name: "Ask me anything" });
  await input.fill("Where are you based?");
  await input.press("Enter");
  const log = page.getByRole("log");
  await expect(log).toContainText("Accra, Ghana");
  await page.getByRole("button", { name: "Are you available?" }).click();
  await expect(log).toContainText("available immediately");
  await page.getByRole("button", { name: "Clear chat" }).click();
  await expect(log).toHaveCount(0);
});

test("payment demo shows the refund when the vendor cancels", async ({ page }) => {
  await page.getByRole("button", { name: "The vendor can't make it" }).click();
  await expect(page.getByText("The customer is refunded")).toBeVisible();
});

test("page never scrolls sideways", async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("in-page links point at sections that exist", async ({ page }) => {
  const missing = await page.$$eval('a[href^="#"]', (links) =>
    links.map((link) => link.getAttribute("href")!).filter((href) => !document.querySelector(href)),
  );
  expect(missing).toEqual([]);
});

test("the Workspace demo loads and plays only after pressing play", async ({ page }) => {
  await expect(page.locator("video")).toHaveCount(0);
  await page.getByRole("button", { name: /Play demo/ }).click();
  await expect
    .poll(() => page.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0.2);
  await page.locator("video").evaluate((video: HTMLVideoElement) => { video.currentTime = 12; });
  await expect
    .poll(() => page.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThanOrEqual(12);
});

test("the CV link opens the PDF", async ({ page, request }) => {
  const link = page.getByRole("link", { name: "CV", exact: true });
  await expect(link).toBeVisible();
  const response = await request.get((await link.getAttribute("href"))!);
  expect(response.headers()["content-type"]).toBe("application/pdf");
});

for (const [name, field] of [["Entrepreneurs", "My business:"], ["Organizations", "How many people need a card:"]]) {
  test(`the ${name} card request opens a filled-in email`, async ({ page }) => {
    const href = await page.locator("#smart-card").getByRole("link", { name }).getAttribute("href");
    const email = new URL(href!);
    expect(email.pathname).toBe("jasonmisco11@gmail.com");
    expect(email.searchParams.get("subject")).toContain("Smart business card");
    expect(email.searchParams.get("body")).toContain(field);
  });
}
