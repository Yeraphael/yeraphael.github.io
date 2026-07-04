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

patch("your", {
  core_en: "your = belonging to or connected with the person or people addressed",
  core_cn: "your 的核心不是机械的“你的”，而是把某物、观点、责任或经历连接到说话对象身上：你/你们这一方的。",
  etymology_en: "From Middle English your, from Old English eower, genitive of ge, the second-person plural pronoun; later also used as polite singular.",
  etymology_cn: "your 来自古英语 eower，是第二人称复数 ge 的所有格，原本更接近“你们的”。后来英语用复数形式表示礼貌单数，your 才成为现代“你的/你们的”。",
  memory_cn: "记 your 就想“of you”：你这边的书、你这边的观点、你这边要承担的责任。",
  extension_cn: "your 可表示真正所有、关联、身体部位、身份归属，也可泛指“一个人自己的”，如 mind your language。",
  example_en: "Your answer should show not only meaning, but also the logic behind the word.",
  example_cn: "你的答案不仅应显示意思，还应显示这个词背后的逻辑。",
  components: [
    { part: "Old English eower", en: "of you, your plural", cn: "你们的，第二人称复数所有格" },
    { part: "polite plural", en: "plural form later used for respectful singular", cn: "复数形式后来也用于礼貌单数" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "your = of you。它把一个名词拉回到听话人这一边，表示归属、关联、责任、身份或立场。"),
      section("1. 词源拆解", "your 来自 Middle English your，源头是 Old English eower。eower 是 ge 的属格，ge 是古英语第二人称复数代词。也就是说，your 历史上先是“你们的”，后来才兼任现代单数礼貌用法。", [
        item("Old English ge", "你们，第二人称复数主格。"),
        item("Old English eower", "你们的，of you。"),
        item("you/your system", "中古英语以后，you 系列逐渐取代 thou/thy 系列，成为普通第二人称。"),
      ]),
      section("2. 最好记的中文理解", "your 是一根线，指向听话人。your book 是书归你；your idea 是观点归你；your turn 是轮到你；your fault 是责任落到你这边。"),
      section("3. your 和 thy 的历史", "古英语/早期英语里 thou/thy 偏单数亲近，ye/you/your 偏复数或礼貌。后来 thou/thy 退到诗歌、宗教或方言里，your 成为现代标准“你的/你们的”。"),
      section("4. 真实使用范围", "your 不只表示法律所有权。your hand 是身体部位，your problem 是与你有关的问题，your average student 中 your 甚至接近“普通的、典型的”。"),
      section("5. 阅读里的真实作用", "考试文章若直接出现 your，通常是在对读者说话、做说明或构造例子。要判断它是真指读者，还是泛指任何一个人。"),
      section("6. 一句话记住", null, [
        bilingual("Your draws belonging or responsibility back to the listener.", "your 把归属或责任拉回到听话人。"),
        item("最核心记忆", "your = of you / on your side。"),
      ]),
      sources("your"),
    ],
  },
});

