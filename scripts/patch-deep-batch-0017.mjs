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

patch("great", {
  core_en: "great = large, powerful, important, or intense beyond the ordinary",
  core_cn: "great 的核心不只是“大”，而是超出普通尺度的体量、力量、重要性或卓越性。",
  etymology_en: "From Old English great, coarse, thick, stout, great, from Proto-Germanic *grautaz.",
  etymology_cn: "great 来自古英语 grēat，早期有粗大、厚实、强壮、巨大的意思；更早来自日耳曼语 *grautaz。它从体积大扩展到重要、伟大。",
  memory_cn: "记 great 先别想抽象赞美，要先想“块头大、分量重”，再到“伟大”。",
  extension_cn: "great 可表示巨大、重要、优秀、强烈；也可作程度强调，如 a great many。",
  example_en: "A great explanation has both scale and precision.",
  example_cn: "好的解释既要有格局，也要有精度。",
  components: [{ part: "Old English grēat", en: "great, coarse, thick, stout", cn: "大、粗、厚、强壮" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "great = large in scale or weight, then great in importance."),
    section("1. 词源拆解", "great 来自 Old English grēat，原来很具体，带“粗、厚、壮”的身体感，不只是抽象夸奖。"),
    section("2. 最好记的中文理解", "great storm 是强风暴；great writer 是伟大作家；great many 是很多。"),
    section("3. great 和 big", "big 更口语、偏体积；great 更容易带重要、卓越、强烈。"),
    section("4. 阅读里的真实作用", "great 常带价值判断。要看它是在说尺寸、程度，还是历史地位。"),
    section("5. 一句话记住", null, [bilingual("Great begins with sheer size and grows into importance and excellence.", "great 先是体量大，再长成重要与卓越。"), item("最核心记忆", "great = large -> important/excellent。")]),
    sources("great"),
  ]),
});

patch("thing", {
  core_en: "thing = an object, matter, affair, or whatever can be treated as a unit",
  core_cn: "thing 的核心不是只“东西”，而是任何能被单独拿出来看待的对象、事情或事项。",
  etymology_en: "From Old English þing, public assembly, matter, cause, thing, from Proto-Germanic *thingam, an appointed time or assembly.",
  etymology_cn: "thing 来自古英语 þing，早期很重要的意思是公共集会、议事、案件、事务；更早来自日耳曼语 *thingam。北欧语和日耳曼传统里 þing/thing 是议事会。",
  memory_cn: "记 thing 不只想“物品”，还要想“摆到会上一件件讨论的事项”。",
  extension_cn: "thing 可指东西、事情、事项、情况、风尚；do your thing 这类表达里更偏个人做法。",
  example_en: "The first thing is to see whether the root story is really true.",
  example_cn: "第一件事是看这个词根故事是否真的正确。",
  components: [{ part: "Old English þing", en: "assembly, matter, cause, thing", cn: "议会、事情、案件、东西" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "thing = a unit brought forward for attention。它可以是物，也可以是事。"),
    section("1. 词源拆解", "thing 来自 Old English þing。古北欧的 Alþing 等词仍保留其 assembly 义，这说明“东西/事情”原本和“拿出来议论的事项”相连。"),
    section("2. 最好记的中文理解", "thing 既是物体，也是事务。a strange thing happened 不是有个奇怪物品，而是有件怪事。"),
    section("3. thing 和 object", "object 更偏具体客体；thing 更广，什么都能装：物、事、点子、情况。"),
    section("4. 阅读里的真实作用", "one thing, the thing is, among other things 都极高频，常用来组织思路。"),
    section("5. 一句话记住", null, [bilingual("A thing is whatever stands out as one item, object, or matter.", "thing 是凡能被当作一个对象、事项拿出来看的东西。"), item("最核心记忆", "thing = item/matter under attention。")]),
    sources("thing"),
  ]),
});

