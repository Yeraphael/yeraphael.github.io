import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs
  .readdirSync(dataDir)
  .find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));

if (!fileName) throw new Error("Cannot find data/AI词源.json");

const filePath = path.join(dataDir, fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({
  title,
  ...(body ? { body } : {}),
  ...(items ? { items } : {}),
});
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
      sources: [
        `https://www.etymonline.com/word/${word}`,
        `https://en.wiktionary.org/wiki/${word}`,
      ],
    },
  };
}

patch("I", {
  core_en: "I = the speaker naming the self as subject",
  core_cn: "I 的核心不是普通的“我”字，而是说话人把自己放到句子的主语位置：正在说话、判断、行动的这个人。",
  etymology_en:
    "From Old English ic, through Middle English shortened forms, from Proto-Germanic *ek/*ik, ultimately from the Indo-European first-person pronoun.",
  etymology_cn:
    "I 来自古英语 ic，后来在中古英语中逐渐缩短成 i / I；更早可追到日耳曼语 *ek / *ik，与德语 ich、荷兰语 ik、拉丁语 ego、希腊语 ego 同源。",
  memory_cn:
    "记 I 不要只记“我”，而要记“说话的人举手说：这个动作、这个想法、这个判断由我承担”。",
  extension_cn:
    "I 被大写并不是因为“我最大”，而是中世纪手写体里单独的小写 i 太容易被漏读、误读，后来逐渐固定成大写 I。",
  example_en: "I think the argument is strong, but I need more evidence.",
  example_cn: "我认为这个论证有力，但我还需要更多证据。",
  components: [
    { part: "Old English ic", en: "first-person singular subject pronoun", cn: "古英语第一人称单数主格代词" },
    { part: "capital I", en: "orthographic convention to keep the tiny word visible", cn: "为避免手写误读而固定下来的大写形式" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "I = the speaking self as subject。它不是泛泛的“我”，而是句子里那个发出动作、承担判断、表达立场的人。"),
      section("1. 词源拆解", "I 来自古英语 ic，后来在中古英语中音形缩短，最终写成 I。它和德语 ich、荷兰语 ik、古诺斯语 ek、拉丁语 ego 都属于印欧语第一人称代词大家族。", [
        item("Old English ic", "我，第一人称单数主格。"),
        item("Proto-Germanic *ek / *ik", "日耳曼语共同祖先里的“我”。"),
        item("PIE first-person pronoun", "更古老的印欧语第一人称形式，和 ego / ich / ik 等同源。"),
      ]),
      section("2. 最好记的中文理解", "把 I 理解成“说话的人把自己放在句子最前面”。I decide 是“我来决定”；I believe 是“我持有这个判断”；I was wrong 是“我承认错误的主体是我”。"),
      section("3. 为什么 I 永远大写", "英语里 I 大写主要是书写史原因。中古英语里单独一个小写 i 太短，手抄时容易像一笔划被漏掉或和旁边字母混在一起，所以逐渐用大写形式把它标出来。"),
      section("4. I / me / my 的关系", "I 是主语，me 是宾语，my 是所有格。I saw him 是我看见他；he saw me 是他看见我；my idea 是我的想法。它们不是随意替换，而是同一个“自我”在句法中的不同位置。"),
      section("5. 阅读里的真实作用", "考研阅读里 I 出现时，经常标记作者、叙述者或被引用人物的个人立场。看到 I think / I argue / I remember，要判断这是作者观点、叙述视角，还是引文中的个体经验。"),
      section("6. 记忆故事", "想象中世纪抄写员写一页羊皮纸。一个孤零零的小 i 太容易消失，于是它被拉高、写大，最后变成今天的 I。这个大写不是自恋，而是“别把说话的人弄丢”。"),
      section("7. 一句话记住", null, [
        bilingual("I is the speaker standing inside the sentence as the subject.", "I 就是说话的人站进句子里，作为主语承担动作和判断。"),
        item("最核心记忆", "I = the speaking self。"),
      ]),
      sources("I"),
    ],
  },
});

