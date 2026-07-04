import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find data/AI词源.json");
const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));
const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);
function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    core_en: c.core_en,
    core_cn: c.core_cn,
    etymology_en: c.etymology_en,
    etymology_cn: c.etymology_cn,
    memory_cn: c.memory_cn,
    extension_cn: c.extension_cn,
    example_en: c.example_en,
    example_cn: c.example_cn,
    components: c.components,
    deep_dive: { sections: [
      section("Core meaning / 核心义", c.core),
      section("1. 词源拆解", c.ety),
      section("2. 最好记的中文理解", c.mem),
      section("3. 词义辨析", c.cmp),
      section("4. 阅读里的真实作用", c.read),
      section("5. 一句话记住", null, [bilingual(c.one_en, c.one_cn), item("最核心记忆", c.hook)]),
      sources(word),
    ] },
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("firm", {
  core_en: "firm = steady, solid, fixed, and not easily moved; also a business house",
  core_cn: "firm 的核心是“稳固不易动摇”，公司义来自“固定签名/商号”的商业用法。",
  etymology_en: "From Latin firmus, strong, stable, steadfast; the business sense developed through Italian firma, signature, from firmare, to confirm by signature.",
  etymology_cn: "firm 来自 Latin firmus = strong/stable 稳固、坚定。商业里的 firm 来自 firma 签名、确认，后来指以固定商号经营的公司。所以 firm 的底层都是“稳住、确认、站得住”。",
  memory_cn: "记 firm，就想一根钉牢的柱子：态度稳、地面硬、公司有固定名号。",
  extension_cn: "confirm 是确认；firmly 是坚定地；firmness 是坚固、坚定；a law firm 是律师事务所。",
  example_en: "Firm means solid enough to stand, hold, or be trusted.",
  example_cn: "firm 表示稳到能站住、抓住或被信任。",
  components: [{ part: "firmus", en: "strong, stable, steadfast", cn: "强固、稳定、坚定" }],
  core: "firm = stable and fixed。核心是“稳”。",
  ety: "Latin firmus 的稳固感贯穿所有义项：firm ground 是硬地，firm decision 是坚定决定，firm 是有固定签名和商号的商业体。",
  mem: "firm belief 是坚定信念；firm evidence 是有力证据；a small firm 是小公司。",
  cmp: "firm 和 strong：strong 强调力量；firm 强调稳定、不松动、不改变。",
  read: "firm 在阅读里可能是形容词，也可能是公司。看它前面是否有 a/the，后面是否接 business/legal 等。",
  one_en: "Firm means stable, fixed, and not easily shaken.",
  one_cn: "firm 表示稳定、固定、不易动摇。",
  hook: "firm = firmus = stable enough to stand.",
});

patch("draw", {
  core_en: "draw = to pull, drag, bring out, or make lines by pulling a tool",
  core_cn: "draw 的核心是“拉”，画画是拉着笔走出线条。",
  etymology_en: "From Old English dragan, to draw, drag, pull.",
  etymology_cn: "draw 来自 Old English dragan = drag/pull 拉、拖。抽屉 drawer 是拉出来的东西；draw water 是把水拉上来；draw a picture 是拉动笔尖形成线。",
  memory_cn: "记 draw，就想手拉一根线：从井里拉水，从袋里抽签，从纸上拉出图形。",
  extension_cn: "drawer 是抽屉；drawing 是绘画；withdraw 是撤回；drawback 是缺点。",
  example_en: "To draw is to pull something out, toward you, or across a surface.",
  example_cn: "draw 是把东西拉出、拉向自己，或拉过一个表面。",
  components: [{ part: "dragan/draw", en: "to drag, pull", cn: "拖、拉" }],
  core: "draw = pull。核心是“拉出/拉动”。",
  ety: "draw 的多义都能归到 pull：吸引是把注意力拉过来，平局 draw 是双方拉平，画画是拉线。",
  mem: "draw a line 是画线；draw attention 是吸引注意；draw a conclusion 是得出结论，像把结论拉出来。",
  cmp: "draw 和 paint：draw 偏线条和轮廓；paint 偏颜料和色块。",
  read: "draw a conclusion 在阅读中很常见，表示从证据中拉出结论。",
  one_en: "Draw means to pull, whether a line, object, attention, or conclusion.",
  one_cn: "draw 表示拉，可以拉线、拉物、拉注意力或拉出结论。",
  hook: "draw = drag/pull.",
});