patch("use", {
  core_en: "use = to employ something for a purpose, benefit, habit, or effect",
  core_cn: "use 的核心不是单纯“使用”，而是把某物拿来服务某个目的、利益、习惯或效果。",
  etymology_en: "From Old French user, from Vulgar Latin *usare, from Latin uti, meaning to make use of, profit by, apply, enjoy, or consume.",
  etymology_cn: "use 约 1200 年从古法语 user 进入英语，源头是通俗拉丁 *usare，来自拉丁 uti = 使用、利用、应用、享用、消耗。它后来吸收了古英语 brucan 的一些含义。",
  memory_cn: "记 use 就想工具被拿起来：笔被用来写，证据被用来论证，时间被用来学习。",
  extension_cn: "use 可作动词“使用/利用”，也可作名词“用途/使用权/习惯”；used to 则表示过去习惯。",
  example_en: "A word becomes memorable when you know how people use it in real contexts.",
  example_cn: "当你知道人们在真实语境中怎样使用一个词时，它就会变得好记。",
  components: [
    { part: "Latin uti", en: "to use, profit by, apply, enjoy", cn: "使用、利用、应用、享用" },
    { part: "Old French user", en: "employ, make use of, practice", cn: "使用、利用、实践" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "use = employ for a purpose。它的底层画面是：某个东西不是摆在那里，而是被拿来达成目的。"),
      section("1. 词源拆解", "use 来自 Old French user，经 Vulgar Latin *usare，源头是 Latin uti。uti 的含义包括 make use of, profit by, take advantage of, enjoy, apply, consume。", [
        item("Latin uti", "利用、使用、应用、享用。"),
        item("Old French user", "使用、实践、经常做。"),
        item("English use", "进入英语后表示 employ for a purpose，并扩展到用途、习惯、使用价值。"),
      ]),
      section("2. 最好记的中文理解", "use = 为目的而调用。use a knife 是拿刀来切；use data 是拿数据来证明；use time well 是把时间投入有价值的目标。"),
      section("3. use 和 utilize", "use 是普通词；utilize 更正式，强调把某物作为资源发挥效用。很多时候 utilize 只是更书面的 use，不要误以为必然更高级。"),
      section("4. used to 的特殊性", "used to do 表示过去经常做而现在不一定做。这里 use 已经语法化成习惯标记，不等于“被使用去做”。"),
      section("5. 词族联想", null, [
        item("useful", "有用途的。"),
        item("useless", "没有用途的。"),
        item("usage", "用法、使用习惯。"),
        item("abuse", "滥用，把用途用坏。"),
      ]),
      section("6. 阅读里的真实作用", "考研阅读里 use 常指方法、用途、资源配置。the use of technology 可能是技术使用方式；use evidence to support 表示用证据服务论证。"),
      section("7. 一句话记住", null, [
        bilingual("To use is to put something to work for a purpose.", "use 就是把某物投入某个目的。"),
        item("最核心记忆", "use = employ for purpose。"),
      ]),
      sources("use"),
    ],
  },
});

patch("all", {
  core_en: "all = the whole amount, every member, or complete extent",
  core_cn: "all 的核心不是模糊的“一切”，而是整体无剩余：全部数量、每个成员、完整范围。",
  etymology_en: "From Old English eall, meaning every, entire, the whole quantity, from Proto-Germanic *alnaz; no certain connection outside Germanic.",
  etymology_cn: "all 来自古英语 eall = 每一个、整个、全部数量；更早来自日耳曼语 *alnaz。它在日耳曼语内部同源清楚，但再往外的印欧来源并不确定。",
  memory_cn: "记 all 就想把边界内的东西全部圈起来，一个都不剩。",
  extension_cn: "all 可表示总量、每个成员、程度完全、让步结构和强调。",
  example_en: "All words have histories, but not all histories are equally clear.",
  example_cn: "所有词都有历史，但并非所有历史都同样清楚。",
  components: [
    { part: "Old English eall", en: "all, every, entire", cn: "全部、每个、完整" },
    { part: "Proto-Germanic *alnaz", en: "all", cn: "日耳曼语共同来源：全部" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "all = whole without remainder。它把一个范围完整圈住，表示没有剩下未包括的部分。"),
      section("1. 词源拆解", "all 来自 Old English eall，可作形容词、副词、代词，表示 every、entire、wholly。更早来自 Proto-Germanic *alnaz，同源词包括 German all、Old Norse allr、Gothic alls。", [
        item("Old English eall", "全部、整个、完全。"),
        item("Proto-Germanic *alnaz", "日耳曼语内部稳定的“全部”。"),
        item("uncertain beyond Germanic", "更深层来源不确定，不要强行编拉丁或希腊词根。"),
      ]),
      section("2. 最好记的中文理解", "all = 全部圈住。all students 是所有学生；all day 是一整天；all alone 是完全独自；not at all 是一点也不。"),
      section("3. all 和 every", "all 看整体，every 看整体里的每一个。All students passed 强调整体结果；Every student passed 强调逐个学生都通过。"),
      section("4. all 和 whole", "whole 强调一个完整单体没有破碎；all 强调范围内没有遗漏。the whole cake 是整块蛋糕；all the cake 是蛋糕全部量。"),
      section("5. 高频结构", null, [
        item("after all", "毕竟，回到全部情况后看。"),
        item("above all", "最重要的是。"),
        item("all but", "几乎，除了最后一点之外全都。"),
        item("not all", "并非所有，阅读中常考部分否定。"),
      ]),
      section("6. 阅读里的真实作用", "all、not all、all but、for all 这些结构很容易影响逻辑范围。not all people agree 是部分否定，不是“所有人都不同意”。"),
      section("7. 一句话记住", null, [
        bilingual("All means the complete amount or every member inside a boundary.", "all 表示边界内的完整数量或每个成员。"),
        item("最核心记忆", "all = whole scope, no remainder。"),
      ]),
      sources("all"),
    ],
  },
});

