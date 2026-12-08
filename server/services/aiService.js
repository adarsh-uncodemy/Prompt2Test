/**
 * AI Service — abstraction over the LLM provider.
 * Replace the callLLM implementation with OpenAI, Anthropic, local model, etc.
 */
export async function generatePlaywrightTest(userPrompt, targetUrl = "") {
  const systemInstruction = `
You generate Playwright tests in JavaScript.
Return ONLY valid JavaScript code (no markdown fences).
Prefer role, label and text locators.
Use async/await and meaningful assertions (expect).
Avoid arbitrary timeouts; use Playwright auto-waiting.
Never include secrets or hard-coded credentials.
Keep the test deterministic and focused.
If a target URL is provided, start with page.goto(targetUrl).
`;

  // --- Call your configured LLM here ---
  // const raw = await callLLM({ system: systemInstruction, user: userPrompt });
  // const code = sanitizeAndValidate(raw);

  // Placeholder return for scaffolding (replace with real LLM call)
  const code = `
import { test, expect } from '@playwright/test';

test('generated from natural language', async ({ page }) => {
  ${targetUrl ? `await page.goto('${targetUrl}');` : "// navigate as described"}
  // Generated steps based on: ${userPrompt.slice(0, 80)}...
  // await page.getByRole('button', { name: 'Login' }).click();
  // await expect(page.getByText('Dashboard')).toBeVisible();
});
`.trim();

  return {
    name: "Generated Test",
    code,
    targetUrl: targetUrl || "https://example.com"
  };
}

function sanitizeAndValidate(rawCode) {
  let code = rawCode.replace(/^```(?:js|javascript)?\n?/i, "").replace(/\n?```$/i, "").trim();
  if (/process\.env|require\(['"]fs|child_process|eval\(/i.test(code)) {
    throw new Error("Generated code contains disallowed patterns");
  }
  return code;
}
