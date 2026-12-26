import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const colorScheme of ["light", "dark"] as const) {
  test(`no accessibility violations in ${colorScheme} mode, with the chat open`, async ({ page }) => {
    // Reduced motion, so contrast is measured on finished frames.
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Projects", exact: true }).click();
    await expect(page.getByRole("button", { name: "Tell me about ChaleChop" })).toBeVisible();
    await page.getByRole("button", { name: "The vendor can't make it" }).click();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });
}