patch("memory", {
  core_en: "memory = the mind's power or store for keeping and bringing back the past",
  core_cn: "memory 的核心是“心智保存并带回过去的能力”。",
  etymology_en: "From Latin memoria, memory, remembrance, from memor, mindful, remembering.",
  etymology_cn: "memory 来自 Latin memoria，表示记忆、纪念，源头 memor = mindful/remembering。记忆不是信息躺在那里，而是过去能被心智重新带回现在。",
  memory_cn: "记 memory，就想大脑里有一个可回放的档案室：过去被保存，后来又被调出来。",
  extension_cn: "memorial 是纪念物；memorize 是记住；remember 与 memory 同在记忆意义场。",
  example_en: "Memory keeps the past available to the present mind.",
  example_cn: "memory 让过去对现在的心智保持可用。",
  components: [{ part: "memor/memoria", en: "mindful, remembering", cn: "记得的、记忆" }],
  core: "memory = stored remembrance。核心是“保存并回想”。",
  ety: "memoria 包含记住和纪念。纪念碑 memorial 其实是让公共 memory 不消失。",
  mem: "short-term memory 是短时记忆；in memory of 是为了纪念；memory loss 是记忆丧失。",
  cmp: "memory 和 reminder：memory 是内在记忆能力或内容；reminder 是外部提醒物。",
  read: "memory 常在认知科学、历史、文化传承中出现。要分清个人记忆和 collective memory。",
  one_en: "Memory is the mind's preserved access to what has passed.",
  one_cn: "memory 是心智对过去的保存和重新取回。",
  hook: "memory = memoria = mindful remembrance.",
});

patch("whole", {
  core_en: "whole = complete, entire, and not broken or missing parts",
  core_cn: "whole 的核心是“完整，没有缺口或破裂”。",
  etymology_en: "From Old English hal, whole, sound, healthy; related to hale and heal.",
  etymology_cn: "whole 来自 Old English hal，意思是完整、健康、无损。它和 heal、hale 在意义场上相近：完整就是没有伤口，健康就是身体完整运作。",
  memory_cn: "记 whole，就想一个圆没有裂缝、没有少块。",
  extension_cn: "wholly 是完全地；holistic 是整体的；heal 是治愈，使恢复完整。",
  example_en: "Whole means complete and unbroken.",
  example_cn: "whole 表示完整且未破裂。",
  components: [{ part: "hal", en: "whole, healthy, sound", cn: "完整、健康、完好" }],
  core: "whole = unbroken complete。核心是“完整”。",
  ety: "hal 的完好感解释 whole 和 health 的联系：身体完整、系统完整、故事完整。",
  mem: "the whole story 是整个故事；whole grain 是全谷物；as a whole 是作为整体。",
  cmp: "whole 和 all：all 强调所有成员；whole 强调整体未被切碎或缺失。",
  read: "as a whole 是整体判断信号，不要只看局部。",
  one_en: "Whole means complete as one unbroken thing.",
  one_cn: "whole 表示作为一个未破裂之物完整存在。",
  hook: "whole = hale/healthy = unbroken.",
});