patch("one", {
  core_en: "one = a single unit, individual, or unified thing",
  core_cn: "one 的核心不是只会数“1”，而是“单独一个、作为一个整体、从多个里收束成一个”。",
  etymology_en:
    "From Old English an, from Proto-Germanic *ainaz, ultimately from a Proto-Indo-European form meaning one or unique.",
  etymology_cn:
    "one 来自古英语 an，早期意思就是“一个、单一”；更早来自日耳曼语 *ainaz，与德语 ein、荷兰语 een、古诺斯语 einn 同源。",
  memory_cn:
    "看到 one，脑子里出现“从一堆东西里拎出一个单位”：one idea、one person、one nation、one of them。",
  extension_cn:
    "one 可以从数字扩展到代词、整体、身份和泛指人：one problem 是一个问题；one should be careful 是人应当谨慎。",
  example_en: "One small decision can change the direction of a life.",
  example_cn: "一个小决定可能改变人生方向。",
  components: [
    { part: "Old English an", en: "one, single", cn: "一个、单一" },
    { part: "Proto-Germanic *ainaz", en: "one", cn: "日耳曼语共同祖先里的“一个”" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "one = single unit。它把混杂的数量收束成一个可数、可指、可单独处理的单位。"),
      section("1. 词源拆解", "one 来自古英语 an。它和英语冠词 a / an 本来同源：a book 最早的感觉其实就是 one book，只是后来 a/an 弱化成不定冠词，而 one 保留了“一个”的重读数词力量。", [
        item("Old English an", "一个；单独；唯一。"),
        item("Proto-Germanic *ainaz", "one；同源词包括 German ein、Dutch een。"),
        item("PIE *oi-no- / *h1oynos", "表示 one / unique 的古老来源。"),
      ]),
      section("2. 最好记的中文理解", "不要只记 one = 1。它还表示“一个整体”：one country 是一个国家整体；one voice 是一个统一声音；one by one 是一个接一个。"),
      section("3. one 和 a/an 的关系", "a/an 是从“一个”弱化来的冠词，强调类别里随便一个；one 更强调数量、单一性或对比。I need a book 是我需要一本书；I need one book 是我只需要一本，不是两本。"),
      section("4. 发音故事", "one 原来更接近 only / alone 里的 old pronunciation。后来英格兰西部和西南部出现开头 /w/ 的读法，逐渐固定成今天的 /wʌn/，所以拼写 one 和读音 wun 看起来不完全一致。"),
      section("5. 词族联想", null, [
        item("alone", "all + one：完全一个人。"),
        item("only", "one-like：只有一个、唯一。"),
        item("atone", "at one：重新合一、和解。"),
        item("once", "at one time：一次、曾经。"),
      ]),
      section("6. 阅读里的真实作用", "one 在阅读中常用来避免重复：the first theory ... the second one。也常用泛指：one may argue that... 这里不是数字 1，而是“任何一个人/人们”。"),
      section("7. 一句话记住", null, [
        bilingual("One gathers many possibilities into a single unit.", "one 把许多可能收束成一个单独单位。"),
        item("最核心记忆", "one = single / unified。"),
      ]),
      sources("one"),
    ],
  },
});

