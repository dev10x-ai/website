import { expect, test } from "@playwright/test";

test("apresenta a plataforma Dev10x com fluxo verificável", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("link", { name: "Dev10x", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Engenharia em movimento. Prova antes da revisão.", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver o fluxo", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Iniciar um projeto", exact: true })).toBeVisible();
  await expect(page.locator("body")).not.toContainText("Symphony");

  for (const agent of ["Codex", "Cursor", "Claude"]) {
    await expect(page.getByRole("heading", { name: agent, exact: true })).toBeVisible();
  }

  await expect(page.getByRole("heading", { name: "Da intenção à revisão", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Evidência que acompanha o código", exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Fluxo", exact: true }).click();
  await expect(page).toHaveURL(/#fluxo$/);
  await page.screenshot({ path: "test-results/landing-desktop-full.png", fullPage: true });
});

test("mantém a composição dentro da viewport mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
  await page.screenshot({ path: "test-results/landing-mobile-full.png", fullPage: true });
});
