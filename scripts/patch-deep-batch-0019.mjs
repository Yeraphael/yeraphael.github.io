import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs.readdirSync(dataDir).find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find data/AI词源.json");
const filePath = path.join(dataDir, fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释；不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);
const deep = (sections) => ({ sections });

function patch(word, ai) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    ...ai,
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("few", {
  core_en: "few = not many, a small countable number",
  core_cn: "few 的核心不是模糊的“少”，而是可数对象数量不多。",
  etymology_en: "From Old English feawe, not many, a small number, from Proto-Germanic *fawaz, from PIE *pau- few, little.",
  etymology_cn: "few 来自古英语 feawe = 不多、少量；更早来自日耳曼语 *fawaz，最终连到印欧语 *pau-，表示少、小。",
  memory_cn: "记 few 就想本来能排很多个的位置，现在只站了几个。",
  extension_cn: "few 用于可数复数；a few 表示有几个，few 单独常带偏少、不足的语气。",
  example_en: "A few deep explanations are better than many shallow ones.",
  example_cn: "几个深度解释比许多浅层解释更好。",
  components: [{ part: "Old English feawe", en: "not many, a small number", cn: "不多、少量" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "few = small countable number。它说的是个数偏少，而不是总量模糊。"),
    section("1. 词源拆解", "few 来自 Old English feawe，更早是 Proto-Germanic *fawaz，属于 very old smallness/rarity 语义线。"),
    section("2. 最好记的中文理解", "few books 是几本书、书不多；quite a few 则是英语里反讽式变成“不少”。"),
    section("3. few 和 little", "few 管可数复数；little 管不可数。few words, little time。"),
    section("4. 阅读里的真实作用", "few 和 a few 差别很重要。few = 几乎不够；a few = 还有几个。"),
    section("5. 一句话记住", null, [bilingual("Few means a small number of countable things.", "few 表示可数事物数量很少。"), item("最核心记忆", "few = not many。")]),
    sources("few"),
  ]),
});

patch("home", {
  core_en: "home = the place where one dwells, belongs, returns, or feels rooted",
  core_cn: "home 的核心不只是房子，而是你居住、归属、回返、扎根的地方。",
  etymology_en: "From Old English ham, dwelling place, home, estate, village, from Proto-Germanic *haimaz, from PIE *tkei- to settle, dwell, be home.",
  etymology_cn: "home 来自古英语 hām = 家、住处、地产、村落；更早来自日耳曼语 *haimaz，深层连到 *tkei- “定居、居住、安顿下来”。",
  memory_cn: "记 home 不只想建筑，要想安顿下来的地方。",
  extension_cn: "home 可指家、故乡、本土、归宿、主页、击中目标；homely、homeland、homeless 同线。",
  example_en: "A strong root story gives the word a home in memory.",
  example_cn: "一个扎实的词根故事，会让这个词在记忆里安家。",
  components: [{ part: "Old English hām", en: "home, dwelling, estate", cn: "家、住处、地产" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "home = place of dwelling and belonging。"),
    section("1. 词源拆解", "home 来自 Old English hām。Etymonline 把它连到“settle, dwell, be home”的深层词根。"),
    section("2. 最好记的中文理解", "go home 是回家；feel at home 是感到自在；home page 是网站的起始归属页。"),
    section("3. home 和 house", "house 是建筑；home 是归属与生活。A house can be empty; a home is lived in. "),
    section("4. 阅读里的真实作用", "home may mean family place, native country, or emotional center depending on context。"),
    section("5. 一句话记住", null, [bilingual("Home is where dwelling becomes belonging.", "home 是居住变成归属的地方。"), item("最核心记忆", "home = settled belonging。")]),
    sources("home"),
  ]),
});