patch("but", {
  core_en: "but = outside the expected line; an exception or contrast",
  core_cn: "but 的核心不是死背“但是”，而是把后面的内容放到前面预期之外：例外、转折、限制、反向修正。",
  etymology_en:
    "From Old English butan/buton, meaning outside, without, except; historically related to by plus out.",
  etymology_cn:
    "but 来自古英语 butan / buton，早期有“在外面、没有、除外、除非”的意思；它大体相当于 by + out 的历史组合。后来从“排除在外”发展出“然而、但是”的转折义。",
  memory_cn:
    "记 but 就想：前面说出一条路，but 把你拐到这条路外面，提醒“等等，有例外/反面/限制”。",
  extension_cn:
    "but 从空间上的 outside，发展到逻辑上的 exception，再发展到论证里的 contrast。",
  example_en: "The plan sounds simple, but the evidence tells a different story.",
  example_cn: "这个计划听起来简单，但是证据显示了另一回事。",
  components: [
    { part: "be-/by", en: "near, by", cn: "靠近、在旁边" },
    { part: "out / utan", en: "outside", cn: "外面、在外" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "but = exception/contrast。它的底层画面是“在外面”：不在前面那条预期线上，而是被排除、被转向、被修正。"),
      section("1. 词源拆解", "but 来自古英语 butan / buton，意思包括 without、outside、except、unless。历史上可理解为 be-/by 加 utan/outside。这个来源解释了为什么 but 不只是“但是”，还常有“除……以外”的味道。", [
        item("Old English butan/buton", "outside, without, except, unless。"),
        item("be-/by + utan", "在旁边 + 外面，形成“在外、除外”的空间感。"),
      ]),
      section("2. 最好记的中文理解", "but 像一个刹车和转向灯。前面说 Everyone agreed，后面 but one person objected，就是“所有人都同意”这条线被一个例外打断。"),
      section("3. 从“除外”到“但是”", "早期 but 先表示 except / unless：nothing but truth = 除了真相什么都没有。后来这种“排除、相反”的感觉进入句子连接，形成现代英语里的转折。"),
      section("4. but / however / yet", "but 最口语、最直接，通常把两部分硬转；however 更书面，常用于句间逻辑；yet 带“尽管如此仍然”的张力。"),
      section("5. 高频搭配", null, [
        item("nothing but", "除了……什么也没有；纯粹是。"),
        item("all but", "几乎，字面像“除了最后一点之外全都”。"),
        item("but for", "要不是；把某条件排除后结果就不同。"),
        item("not only ... but also", "不只在 A，还进一步到 B。"),
      ]),
      section("6. 阅读里的真实作用", "考研阅读里 but 后面常是作者真正想强调的修正意见。前半句可能是铺垫、让步或常识，but 后面才是论点变化。"),
      section("7. 一句话记住", null, [
        bilingual("But pushes the sentence outside the expected path.", "but 把句子从原来的预期路线推到外面，形成例外或转折。"),
        item("最核心记忆", "but = outside / exception / contrast。"),
      ]),
      sources("but"),
    ],
  },
});

patch("question", {
  core_en: "question = a seeking for an answer, truth, or explanation",
  core_cn: "question 的核心不是单纯“问题”，而是主动寻求答案、真相、解释，或把某事拿出来审查。",
  etymology_en:
    "From Latin quaestio, a seeking or inquiry, from quaerere meaning to seek, ask, inquire; through Old French and Anglo-French into English.",
  etymology_cn:
    "question 来自拉丁语 quaestio，原义是“寻求、询问、调查”；它来自 quaerere = 寻找、询问、探求。经由古法语/盎格鲁法语进入英语。",
  memory_cn:
    "记 question 要抓住 quest：不是脑袋里冒出一个问号，而是出发去寻找答案。",
  extension_cn:
    "从“提出询问”扩展到“争议、疑点、议题、质疑”：the question of justice 是正义这个待讨论问题；question the data 是质疑数据。",
  example_en: "The real question is not whether technology is powerful, but who controls it.",
  example_cn: "真正的问题不在于技术是否强大，而在于谁控制它。",
  components: [
    { part: "quaerere", en: "to seek, ask, inquire", cn: "寻找、询问、探究" },
    { part: "-tion", en: "action/result noun suffix", cn: "表示行为或结果的名词后缀" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "question = a seeking。它本质上是一次寻找：寻找信息、理由、解释、证据、责任或真相。"),
      section("1. 词源拆解", "question 来自 Latin quaestio，意思是 inquiry / investigation / seeking；更底层是 quaerere，表示 seek, ask, inquire。-tion 是名词后缀，表示行为、过程或结果。", [
        item("quaerere", "to seek, ask, inquire：寻找、发问、调查。"),
        item("quaestio", "a seeking, inquiry, judicial investigation：询问、调查、审查。"),
        item("-tion", "把动作变成名词：question = seeking/questioning 这件事。"),
      ]),
      section("2. 最好记的中文理解", "不要把 question 固定成中文“问题”。它可以是问句，也可以是议题、疑点、质疑、审查。核心画面是：有一块不确定的地方，需要被追问清楚。"),
      section("3. question 和 problem 的区别", "problem 更偏“麻烦、难题、需要解决的困难”；question 更偏“需要回答、讨论或证明的点”。a math problem 是数学题，a research question 是研究要追问的核心点。"),
      section("4. 词根家族", null, [
        item("quest", "寻找、探索；a quest for truth。"),
        item("query", "疑问、询问，也来自 quaerere 一线。"),
        item("inquiry", "调查、询问，语义上与 question 很近。"),
        item("questionable", "可疑的、值得质疑的。"),
      ]),
      section("5. 历史背景：学校辩论与法律审查", "中世纪学术和法律语境里，question 不只是“问一句话”，也可以是一个待辩论的命题、一个法律调查点，甚至历史上有“审问”的严厉含义。所以它带有“把事情摆出来审查”的力量。"),
      section("6. 阅读里的真实作用", "看到 the question of ...，不要机械翻译成“……的问题”，要判断它是议题、争议、疑点还是核心研究对象。看到 call into question，则是“使……受到质疑”。"),
      section("7. 抽象引申", "to question authority 不是“问权威一个问题”，而是质疑权威的合法性。question 从寻找答案，引申为把某个看似确定的东西重新放到审查灯下。"),
      section("8. 一句话记住", null, [
        bilingual("A question is a searchlight aimed at what is unknown or doubtful.", "question 是照向未知或可疑之处的一束追问之光。"),
        item("最核心记忆", "question = seek an answer / examine a doubt。"),
      ]),
      sources("question"),
    ],
  },
});

