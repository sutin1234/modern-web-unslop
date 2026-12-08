/**
 * Temporary UI verification scaffold for modern-web-unslop.
 *
 * Use only when Playwright is already a dependency of the project. Copy this
 * file into the project's test directory, replace the example flow with the
 * acceptance criteria under test, run it, then delete this file together with
 * the generated artifacts.
 *
 * Rules:
 * - Assert user-visible outcomes, not implementation details.
 * - Never use arbitrary sleeps; wait for observable conditions.
 * - Screenshots are supporting evidence, not proof.
 */
import { test, expect, type Page } from "@playwright/test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const artifactsDir = mkdtempSync(join(tmpdir(), "mwu-verify-"));

test.use({ viewport: { width: 1280, height: 800 } });

function observe(page: Page) {
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  page.on("pageerror", (error) => {
    consoleErrors.push(error.message);
  });

  page.on("requestfailed", (request) => {
    const reason = request.failure()?.errorText ?? "unknown";
    // Navigation cancellations are caused by the test itself, not the app.
    if (reason.includes("net::ERR_ABORTED")) return;
    failedRequests.push(`${request.method()} ${request.url()} — ${reason}`);
  });

  return { consoleErrors, failedRequests };
}

async function capture(page: Page, name: string) {
  await page.screenshot({
    path: join(artifactsDir, `${name}.png`),
    fullPage: true,
    animations: "disabled",
  });
}

test.afterAll(() => {
  rmSync(artifactsDir, { recursive: true, force: true });
  console.log(`Removed verification artifacts: ${artifactsDir}`);
});

test("replace with the flow under test", async ({ page }) => {
  const observed = observe(page);

  await page.goto("/replace-with-route");

  // Replace with the expected user-visible result.
  await expect(
    page.getByRole("heading", { name: /replace with heading/i }),
  ).toBeVisible();
  await capture(page, "01-initial");

  // Replace with the real accessible names used by the project.
  await page.getByLabel("Email").fill("buyer@example.test");
  await page.getByRole("button", { name: /continue/i }).click();

  // Assert the outcome that proves the acceptance criterion.
  await expect(
    page.getByRole("heading", { name: /order confirmed/i }),
  ).toBeVisible();
  await capture(page, "02-success");

  // A passing assertion with console errors or failed requests is not clean.
  expect(observed.consoleErrors, "browser console errors").toEqual([]);
  expect(observed.failedRequests, "failed network requests").toEqual([]);
});