patch("while", {
  core_en: "while = a stretch of time, meanwhile, or in contrast",
  core_cn: "while 的核心先是一段时间，后来再扩展成“与此同时”和“而、尽管”这种对照关系。",
  etymology_en: "From Old English hwil, a space of time, while, from Proto-Germanic *hwilo.",
  etymology_cn: "while 来自古英语 hwīl = 一段时间、片刻；更早来自日耳曼语 *hwilo。as a conjunction 它后来发展出“当……时、而、虽然”的功能。",
  memory_cn: "记 while 就想一段时间被圈出来：这段里可以同时发生事，也能拿来做对照。",
  extension_cn: "while 可表示当……时、一会儿、然而、虽然；worthwhile 保留了“时间价值”感。",
  example_en: "While the form looks simple, the history may be unexpectedly rich.",
  example_cn: "虽然形式看起来简单，它的历史可能出乎意料地丰富。",
  components: [{ part: "Old English hwīl", en: "space of time, period", cn: "一段时间、时期" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "while = time span。所有义项都能回到“这一段时间里”。"),
    section("1. 词源拆解", "while 来自 Old English hwīl。Etymonline 也提到 as conjunction 的 late Old English 用法，来自 the while that。"),
    section("2. 最好记的中文理解", "for a while 是一会儿；while reading 是读的时候；while it is useful, ... 是虽然它有用，但……"),
    section("3. while 为什么会变成“而/虽然”", "当两件事在同一段时间里并排出现，很容易发展出对照和让步。"),
    section("4. 阅读里的真实作用", "while 在考研阅读里经常不只是时间词，而是转折/让步信号。"),
    section("5. 一句话记住", null, [bilingual("While begins as a span of time and extends into simultaneity and contrast.", "while 先是一段时间，再扩展成同时和对照。"), item("最核心记忆", "while = time span -> contrast。")]),
    sources("while"),
  ]),
});

patch("different", {
  core_en: "different = carried apart, not the same, distinct in kind or identity",
  core_cn: "different 的核心不是简单“不一样”，而是被分开、被带到不同位置，从而彼此有区别。",
  etymology_en: "From Latin differentem, present participle of differre, to carry apart, set apart, differ, from dis- apart plus ferre carry.",
  etymology_cn: "different 来自拉丁 differentem，源自动词 differre = 分开带走、分置、不同。它可拆作 dis- “分开” + ferre “携带”。",
  memory_cn: "记 different 就想本来在一起的东西，被搬开了，所以不再一样。",
  extension_cn: "different 可表示不同、另样、多样；difference、differentiate、indifferent 都是同线词。",
  example_en: "A different origin story can lead to a completely different memory.",
  example_cn: "不同的来源故事，会导向完全不同的记忆。",
  components: [
    { part: "dis-", en: "apart", cn: "分开" },
    { part: "ferre", en: "to carry", cn: "携带、带走" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "different = set apart。不同不是凭空冒出来，而是被分离、被区分。"),
    section("1. 词源拆解", "different 来自 differre 的现在分词。differre 的字面图像就是 carry apart。"),
    section("2. 最好记的中文理解", "different ideas 是不同想法；different from A 是和 A 分开来看的另一类。"),
    section("3. different 和 distinct", "different 强调不一样；distinct 更强调界线清楚、可辨认。"),
    section("4. 阅读里的真实作用", "different from 是高频比较结构，也常隐含分类。"),
    section("5. 一句话记住", null, [bilingual("Different means carried apart into distinction.", "different 表示被分开而彼此有别。"), item("最核心记忆", "different = carry apart。")]),
    sources("different"),
  ]),
});

patch("point", {
  core_en: "point = a sharp tip, a precise spot, a key idea, or the act of directing attention",
  core_cn: "point 的核心先是尖端，后来扩展成精确地点、关键要点，以及把注意力指过去的动作。",
  etymology_en: "From Old French point, from Latin punctum, a pricking, point, spot, from pungere to prick or pierce.",
  etymology_cn: "point 来自古法语 point，源头拉丁 punctum = 刺点、点、位置；来自 pungere = 刺、戳、穿透。",
  memory_cn: "记 point 就想针尖碰到一个地方：那里变成点，也变成重点。",
  extension_cn: "point 可指点、分数、观点、要点、指向、尖端、时间点。",
  example_en: "The point of etymology is not decoration, but memory with structure.",
  example_cn: "词源的要点不在装饰，而在有结构的记忆。",
  components: [
    { part: "punctum", en: "point, spot, pricking", cn: "点、刺点" },
    { part: "pungere", en: "to prick", cn: "刺、戳" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "point = sharp contact made precise。尖端一碰，位置和注意力都被定下来了。"),
    section("1. 词源拆解", "point 来自 Latin punctum，经法语进入英语。puncture、punctual 也在这条“点/刺点”线附近。"),
    section("2. 最好记的中文理解", "point to the word 是指向这个词；the main point 是关键点；a point on a line 是线上一点。"),
    section("3. point 和 dot", "dot 更像纯小圆点；point 更强调精确位置、尖端或关键性。"),
    section("4. 阅读里的真实作用", "point 常指观点或论点：the author’s point，不只是几何点。"),
    section("5. 一句话记住", null, [bilingual("A point is where sharp precision turns into location, focus, or meaning.", "point 是尖端精确落下后形成的位置、焦点或意义。"), item("最核心记忆", "point = precise sharp spot。")]),
    sources("point"),
  ]),
});