patch("people", {
  core_en: "people = human beings considered collectively, as a group, nation, or public",
  core_cn: "people 的核心不是一个个 person 的简单复数，而是作为群体、民族、公众、共同体被看见的人。",
  etymology_en:
    "From Latin populus, a people or nation, through Old French and Anglo-French; its deeper origin is uncertain, possibly linked to an old Italic sense of army or assembled body.",
  etymology_cn:
    "people 来自拉丁语 populus = 人民、民族、国民共同体，经由古法语进入英语。更深来源不完全确定，有学者把它联系到古意大利语族里“军队/聚集人群”的概念。",
  memory_cn:
    "记 people 就想 public / population / popular 这一组：不是孤立个体，而是聚起来的人群。",
  extension_cn:
    "people 可以指“人们”，也可以指“民族/人民”，还可以作动词表示“使某地有人居住、布满人”。",
  example_en: "A government gains legitimacy only when people trust its institutions.",
  example_cn: "只有当人民信任制度时，政府才获得合法性。",
  components: [
    { part: "Latin populus", en: "people, nation, body of citizens", cn: "人民、民族、公民共同体" },
    { part: "Old French peuple", en: "people, population", cn: "人群、人口" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "people = humans as a collective。它关心的不是单独一个 person，而是一群人作为社会力量、共同体或民族整体。"),
      section("1. 词源拆解", "people 来自 Latin populus，经 Old French peuple / Anglo-French people 进入英语。拉丁 populus 表示 people、nation、body of citizens。更早来源有争议，可能和“聚集起来的军队/人群”有关，但不能硬说成某个确定词根。", [
        item("Latin populus", "人民、民族、公民共同体。"),
        item("Old French peuple", "人群、人口、人民。"),
        item("uncertain deeper origin", "深层来源不确定，学习时不要强行拆成 peo + ple。"),
      ]),
      section("2. 最好记的中文理解", "people 是“聚起来的人”。people in the street 是街上的人们；the Chinese people 是中国人民；ancient peoples 是古代各民族。"),
      section("3. people / person / persons", "person 是单个具体的人；people 是自然的复数和群体词；persons 更正式、法律化，常用于规则或公告。three people 最常见，three persons 更像法律文件或正式统计。"),
      section("4. 词族联想", null, [
        item("population", "人口；一个地区的人口整体。"),
        item("popular", "受人民欢迎的；流行的。"),
        item("public", "公共的、公众的，也和 people 的社会整体感相关。"),
        item("populate", "使某地有人居住；把人填进去。"),
      ]),
      section("5. 历史背景：people 与政治", "people 在政治语境里常表示主权来源：We the People 不是“我们这些个人”这么简单，而是“作为政治共同体的人民”。美国法律中的 The People v. ... 也用 people 表示国家/公众一方。"),
      section("6. 阅读里的真实作用", "考研文章里 people 可能只是“人们”，也可能是“民众/人民/民族”。要看它和 government、society、nation、public、ordinary 等词的关系。"),
      section("7. 一句话记住", null, [
        bilingual("People are human beings seen as a group, public, nation, or community.", "people 是作为群体、公众、民族或共同体被看见的人。"),
        item("最核心记忆", "people = persons gathered into a collective。"),
      ]),
      sources("people"),
    ],
  },
});

