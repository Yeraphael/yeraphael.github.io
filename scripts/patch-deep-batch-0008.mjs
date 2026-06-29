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
const sources = (word) =>
  section("交叉验证来源", "这一条按 Etymonline 与 Wiktionary 的公开词源资料核对后，改写成学习解释；不是原文复制。", [
    item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
    item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
  ]);

function patch(word, ai) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    ...ai,
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: {
      status: "verified",
      sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`],
    },
  };
}

patch("most", {
  core_en: "most = the greatest amount, degree, or number within a comparison",
  core_cn: "most 的核心不是普通“很多”，而是在比较范围内达到最高数量、最大程度或最大比例。",
  etymology_en: "From Old English mæst, superlative of micel/much, from Proto-Germanic *maistaz, linked to the same greater/big line as more.",
  etymology_cn: "most 来自古英语 mæst，是 much/mickle 这一“大、多”语义线的最高级；更早来自日耳曼语 *maistaz。它和 more 是同一家族：more 是更多，most 是最多/最大程度。",
  memory_cn: "记 most 就想比较阶梯最高一级：many/much -> more -> most。",
  extension_cn: "most 可表示最多数量、最大程度、大多数，也可作副词表示非常。",
  example_en: "The most useful memory is the one that explains why a word means what it means.",
  example_cn: "最有用的记忆，是能解释一个词为什么有这个意思的记忆。",
  components: [
    { part: "Old English mæst", en: "greatest, largest, most", cn: "最大的、最多的、最高程度的" },
    { part: "Proto-Germanic *maistaz", en: "most", cn: "日耳曼语最高级形式" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "most = greatest in a scale。它不是随便“多”，而是在某个比较范围里站到最高点。"),
    section("1. 词源拆解", "most 来自 Old English mæst，是 more 对应的最高级，属于 micel/much 这一“大、多”词族。更早为 Proto-Germanic *maistaz。", [
      item("more", "比较级：更多、更大。"),
      item("most", "最高级：最多、最大程度。"),
      item("greatness line", "和 big/great/much 的数量或程度扩大有关。"),
    ]),
    section("2. 最好记的中文理解", "most 是比较刻度的顶端。most students 是大多数学生；the most important 是最重要；most likely 是最有可能。"),
    section("3. most 和 almost", "almost = all + most，原来有“几乎达到全部/最高程度”的感觉。almost all 是几乎全部，但还差一点。"),
    section("4. 阅读里的真实作用", "most 不等于 all。Most people agree 只是大多数同意，仍可能有少数不同意。范围判断会影响题目选项。"),
    section("5. 一句话记住", null, [
      bilingual("Most marks the highest point in amount, number, or degree.", "most 标记数量、数目或程度上的最高点。"),
      item("最核心记忆", "most = greatest on the scale。"),
    ]),
    sources("most"),
  ] },
});

patch("read", {
  core_en: "read = to interpret visible signs and draw meaning from them",
  core_cn: "read 的核心不是只“看字”，而是看见符号并解释出意义。",
  etymology_en: "From Old English rædan, meaning to advise, interpret, explain, guess, read; from Germanic roots connected with counsel and interpretation.",
  etymology_cn: "read 来自古英语 rædan。它不只表示读文字，还表示解释、劝告、判断、猜测。现代 read 的“读懂/解读”正保留了这个旧核心。",
  memory_cn: "记 read 就想侦探看线索：看到痕迹，然后解释它意味着什么。",
  extension_cn: "read 从读文字扩展到解读表情、读懂局势、显示数据、学习文本。",
  example_en: "To read a word deeply is to interpret its form, history, and use together.",
  example_cn: "深入读一个词，就是把它的形式、历史和用法一起解释。",
  components: [
    { part: "Old English rædan", en: "to read, interpret, advise, explain", cn: "阅读、解释、劝告、说明" },
    { part: "interpretation", en: "drawing meaning from signs", cn: "从符号中读出意义" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "read = interpret signs。文字只是符号的一种；read 的底层动作是从可见痕迹里取出意义。"),
    section("1. 词源拆解", "read 来自 Old English rædan。这个词早期含义很宽：read、interpret、explain、advise、counsel、guess。也就是说，读从来不只是发音，而是理解和判断。", [
      item("rædan", "读、解释、给建议、判断。"),
      item("counsel sense", "旧义里有 advise/counsel，说明 read 和理解局势有关。"),
      item("modern survival", "read the room / read signs 保留“解读”的旧味道。"),
    ]),
    section("2. 最好记的中文理解", "read = 看懂。read a book 是读书；read a face 是看懂表情；read the data 是解读数据；the thermometer reads 20°C 是温度计显示 20 度。"),
    section("3. read 和 look", "look 是看这个动作；read 是看并解释。You can look at a page without reading it。"),
    section("4. 历史背景：符号解释", "在文字并不普及的时代，会 read 的人不只是认字，还能解释记录、法律、宗教文本和征兆。因此 read 带有知识和判断的力量。"),
    section("5. 一句话记住", null, [
      bilingual("To read is to turn signs into meaning.", "read 是把符号转化成意义。"),
      item("最核心记忆", "read = interpret marks。"),
    ]),
    sources("read"),
  ] },
});

patch("up", {
  core_en: "up = toward a higher point, completion, visibility, or intensity",
  core_cn: "up 的核心是向上：从低处到高处，也引申为完成、显现、增强、集合起来。",
  etymology_en: "From Old English up/uppe, from Proto-Germanic *upp-, from PIE *upo, with a sense of up from under, over, or toward higher position.",
  etymology_cn: "up 来自古英语 up / uppe，表示向上、在上方；更早来自日耳曼语 *upp-，深层可追到印欧 *upo，含有从下方上来、到上方的空间感。",
  memory_cn: "记 up 就想箭头往上：站起来、升起来、显出来、做完、加强。",
  extension_cn: "up 从空间向上扩展到完成、增加、出现、醒来、聚合和彻底。",
  example_en: "A good explanation brings the hidden history of a word up to the surface.",
  example_cn: "好的解释会把一个词隐藏的历史带到表面上来。",
  components: [
    { part: "Old English up/uppe", en: "up, upward, above", cn: "向上、在上方" },
    { part: "Proto-Germanic *upp-", en: "up", cn: "向上" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "up = upward movement or raised state。它的基本画面是一支向上的箭头，后来所有抽象义都从这支箭头长出来。"),
    section("1. 词源拆解", "up 来自 Old English up / uppe，表示 to or toward a higher place。更早是 Proto-Germanic *upp-，深层和 PIE *upo 有关。", [
      item("up", "向上。"),
      item("uppe", "在上面、上方。"),
      item("up from under", "从下方出来、到更高处，是很多引申的底层画面。"),
    ]),
    section("2. 最好记的中文理解", "up 不只是在上面。wake up 是从睡眠状态升起；show up 是显现出来；finish up 是做到完成；speed up 是速度提高。"),
    section("3. up 的完成义", "eat up / use up / clean up 中，up 表示动作做到尽头、完成、彻底。这像把进度条推到顶。"),
    section("4. up 的显现义", "come up、bring up、show up 都有“从下方/背景里浮到可见处”的感觉。bring up a topic 是把话题提到讨论表面。"),
    section("5. 一句话记住", null, [
      bilingual("Up is the upward arrow that can mean higher, visible, stronger, or complete.", "up 是向上的箭头，可表示更高、显现、更强或完成。"),
      item("最核心记忆", "up = upward / to completion。"),
    ]),
    sources("up"),
  ] },
});

patch("her", {
  core_en: "her = the female object or possessive form connected with she",
  core_cn: "her 的核心是 she 在宾语或所有关系中的形式：她、她的。",
  etymology_en: "From Middle English hir/hire, from Old English hire, dative and genitive feminine form related to heo/she.",
  etymology_cn: "her 来自中古英语 hir / hire，源头是古英语 hire，是女性第三人称代词的与格和属格形式，表示“给她/她的”。",
  memory_cn: "记 her 就想 she 换位置：she 做主语，her 做宾语或所有格。",
  extension_cn: "her 可作宾格“她”，也可作限定词“她的”；文学中可用于拟人化对象。",
  example_en: "Her explanation made the old meaning of the word visible again.",
  example_cn: "她的解释让这个词的旧义重新变得可见。",
  components: [
    { part: "Old English hire", en: "to her, of her", cn: "给她、她的" },
    { part: "she system", en: "feminine third-person pronoun forms", cn: "女性第三人称代词系统" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "her = she in object/possessive position。它指同一个女性对象，只是她在句子中的位置变了。"),
    section("1. 词源拆解", "her 来自 Middle English hir / hire，源头 Old English hire。hire 是 feminine dative/genitive，既可表示 to her，也可表示 of her。", [
      item("Old English hire", "她的；给她。"),
      item("Middle English hir/her", "逐渐发展成现代 her。"),
      item("case system", "古英语格系统消退后，her 保留了宾格和所有格功能。"),
    ]),
    section("2. 最好记的中文理解", "she is speaking 是她在说；I heard her 是我听见她；her voice 是她的声音。her 是 she 换到宾语或归属位置。"),
    section("3. her 和 hers", "her book 是限定词，后面接名词；the book is hers 是独立所有代词，不再接名词。"),
    section("4. 阅读里的真实作用", "her 常常需要回指前文女性人物。遇到 her claim、her work、her role，要确认 her 指谁。"),
    section("5. 一句话记住", null, [
      bilingual("Her is she as an object or possessor.", "her 是 she 作为宾语或所有者时的形式。"),
      item("最核心记忆", "her = to/of she。"),
    ]),
    sources("her"),
  ] },
});

patch("only", {
  core_en: "only = one alone, with all others excluded",
  core_cn: "only 的核心不是轻飘飘“仅仅”，而是把其他可能都排除，只剩一个。",
  etymology_en: "From Old English anlic, meaning unique or sole, from an one plus -lic like; historically close to one-like.",
  etymology_cn: "only 来自古英语 anlic，字面感觉是 one-like，也就是“像一个一样、单一的、唯一的”。an 是 one，-lic 与 like 同源。",
  memory_cn: "记 only 就想聚光灯只照一个，其他全暗下去。",
  extension_cn: "only 可作副词表示仅仅，也可作形容词表示唯一；位置不同会改变限制范围。",
  example_en: "Only a real etymology can prevent a false memory from spreading.",
  example_cn: "只有真实词源才能阻止错误记忆扩散。",
  components: [
    { part: "one/an", en: "one", cn: "一个" },
    { part: "-ly/-lic", en: "like, having the form of", cn: "像……的、具有……性质" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "only = one and no others。它的底层就是 one-like：只剩一个，其他全部被排除。"),
    section("1. 词源拆解", "only 来自 Old English anlic。an = one；-lic = like/form。原义可理解为 unique、sole、one-like。", [
      item("an", "one，一个。"),
      item("-lic", "like，与 like 同源。"),
      item("anlic", "唯一的、单独的。"),
    ]),
    section("2. 最好记的中文理解", "only 是排除词。only John came 是只有 John 来；John only came 是 John 只是来了，没做别的。位置决定它排除什么。"),
    section("3. only 和 alone", "alone 强调单独状态；only 强调排他限制。He came alone 是他独自来；only he came 是只有他来了。"),
    section("4. 阅读里的真实作用", "only、not only、only if 都是逻辑范围词。only if 表示必要条件，不能和 if only 混淆。"),
    section("5. 一句话记住", null, [
      bilingual("Only leaves one possibility and shuts out the rest.", "only 留下一个可能，把其余都排除。"),
      item("最核心记忆", "only = one alone。"),
    ]),
    sources("only"),
  ] },
});

patch("would", {
  core_en: "would = past or softened will: willingness, habit, imagined result, or polite possibility",
  core_cn: "would 的核心是 will 的过去/柔化形式：愿意、过去常会、假想会、礼貌地会。",
  etymology_en: "From Old English wolde, past tense of willan, to wish or will.",
  etymology_cn: "would 来自古英语 wolde，是 willan “想要、愿意、有意志”的过去式。它后来发展出条件、习惯、礼貌和假想结果等用法。",
  memory_cn: "记 would 就想 will 被拉远、变软：离现实远一点，语气就更假设、更礼貌、更回忆。",
  extension_cn: "would 可表示过去习惯、意愿、条件结果、礼貌请求、推测和转述未来。",
  example_en: "A shallow explanation would be easy, but it would not help memory.",
  example_cn: "浅层解释会很容易，但它不会帮助记忆。",
  components: [
    { part: "willan", en: "to wish, will, want", cn: "想要、愿意、有意志" },
    { part: "wolde", en: "past tense of will", cn: "will 的古英语过去式" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "would = distanced will。它来自 will 的过去式，所以带有“愿意/将会”的核心，但被拉到过去、假设或礼貌距离中。"),
    section("1. 词源拆解", "would 来自 Old English wolde，是 willan 的过去式。willan 原义是 wish, desire, be willing。", [
      item("willan", "想要、愿意。"),
      item("wolde", "过去愿意/会，发展成 would。"),
      item("distance effect", "过去形式常带来假设、礼貌、间接。"),
    ]),
    section("2. 最好记的中文理解", "would = 软化的 will。I would go if... 是假设会去；Would you help? 是礼貌请求；When young, he would read for hours 是过去常常。"),
    section("3. would 和 will", "will 更直接、更靠近现实；would 更远、更委婉、更假设。I will help 是我会帮；I would help if I could 是如果可以我会帮。"),
    section("4. 阅读里的真实作用", "would 常标记假设推理或过去习惯。看到 would，要判断是 conditional result、reported future、habit 还是 politeness。"),
    section("5. 一句话记住", null, [
      bilingual("Would is will moved into the past, the imagined, or the polite.", "would 是被移到过去、假想或礼貌语气里的 will。"),
      item("最核心记忆", "would = distanced will。"),
    ]),
    sources("would"),
  ] },
});

patch("go", {
  core_en: "go = to move away, proceed, function, or pass into a state",
  core_cn: "go 的核心是移动和进展：从这里往别处去，或事情继续推进、运转、进入某状态。",
  etymology_en: "From Old English gan, meaning to go, walk, depart, from Proto-Germanic *gan/*gangan; past tense went comes from wend.",
  etymology_cn: "go 来自古英语 gan = 去、走、离开；更早来自日耳曼语 *gan / *gangan。现代过去式 went 不是 go 自己的旧过去式，而是来自 wend 的过去式，被借来补位。",
  memory_cn: "记 go 就想箭头离开当前位置：人走、时间过去、机器运转、计划推进。",
  extension_cn: "go 从空间移动扩展到进行、消失、适合、变成、声音发出和功能运转。",
  example_en: "Meanings go from concrete actions to abstract ideas over time.",
  example_cn: "词义会随着时间从具体动作走向抽象概念。",
  components: [
    { part: "Old English gan", en: "to go, walk, depart", cn: "去、走、离开" },
    { part: "went", en: "borrowed past tense from wend", cn: "来自 wend 的补充过去式" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "go = move/proceed。它从身体离开这里走向那里，扩展到事情如何发展、机器如何运转、状态如何变化。"),
    section("1. 词源拆解", "go 来自 Old English gan。日耳曼语中还有 gangan 这类形式。现代 went 是 suppletion：原本属于 wend 的过去式，后来被 go 借来当过去式。", [
      item("gan", "去、走、离开。"),
      item("gangan", "行走、移动。"),
      item("went", "来自 wend，不是 go 的规则过去式。"),
    ]),
    section("2. 最好记的中文理解", "go 是“离开当前位置并推进”。go home 是回家；go on 是继续；go wrong 是事情走向错误；the machine goes 是机器运转。"),
    section("3. go 和 come", "come 朝说话者或目标点来；go 离开当前点或朝外部目标去。Come here；go there。"),
    section("4. 阅读里的真实作用", "go far beyond、go against、go through、go on 都是高频结构。不要只翻译“去”，要看方向隐喻。"),
    section("5. 一句话记住", null, [
      bilingual("Go is movement away or forward into action, change, or function.", "go 是离开或向前推进到行动、变化或运转中。"),
      item("最核心记忆", "go = move/proceed。"),
    ]),
    sources("go"),
  ] },
});

patch("hear", {
  core_en: "hear = to perceive sound and often receive a message from it",
  core_cn: "hear 的核心不是只“听见声音”，而是声音进入耳朵，并常常带来消息、理解或注意。",
  etymology_en: "From Old English hieran/hyran, to hear, listen, obey, from Proto-Germanic *hauzijan.",
  etymology_cn: "hear 来自古英语 hieran / hyran = 听见、听从、倾听；更早来自日耳曼语 *hauzijan。早期 hear 就可从“听见”引申到“服从”。",
  memory_cn: "记 hear 就想声音抵达耳朵，进一步变成消息或命令。",
  extension_cn: "hear 可表示听见、得知、审理案件、听取意见、听从。",
  example_en: "When you hear the root story, the word becomes easier to recognize.",
  example_cn: "当你听到词根故事时，这个词就更容易认出来。",
  components: [
    { part: "Old English hieran/hyran", en: "to hear, listen, obey", cn: "听见、倾听、听从" },
    { part: "sound-to-message", en: "sound received as information", cn: "声音被接收为信息" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "hear = receive sound/message。它先是感官接收声音，后来扩展为接收消息、意见、证词和命令。"),
    section("1. 词源拆解", "hear 来自 Old English hieran / hyran，意思是 hear、listen、obey。更早是 Proto-Germanic *hauzijan，同源词包括 German hören、Dutch horen。", [
      item("hieran/hyran", "听见、倾听、听从。"),
      item("obey sense", "听见命令后服从，形成“听从”义。"),
      item("cognates", "German hören, Dutch horen。"),
    ]),
    section("2. 最好记的中文理解", "hear 不只是耳朵动作。hear the news 是得知消息；hear a case 是法庭审理案件；hear someone out 是听人把话说完。"),
    section("3. hear 和 listen", "hear 偏声音进入耳朵，可不主动；listen 偏主动注意。I heard a noise 是听见声音；I listened carefully 是认真听。"),
    section("4. 阅读里的真实作用", "hear from / hear of / hearing 这些结构含义不同。hear from someone 是收到消息；hear of something 是听说；a hearing 是听证会。"),
    section("5. 一句话记住", null, [
      bilingual("To hear is to receive sound, news, evidence, or a command.", "hear 是接收声音、消息、证词或命令。"),
      item("最核心记忆", "hear = receive sound as information。"),
    ]),
    sources("hear"),
  ] },
});

patch("give", {
  core_en: "give = to hand, grant, yield, or cause something to pass from one side to another",
  core_cn: "give 的核心是转移：把东西、机会、权利、信息或影响从一方交到另一方。",
  etymology_en: "From Old English giefan/gifan, to give, bestow, deliver, grant, from Proto-Germanic *gebanan.",
  etymology_cn: "give 来自古英语 giefan / gifan = 给予、赠予、交付、授予；更早来自日耳曼语 *gebanan，与德语 geben、荷兰语 geven 同源。",
  memory_cn: "记 give 就想手从自己这边伸到别人那边：物品、信息、许可、压力都可以被交出去。",
  extension_cn: "give 从给东西扩展到提供、造成、让步、塌陷、举行和表达。",
  example_en: "A clear origin story gives the word a shape in memory.",
  example_cn: "清楚的来源故事会给这个词在记忆中一个形状。",
  components: [
    { part: "Old English giefan/gifan", en: "to give, bestow, deliver, grant", cn: "给、赠予、交付、授予" },
    { part: "transfer image", en: "movement from giver to receiver", cn: "从给予者到接受者的转移" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "give = transfer outward。它的底层动作是把某物从自己或源头这一边交到另一边。"),
    section("1. 词源拆解", "give 来自 Old English giefan / gifan，意思是 to give, bestow, deliver, grant。更早来自 Proto-Germanic *gebanan，同源词包括 German geben、Dutch geven。", [
      item("giefan/gifan", "给、赠予、交付。"),
      item("*gebanan", "日耳曼语共同来源：给予。"),
      item("gift", "gift 是同族词，表示给出的东西。"),
    ]),
    section("2. 最好记的中文理解", "give = 交出去。give money 是给钱；give advice 是给建议；give permission 是给予许可；give a speech 是把话语交给听众。"),
    section("3. give 和 take", "give 是从自己这边往外转移；take 是把东西抓到自己这边。一个动作的两端正好相反。"),
    section("4. 抽象引申", "give way 是让路或塌陷，因为原本的抵抗“让出去了”；give rise to 是产生，引出后果；give in 是让步。"),
    section("5. 一句话记住", null, [
      bilingual("To give is to make something pass from one side to another.", "give 是让某物从一方转移到另一方。"),
      item("最核心记忆", "give = transfer outward。"),
    ]),
    sources("give"),
  ] },
});

patch("base", {
  core_en: "base = the bottom, support, foundation, starting point, or underlying principle",
  core_cn: "base 的核心不是只“基础”，而是底部支撑点：东西站在上面，行动从这里出发，理论建在上面。",
  etymology_en: "From Old French bas, from Late Latin basis, from Greek basis, a stepping, step, pedestal, from bainein, to go or step.",
  etymology_cn: "base 来自古法语 bas，并受拉丁 basis / 希腊 basis 影响。希腊 basis 原义是脚步、站立处、底座，来自动词 bainein = 走、踏步。",
  memory_cn: "记 base 就想脚踩的地方：建筑底座、军事基地、理论基础、棒球垒包，都是站立和出发点。",
  extension_cn: "base 从物理底部扩展到根据地、理论基础、化学碱、数据基准和卑劣低下。",
  example_en: "A strong memory base makes later meanings easier to connect.",
  example_cn: "坚实的记忆基础会让后来的词义更容易连接。",
  components: [
    { part: "Greek basis", en: "step, pedestal, foundation", cn: "脚步、底座、基础" },
    { part: "bainein", en: "to go, step", cn: "走、踏步" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "base = what something stands on。它可以是物理底部，也可以是思想、行动、组织的支撑点和出发点。"),
    section("1. 词源拆解", "base 通过 Old French bas / Late Latin basis，最终关联 Greek basis。basis 原义有 step、stand、pedestal、foundation，来自 bainein “to go, step”。", [
      item("bainein", "走、踏步。"),
      item("basis", "站立处、底座、基础。"),
      item("base", "底部、基础、根据地、基准。"),
    ]),
    section("2. 最好记的中文理解", "base 是“脚踩之处”。a base of stone 是石头底座；a military base 是行动根据地；based on evidence 是建立在证据上。"),
    section("3. base 和 foundation", "foundation 更偏建筑或制度的根基；base 更广，可指底部、起点、根据地、数据基准。"),
    section("4. 文化背景：baseball bases", "棒球里的 base 是跑者必须踩到的垒包。这个画面很好记：base 是你站稳、出发、得分必须经过的点。"),
    section("5. 注意另一个 base", "base 也可表示卑劣、低下，这条更多来自 low 的价值隐喻：位置低 -> 品质低。学习时和 foundation 义分开理解。"),
    section("6. 一句话记住", null, [
      bilingual("A base is the place or principle something stands on and starts from.", "base 是事物站立和出发的地方或原则。"),
      item("最核心记忆", "base = standing foundation。"),
    ]),
    sources("base"),
  ] },
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0008: most, read, up, her, only, would, go, hear, give, base");