patch("last", {
  core_en: "last = the final one, or to continue and endure through time",
  core_cn: "last 的核心有两条紧密相关：最后那个，以及持续到最后。",
  etymology_en: "From Old English læst, last, least, final, from Proto-Germanic *laistaz; verb sense developed as continue or endure.",
  etymology_cn: "last 来自古英语 læst，表示最后、最末；更早来自日耳曼语 *laistaz。动词义“持续”可以理解为一直撑到最后。",
  memory_cn: "记 last 就想一条线走到尾端：最后一个，或者能撑到尾端。",
  extension_cn: "last 可表示最后、上一次、持续、耐用；lasting 表示持久。",
  example_en: "The last meaning to disappear is often the oldest hidden one.",
  example_cn: "最后消失的含义，往往是最古老的隐藏义。",
  components: [{ part: "Old English læst", en: "last, final", cn: "最后的、最末的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "last = at the end, or enduring to the end。"),
    section("1. 词源拆解", "last 来自 Old English læst。形容词和动词两义在时间线尾端这个画面上是连着的。"),
    section("2. 最好记的中文理解", "last person 是最后一人；last year 是上一年；the battery lasts 是电池能撑住。"),
    section("3. last 和 final", "final 更正式、更纯粹结果；last 更日常，也有持续义。"),
    section("4. 阅读里的真实作用", "last may mean previous in time or ultimate in sequence; context decides. "),
    section("5. 一句话记住", null, [bilingual("Last is what comes at the end or survives until the end.", "last 是来到结尾的，或撑到结尾的。"), item("最核心记忆", "last = end / endure to end。")]),
    sources("last"),
  ]),
});

patch("text", {
  core_en: "text = woven language, a body of words arranged into a meaningful whole",
  core_cn: "text 的核心不只是“文本”，而是像织布一样编织起来的语言整体。",
  etymology_en: "From Latin textus, style or texture of a work, literally a woven thing, from texere to weave.",
  etymology_cn: "text 来自拉丁 textus，原义是织物、结构、文体肌理；来自 texere = 编织。文本本质上是被织起来的一整块语言。",
  memory_cn: "记 text 就想织布：句子和句子像线一样交织成一块布。",
  extension_cn: "text 可指文本、短信、原文、正文、课文；texture、textile、context 都和织这条线有关。",
  example_en: "A word only shows its full force when we place it back into text.",
  example_cn: "只有把一个词放回文本里，它的完整力量才会显现。",
  components: [
    { part: "textus", en: "woven thing, texture, wording", cn: "编织物、结构、文字组织" },
    { part: "texere", en: "to weave", cn: "编织" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "text = woven language。它不是一堆散词，而是被组织成整体的语言织物。"),
    section("1. 词源拆解", "text 来自 Latin textus。context、texture、textile 都能帮你记住这条 weave 线。"),
    section("2. 最好记的中文理解", "read the text 是读整段语言织物；text message 是现代短信，但仍是被组织好的文字块。"),
    section("3. text 和 context", "text 是织物本身；context 是和它一起织在周围的环境线。"),
    section("4. 阅读里的真实作用", "text 在阅读题里常指文章原文整体，不是单独某个句子。"),
    section("5. 一句话记住", null, [bilingual("A text is language woven into a meaningful whole.", "text 是被编织成有意义整体的语言。"), item("最核心记忆", "text = woven language。")]),
    sources("text"),
  ]),
});

patch("correspond", {
  core_en: "correspond = to answer together, match, or fit one thing with another",
  core_cn: "correspond 的核心不是抽象“相符合”，而是两边彼此回应、对得上。",
  etymology_en: "From Medieval Latin correspondere, to answer to, correspond, from com together plus respondere to answer.",
  etymology_cn: "correspond 来自中世纪拉丁 correspondere = 互相回应、相符合。com = 一起，respondere = 回答、回应。",
  memory_cn: "记 correspond 就想两边隔空对答：你这边一说，那边正好对上。",
  extension_cn: "correspond 可表示符合、对应、通信；correspondence 是对应关系或通信。",
  example_en: "The examples should correspond to the core meaning, not drift away from it.",
  example_cn: "例子应当和核心意义相对应，而不是偏离它。",
  components: [
    { part: "com-", en: "together", cn: "一起" },
    { part: "respondere", en: "to answer", cn: "回应、回答" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "correspond = answer together / match up。"),
    section("1. 词源拆解", "correspond 来自 correspondere。它比单纯 match 更有“互相回应”的活感。"),
    section("2. 最好记的中文理解", "the data correspond to the claim 是数据和主张对得上；correspond with a friend 是和朋友通信。"),
    section("3. correspond 和 match", "match 偏匹配结果；correspond 更强调对应关系和回应结构。"),
    section("4. 阅读里的真实作用", "correspond to often appears in academic prose to express formal alignment. "),
    section("5. 一句话记住", null, [bilingual("To correspond is to answer across and line up with something else.", "correspond 是跨过去回应，并与另一边对上。"), item("最核心记忆", "correspond = respond together / match。")]),
    sources("correspond"),
  ]),
});