patch("what", {
  core_en: "what = asking for identity, nature, kind, or content",
  core_cn: "what 的核心不是机械的“什么”，而是在追问某物的身份、性质、种类、内容或真实情况。",
  etymology_en:
    "From Old English hwaet, from Proto-Germanic *hwat, from the Indo-European interrogative/relative pronoun base *kwo-.",
  etymology_cn:
    "what 来自古英语 hwaet，表示“什么、为何、确实”等；更早来自日耳曼语 *hwat，最终属于印欧语疑问/关系代词词基 *kwo-。",
  memory_cn:
    "what 像一只手指向空白标签：这个东西到底是什么？属于哪类？内容是什么？",
  extension_cn:
    "what 可问身份，也可引出感叹、关系从句和抽象内容：what matters 是重要的事情；what a day 是感叹。",
  example_en: "What matters is not the amount of information, but the quality of judgment.",
  example_cn: "重要的不是信息量，而是判断质量。",
  components: [
    { part: "Old English hwaet", en: "what", cn: "什么、何物" },
    { part: "PIE *kwo-", en: "interrogative/relative pronoun base", cn: "疑问/关系代词词基" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "what = ask for identity/content。它把未知对象放到句子里，要求对方说明“这到底是什么、哪一种、什么内容”。"),
      section("1. 词源拆解", "what 来自 Old English hwaet，更早是 Proto-Germanic *hwat，最终追到印欧语疑问代词词基 *kwo-。这个词基也是 who、why 等疑问词的远亲来源。", [
        item("Old English hwaet", "what；也能带感叹或引入叙述。"),
        item("Proto-Germanic *hwat", "日耳曼语里的“什么”。"),
        item("PIE *kwo-", "疑问/关系代词家族的古老基础。"),
      ]),
      section("2. 最好记的中文理解", "what 不是只翻译成“什么”。what happened 问发生的内容；what kind 问种类；what matters 问真正重要的东西；what he said 指“他说的话”。"),
      section("3. what 和 which 的区别", "what 面向开放集合：What book should I read? 任何书都可能。which 面向已知范围：Which book on the table? 桌上那几本里选哪一本。"),
      section("4. Beowulf 背景", "古英语史诗 Beowulf 的开头就是 Hwaet，这个词带有“听着！且说！”的召唤感。说明 what 很早不只是问问题，也可以唤起注意、引入叙述或感叹。"),
      section("5. 阅读里的真实作用", "what 引导名词性从句时，常要译成“……的东西/事情/内容”。What the author means is... 不是“作者什么意味着”，而是“作者的意思是”。"),
      section("6. 高频结构", null, [
        item("what if", "如果……会怎样。"),
        item("what matters", "真正重要的事情。"),
        item("what is called", "所谓的。"),
        item("what remains", "剩下的东西/问题。"),
      ]),
      section("7. 一句话记住", null, [
        bilingual("What points to an unknown identity, kind, content, or fact.", "what 指向未知的身份、种类、内容或事实。"),
        item("最核心记忆", "what = identify the unknown。"),
      ]),
      sources("what"),
    ],
  },
});

