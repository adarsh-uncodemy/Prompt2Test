import Test from "../models/Test.js";
import { generatePlaywrightTest } from "../services/aiService.js";
import { executeTest } from "../services/playwrightService.js";

export async function generateTest(req, res, next) {
  try {
    const { prompt, targetUrl } = req.body;
    if (!prompt || prompt.trim().length < 10) {
      return res.status(400).json({ success: false, message: "Prompt too short" });
    }

    const result = await generatePlaywrightTest(prompt, targetUrl);

    const test = await Test.create({
      name: result.name || "Generated Test",
      prompt,
      generatedCode: result.code,
      targetUrl: result.targetUrl || targetUrl,
      status: "generated"
    });

    res.status(201).json({ success: true, data: test });
  } catch (err) {
    next(err);
  }
}

export async function listTests(req, res, next) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const tests = await Test.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, data: tests });
  } catch (err) {
    next(err);
  }
}

export async function runTest(req, res, next) {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ success: false, message: "Not found" });

    const result = await executeTest(test.generatedCode, test.targetUrl);

    test.status = result.status;
    test.lastRunAt = new Date();
    test.executionTime = result.duration;
    test.logs = result.logs;
    await test.save();

    res.json({ success: true, data: { test, result } });
  } catch (err) {
    next(err);
  }
}

export async function getTest(req, res, next) {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: test });
  } catch (err) {
    next(err);
  }
}

export async function deleteTest(req, res, next) {
  try {
    await Test.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    next(err);
  }
}