patch("follow", {
  core_en: "follow = to move, come, obey, or understand along the same path after something",
  core_cn: "follow 的核心不是只“跟随”，而是沿着前面的路径走：位置上跟着、规则上遵从、逻辑上理解。",
  etymology_en: "From Old English folgian/fylgian/fylgan, meaning to accompany, move in the same direction, follow after, pursue, obey, or conform.",
  etymology_cn: "follow 来自古英语 folgian / fylgian / fylgan，意思包括陪伴、同向移动、跟在后面、追随、遵守规则。更早来自日耳曼语 *fulgojanan / *fulgāną。",
  memory_cn: "记 follow 就想脚印：前面有路、有规则、有论证，你沿着它走下去。",
  extension_cn: "follow 从身体跟随扩展到遵守规则、理解论证、结果随之发生、关注信息。",
  example_en: "If you follow the root story, the modern meanings become easier to remember.",
  example_cn: "如果你沿着词根故事走，现代含义就更容易记住。",
  components: [
    { part: "Old English folgian", en: "to follow, accompany, pursue, obey", cn: "跟随、陪伴、追随、遵守" },
    { part: "path image", en: "moving after along the same direction", cn: "沿同一方向在后面走" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "follow = go after along a path。这个 path 可以是真实道路，也可以是规则、逻辑、证据链、时间顺序。"),
      section("1. 词源拆解", "follow 来自 Old English folgian / fylgian / fylgan，意思包括 accompany、move in the same direction、pursue、obey、conform。它是日耳曼本族词，和 German folgen、Dutch volgen、Old Norse fylgja 同源。", [
        item("folgian / fylgian", "跟随、陪伴、追随。"),
        item("obey/conform sense", "很早就有遵守规则、服从的含义。"),
        item("not Latin", "不要把 follow 当成外来拉丁词拆。"),
      ]),
      section("2. 最好记的中文理解", "follow 是“沿着前面的东西走”。follow a person 是跟人走；follow a rule 是按规则走；follow an argument 是沿着论证思路走。"),
      section("3. follow 和 chase", "chase 强调追赶、试图抓住；follow 可以只是跟在后面、遵守或理解，不一定有追捕感。"),
      section("4. 抽象引申：理解", "I don't follow you 不是我没有走在你后面，而是“我没能沿着你的思路走下去”。这就是路径隐喻。"),
      section("5. 高频搭配", null, [
        item("follow the rules", "遵守规则。"),
        item("follow from", "由……得出，结果沿逻辑产生。"),
        item("as follows", "如下，后面的内容沿前文列出。"),
        item("follow up", "继续跟进。"),
      ]),
      section("6. 阅读里的真实作用", "follow from / following / as follows 常是逻辑标记。看到 follow，要问：这里跟随的是人、规则、时间顺序，还是推理链？"),
      section("7. 一句话记住", null, [
        bilingual("To follow is to move after something along its path, rule, or logic.", "follow 就是沿着某人的路径、某条规则或某个逻辑继续走。"),
        item("最核心记忆", "follow = go after along the path。"),
      ]),
      sources("follow"),
    ],
  },
});