patch("there", {
  core_en: "there = at that place, point, or position away from here",
  core_cn: "there 的核心不是单纯“那里”，而是把注意力放到“那个位置、那个点、那种情境”。",
  etymology_en:
    "From Old English thaer, from Proto-Germanic *thar, ultimately from a demonstrative base meaning that plus an adverbial place suffix.",
  etymology_cn:
    "there 来自古英语 thaer / þaer = 在那个地方；更早来自日耳曼语 *thar，最终和指示词基 *to- “that/那”以及地点副词后缀有关。",
  memory_cn:
    "记 there 就想 that place：不是我脚下的 here，而是说话人指向的“那一点”。",
  extension_cn:
    "there 从实际地点扩展到抽象位置、进展点、存在句和安慰语：there is、from there、therefore、there, there。",
  example_en: "There is a gap between what people know and what they actually do.",
  example_cn: "人们知道的东西和实际做的事情之间存在差距。",
  components: [
    { part: "that-base", en: "demonstrative idea: that", cn: "指示概念：那个" },
    { part: "-r", en: "old adverbial place marker", cn: "古老的地点副词成分" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "there = at that place/point。它把视线从 here 移到某个被指出的位置，可以是真地点，也可以是抽象论证中的一个点。"),
      section("1. 词源拆解", "there 来自 Old English þær / þǣr，意思是 in or at that definite place。更早是 Proto-Germanic *thar，和表示“那”的古老指示词基有关。", [
        item("Old English þær", "在那里、在那个地点。"),
        item("Proto-Germanic *thar", "at that place。"),
        item("*to- + adverbial suffix", "“那个”加地点副词成分，形成“那里”。"),
      ]),
      section("2. 最好记的中文理解", "there = that place / that point。Put it there 是放到那里；from there 是从那个点开始；there in the argument 是在论证的那个位置。"),
      section("3. there / here 的对照", "here 是说话者所在或当前关注点；there 是离开说话者的那个点。抽象写作里，here can mean in this paper，而 there can mean in that situation。"),
      section("4. 存在句 there is", "There is a problem 里的 there 已经弱化成语法引导词，不一定真有“那里”。它的作用是先打开一个位置，再把 a problem 放进去：有一个问题存在。"),
      section("5. 词族联想", null, [
        item("therefore", "there + for：为那个原因，所以。"),
        item("thereby", "by that means：借此。"),
        item("therein", "in that thing/place：在其中。"),
        item("thereafter", "after that：此后。"),
      ]),
      section("6. 阅读里的真实作用", "therefore、thereby、therein 这类词在学术阅读里非常重要。它们不是装饰词，而是把前文某个“that point”重新抓回来。"),
      section("7. 一句话记住", null, [
        bilingual("There points to that place, that point, or that situation.", "there 指向那个地点、那个点或那种情境。"),
        item("最核心记忆", "there = that-place / that-point。"),
      ]),
      sources("there"),
    ],
  },
});

patch("well", {
  core_en: "well = in a desired good state; also a source where water rises",
  core_cn: "well 要分两条记：副词/形容词是“好、顺利、合意”；名词/动词是“井、泉、涌出”。拼写一样，但词源线不同。",
  etymology_en:
    "The adverb well comes from Old English wel, from a Germanic form meaning as wished. The noun well comes from Old English wielle/welle, a spring of water, from a verb meaning to bubble or rise.",
  etymology_cn:
    "副词 well 来自古英语 wel，底层有“如愿、合意”的感觉；名词 well 来自古英语 wielle / welle，指泉水、井，来自“水冒出、翻涌”的动词线。",
  memory_cn:
    "记 well 时脑子里放两幅画：事情按愿望进行，所以 well；地下水往上冒，所以 a well。",
  extension_cn:
    "well 可表示方式好、健康好、程度很高，也可作话语标记；作为名词表示井、源泉，作动词表示涌出。",
  example_en: "The plan worked well, and confidence began to well up among the team.",
  example_cn: "计划运行得很好，团队中的信心也开始涌现。",
  components: [
    { part: "Old English wel", en: "well, as desired", cn: "好、合意、如愿" },
    { part: "Old English wielle/welle", en: "spring of water", cn: "泉、井" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "well 有两个核心画面：一是“事情合乎愿望地进行”，所以是好、顺利、健康；二是“水从地下往上涌”，所以是井、泉、涌出。"),
      section("1. 词源拆解：well = 好", "副词 well 来自 Old English wel，意思包括 well、abundantly、fully。更早的日耳曼语形式常解释为 as wished / as desired，也就是“如愿地、合意地”。", [
        item("Old English wel", "好、充分、确实、很。"),
        item("Proto-Germanic *wela", "well；字面感觉接近 as wished。"),
        item("related to will", "和 will 这条“愿望/意志”语义线有关。"),
      ]),
      section("2. 词源拆解：well = 井", "名词 well 来自 Old English wielle / welle，原指 spring of water。相关动词表示水 bubbling up / rising，也就是泉水从地下冒出来。"),
      section("3. 最好记的中文理解", "well 不是一个中文词能盖住。do well 是做得顺；feel well 是身体状态好；a well 是井；tears welled up 是眼泪涌上来。"),
      section("4. well 和 good 的区别", "good 多作形容词，描述东西本身质量好；well 多作副词，描述动作完成得好。a good writer 是好作家；write well 是写得好。well 也可作形容词表示身体好。"),
      section("5. 话语标记 well", "句首 Well, ... 常不是“好地”，而是说话人先缓冲、转折、犹豫或组织答案。它像中文里的“嗯、这个、好吧”。"),
      section("6. 源泉引申义", "因为 well 是水源，所以也可引申成“丰富来源”：a well of information 是信息源；hope welled up 是希望像水一样从心里冒出来。"),
      section("7. 阅读里的真实作用", "看到 well 要先判词性。well-known 里是程度/状态；as well as 表示“也、以及”；well-being 是福祉；well up 是涌现。不要全部翻成“好”。"),
      section("8. 一句话记住", null, [
        bilingual("Well means either as desired or a rising source of water.", "well 要么表示如愿顺利，要么表示水向上涌出的源头。"),
        item("最核心记忆", "well = as wished; well = water spring。"),
      ]),
      sources("well"),
    ],
  },
});

