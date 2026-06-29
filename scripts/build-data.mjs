import fs from "node:fs";
import path from "node:path";

const sourcePath = process.argv[2];
const outputPath = process.argv[3] ?? "data/netem-vocabulary.json";

if (!sourcePath) {
  console.error("Usage: node scripts/build-data.mjs <netem_full_list.json> [output]");
  process.exit(1);
}

const raw = fs.readFileSync(sourcePath, "utf8");
const source = JSON.parse(raw);
const list = source[Object.keys(source)[0]];

const words = list.map((item) => ({
  rank: Number(item["序号"]),
  frequency: Number(item["词频"]),
  word: item["单词"],
  meaning: item["释义"],
  variants: item["其他拼写"] ?? "",
  category: item["分类"] ?? "未分类",
  subcategory: item["子分类"] ?? "",
}));

const categories = [...new Set(words.map((item) => item.category))].sort((a, b) =>
  a.localeCompare(b, "zh-Hans-CN")
);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(
  outputPath,
  JSON.stringify(
    {
      source: "https://github.com/exam-data/NETEMVocabulary",
      generatedAt: new Date().toISOString(),
      total: words.length,
      categories,
      words,
    },
    null,
    2
  )
);

console.log(`Built ${words.length} words -> ${outputPath}`);
