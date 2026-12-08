import { Router } from "express";
import {
  generateTest,
  listTests,
  getTest,
  runTest,
  deleteTest
} from "../controllers/testController.js";

const router = Router();

router.post("/generate", generateTest);
router.get("/", listTests);
router.get("/:id", getTest);
router.post("/:id/run", runTest);
router.delete("/:id", deleteTest);

export default router;
