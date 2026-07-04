import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs
  .readdirSync(dataDir)
  .find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));

if (!fileName) throw new Error("Cannot find data/AI词源.json");

const aiPath = path.join(dataDir, fileName);
const outputPath = path.join(dataDir, "word-etymology.json");
const aiFile = JSON.parse(fs.readFileSync(aiPath, "utf8"));
const words = {};

for (const entry of aiFile.words || []) {
  if (!entry?.word) continue;
  words[String(entry.word).toLowerCase()] = {
    word: entry.word,
    ...(entry.ai_etymology || {}),
  };
}

const output = {
  source: "Synced from data/AI词源.json for frontend rendering",
  generatedAt: new Date().toISOString(),
  coverage: {
    total: aiFile.words?.length || 0,
    entries: Object.keys(words).length,
  },
  words,
};

fs.writeFileSync(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
console.log(JSON.stringify({ outputPath, entries: Object.keys(words).length }, null, 2));
