import { useState } from "react";
import { generateTest } from "../services/api";

export default function GenerateTest() {
  const [prompt, setPrompt] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!prompt.trim()) {
      setError("Please enter a natural-language prompt.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { data } = await generateTest({ prompt, targetUrl });
      setCode(data.data?.generatedCode || data.generatedCode || data.code);
    } catch (err) {
      setError(err.response?.data?.message || "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="generate-page">
      <h1>Natural Language → Playwright</h1>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe the test in plain English..."
        rows={5}
      />
      <input
        type="url"
        value={targetUrl}
        onChange={(e) => setTargetUrl(e.target.value)}
        placeholder="Optional target URL (e.g. https://example.com)"
      />
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Test"}
      </button>
      {error && <p className="error">{error}</p>}
      {code && <pre className="code-preview">{code}</pre>}
    </main>
  );
}