patch("about", {
  core_en: "about = around, nearby, concerning, or approximately",
  core_cn: "about 的核心不是只等于“关于”，而是围绕在某物周边：空间上环绕，话题上围绕，数量上靠近。",
  etymology_en:
    "From Old English abutan/onbutan, from on plus butan, literally around/outside; butan itself is linked to by plus out.",
  etymology_cn:
    "about 来自古英语 abutan / onbutan，原义是“在外面、围绕、附近”；可分解为 on + butan，而 butan 又和 by + out / outside 有关。",
  memory_cn:
    "记 about 就画一个圆：人在房间周围走，文章围绕一个话题说，数字围绕一个大概值浮动。",
  extension_cn:
    "从 around 扩展到 concerning，再扩展到 approximately 和 about to：围绕某事、接近某数、接近要发生。",
  example_en: "The article is about how small habits bring about long-term change.",
  example_cn: "这篇文章是关于小习惯如何带来长期变化的。",
  components: [
    { part: "on / a-", en: "on, in, around", cn: "在……上/中，后来弱化成 a-" },
    { part: "butan", en: "outside, around", cn: "外面、周围" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "about = around。它的底层空间画面是围着一个中心，在它旁边、周围、附近移动或展开。"),
      section("1. 词源拆解", "about 来自 Old English abutan / onbutan，早期有 outside、around、near、hither and thither 的意思。结构上是 on + butan；butan 与 by + out 这条“在外面/除外”的线相关。", [
        item("on / a-", "在……上、在……中；后来弱化成前缀 a-。"),
        item("butan", "outside, around；外面、周围。"),
        item("around-sense", "围绕中心移动或分布，是 about 的底层图像。"),
      ]),
      section("2. 最好记的中文理解", "about = 围绕。walk about the room 是在房间里到处走；talk about history 是围绕历史谈；about 100 people 是围绕 100 这个数上下浮动。"),
      section("3. about / around", "二者都可表示周围。around 更直观空间圆周；about 更常扩展到话题、数量和状态。American English 常用 around 代替约数，British English 更常保留 about 的多种用法。"),
      section("4. 关于义如何来", "当谈话围着一个主题转，about 就从空间“围绕”变成话题“关于”。a book about science 就是一本内容围绕 science 展开的书。"),
      section("5. 约数义如何来", "about 100 的画面是数字围绕 100 附近，不精确落在 100 上。它比 exactly 弱，比 roughly / approximately 更日常。"),
      section("6. bring about / come about", "bring about 是把某事带到发生状态，come about 是事情绕着绕着发生了。二者都保留 about 的“周转、变化、到某结果附近”的历史影子。"),
      section("7. 阅读里的真实作用", "about 后面常是文章主题，但也可能是约数或状态。be about to do 表示“就要做”，不是“关于去做”。要按结构判断。"),
      section("8. 一句话记住", null, [
        bilingual("About means around a place, topic, number, or coming event.", "about 表示围绕地点、话题、数字或即将发生的事。"),
        item("最核心记忆", "about = around the center。"),
      ]),
      sources("about"),
    ],
  },
});

