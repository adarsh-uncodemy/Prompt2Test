import mongoose from "mongoose";

const testSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    prompt: { type: String, required: true },
    generatedCode: { type: String, required: true },
    targetUrl: { type: String },
    status: {
      type: String,
      enum: ["generated", "passed", "failed"],
      default: "generated"
    },
    lastRunAt: Date,
    executionTime: Number,
    logs: [String]
  },
  { timestamps: true }
);

testSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Test", testSchema);
