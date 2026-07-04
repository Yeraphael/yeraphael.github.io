import fs from "node:fs";
import path from "node:path";

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) =>
  section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
    item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
    item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
  ]);

export function patchBatch(entries) {
  const names = fs.readdirSync("data");
  const fileName =
    names.find((name) => name === "ai-etymology-working.json") ||
    names.find((name) => name.includes("AI") && name.endsWith(".json"));
  if (!fileName) throw new Error("Cannot find AI etymology working json in data/");

  const filePath = path.join("data", fileName);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

  for (const c of entries) {
    const entry = byWord.get(c.word);
    if (!entry) throw new Error(`Cannot find ${c.word}`);
    entry.ai_etymology = {
      word: entry.word,
      source: "verified-deep-ai-etymology",
      coreMeaningEn: c.core_en,
      coreMeaningZh: c.core_cn,
      morphemes: c.components || [],
      conciseEn: c.one_en,
      conciseZh: c.one_cn,
      etymologyZh: c.etymology_cn,
      backgroundZh: c.memory_cn,
      memoryHookZh: c.hook,
      cautionZh: "AI 深度词源学习解释，已按 Etymonline 和 Wiktionary 交叉核对后改写；遇到来源不确定处已明确说明。",
      core_en: c.core_en,
      core_cn: c.core_cn,
      etymology_en: c.etymology_en,
      etymology_cn: c.etymology_cn,
      memory_cn: c.memory_cn,
      extension_cn: c.extension_cn,
      example_en: c.example_en,
      example_cn: c.example_cn,
      components: c.components,
      deep_dive: {
        sections: [
          section("Core meaning / 核心义", c.core),
          section("1. 词源拆解", c.ety),
          section("2. 最好记的中文理解", c.mem),
          section("3. 词义辨析", c.cmp),
          section("4. 阅读里的真实作用", c.read),
          section("5. 一句话记住", null, [
            bilingual(c.one_en, c.one_cn),
            item("最核心记忆", c.hook),
          ]),
          sources(c.word),
        ],
      },
      confidence: "high",
      method: "verified_deep_ai_memory",
      verification: {
        status: "verified",
        sources: [
          `https://www.etymonline.com/word/${encodeURIComponent(c.word)}`,
          `https://en.wiktionary.org/wiki/${encodeURIComponent(c.word)}`,
        ],
      },
    };
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
}