patch("she", {
  core_en: "she = the female or feminine person being referred to",
  core_cn: "she 的核心是把谈话中的某个女性/阴性对象作为第三人称来指代：不是我，也不是你，而是她。",
  etymology_en: "From Middle English she/sche; its history is complex, replacing or developing from Old English heo/hio under influence from feminine demonstrative forms such as seo.",
  etymology_cn: "she 来自中古英语 she / sche。古英语原本常用 heo / hio 表示“她”，但到中古英语时其发音容易和 he 混淆，现代 she 的形成很可能受阴性指示代词 seo 等形式影响；这条来源复杂，不能简单直线拆词。",
  memory_cn: "记 she 就想英语为了避免 he/heo 混淆，逐渐把“她”换成更清楚的 sh- 开头形式。",
  extension_cn: "she 可指女性，也可指拟人化的船、国家、自然等；现代英语中也涉及性别身份和指代尊重。",
  example_en: "She changed the question by asking what the word was really doing.",
  example_cn: "她通过追问这个词真正发挥什么作用，改变了问题本身。",
  components: [
    { part: "Old English heo/hio", en: "older third-person feminine pronoun", cn: "古英语较早的“她”" },
    { part: "Middle English she/sche", en: "modern-looking form that became standard", cn: "中古英语中逐渐标准化的 she 形式" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "she = female third person。它把一个女性人物放在谈话外部：不是说话人 I，也不是听话人 you，而是被谈到的她。"),
      section("1. 词源拆解", "she 的历史比 he 更绕。古英语中“她”常是 heo / hio。到了 13 世纪左右，这些形式在发音上容易和 he 混在一起，于是 she / sche 这类形式逐渐胜出。很多解释认为它受阴性指示代词 seo / seó 的影响。", [
        item("Old English heo/hio", "古英语“她”。"),
        item("Middle English sche/she", "现代 she 的直接前身。"),
        item("seo influence", "阴性指示代词可能参与了现代形式形成。"),
      ]),
      section("2. 最好记的中文理解", "she 不是可拆的词根词，而是代词系统里为了清楚指代女性第三人称而稳定下来的形式。"),
      section("3. 为什么 she 看起来不像 heo", "语言会为了避免混淆而换形式。heo 和 he 太接近，听起来不够清楚；she 的 sh- 声音更醒目，帮助区分“他”和“她”。"),
      section("4. she 和 her", "she 是主格：she writes；her 是宾格或所有格：I saw her / her book。二者是同一个女性对象在句法中的不同位置。"),
      section("5. 拟人化用法", "传统英语里船、国家、自然有时可用 she 拟人化，如 a ship and her crew。现代正式写作中这种用法减少，但文学和历史材料里仍会见到。"),
      section("6. 阅读里的真实作用", "she 通常回指前文女性人物。若文章里人物多，看到 she 要马上追踪指代，否则观点、动作和责任会混。"),
      section("7. 一句话记住", null, [
        bilingual("She is the clear third-person pronoun for a female or feminine referent.", "she 是清楚指向女性/阴性对象的第三人称代词。"),
        item("最核心记忆", "she = female third person, historically clarified from older forms。"),
      ]),
      sources("she"),
    ],
  },
});