patch("writer", {
  core_en: "writer = a person who forms words in writing",
  core_cn: "writer 的核心是“用文字刻画和表达的人”。",
  etymology_en: "From write + -er; write comes from Old English writan, originally to score, scratch, draw, write.",
  etymology_cn: "writer 来自 write + -er。write 的古义有刻、划、刮痕，因为早期文字常刻在材料上。writer 就是把思想刻成文字的人。",
  memory_cn: "记 writer，就想人在纸上或石板上刻出可保存的思想线条。",
  extension_cn: "writing 是写作；rewrite 是重写；playwright 中 wright 是制造者，不同于 writer。",
  example_en: "A writer turns thought into written marks.",
  example_cn: "writer 把思想变成书面痕迹。",
  components: [{ part: "write/writan", en: "to score, scratch, write", cn: "刻划、书写" }, { part: "-er", en: "person who does", cn: "做某事的人" }],
  core: "writer = one who writes。核心是“写字成文的人”。",
  ety: "write 的 scratch 画面让写作变具体：文字曾是刻痕，writer 是留下这些意义痕迹的人。",
  mem: "novel writer 是小说家；technical writer 是技术写作者；writer's block 是写作卡住。",
  cmp: "writer 和 author：writer 强调写作行为；author 强调作品的创造者和署名者。",
  read: "writer 在阅读题中常指作者，关注其观点、意图和写作策略。",
  one_en: "A writer is someone who marks thought into written language.",
  one_cn: "writer 是把思想标记成书面语言的人。",
  hook: "writer = one who scratches meaning into words.",
});

patch("watch", {
  core_en: "watch = to stay awake and look carefully over time",
  core_cn: "watch 的核心是“保持清醒并持续看守/观察”。",
  etymology_en: "From Old English waeccan, to keep watch, be awake.",
  etymology_cn: "watch 来自 Old English wæccan，表示醒着、守夜、看守。看电视的 watch 也不是瞟一眼，而是持续注意；手表 watch 是帮你看时间的东西。",
  memory_cn: "记 watch，就想夜里守卫睁着眼，一直盯着。",
  extension_cn: "watchful 是警惕的；watchman 是守夜人；watchdog 是监督者。",
  example_en: "To watch is to look with attention over time.",
  example_cn: "watch 是带着注意力持续观看。",
  components: [{ part: "waeccan", en: "be awake, keep watch", cn: "醒着、守望" }],
  core: "watch = awake attention。核心是“醒着看”。",
  ety: "watch 的守夜来源解释了观察和监督义：你保持清醒，不让事情漏掉。",
  mem: "watch a movie 是看电影；watch the children 是照看孩子；watch out 是小心。",
  cmp: "watch 和 see：see 是看见；watch 是有意识、持续地看。",
  read: "watch 在媒体语境是观看，在安全语境是监视或留意。",
  one_en: "Watch means to stay attentive and look over time.",
  one_cn: "watch 表示保持注意并持续看。",
  hook: "watch = awake guard's eyes.",
});

patch("death", {
  core_en: "death = the end of life",
  core_cn: "death 的核心是“生命过程的终止”。",
  etymology_en: "From Old English death, from a Germanic root related to die.",
  etymology_cn: "death 来自古英语，是 die 的名词词族。它是生命不再继续的状态，也可引申为制度、想法、关系的终结。",
  memory_cn: "记 death，就想一条生命线走到尽头，不再延续。",
  extension_cn: "dead 是死的；deadly 是致命的；death rate 是死亡率。",
  example_en: "Death is the point at which life no longer continues.",
  example_cn: "death 是生命不再继续的点。",
  components: [{ part: "die/death", en: "end life", cn: "死亡、生命终止" }],
  core: "death = end of life。核心是“生命结束”。",
  ety: "death 是基础词，不要硬拆。它可具体指生物死亡，也可抽象指消亡。",
  mem: "death penalty 是死刑；death of an idea 是一个想法的消亡；death rate 是死亡率。",
  cmp: "death 和 dying：death 是状态/事件结果；dying 是正在死亡或濒死过程。",
  read: "death 在阅读中也常用于比喻：death of print, death of privacy。",
  one_en: "Death is the stopping point of life or continuation.",
  one_cn: "death 是生命或延续的停止点。",
  hook: "death = life line ends.",
});

