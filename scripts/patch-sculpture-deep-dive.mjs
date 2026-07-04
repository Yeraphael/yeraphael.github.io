import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs
  .readdirSync(dataDir)
  .find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));

if (!fileName) {
  throw new Error("Cannot find data/AI词源.json");
}

const filePath = path.join(dataDir, fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const entry = data.words.find((item) => item.word === "sculpture");

if (!entry) {
  throw new Error("Cannot find sculpture in AI etymology data");
}

entry.ai_etymology = {
  core_en: "sculpture = something shaped by carving, modeling, casting, or forming",
  core_cn:
    "sculpture 不是死记“塑像”，而是把材料雕、刻、塑、铸后形成的立体作品。",
  etymology_en:
    "From Latin sculpere, meaning to carve, cut, or engrave; sculptura meant carving or a carved work. The suffix -ure marks an act, result, or state.",
  etymology_cn:
    "sculpture 来自拉丁语 sculpere，意思是雕刻、切削、刻画；后来 sculptura 表示“雕刻这件事”或“雕刻出来的作品”。-ure 是名词后缀，常表示行为、结果或状态。",
  memory_cn:
    "看到 sculpture，脑子里要出现一块石头、木头、金属、黏土或冰，被人一点点削、刻、塑、打磨，最后变成有形体的作品。",
  extension_cn:
    "核心动作是 deliberately shape something，所以它还能引申为“塑造、形成、打磨”：Experience sculpts character. 经历塑造性格。",
  example_en: "Mount Rushmore is a huge sculpture carved into a mountain.",
  example_cn: "拉什莫尔山是一件刻在山体上的巨型雕塑。",
  confidence: "high",
  method: "custom_deep_ai_memory",
  components: [
    { part: "sculpt-", en: "carve / cut / shape", cn: "雕刻、切削、塑形" },
    { part: "-ure", en: "act / result / state", cn: "行为、结果、状态" },
  ],
  deep_dive: {
    sections: [
      {
        title: "Core meaning / 核心义",
        body: "sculpture = something shaped by carving / modeling / forming。它的核心不是“塑像”这么死，而是把材料一点点刻出来、塑出来、塑造成形。",
      },
      {
        title: "1. 词源拆解",
        body: "sculpture 来自拉丁语 sculpere = to carve, to cut, to engrave，也就是雕刻、切削、刻画。后来 sculptura 表示 carving / sculpture，即雕刻这件事或雕刻出来的作品。进入英语后成为 sculpture。",
        items: [
          { head: "sculpt-", body: "carve / shape；刻、雕、塑造。" },
          { head: "-ure", body: "名词后缀，表示行为、结果、状态。" },
          {
            head: "sculpture",
            body: "the act or result of sculpting；雕刻这个行为，或者雕刻出来的结果。",
          },
        ],
      },
      {
        title: "2. 最好记的中文理解",
        body: "不要只记 sculpture = 雕塑。更准确的画面是：被“刻 / 塑 / 打磨”出来的立体形态。它可以是 marble sculpture、bronze sculpture、modern sculpture、public sculpture、ice sculpture、sand sculpture。它不一定是人像；只要是三维艺术作品，都可以叫 sculpture。",
      },
      {
        title: "3. 英文精炼释义",
        items: [
          {
            en: "sculpture: a three-dimensional work of art made by carving, shaping, modeling, or casting materials such as stone, wood, metal, clay, or ice.",
            cn: "sculpture：通过雕刻、塑形、铸造等方式，用石头、木头、金属、黏土、冰等材料做成的三维艺术作品。",
          },
        ],
      },
      {
        title: "4. sculpture 和 statue 的区别",
        body: "statue 更偏一座具体的人像、动物像、神像、纪念像，比如 a statue of Lincoln。sculpture 更宽，可以指雕塑艺术、雕塑作品、任何三维造型艺术。一个抽象金属装置也可以叫 a modern sculpture。所以 statue 属于 sculpture 的一种：statue ⊂ sculpture。不是所有 sculpture 都是 statue，但很多 statue 都是 sculpture。",
      },
      {
        title: "5. 词根家族",
        items: [
          { head: "sculpt", body: "v. 雕刻；塑造" },
          { head: "sculpture", body: "n. 雕塑；雕塑艺术" },
          { head: "sculptor", body: "n. 雕塑家" },
          { head: "sculptural", body: "adj. 雕塑的；有雕塑感的" },
          {
            head: "sculpted",
            body: "adj. 轮廓分明的；雕塑般的。sculpted features 指五官轮廓清晰，像雕刻出来一样。",
          },
        ],
      },
      {
        title: "6. 记忆故事：米开朗基罗和 David《大卫》",
        body: "记 sculpture，最适合联想到米开朗基罗的 David《大卫》。一整块大理石，本来只是石头；雕塑家拿着工具，把多余部分一点点凿掉，最后“释放”出里面的人形。这就是 sculpture 的本质：不是画在平面上，而是从材料里塑造出立体形体。可以记成：sculpture = stone + cut + shape。",
      },
      {
        title: "7. 美国历史背景：Mount Rushmore",
        body: "美国的 Mount Rushmore 拉什莫尔山是典型例子：山体上雕出了四位美国总统的巨大头像。它不是普通小雕像，而是把整座山的一部分雕刻成纪念物。所以 sculpture 可以很大，也可以是公共纪念性艺术。",
        items: [
          {
            en: "Mount Rushmore is a huge sculpture carved into a mountain.",
            cn: "拉什莫尔山是一件刻在山体上的巨型雕塑。",
          },
        ],
      },
      {
        title: "8. 抽象引申义：塑造",
        body: "因为 sculpture 的核心是 shape something deliberately，所以它也可以引申为塑造、形成、打磨。这里不是拿刀雕刻，而是像雕塑家一样，一点点改变、塑形、打磨。",
        items: [
          { en: "Experience sculpts character.", cn: "经历塑造性格。" },
          { en: "Time sculpted the landscape.", cn: "时间塑造了这片地貌。" },
          {
            en: "The teacher helped sculpt his thinking.",
            cn: "老师帮助塑造了他的思维。",
          },
        ],
      },
      {
        title: "9. 一句话记住",
        items: [
          {
            en: "A sculpture is something shaped, carved, or forged into form.",
            cn: "sculpture 不是简单的“雕像”，而是把材料经过雕、刻、塑、铸，最终打磨成形的立体作品。",
          },
          {
            head: "最核心记忆",
            body: "sculpt = carve / shape；sculpture = carved or shaped form。",
          },
        ],
      },
    ],
  },
};

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated sculpture deep dive in ${filePath}`);
