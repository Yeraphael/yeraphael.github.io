import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs
  .readdirSync(dataDir)
  .find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));

if (!fileName) {
  throw new Error("Cannot find data/AI词源.json");
}

const data = JSON.parse(fs.readFileSync(path.join(dataDir, fileName), "utf8"));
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
