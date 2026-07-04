import fs from "node:fs";
import path from "node:path";

const [
  ,
  ,
  netemPath = "data/netem-vocabulary.json",
  ecdictPath,
  vocabularyPath,
  examplesPath,
  outputPath = "data/word-details.json",
] = process.argv;

if (!ecdictPath || !vocabularyPath || !examplesPath) {
  console.error(
    [
      "Usage:",
      "node scripts/build-open-details.mjs data/netem-vocabulary.json ecdict.csv tb_vocabulary.json tb_voc_examples.json data/word-details.json",
    ].join("\n")
  );
  process.exit(1);
}

function parseCsvLine(line) {
  const fields = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      fields.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  fields.push(current);
  return fields;
}

function parseCsv(content) {
  const rows = [];
  let line = "";
  let inQuotes = false;

  for (let index = 0; index < content.length; index += 1) {
    const char = content[index];
    const next = content[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      line += char + next;
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
      line += char;
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      if (line) rows.push(parseCsvLine(line));
      line = "";
    } else {
      line += char;
    }
  }

  if (line) rows.push(parseCsvLine(line));
  return rows;
}

function splitLines(value) {
  return String(value || "")
    .replaceAll("\\n", "\n")
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePartOfSpeech(value) {
  return String(value || "")
    .split(/[/,;\s，；]+/)
    .map((item) => item.trim())
    .map((item) => item.match(/^[a-z]+\./i)?.[0]?.replace(".", "") || item)
    .filter(Boolean)
    .filter((item) => /^[a-z]+$/i.test(item))
    .slice(0, 4);
}

function cleanPhonetic(value) {
  const text = String(value || "").trim().replace(/^\/|\/$/g, "");
  return text ? `/${text}/` : "";
}

function normalizeWord(value) {
  return String(value || "").trim().toLowerCase();
}

function firstSentences(items, max = 5) {
  return items
    .filter((item) => item.text || item.translation)
    .slice(0, max);
}

function mergeDefinitionLines(definitionLines, translationLines) {
  const max = Math.max(definitionLines.length, translationLines.length);
  const items = [];

  for (let index = 0; index < max; index += 1) {
    items.push({
      text: definitionLines[index] || "",
      translation: translationLines[index] || "",
    });
  }

  return items;
}

function buildEcdictMap(filePath) {
  const rows = parseCsv(fs.readFileSync(filePath, "utf8"));
  const [header, ...records] = rows;
  const indexes = Object.fromEntries(header.map((name, index) => [name, index]));
  const map = new Map();

  for (const row of records) {
    const word = normalizeWord(row[indexes.word]);
    if (!word || map.has(word)) continue;

    const definitionLines = splitLines(row[indexes.definition]);
    const translationLines = splitLines(row[indexes.translation]);
    const definitions = mergeDefinitionLines(definitionLines, translationLines);

    map.set(word, {
      word,
      source: "ECDICT",
      partOfSpeech: parsePartOfSpeech(row[indexes.pos]),
      phonetic: cleanPhonetic(row[indexes.phonetic]),
      definitions,
      translations: translationLines,
      audio: String(row[indexes.audio] || "").trim(),
    });
  }

  return map;
}

function buildVocabularyMaps(vocabularyFile, examplesFile) {
  const vocabulary = JSON.parse(fs.readFileSync(vocabularyFile, "utf8"));
  const examples = JSON.parse(fs.readFileSync(examplesFile, "utf8"));
  const byWord = new Map();
  const idToWord = new Map();
  const examplesByWord = new Map();

  for (const item of vocabulary) {
    const word = normalizeWord(item.spelling);
    if (!word) continue;
    idToWord.set(item.wordid, word);
    byWord.set(word, item);
  }

  for (const item of examples) {
    const word = idToWord.get(item.wordid);
    if (!word) continue;
    if (!examplesByWord.has(word)) examplesByWord.set(word, []);
    examplesByWord.get(word).push({
      text: item.en,
      translation: item.cn,
      heat: Number(item.heat) || 0,
    });
  }

  for (const list of examplesByWord.values()) {
    list.sort((a, b) => b.heat - a.heat);
  }

  return { byWord, examplesByWord };
}

const netem = JSON.parse(fs.readFileSync(netemPath, "utf8"));
const words = netem.words || netem[Object.keys(netem)[0]];
const ecdict = buildEcdictMap(ecdictPath);
const vocabulary = buildVocabularyMaps(vocabularyPath, examplesPath);
const details = {};
const coverage = {
  total: words.length,
  phonetic: 0,
  definitions: 0,
  translations: 0,
  examples: 0,
};

for (const item of words) {
  const word = normalizeWord(item.word || item["单词"]);
  const ecdictEntry = ecdict.get(word);
  const vocabularyEntry = vocabulary.byWord.get(word);
  const examples = vocabulary.examplesByWord.get(word) || [];
  const uk = cleanPhonetic(vocabularyEntry?.UKphonetic);
  const us = cleanPhonetic(vocabularyEntry?.USphonetic);
  const phonetics = [];
  const definitionSource = ecdictEntry?.definitions?.length
    ? ecdictEntry.definitions
    : [
        {
          text: "",
          translation: vocabularyEntry?.paraphrase || item.meaning || item["释义"] || "",
        },
      ];

  if (uk) phonetics.push({ dialect: "BrE", text: uk, audio: "" });
  if (us && us !== uk) phonetics.push({ dialect: "AmE", text: us, audio: "" });
  if (!phonetics.length && ecdictEntry?.phonetic) {
    phonetics.push({ dialect: "", text: ecdictEntry.phonetic, audio: "" });
  }

  const audio = ecdictEntry?.audio
    ? [
        {
          dialect: "",
          url: ecdictEntry.audio,
        },
      ]
    : [];

  const detail = {
    word,
    source: "ECDICT + english-vocabulary",
    partOfSpeech: ecdictEntry?.partOfSpeech?.length
      ? ecdictEntry.partOfSpeech
      : parsePartOfSpeech(vocabularyEntry?.paraphrase),
    phonetics,
    audio,
    definitions: firstSentences(definitionSource, 6).map(({ text }) => ({ text })),
    translations:
      ecdictEntry?.translations?.length
        ? ecdictEntry.translations.slice(0, 8)
        : [vocabularyEntry?.paraphrase || item.meaning || item["释义"] || ""].filter(Boolean),
    examples: firstSentences(examples, 5).map(({ text, translation }) => ({
      text,
      translation,
    })),
  };

  if (detail.phonetics.length) coverage.phonetic += 1;
  if (detail.definitions.some((entry) => entry.text)) coverage.definitions += 1;
  if (detail.translations.length) coverage.translations += 1;
  if (detail.examples.length) coverage.examples += 1;

  details[word] = detail;
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(
  outputPath,
  JSON.stringify(
    {
      source: {
        definitions: "https://github.com/skywind3000/ECDICT",
        examples: "https://github.com/zhenghaoyang24/english-vocabulary",
      },
      generatedAt: new Date().toISOString(),
      coverage,
      words: details,
    },
    null,
    2
  )
);

console.log(`Built ${Object.keys(details).length} word details -> ${outputPath}`);
console.log(JSON.stringify(coverage, null, 2));