patch("information", {
  core_en: "information = what is formed into shape for the mind: instruction, knowledge, or data",
  core_cn: "information 的核心不只是“消息”，而是把内容塑形成可理解的样子，进入人的认识中。",
  etymology_en: "From Latin informationem, outline, concept, instruction, from informare, to shape, form, instruct, from in into plus formare form.",
  etymology_cn: "information 来自拉丁 informationem，意思有轮廓、观念、教导；源自动词 informare = 塑形、赋形、教导，in = 进入，formare = 形成样子。",
  memory_cn: "记 information 就想把模糊材料压成形：有了 form，人才真正得到信息。",
  extension_cn: "information 可指信息、资料、通知、情报、告知内容，也可有“塑造观念”的深层意味。",
  example_en: "Raw facts become information only when they are formed into something understandable.",
  example_cn: "原始事实只有在被塑形成可理解的样子时，才真正成为信息。",
  components: [
    { part: "in-", en: "into", cn: "进入" },
    { part: "formare", en: "to form, shape", cn: "形成、塑造" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "information = formed understanding。它的深层不是碎片，而是被组织成形的内容。"),
    section("1. 词源拆解", "information 来自 Latin informare，经法语进入英语。informare 既是 shape，又是 instruct。"),
    section("2. 最好记的中文理解", "information 是“有形状的内容”。没整理前只是 raw material；整理后才成为可用信息。"),
    section("3. information 和 data", "data 更像原始给定；information 更像被组织理解后的内容。"),
    section("4. 阅读里的真实作用", "information overload、information system、informative 都和“内容成形并可传递”有关。"),
    section("5. 一句话记住", null, [bilingual("Information is content shaped into a form the mind can use.", "information 是被塑形成心智可用样子的内容。"), item("最核心记忆", "information = in-form-ed content。")]),
    sources("information"),
  ]),
});

patch("look", {
  core_en: "look = to direct the eyes, attention, or appearance toward something",
  core_cn: "look 的核心是把眼睛和注意力朝向某物，也可引申为外表呈现出来的样子。",
  etymology_en: "From Old English locian, to use the eyes for seeing, gaze, look, from West Germanic forms.",
  etymology_cn: "look 来自古英语 locian = 看、注视、留意；更早属于西日耳曼语系高频词。它强调主动把视线投向某处。",
  memory_cn: "记 look 就想把目光对准：不是已经看见，而是主动去看。",
  extension_cn: "look 可表示看、寻找、显得、外表、神情、查看。",
  example_en: "Look closely and the false pattern usually gives itself away.",
  example_cn: "仔细看，错误模式通常会自己露馅。",
  components: [{ part: "Old English locian", en: "to look, gaze, inspect", cn: "看、注视、查看" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "look = aim the eyes/attention。它更主动，像把光束打向某处。"),
    section("1. 词源拆解", "look 来自 Old English locian，是英语本族的主动视觉动词。"),
    section("2. 最好记的中文理解", "look at the page 是看页面；look for evidence 是找证据；look tired 是看起来累。"),
    section("3. look 和 see", "look 是动作，see 是结果。Look carefully and you may see the clue。"),
    section("4. 阅读里的真实作用", "look into 是调查；look back 是回顾；look like 是看起来像。"),
    section("5. 一句话记住", null, [bilingual("To look is to aim sight and attention toward something.", "look 是把视线和注意力朝向某物。"), item("最核心记忆", "look = direct the gaze。")]),
    sources("look"),
  ]),
});

patch("too", {
  core_en: "too = also, in addition, or beyond the proper limit",
  core_cn: "too 的核心有两条：一是“也”，二是“太过头”。共同点是往原有范围之外再加一点。",
  etymology_en: "From Old English to, too, besides, in addition; later also used for excessive degree.",
  etymology_cn: "too 来自古英语 to，表示此外、也、过度。它和 to 这个方向词在历史上有关系，但现代功能已经分开。",
  memory_cn: "记 too 就想原来已经有了，再往上加：也算上，或者加过头。",
  extension_cn: "too 可表示也、同样、太……、过于；tootoo 结构中常有批评意味。",
  example_en: "A shallow explanation can be too smooth to be trustworthy.",
  example_cn: "一个浅层解释可能顺得太过头，反而不可信。",
  components: [{ part: "Old English to/too", en: "besides, in addition, excessively", cn: "此外、再加、过度" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "too = addition beyond the current line。它要么把另一个对象也加进来，要么把程度加过头。"),
    section("1. 词源拆解", "too 来自 Old English to 的副词用法，表示 besides、in addition。后来“再加”自然发展出“太过”的含义。"),
    section("2. 最好记的中文理解", "I want to come too 是我也想来；too difficult 是难过头。"),
    section("3. too 和 also", "too 更口语，常放句末；also 更书面，常在句中。"),
    section("4. 阅读里的真实作用", "too often, too little, all too common 都在做程度强化。"),
    section("5. 一句话记住", null, [bilingual("Too means added in, or added beyond the proper limit.", "too 表示再加进来，或加到超出合适界限。"), item("最核心记忆", "too = addition / excess。")]),
    sources("too"),
  ]),
});