patch("who", {
  core_en: "who = asking for or referring to a person by identity",
  core_cn: "who 的核心不是只译“谁”，而是追问或回指人的身份：是哪一个人、什么人。",
  etymology_en: "From Old English hwa, from Proto-Germanic *hwas, from the Indo-European interrogative/relative pronoun base *kwo-.",
  etymology_cn: "who 来自古英语 hwa，意思是“谁”；更早来自日耳曼语 *hwas，最终属于印欧语疑问/关系代词词基 *kwo-，和 what、when 等是远亲。",
  memory_cn: "记 who 就想“给人贴身份标签”：这个人是谁？做这件事的人是谁？",
  extension_cn: "who 可问人，也可作关系代词回指人；whoever 表示无论谁。",
  example_en: "The question is not only what happened, but who benefited from it.",
  example_cn: "问题不只是发生了什么，还在于谁从中受益。",
  components: [
    { part: "Old English hwa", en: "who", cn: "谁" },
    { part: "PIE *kwo-", en: "interrogative/relative base", cn: "疑问/关系代词词基" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "who = identify a person。它把问题焦点放在人身上：做事者、受益者、责任者、说话者、被指的人。"),
      section("1. 词源拆解", "who 来自 Old English hwa，早期拼写中 h 在前。更早来自 Proto-Germanic *hwas，最终属于 PIE *kwo- 疑问/关系代词家族。", [
        item("Old English hwa", "谁，什么人。"),
        item("Proto-Germanic *hwas", "who。"),
        item("PIE *kwo-", "who/what/when 等疑问词的深层家族。"),
      ]),
      section("2. 最好记的中文理解", "who = person identity。Who said it? 问说话人；the people who stayed 中 who 回指 people 并说明他们做了什么。"),
      section("3. who 和 whom", "who 是主格或现代普通形式；whom 是宾格，正式写作中仍见。Who called you? 是谁打给你；Whom did you call? 是你打给谁。日常英语常用 who 代替 whom。"),
      section("4. who 和 whose", "whose 是所有格，表示“谁的”。Whose idea? 问归属；who had the idea? 问人。"),
      section("5. 阅读里的真实作用", "who 引导定语从句时，常把人物身份和动作绑定。the scientists who challenged the theory 中，who 后面说明这群科学家的关键行为。"),
      section("6. 一句话记住", null, [
        bilingual("Who asks for or points back to a human identity.", "who 追问或回指人的身份。"),
        item("最核心记忆", "who = which person。"),
      ]),
      sources("who"),
    ],
  },
});

patch("each", {
  core_en: "each = every one considered separately",
  core_cn: "each 的核心不是一团“每个”，而是把整体拆开，一个一个单独看。",
  etymology_en: "From Old English aelc, short for a-gelic, literally ever alike, from a ever plus gelic alike; related to like.",
  etymology_cn: "each 来自古英语 ælc，缩自 a-gelic，字面感觉是“永远同样/各个都一样”。a 表示 ever，gelic 表示 alike，与 like 同源。",
  memory_cn: "记 each 就想老师点名：不是全班一团看，而是一个一个看，每个人都算数。",
  extension_cn: "each 强调个体逐一；each other 表示彼此；each and every one 加强“每一个都不漏”。",
  example_en: "Each word needs its own history, because false patterns create false memory.",
  example_cn: "每个词都需要自己的历史，因为错误模式会制造错误记忆。",
  components: [
    { part: "a", en: "ever", cn: "永远、总是" },
    { part: "gelic", en: "alike, like", cn: "相似、一样；与 like 同源" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "each = every one separately。它既有“全部覆盖”，又有“逐个看”的个体感。"),
      section("1. 词源拆解", "each 来自 Old English ælc，Etymonline 解释为 a-gelic 的缩短，a = ever，gelic = alike。共同画面是：每一个都同样被纳入考虑。", [
        item("a", "ever，总是、永远。"),
        item("gelic", "alike，相似；与 like 相关。"),
        item("ælc", "any, all, every, each one。"),
      ]),
      section("2. 最好记的中文理解", "each 是“逐个每一”。Each student has a card 强调每个学生各自都有一张；all students have cards 更像整体陈述。"),
      section("3. each 和 every", "each 更强调个体分开看；every 更强调整体范围内无遗漏。Each of the two hands has five fingers；every student in the class passed。"),
      section("4. each other", "each other 原义就是 each + other：每一个都对另一个。They helped each other 是彼此帮助，动作在双方之间来回。"),
      section("5. 阅读里的真实作用", "each 常和 of 结构出现：each of these factors。它提醒你后面讨论的是几个因素逐个发挥作用，不是一个混合整体。"),
      section("6. 一句话记住", null, [
        bilingual("Each means every one, looked at one by one.", "each 表示每一个，而且是逐个看。"),
        item("最核心记忆", "each = every single one separately。"),
      ]),
      sources("each"),
    ],
  },
});

