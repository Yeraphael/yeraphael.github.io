import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const netemPath = path.join(dataDir, "netem-vocabulary.json");
const detailsPath = path.join(dataDir, "word-details.json");
const etymologyPath = path.join(dataDir, "word-etymology.json");
const outputPath = path.join(dataDir, "ai-etymology-working.json");

const netem = JSON.parse(fs.readFileSync(netemPath, "utf8"));
const detailsFile = JSON.parse(fs.readFileSync(detailsPath, "utf8"));
const etymologyFile = fs.existsSync(etymologyPath)
  ? JSON.parse(fs.readFileSync(etymologyPath, "utf8"))
  : { words: {} };

const rows = netem.words || [];
const details = detailsFile.words || {};
const rawEtymology = etymologyFile.words || {};
const etymologyByWord = Array.isArray(rawEtymology)
  ? Object.fromEntries(rawEtymology.map((entry) => [entry.word, entry]))
  : rawEtymology;

const words = rows.map((row) => {
  const word = String(row.word || "").toLowerCase().trim();
  return {
    ...row,
    detail: details[word] || null,
    ai_etymology: etymologyByWord[word] || null,
  };
});

const file = {
  source: "Merged NETEM vocabulary, open dictionary details, and AI etymology working notes",
  generatedAt: new Date().toISOString(),
  total: words.length,
  words,
};

fs.writeFileSync(outputPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");
console.log(JSON.stringify({ outputPath, total: words.length }, null, 2));
