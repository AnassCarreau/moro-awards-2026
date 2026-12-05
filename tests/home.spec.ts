import { test, expect } from "@playwright/test";

// Funcionan sin datos: comprueban estructura, no contenido de la BD.
test("la portada muestra el título y la cabecera", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /MORO TW/i })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
});

test("no hay nominaciones este año", async ({ page }) => {
  const res = await page.goto("/nominar");
  expect(res?.status()).toBe(404);
});

test("el único login es con X", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Entrar/ }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: /Google|email|correo/i })).toHaveCount(0);
});

test("el callback no redirige fuera del sitio", async ({ request }) => {
  const res = await request.get("/auth/callback?next=//evil.com", { maxRedirects: 0 });
  expect(res.headers()["location"]).not.toContain("evil.com");
});

test("sin desbordamiento horizontal en móvil", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  for (const path of ["/", "/votar", "/gala", "/privacy"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