patch("some", {
  core_en: "some = an unspecified amount, number, person, or thing",
  core_cn: "some 的核心不是固定“一些”，而是不明确但确实存在的数量、对象或程度。",
  etymology_en: "From Old English sum, meaning some, a certain one, a certain quantity, from Proto-Germanic *sumaz.",
  etymology_cn: "some 来自古英语 sum，表示某个、若干、一定数量；更早来自日耳曼语 *sumaz，与德语某些相关形式同源。注意它不是拉丁 sum“总和”。",
  memory_cn: "记 some 就想雾里有东西：数量不清、身份不明，但肯定有一部分存在。",
  extension_cn: "some 可表示一些、某个、相当程度、大约，也可在肯定句中表达不确定数量。",
  example_en: "Some meanings are easy to translate, but others need a story.",
  example_cn: "有些意思容易翻译，但另一些需要故事来理解。",
  components: [
    { part: "Old English sum", en: "some, a certain one, a certain amount", cn: "某个、若干、一定数量" },
    { part: "Proto-Germanic *sumaz", en: "some", cn: "日耳曼语共同来源：某些、若干" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "some = indefinite but real。它不像 any 那样开放，也不像 all 那样完整，而是说“有一部分/有某个，但我不精确指定”。"),
      section("1. 词源拆解", "some 来自 Old English sum，意思包括 a certain one、a certain quantity、some。更早是 Proto-Germanic *sumaz。它和数学名词 sum 来源不同，不能因为拼写相同就混成一条。", [
        item("Old English sum", "某个、若干、一部分。"),
        item("Proto-Germanic *sumaz", "some；不明确但存在的部分。"),
        item("not Latin summa", "数学 sum 来自拉丁 summa，和 some 不是同一条来源。"),
      ]),
      section("2. 最好记的中文理解", "some 是“有，但不精确”。some people 是有些人；some reason 是某种原因；some 50 students 是大约 50 个学生。"),
      section("3. some 和 any", "some 多用于肯定、期待存在；any 多用于否定、疑问或任意选择。I have some questions 是我确实有几个问题；Do you have any questions? 是开放询问有没有。"),
      section("4. 程度义", "some 可表示“相当、颇”：That was some achievement. 不是“一些成就”，而是“相当了不起的成就”。"),
      section("5. 阅读里的真实作用", "some often sets up contrast: some argue..., others claim...。看到 some，要准备找 others / another group / critics 等对照。"),
      section("6. 一句话记住", null, [
        bilingual("Some means an indefinite but real part, amount, or person.", "some 表示不精确但真实存在的一部分、数量或某人某物。"),
        item("最核心记忆", "some = unspecified but present。"),
      ]),
      sources("some"),
    ],
  },
});

patch("other", {
  core_en: "other = the second, different, additional, or alternative one",
  core_cn: "other 的核心不是简单“其他”，而是相对于眼前这个之外的另一个、第二个、不同的一方。",
  etymology_en: "From Old English other/ōther, meaning second, the second of two, additional, different, from Proto-Germanic *anthera-.",
  etymology_cn: "other 来自古英语 ōþer = 第二个、两者中的另一个、额外的、不同的；更早来自日耳曼语 *anthera-，与德语 ander、荷兰语 ander 同源。",
  memory_cn: "记 other 就想面前有 A，转头看 A 之外的 B：另一边、另一个、不同者。",
  extension_cn: "other 从“两者中的第二个”扩展到不同者、额外者、剩余者和他者性。",
  example_en: "One meaning is obvious; the other is hidden in the history of the word.",
  example_cn: "一个意思很明显，另一个则藏在词的历史里。",
  components: [
    { part: "Old English ōþer", en: "second, other, different", cn: "第二个、另一个、不同的" },
    { part: "Proto-Germanic *anthera-", en: "other, second", cn: "另一个、第二个" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "other = not this one, the different/second one。它先从两者中的“另一个”出发，再扩展到所有非当前对象。"),
      section("1. 词源拆解", "other 来自 Old English ōþer，表示 second, the second of two, additional, different。更早是 Proto-Germanic *anthera-，同源词包括 German ander、Dutch ander、Gothic anþar。", [
        item("Old English ōþer", "第二个、另一个、不同的。"),
        item("Proto-Germanic *anthera-", "other/second 的日耳曼共同来源。"),
        item("second-to-different path", "从第二个引申到不同者、额外者。"),
      ]),
      section("2. 最好记的中文理解", "other 是“这个之外”。the other hand 是另一只手；other people 是其他人；other than 表示除了……以外。"),
      section("3. other / another / the other", "another = an other，另一个但不特指；the other = 两者中剩下的那个，特指；other + plural 表示其他一些。"),
      section("4. 他者性", "现代学术里 the Other 可指“他者”，即被主流主体视作不同、外部、异己的人群。这是 other 的抽象社会含义。"),
      section("5. 阅读里的真实作用", "some ... other(s) ... 是常见对照结构。看到 other，要回头确认“当前这个”是谁，才知道“另一个”相对谁而言。"),
      section("6. 一句话记住", null, [
        bilingual("Other points beyond the current one to a second or different one.", "other 从当前对象之外指向另一个或不同者。"),
        item("最核心记忆", "other = the one beyond this one。"),
      ]),
      sources("other"),
    ],
  },
});

