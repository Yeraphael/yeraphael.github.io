import fs from "node:fs";
import path from "node:path";

const inputPath = path.join("data", "ai-etymology-working.json");
if (!fs.existsSync(inputPath)) {
  throw new Error("Cannot find data/ai-etymology-working.json");
}

const data = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const words = data.words || [];
const verified = words.filter(
  (entry) =>
    entry.ai_etymology?.method === "verified_deep_ai_memory" ||
    entry.ai_etymology?.method === "custom_deep_ai_memory"
);
const pending = words.filter((entry) => !verified.includes(entry));

console.log(
  JSON.stringify(
    {
      total: words.length,
      deep: verified.length,
      pending: pending.length,
      firstPending: pending.slice(0, 30).map((entry) => ({
        rank: entry.rank,
        word: entry.word,
        meaning: entry.meaning,
      })),
      deepWords: verified.slice(0, 30).map((entry) => entry.word),
    },
    null,
    2
  )
);