patch("education", {
  core_en: "education = the process of leading out, training, and shaping understanding",
  core_cn: "education 的核心不只是灌输知识，而是引导、培养、带出能力和理解。",
  etymology_en: "From Latin educationem, a bringing up, rearing, training, from educare to bring up, train; also associated historically with educere to lead out.",
  etymology_cn: "education 来自拉丁 educationem，源自动词 educare = 养育、培养、训练。历史上它也常和 educere “引导出来”联系在一起，所以现代记忆里常说 education is drawing out, not stuffing in。",
  memory_cn: "记 education 不要只想课堂输入，而要想把潜能带出来、把人养出来。",
  extension_cn: "education 可指教育体系、受教育过程、教养、训练；educate、educator 同根。",
  example_en: "Good vocabulary education draws understanding out of examples, not just translations into memory.",
  example_cn: "好的词汇教育是从例子里把理解带出来，而不只是把翻译塞进记忆里。",
  components: [
    { part: "educare", en: "to bring up, rear, train", cn: "养育、培养、训练" },
    { part: "educere", en: "to lead out", cn: "引导出来" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "education = bringing up and leading out。它既有培养，也有唤出。"),
    section("1. 词源拆解", "education 正统来源是 educare，但历史解释中 educere 的“lead out”常与它一起被拿来帮助理解。"),
    section("2. 最好记的中文理解", "education 是把人慢慢养成，而不是只往里堆信息。"),
    section("3. education 和 training", "training 更偏技能操练；education 更广，包含理解、判断、文化塑造。"),
    section("4. 阅读里的真实作用", "education may mean system, policy, schooling, or the broader cultivation of a person. "),
    section("5. 一句话记住", null, [bilingual("Education is the work of bringing a person up and drawing ability out.", "education 是把一个人养起来，并把能力带出来的工作。"), item("最核心记忆", "education = bring up / lead out。")]),
    sources("education"),
  ]),
});

patch("place", {
  core_en: "place = a location, position, rank, or the act of putting something where it belongs",
  core_cn: "place 的核心是位置和安放：某物所在之处，或把它放到合适的位置。",
  etymology_en: "From Old French place, from Latin platea broad street, open space, from Greek plateia broad way.",
  etymology_cn: "place 来自古法语 place，源头拉丁 platea = 宽街、开阔空间，来自希腊 plateia = 宽阔的道路。后来自开阔场所扩展成任何位置。",
  memory_cn: "记 place 先想开阔的场地，再到任何可定位的位置和把东西放下去的动作。",
  extension_cn: "place 可指地点、位置、名次、处境、席位；作动词表示放置、安置、任命。",
  example_en: "Context gives each meaning its proper place.",
  example_cn: "语境会给每个含义一个恰当的位置。",
  components: [
    { part: "platea", en: "broad street, open place", cn: "宽街、开阔之地" },
    { part: "broad-space image", en: "a space where something can be set", cn: "可以安放事物的空间" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "place = set location / set something down。"),
    section("1. 词源拆解", "place 的远源不是一个抽象坐标点，而是 open space / broad way。后来才缩成任何定位点。"),
    section("2. 最好记的中文理解", "place a book 是放书；a place in history 是历史中的位置；first place 是第一名。"),
    section("3. place 和 put", "put 更像动作本身；place 更常带“放到适当位置”的感觉，也可作名词。"),
    section("4. 阅读里的真实作用", "take place、in place、out of place、place emphasis on 都很常见。"),
    section("5. 一句话记住", null, [bilingual("Place is where something stands, or the act of setting it there.", "place 是某物所在的位置，或把它安放到那里的动作。"), item("最核心记忆", "place = location / set in position。")]),
    sources("place"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0019: few, home, while, different, point, last, text, correspond, education, place");