patch("white", {
  core_en: "white = the bright color of snow, milk, or clear light",
  core_cn: "white 的核心是“明亮、浅白、像雪和光一样的颜色”。",
  etymology_en: "From Old English hwit, bright, radiant, white.",
  etymology_cn: "white 来自 Old English hwit，早期有明亮、发光、白色的感觉。白色不是单纯无色，而常与亮、干净、显眼相关。",
  memory_cn: "记 white，就想雪地反光，一片明亮。",
  extension_cn: "whiten 是变白；white-collar 是白领的；whitewash 是粉饰。",
  example_en: "White is the bright color associated with snow, milk, and light.",
  example_cn: "white 是和雪、牛奶、光联系在一起的明亮颜色。",
  components: [{ part: "hwit", en: "bright, white", cn: "明亮、白色" }],
  core: "white = bright pale color。核心是“亮白”。",
  ety: "hwit 的 bright 感解释 white 的视觉冲击：白色常反光、显眼、干净。",
  mem: "white paper 是白皮书；white lie 是善意谎言；white house 是白色房子或白宫。",
  cmp: "white 和 pale：white 是白色；pale 是颜色浅、苍白，不一定纯白。",
  read: "white 可实指颜色，也可在文化和政治语境中带身份或象征意义。",
  one_en: "White is a bright pale color, historically tied to radiance.",
  one_cn: "white 是明亮的浅白色，词源上带发光感。",
  hook: "white = bright like snow.",
});

patch("academic", {
  core_en: "academic = related to schools, scholarship, or theoretical study",
  core_cn: "academic 的核心是“与学院、学术研究和理论学习有关”。",
  etymology_en: "From Greek Akademeia, Plato's school near the grove of Akademos.",
  etymology_cn: "academic 来自 Greek Akademeia，柏拉图在雅典附近 Akademos 林地创办的学院。后来 academy 成为学术机构，academic 就指学院式的、学术性的、理论性的。",
  memory_cn: "记 academic，就想柏拉图学院里的人讨论理念、知识和证明。",
  extension_cn: "academy 是学院；academia 是学术界；academically 是学术上。",
  example_en: "Academic means belonging to the world of schools, scholarship, and theory.",
  example_cn: "academic 表示属于学校、学术研究和理论世界。",
  components: [{ part: "Akademeia", en: "Plato's Academy", cn: "柏拉图学院" }],
  core: "academic = academy-related。核心是“学院学术”。",
  ety: "Akademeia 是历史地点名。这个词保存了西方学术传统的一个源头：学院、讨论、理论、研究。",
  mem: "academic paper 是学术论文；academic performance 是学业表现；academic debate 是学术争论。",
  cmp: "academic 和 educational：educational 泛指教育相关；academic 更偏学校、研究、理论和学术标准。",
  read: "academic 在阅读里有时带“理论化、不实际”的意味，也可能单纯指学术领域。",
  one_en: "Academic means connected with academy, scholarship, and theoretical study.",
  one_cn: "academic 表示与学院、学术和理论研究有关。",
  hook: "academic = from Plato's Academy.",
});

patch("bear", {
  core_en: "bear = to carry, support, produce, or endure",
  core_cn: "bear 的核心是“承载”，所以能携带、支撑、生育、忍受。",
  etymology_en: "From Old English beran, to carry, bring, bear, produce.",
  etymology_cn: "bear 来自 Old English beran = carry 携带、承载、带来。母亲 bear a child 是孕育并生出；bear pain 是承受痛苦；bear responsibility 是承担责任。",
  memory_cn: "记 bear，就想肩上扛着东西：重量、责任、结果、孩子都可以被 bear。",
  extension_cn: "burden 与承载意义相关；bearable 是可忍受的；bearing 是举止、轴承、方向。",
  example_en: "To bear is to carry a weight, result, child, or suffering.",
  example_cn: "bear 是承载重量、结果、孩子或痛苦。",
  components: [{ part: "beran", en: "to carry, bring, produce", cn: "携带、带来、产生" }],
  core: "bear = carry/support。核心是“承载”。",
  ety: "beran 的 carry 解释所有常见义。熊 bear 是另一个同形词，不要和动词 bear 混成同一解释。",
  mem: "bear responsibility 是承担责任；bear fruit 是结果；can't bear it 是无法忍受。",
  cmp: "bear 和 carry：carry 偏物理携带；bear 更广，可承受痛苦、责任、结果。",
  read: "bear 在正式阅读中常是承担或产生：bear costs, bear consequences。",
  one_en: "Bear means to carry, support, produce, or endure a burden.",
  one_cn: "bear 表示携带、支撑、产生或忍受某种负荷。",
  hook: "bear = beran = carry.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0058: firm, draw, memory, whole, writer, watch, death, white, academic, bear");