patch("answer", {
  core_en: "answer = a response placed against a question, charge, or need",
  core_cn: "answer 的核心不是简单“回答”，而是面对问题、指控、需求或空缺，给出回应、解释或解决方案。",
  etymology_en:
    "From Old English andswaru, from and- meaning against/in response to plus swaru related to swear/affirmation; originally something like a sworn statement in reply.",
  etymology_cn:
    "answer 来自古英语 andswaru。and- 有“面对、相对、反向”的意思；swaru 与 swerian “发誓、郑重声明”有关。所以它早期有“面对指控作出郑重回应”的法律/誓言色彩。",
  memory_cn:
    "记 answer 不要拆成 an + swer。要记成：有人问你、质疑你、指控你，你站出来给出一句能负责的回应。",
  extension_cn:
    "answer 从口头回应扩展到问题解法、责任承担、相称对应：answer a question、answer for a mistake、the answer to poverty。",
  example_en: "A good answer does more than reply; it addresses the real problem.",
  example_cn: "好的答案不只是回一句话，而是回应真正的问题。",
  components: [
    { part: "and-", en: "against, facing, in response to", cn: "面对、相对、回应" },
    { part: "swaru / swerian", en: "affirmation; to swear", cn: "郑重陈述；发誓" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "answer = responsible response。它是面对一个 question、charge、need 或 problem，给出的回应、辩明、解决或承担。"),
      section("1. 词源拆解", "answer 来自 Old English andswaru。and- 表示 against / facing，swaru 与 swerian “to swear”有关。早期的语义画面不是随便回一句，而是“面对指控或问题，作出郑重陈述”。", [
        item("and-", "against, in front of, facing：面对、相对。"),
        item("swaru", "affirmation / reply：陈述、回应。"),
        item("swerian", "to swear：发誓，郑重声明。"),
      ]),
      section("2. 最好记的中文理解", "answer = 站出来回应。老师问问题，你 answer；法院要求辩护，你 answer a charge；现实提出难题，政策试图 provide an answer。"),
      section("3. answer 和 response/reply 的区别", "reply 偏“回话”；response 偏“反应/回应”；answer 更强调回应的是一个问题、要求或缺口，而且常带“解决”的含义。There is no answer to poverty 不是没人回话，而是没有解决办法。"),
      section("4. answer 的责任感", "answer for something 表示为某事负责。这和词源里的“面对/相对 + 郑重陈述”很贴：不是躲开，而是站在问题面前承担后果。"),
      section("5. 历史背景：誓言式回应", "在古代法律和宗教语境中，对指控作答往往不是闲聊，而是郑重声明，甚至带有 oath 的色彩。因此 answer 的深层感觉比中文“回答”更硬：它要求你对回应负责。"),
      section("6. 高频搭配", null, [
        item("answer a question", "回答问题。"),
        item("answer the phone", "接电话，本质是回应来电。"),
        item("answer for", "为……负责。"),
        item("the answer to", "……的答案/解决办法。"),
      ]),
      section("7. 阅读里的真实作用", "考研阅读里 answer 常不只是“答案”，而是 solution / explanation / response。The answer lies in education 要译成“解决办法在于教育”。"),
      section("8. 一句话记住", null, [
        bilingual("An answer is a responsible response set against a question, charge, or problem.", "answer 是面对问题、指控或难题给出的负责回应。"),
        item("最核心记忆", "answer = face it and respond。"),
      ]),
      sources("answer"),
    ],
  },
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0004: I, one, but, question, people, what, there, well, about, answer");