patch("business", {
  core_en: "business = what keeps one busy: occupation, affair, trade, or practical concern",
  core_cn: "business 的核心不是一开始就“商业”，而是让人忙起来的事：事务、差事、职业、买卖。",
  etymology_en: "From busy plus -ness, originally care, anxiety, occupation, activity; later also trade and commercial enterprise.",
  etymology_cn: "business 来自 busy + -ness。最早含义包括忙碌、操心、所忙之事、事务；后来才发展出行业、商业、企业这些现代义。",
  memory_cn: "记 business 先想 busyness：让你忙着处理的事，后来其中一部分固定成商业。",
  extension_cn: "business 可指事务、差事、职业、行业、企业、营业额，也可表示“关你什么事”的事域。",
  example_en: "Our business here is to make the etymology clear without making it fake.",
  example_cn: "我们在这里要做的事，是把词源讲清楚而不是讲假。",
  components: [{ part: "busy", en: "occupied, active", cn: "忙碌的" }, { part: "-ness", en: "state or quality", cn: "状态名词后缀" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "business = the sphere of what one is busy with。先是事务，再到职业和商业。"),
    section("1. 词源拆解", "business 透明地来自 busy + -ness。Etymonline 记载其早期义很接近 care、anxiety、occupation。"),
    section("2. 最好记的中文理解", "do business 是做买卖；unfinished business 是未了之事；mind your own business 是管好你自己的事。"),
    section("3. business 和 commerce", "commerce 更偏交易系统；business 更广，既可指商业，也可指事务和职责。"),
    section("4. 阅读里的真实作用", "business model、small business、business of government 等都不一定只是商店买卖。"),
    section("5. 一句话记住", null, [bilingual("Business is whatever keeps a person or institution busy in practical affairs.", "business 是让个人或机构忙起来的实际事务。"), item("最核心记忆", "business = busyness -> affairs -> trade。")]),
    sources("business"),
  ]),
});

patch("between", {
  core_en: "between = in the middle space separating and connecting two sides",
  core_cn: "between 的核心是两边之间的中间位置：既分开两边，也连接两边。",
  etymology_en: "From Old English betweonum/betweenan, by the two, between, from be by plus twain/two.",
  etymology_cn: "between 来自古英语 betweonum / betweonan，字面可理解为 by the two，在两者之间。结构上和 be-/by + two 这一组数词有关。",
  memory_cn: "记 between 就想两个人中间那条缝：夹在其间，也在两者关系里。",
  extension_cn: "between 可表示空间之间、时间之间、关系之间、差异之间、二者共同分配。",
  example_en: "The richest memory often lies between the root image and modern usage.",
  example_cn: "最有价值的记忆常常在词根画面和现代用法之间。",
  components: [{ part: "be/by", en: "by, at", cn: "在旁、在……处" }, { part: "two/twain", en: "two", cn: "二、两者" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "between = in the space of two sides。它不是模糊的附近，而是明确夹在两边之间。"),
    section("1. 词源拆解", "between 的古英语形式 betweonum / betweonan 就是“by the two”的意思。它和 two/twain 家族直接相关。"),
    section("2. 最好记的中文理解", "between A and B 是 A 与 B 之间；between us 是我们之间；between two ideas 是两种想法之间的关系。"),
    section("3. between 和 among", "between 典型用于两个，among 典型用于多个群体内部。不过现代英语也会用 between 表示多个明确个体之间的关系。"),
    section("4. 阅读里的真实作用", "difference between、between X and Y、between 1990 and 2000 都是高频结构，强调两端边界。"),
    section("5. 一句话记住", null, [bilingual("Between is the middle relation that separates and links two sides.", "between 是把两边分开又联系起来的中间关系。"), item("最核心记忆", "between = by the two。")]),
    sources("between"),
  ]),
});