patch("if", {
  core_en: "if = given that; on the condition or supposition that",
  core_cn: "if 的核心不是只翻译“如果”，而是先假设给定一个条件，再看后面会怎样。",
  etymology_en: "From Old English gif, meaning if, whether, though, probably from a Germanic conditional particle; the initial g/y sound was later lost.",
  etymology_cn: "if 来自古英语 gif，表示如果、是否、即使。中古英语中写作 gif/yif/if 等，开头的 g/y 音逐渐脱落，形成现代 if。其更深来源不十分确定，通常按日耳曼条件连词处理。",
  memory_cn: "记 if 就想在句子前放一个假设开关：假如这个条件打开，后面的结果才成立。",
  extension_cn: "if 可表示条件、是否、让步、礼貌假设和反事实条件。",
  example_en: "If the root story is wrong, the memory built on it will also be wrong.",
  example_cn: "如果词源故事是错的，建立在它上面的记忆也会错。",
  components: [
    { part: "Old English gif", en: "if, whether, though", cn: "如果、是否、即使" },
    { part: "condition", en: "given that", cn: "假设给定某条件" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "if = suppose this condition。它不直接说事实成立，而是搭一个条件框：在这个条件下，后面的判断才展开。"),
      section("1. 词源拆解", "if 来自 Old English gif，古英语 g 在这里接近 /j/ 音，所以中古英语有 yif、if 等拼写。后来开头音脱落，现代只剩 if。更深来源不够确定，不要把它硬拆成 i + f。", [
        item("Old English gif", "if, whether, though。"),
        item("Middle English yif/if", "开头音弱化、脱落后的过渡形式。"),
        item("conditional particle", "核心功能是建立条件或假设。"),
      ]),
      section("2. 最好记的中文理解", "if 是“假设给定”。If it rains, we stay inside：先给定下雨这个条件，再推出待在室内。"),
      section("3. if 和 whether", "if 可表示“是否”，但 whether 更强调两种选择。I wonder if he knows 接近 I wonder whether he knows；但 whether A or B 更适合明确二选一。"),
      section("4. 反事实 if", "If I were you... 不是事实条件，而是假设一个与现实不同的情况。这里 if 像打开一个平行情境。"),
      section("5. 让步 if", "Even if / if only / if not 等结构会改变语气。even if 是即使；if only 是要是……就好了；if not 是如果不是/即便不。"),
      section("6. 阅读里的真实作用", "if 经常限定作者结论的适用范围。看到 if，要找清楚条件和结果，尤其注意 only if 和 if only 完全不同。"),
      section("7. 一句话记住", null, [
        bilingual("If opens a conditional world: given this, then that.", "if 打开一个条件世界：给定这个，才有那个。"),
        item("最核心记忆", "if = given the condition。"),
      ]),
      sources("if"),
    ],
  },
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0006: your, use, all, follow, she, who, each, some, other, if");
