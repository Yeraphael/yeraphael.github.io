import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const inputPath = path.join(dataDir, "ai-etymology-working.json");
const outputPath = path.join(dataDir, "word-etymology.json");

if (!fs.existsSync(inputPath)) {
  throw new Error("Cannot find data/ai-etymology-working.json");
}

const aiFile = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const words = {};

for (const entry of aiFile.words || []) {
  if (!entry?.word) continue;
  words[String(entry.word).toLowerCase()] = {
    word: entry.word,
    ...(entry.ai_etymology || {}),
  };
}

const output = {
  source: "Synced from data/ai-etymology-working.json for frontend rendering",
  generatedAt: new Date().toISOString(),
  coverage: {
    total: aiFile.words?.length || 0,
    entries: Object.keys(words).length,
  },
  words,
};

fs.writeFileSync(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
console.log(JSON.stringify({ outputPath, entries: Object.keys(words).length }, null, 2));
