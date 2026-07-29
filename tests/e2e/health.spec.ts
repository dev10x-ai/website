import { expect, test, type Page } from "@playwright/test";

function collectBrowserErrors(page: Page) {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

  return errors;
}

async function expectStableHealthLayout(page: Page) {
  const main = page.getByRole("main", { name: "Health do sistema" });
  const card = page.locator(".health-card");
  const heading = page.getByRole("heading", {
    level: 1,
    name: "Status do sistema",
    exact: true,
  });
  const status = page.getByRole("status", { name: "Operacional" });

  await expect(main).toBeInViewport();
  await expect(card).toBeInViewport();

  const [mainBox, cardBox, headingBox, statusBox] = await Promise.all([
    main.boundingBox(),
    card.boundingBox(),
    heading.boundingBox(),
    status.boundingBox(),
  ]);

  expect(mainBox).not.toBeNull();
  expect(cardBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  expect(statusBox).not.toBeNull();

  expect(cardBox!.width).toBeGreaterThan(280);
  expect(cardBox!.height).toBeGreaterThan(320);
  expect(cardBox!.x).toBeGreaterThanOrEqual(mainBox!.x);
  expect(cardBox!.x + cardBox!.width).toBeLessThanOrEqual(
    mainBox!.x + mainBox!.width,
  );
  expect(headingBox!.y + headingBox!.height).toBeLessThan(statusBox!.y);

  const statusStyles = await status.evaluate((element) => {
    const statusStyle = getComputedStyle(element);
    const indicatorStyle = getComputedStyle(element.querySelector("span")!);

    return {
      color: statusStyle.color,
      fontSize: Number.parseFloat(statusStyle.fontSize),
      indicatorColor: indicatorStyle.backgroundColor,
      indicatorWidth: Number.parseFloat(indicatorStyle.width),
      indicatorHeight: Number.parseFloat(indicatorStyle.height),
    };
  });

  expect(statusStyles.color).toBe("rgb(21, 128, 61)");
  expect(statusStyles.fontSize).toBeGreaterThanOrEqual(16);
  expect(statusStyles.indicatorColor).toBe("rgb(34, 197, 94)");
  expect(statusStyles.indicatorWidth).toBeGreaterThanOrEqual(10);
  expect(statusStyles.indicatorHeight).toBeGreaterThanOrEqual(10);
}

test("rota de health apresenta o status do sistema em desktop", async ({ page }) => {
  const browserErrors = collectBrowserErrors(page);

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/health");

  await expect(page).toHaveURL(/\/health$/);
  await expect(page.getByRole("main", { name: "Health do sistema" })).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Status do sistema",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("status", { name: "Operacional" })).toBeVisible();
  await expectStableHealthLayout(page);

  await page.screenshot({
    path: "test-results/screens/vin-2-health-desktop-full.png",
    fullPage: true,
  });

  const backLink = page.getByRole("link", {
    name: "Voltar para o início",
    exact: true,
  });
  await backLink.focus();
  await expect(backLink).toBeFocused();
  await backLink.press("Enter");
  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Engenharia em movimento. Evidência em mãos.",
      exact: true,
    }),
  ).toBeVisible();
  expect(browserErrors).toEqual([]);
});

test("rota de health permanece acessível em viewport mobile", async ({ page }) => {
  const browserErrors = collectBrowserErrors(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/health/");

  await expect(page).toHaveURL(/\/health\/$/);
  await expect(page.getByRole("main", { name: "Health do sistema" })).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Status do sistema",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("status", { name: "Operacional" })).toBeVisible();
  await expectStableHealthLayout(page);

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);

  await page.screenshot({
    path: "test-results/screens/vin-2-health-mobile-full.png",
    fullPage: true,
  });

  expect(browserErrors).toEqual([]);
});
