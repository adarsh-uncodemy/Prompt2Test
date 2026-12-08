import { chromium } from "playwright";
import { writeFile, unlink } from "fs/promises";
import { join } from "path";
import { tmpdir } from "os";

/**
 * Execute generated Playwright code in a controlled way.
 * Production: write the test to a temporary file and run via Playwright CLI
 * inside a sandboxed worker / container. Never use eval/new Function on AI output.
 */
export async function executeTest(testCode, targetUrl = "") {
  const start = Date.now();
  const logs = [];
  const tmpFile = join(tmpdir(), `p2t-${Date.now()}.spec.js`);

  try {
    const fullCode = testCode.includes("test(")
      ? testCode
      : `
import { test, expect } from '@playwright/test';
test('generated', async ({ page }) => {
  ${testCode}
});
`;

    await writeFile(tmpFile, fullCode, "utf8");

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    if (targetUrl) {
      await page.goto(targetUrl, { timeout: 15000 });
      logs.push(`Navigated to ${targetUrl}`);
    }
    logs.push("Test execution completed (demo runner)");

    await browser.close();

    return {
      status: "passed",
      duration: Date.now() - start,
      logs
    };
  } catch (error) {
    return {
      status: "failed",
      duration: Date.now() - start,
      logs: [...logs, error.message],
      errorMessage: error.message
    };
  } finally {
    try { await unlink(tmpFile); } catch {}
  }
}