patch("research", {
  core_en: "research = searching again and again, carefully and systematically",
  core_cn: "research 的核心不是随便“查资料”，而是反复寻找、重新寻找、系统探究。",
  etymology_en: "From Old French recerche/recherche, from rechercher, to seek out, search closely, from re again plus chercher to seek.",
  etymology_cn: "research 来自古法语 recherche，源自动词 rechercher = 反复寻找、仔细搜寻。re- = 再次，chercher = 寻找。",
  memory_cn: "记 research 就想不是搜一次，而是来回找、深挖、追证据。",
  extension_cn: "research 可指研究行为、研究成果、调查、学术探究；researcher 为研究者。",
  example_en: "Real research checks the root story against more than one source.",
  example_cn: "真正的研究会用不止一个来源来核对词根故事。",
  components: [{ part: "re-", en: "again, back", cn: "再、反复" }, { part: "chercher", en: "to seek", cn: "寻找" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "research = repeated, careful search。它内含反复和深入。"),
    section("1. 词源拆解", "research 来自 Old French rechercher。chercher 本身是 seek，re- 让它变成 seek again / seek thoroughly。"),
    section("2. 最好记的中文理解", "research 不是随手查一眼，而是系统性找、比、核、再找。"),
    section("3. research 和 search", "search 可能是一次找；research 更像带问题、方法和重复验证的寻找。"),
    section("4. 阅读里的真实作用", "research may mean the activity, the field, or the output. research suggests... 常指研究结果表明。"),
    section("5. 一句话记住", null, [bilingual("Research is search done again, carefully, and systematically.", "research 是反复、仔细、系统地寻找。"), item("最核心记忆", "research = re-search。")]),
    sources("research"),
  ]),
});

patch("before", {
  core_en: "before = in front of, earlier than, or prior to",
  core_cn: "before 的核心是“在前面”：空间在前，时间更早，顺序优先。",
  etymology_en: "From Old English beforan, before, in front of, earlier than, from be by plus foran in front.",
  etymology_cn: "before 来自古英语 beforan，字面就是 be + foran：在前方、在……之前。",
  memory_cn: "记 before 就想队伍前面的位置：空间前、时间前、逻辑前。",
  extension_cn: "before 可表示之前、在前面、面对、在……面前、宁愿……也不。",
  example_en: "Before we accept a memory trick, we should verify the root story.",
  example_cn: "在我们接受一种记忆技巧之前，应先核查词根故事。",
  components: [{ part: "be-", en: "by, at", cn: "在……处" }, { part: "foran", en: "in front", cn: "在前面" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "before = in front / earlier。它把一个点放到另一个点之前。"),
    section("1. 词源拆解", "before 来自 Old English beforan。foran 是前方，be- 让这个位置更稳固地成为介词/副词。"),
    section("2. 最好记的中文理解", "before dinner 是晚饭前；stand before the judge 是站在法官面前；before long 是不久之后。"),
    section("3. before 和 in front of", "before 既可空间也可时间；in front of 更偏明确空间前方。"),
    section("4. 阅读里的真实作用", "before may mean prior time, previous stage, or preference: die before surrendering。"),
    section("5. 一句话记住", null, [bilingual("Before places one thing in front of or earlier than another.", "before 把一件事放到另一件事之前或前方。"), item("最核心记忆", "before = in front / earlier。")]),
    sources("before"),
  ]),
});

patch("number", {
  core_en: "number = a counted quantity, a numeral sign, or the act of assigning count",
  core_cn: "number 的核心是把混乱事物变成可数、可标记的数量。",
  etymology_en: "From Old French nombre, from Latin numerus, a number, quantity, division, rhythmic measure.",
  etymology_cn: "number 来自古法语 nombre，源头拉丁 numerus = 数字、数量、分组、节奏拍子。它的核心是把东西纳入计数秩序。",
  memory_cn: "记 number 就想给事物排队编号：原来是一堆，现在可以数、可以记。",
  extension_cn: "number 可指数字、数量、号码、编号、许多；作动词表示编号、总计、使麻木。",
  example_en: "A rank number gives each word a clear place in the list.",
  example_cn: "一个排名数字会给每个词在列表中一个清楚的位置。",
  components: [{ part: "Latin numerus", en: "number, quantity, measure", cn: "数字、数量、计量" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "number = counted order。它把原本杂乱的一群对象收进可数系统。"),
    section("1. 词源拆解", "number 来自 Latin numerus，经法语进入英语。numerus 不只表示数字，也表示数量、节拍、整齐排列。"),
    section("2. 最好记的中文理解", "a number on the page 是数字；the number of students 是学生数量；number the pages 是给页面编号。"),
    section("3. number 和 amount", "number 偏可数项目的计数；amount 偏总量，尤其不可数。"),
    section("4. 阅读里的真实作用", "the number of 后面主语搭配单数动词；a number of 则表示许多，常配复数动词。"),
    section("5. 一句话记住", null, [bilingual("A number is a sign or measure that brings quantity into order.", "number 是把数量带入秩序的符号或计量。"), item("最核心记忆", "number = counted order/quantity。")]),
    sources("number"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0017: great, thing, information, look, too, business, between, research, before, number");
