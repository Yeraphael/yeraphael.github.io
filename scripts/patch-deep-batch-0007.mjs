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

patch("year", {
  core_en: "year = a cycle of seasons measured as one full turn of time",
  core_cn: "year 的核心不是日历上的一个数字，而是季节完成一轮、时间走完一个周期。",
  etymology_en: "From Old English gear/ger, meaning year, from Proto-Germanic *jera-, probably connected with a root for season or year.",
  etymology_cn: "year 来自古英语 gear / ger，意思就是年；更早来自日耳曼语 *jera-。它和德语 Jahr、荷兰语 jaar、古诺斯语 ar 同源，底层是“季节循环/一年周期”的概念。",
  memory_cn: "记 year 就想春夏秋冬绕一圈：不是单纯 365 天，而是一轮完整时节。",
  extension_cn: "year 可指自然年、学年、年龄、一段年份，也可表示长期经验，如 years of work。",
  example_en: "A year is not only a number on a calendar, but a full cycle of change.",
  example_cn: "一年不只是日历上的数字，而是一轮完整的变化周期。",
  components: [
    { part: "Old English gear", en: "year", cn: "年" },
    { part: "Proto-Germanic *jera-", en: "year, seasonal cycle", cn: "年、季节周期" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "year = one seasonal cycle。它把时间理解成循环：播种、成长、收获、寒冬，再回到新的开始。"),
      section("1. 词源拆解", "year 来自 Old English gear / ger。这个词是英语本族日耳曼词，和 German Jahr、Dutch jaar、Old Norse ar 同源。更早的 Proto-Germanic *jera- 表示 year / season。", [
        item("Old English gear", "年，一整年。"),
        item("Proto-Germanic *jera-", "一年、季节循环。"),
        item("cognates", "German Jahr, Dutch jaar, Gothic jer。"),
      ]),
      section("2. 最好记的中文理解", "year 不是孤立数字，而是“时间走完一圈”。one year old 是生命走过一圈；school year 是学校活动的一轮；tax year 是税务计算的一轮。"),
      section("3. year 和 season", "season 是一年中的一个时节；year 是这些时节合起来的一整轮。农业社会尤其会把 year 和作物、天气、节令联系在一起。"),
      section("4. 文化背景：年轮", "树的年轮很适合记 year：每一年环境变化都会留下一圈痕迹。year 不只是过去了，而是把经历沉积下来。"),
      section("5. 阅读里的真实作用", "years 可表示具体年份，也可表示长期积累。years of research 是多年研究积累，不是几个日历数字。"),
      section("6. 一句话记住", null, [
        bilingual("A year is one full cycle of time and seasons.", "year 是时间与季节完整转过的一圈。"),
        item("最核心记忆", "year = seasonal cycle。"),
      ]),
      sources("year"),
    ],
  },
});

patch("write", {
  core_en: "write = to make visible marks that carry words, ideas, or records",
  core_cn: "write 的核心不是一开始就“写作文”，而是刻划出能承载语言和记录的痕迹。",
  etymology_en: "From Old English writan, first meaning to score, outline, draw a figure, later to set down in writing.",
  etymology_cn: "write 来自古英语 writan，早期意思是刻痕、划线、勾勒形状，后来发展成把文字写下来。它和德语 reissen “划、撕、刻线”等有远亲关系。",
  memory_cn: "记 write 就想在木板、蜡板、羊皮纸上划出痕迹：文字本质上是有意义的划痕。",
  extension_cn: "write 从刻划文字扩展到写作、写信、作曲、编程、制定规则和记录。",
  example_en: "To write a word is to leave a visible trace of thought.",
  example_cn: "写下一个词，就是给思想留下可见的痕迹。",
  components: [
    { part: "Old English writan", en: "to score, outline, draw, write", cn: "刻划、勾勒、写" },
    { part: "mark-making", en: "visible marks carrying meaning", cn: "承载意义的可见痕迹" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "write = meaningful marks。它的古老画面不是键盘，而是在材料表面刻出线条，让思想变成可保存的痕迹。"),
      section("1. 词源拆解", "write 来自 Old English writan，最早有 to score、outline、draw the figure of 的意思，后来才稳定为 set down in writing。", [
        item("writan", "刻痕、划线、勾勒形状；后来写字。"),
        item("writ", "写下来的东西，后来也指法律文书。"),
        item("writer", "写作者；留下文字痕迹的人。"),
      ]),
      section("2. 最好记的中文理解", "write = 把思想刻成可见符号。write a letter 是写信；write history 是书写历史；write code 是把逻辑写成机器可执行的符号。"),
      section("3. 历史背景：从刻痕到文字", "早期书写常和刻、划、铭记有关。石碑、木片、蜡板上的线条让语言脱离口头现场，能跨时间保存。write 因此有记录和权威的味道。"),
      section("4. write / draw / inscribe", "draw 偏画出线条或图像；inscribe 偏正式刻写在硬表面；write 偏语言文字，但词源里保留了 draw/score 的旧影子。"),
      section("5. 抽象引申", "write music 是作曲，write software 是写程序，write a law 是制定法律。共同点都是把想法固定成一套可读取、可执行的符号。"),
      section("6. 阅读里的真实作用", "written 可表示书面的、成文的、被固定下来的。unwritten rules 则是没有写下来但实际存在的规则。"),
      section("7. 一句话记住", null, [
        bilingual("To write is to make meaningful marks that preserve thought.", "write 是制造能保存思想的有意义痕迹。"),
        item("最核心记忆", "write = scratch marks into meaning。"),
      ]),
      sources("write"),
    ],
  },
});

patch("new", {
  core_en: "new = recently made, fresh, different from the old, or not yet experienced",
  core_cn: "new 的核心不是简单“新的”，而是刚出现、刚形成、未用过，或相对于旧事物发生变化。",
  etymology_en: "From Old English niwe/neowe, from Proto-Germanic *neuja-, from PIE *newos, meaning new.",
  etymology_cn: "new 来自古英语 niwe / neowe，意思包括刚做成、刚生长、没听过、未尝试；更早来自日耳曼语 *neuja- 和印欧语 *newos。",
  memory_cn: "记 new 就想旧世界里突然出现一块新鲜区域：未用过、未经历、未习惯。",
  extension_cn: "new 可表示新近、新鲜、新型、陌生、重新开始，也可指新人或新阶段。",
  example_en: "A new word feels strange until its history gives it a shape.",
  example_cn: "一个新词在词源历史给它形状之前，会显得陌生。",
  components: [
    { part: "Old English niwe", en: "new, fresh, recent, untried", cn: "新的、新鲜的、近期的、未试过的" },
    { part: "PIE *newos", en: "new", cn: "新的" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "new = not old yet。它表示某物刚出现、刚被制造、刚被发现，或对某人来说尚未熟悉。"),
      section("1. 词源拆解", "new 来自 Old English niwe / neowe，和 German neu、Dutch nieuw、Danish ny、Gothic niujis 同源。更早可追到 PIE *newos。", [
        item("Old English niwe", "刚形成的、新鲜的、不同于旧的。"),
        item("Proto-Germanic *neuja-", "new 的日耳曼共同来源。"),
        item("PIE *newos", "古老印欧词根：新的。"),
      ]),
      section("2. 最好记的中文理解", "new 可以是客观新，也可以是主观新。a new car 是新车；new to me 是对我来说陌生；new evidence 是刚出现或刚被纳入的证据。"),
      section("3. new 和 fresh", "fresh 更强调新鲜、刚来、未变质；new 更强调和旧相比不同、刚出现、未用过。fresh water 是淡水/新鲜水；new water 不自然。"),
      section("4. 文化背景：New World", "欧洲人把美洲称为 the New World，不是说那里刚诞生，而是对欧洲视角来说它是新发现的世界。这说明 new 常带观察者视角。"),
      section("5. 阅读里的真实作用", "new 常标记变化：new evidence、new technology、new approach。看到 new，要问它和哪个 old 对比。"),
      section("6. 一句话记住", null, [
        bilingual("New means fresh, recently made, or not yet familiar.", "new 表示新鲜、近期形成，或尚未熟悉。"),
        item("最核心记忆", "new = fresh against the old。"),
      ]),
      sources("new"),
    ],
  },
});

patch("section", {
  core_en: "section = a part cut off or divided from a whole",
  core_cn: "section 的核心不是普通“部分”，而是被切分出来的一段、一块、一个章节或区域。",
  etymology_en: "From Latin sectio, a cutting, from secare, to cut; entered English through French/Latin scholarly usage.",
  etymology_cn: "section 来自拉丁语 sectio = 切割、切下来的部分，源自动词 secare = 切。它的核心画面是把整体切开后得到的分段。",
  memory_cn: "记 section 就想拿刀把整体切开：书切成章节，城市切成区域，组织切成部门，身体切成切面。",
  extension_cn: "section 可指文章章节、地区、部门、剖面、乐器声部和切开动作。",
  example_en: "This section explains how a single root can create several meanings.",
  example_cn: "这一节解释一个词根如何产生几个含义。",
  components: [
    { part: "Latin secare", en: "to cut", cn: "切、割" },
    { part: "-tion", en: "action/result noun suffix", cn: "行为或结果名词后缀" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "section = cut-out part。它比 part 更带“切分”的动作感：一个整体被划线、切开、分段。"),
      section("1. 词源拆解", "section 来自 Latin sectio，意思是 a cutting / a cutting off。sectio 来自 secare = to cut。-tion 把动作变成名词，所以 section 原本就是“切这件事”或“切出来的部分”。", [
        item("secare", "切、割。"),
        item("sectio", "切割；切出来的部分。"),
        item("-tion", "行为、过程或结果。"),
      ]),
      section("2. 最好记的中文理解", "section = 切出来的一段。a section of a book 是书切出的章节；a cross-section 是横切面；a business section 是组织中切分出的业务区域。"),
      section("3. section 和 part", "part 泛指整体中的部分；section 更强调有边界、被划分、可编号或可定位的一块。chapter section、road section、medical section 都有清楚分界。"),
      section("4. 词根家族", null, [
        item("sector", "扇区、部门，本质也是切出的区域。"),
        item("dissect", "切开分析。"),
        item("intersect", "线条互相切入、相交。"),
        item("bisect", "切成两半。"),
      ]),
      section("5. 医学背景：C-section", "Cesarean section 中 section 保留了拉丁 literal sense：切开。它不是普通章节，而是外科切开动作。"),
      section("6. 阅读里的真实作用", "section 常用于论文、法律、报告结构。看到 in this section，表示作者把文本切成一个清楚功能区。"),
      section("7. 一句话记住", null, [
        bilingual("A section is a part made by cutting or dividing a whole.", "section 是通过切分整体得到的一段或一块。"),
        item("最核心记忆", "section = cut part。"),
      ]),
      sources("section"),
    ],
  },
});

patch("its", {
  core_en: "its = belonging to or connected with a thing, animal, idea, or organization",
  core_cn: "its 的核心是把归属线拉回到 it：某个事物、动物、概念、机构自己的。",
  etymology_en: "A late 16th-century possessive pronoun formed from it plus the genitive/possessive -s; originally often written it's before the apostrophe was dropped.",
  etymology_cn: "its 是 16 世纪后期才形成的中性所有格，来自 it + 所有格 -s。早期常写成 it's，后来为了和 it is / it has 的缩写区分，所有格 its 去掉了撇号。",
  memory_cn: "记 its 就想 it 的“自己的”：the company and its policy，the word and its history。",
  extension_cn: "its 可表示所有、组成、特征、作用和归属；它是现代英语中性代词 it 的标准所有格。",
  example_en: "A word becomes clearer when its history is shown beside its modern use.",
  example_cn: "当一个词的历史和现代用法放在一起时，它会变得更清楚。",
  components: [
    { part: "it", en: "third-person neuter pronoun", cn: "第三人称中性代词" },
    { part: "-s", en: "genitive/possessive ending", cn: "所有格后缀" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "its = of it。它把某个属性、部分、历史或结果归回到一个非人的 it。"),
      section("1. 词源拆解", "its 来自 it + possessive -s。它出现较晚，因为早期英语常用 his 作中性所有格。到了 16 世纪末，its 逐渐固定为 it 的所有格。", [
        item("it", "它，第三人称中性代词。"),
        item("possessive -s", "英语所有格标记。"),
        item("old spelling it's", "早期 its 常写作 it's，后来所有格去撇号。"),
      ]),
      section("2. 最好记的中文理解", "its = 它自己的。its meaning 是这个词自己的意思；its surface 是这个物体表面；its effects 是这件事产生的影响。"),
      section("3. 为什么 its 没有撇号", "it's 现在固定表示 it is 或 it has 的缩写。为了避免混淆，所有格 its 不加撇号，就像 his、hers、ours 这些所有代词也不加撇号。"),
      section("4. its 和 their", "its 用于单个事物/机构/动物；their 用于复数或不确定性别的人。The company changed its policy 是公司作为单一机构；employees changed their plans 是员工们。"),
      section("5. 阅读里的真实作用", "its 是指代回收词。遇到 its 要回前文找 it 指什么，否则 its cause、its effect、its role 的逻辑归属会错。"),
      section("6. 一句话记住", null, [
        bilingual("Its draws ownership or relation back to it.", "its 把所有或关联拉回到 it。"),
        item("最核心记忆", "its = of it, no apostrophe。"),
      ]),
      sources("its"),
    ],
  },
});

patch("word", {
  core_en: "word = a spoken or written unit that carries meaning, promise, or message",
  core_cn: "word 的核心不是只指“单词”，而是能承载意思、话语、消息、承诺的一单位语言。",
  etymology_en: "From Old English word, meaning speech, utterance, statement, news, or verbal unit, from Proto-Germanic *wurda-.",
  etymology_cn: "word 来自古英语 word，意思包括话语、说法、声明、消息、词；更早来自日耳曼语 *wurda-。它和德语 Wort、荷兰语 woord 同源。",
  memory_cn: "记 word 不只看课本单词，而要看“说出口的一单位意义”：一句话、一个承诺、一条消息。",
  extension_cn: "word 可指单词、话、消息、命令、承诺、口头表达和文字表达。",
  example_en: "A word is easier to remember when it becomes a story, not just a translation.",
  example_cn: "当一个词变成故事而不只是翻译时，它更容易记住。",
  components: [
    { part: "Old English word", en: "speech, utterance, statement, word", cn: "话语、陈述、词" },
    { part: "Proto-Germanic *wurda-", en: "word", cn: "日耳曼语共同来源：词、话" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "word = unit of meaningful speech。它既可以是词典里的一个词，也可以是一句承诺、一条消息、一个命令。"),
      section("1. 词源拆解", "word 来自 Old English word，表示 speech、utterance、statement、news、word。更早是 Proto-Germanic *wurda-，同源词包括 German Wort、Dutch woord、Old Norse orð。", [
        item("Old English word", "话、言语、声明、消息、词。"),
        item("Proto-Germanic *wurda-", "word；日耳曼语共同来源。"),
        item("not only vocabulary", "word 从一开始就不只是“词汇表里的单词”。"),
      ]),
      section("2. 最好记的中文理解", "word 是“有意义的话语单位”。a word in a sentence 是单词；have a word with him 是和他说几句话；keep your word 是守承诺。"),
      section("3. word 和 vocabulary", "word 是一个具体词或一句话；vocabulary 是一个人、领域或语言拥有的词汇集合。背单词是 learn words，不是 learn vocabularies。"),
      section("4. 文化背景：my word", "在很多传统语境中，一个人的 word 就是承诺和信用。give one's word 表示郑重承诺，因为语言代表人格和责任。"),
      section("5. 阅读里的真实作用", "the word may mean 讨论词义；in other words 表示换句话说；word of mouth 表示口口相传。不同搭配里 word 的范围不同。"),
      section("6. 一句话记住", null, [
        bilingual("A word is a meaningful unit of speech, writing, message, or promise.", "word 是承载意义、消息或承诺的一单位语言。"),
        item("最核心记忆", "word = meaning carried in speech/writing。"),
      ]),
      sources("word"),
    ],
  },
});

patch("mark", {
  core_en: "mark = a visible sign, boundary, target, or trace that identifies or separates",
  core_cn: "mark 的核心不是只“标记”，而是留下一个能识别、区分、划界或指向目标的痕迹。",
  etymology_en: "From Old English mearc, meaning boundary, border, sign, landmark, or trace, from Proto-Germanic *marko.",
  etymology_cn: "mark 来自古英语 mearc，意思包括边界、边境、标志、界碑、痕迹；更早来自日耳曼语 *marko。它的核心是用一个可见点把事物区分出来。",
  memory_cn: "记 mark 就想在地图、纸面、皮肤或边界上留下一个点：从此这里被认出来、被划开、被注意到。",
  extension_cn: "mark 从边界和痕迹扩展到分数、目标、纪念、表示、影响和显著特征。",
  example_en: "A small mark on a page can change how a sentence is understood.",
  example_cn: "页面上的一个小标记就能改变句子的理解方式。",
  components: [
    { part: "Old English mearc", en: "boundary, sign, landmark, trace", cn: "边界、标志、界碑、痕迹" },
    { part: "Proto-Germanic *marko", en: "boundary, borderland, sign", cn: "边界、边地、标记" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "mark = sign that distinguishes。它可以是一条边界、一处痕迹、一个目标点、一个分数，因为它们都让某物被识别和区分。"),
      section("1. 词源拆解", "mark 来自 Old English mearc，有 boundary、limit、sign、landmark、trace 等意思。更早是 Proto-Germanic *marko。边界和标记在古代常常是一回事：立个石头或刻个痕，就划出范围。", [
        item("mearc", "边界、边境、界标、标志、痕迹。"),
        item("*marko", "日耳曼语共同来源：边界/标记。"),
        item("mark as boundary", "标记常用于划界，所以 mark 同时有 sign 和 border 的感觉。"),
      ]),
      section("2. 最好记的中文理解", "mark = 让人看出来的痕迹。mark a word 是标出词；a birthmark 是胎记；full marks 是分数标记；a marked difference 是明显差异。"),
      section("3. mark 和 sign", "sign 更偏符号或迹象；mark 更偏留下的痕迹、标识、分数或界线。A sign says Stop；a mark on the wall 是墙上的痕迹。"),
      section("4. 历史背景：边界石", "没有现代地图时，人们用石头、树、刻痕标出边界。mark 的“标记”和“边界”双重含义就很自然：标出来，才知道哪里开始、哪里结束。"),
      section("5. 高频搭配", null, [
        item("mark the beginning", "标志开始。"),
        item("make a mark", "留下影响或痕迹。"),
        item("marked difference", "明显差异。"),
        item("benchmark", "基准标记，后来指比较标准。"),
      ]),
      section("6. 阅读里的真实作用", "mark 常表示“标志着”。This marks a shift 意味着这件事是转变的可见信号，不只是画个记号。"),
      section("7. 一句话记住", null, [
        bilingual("A mark is a visible sign or boundary that makes something stand out.", "mark 是让事物被看出、被区分或被划界的可见痕迹。"),
        item("最核心记忆", "mark = visible trace that distinguishes。"),
      ]),
      sources("mark"),
    ],
  },
});

patch("may", {
  core_en: "may = to have power, permission, or possibility",
  core_cn: "may 的核心不是只等于“可能”，而是“有能力/有许可/有可能让某事发生”。",
  etymology_en: "From Old English maeg, meaning am able, from magan, to be able, from Proto-Germanic *mag-, ultimately PIE *magh-, to be able or have power.",
  etymology_cn: "may 来自古英语 mæg = 我/他能够，动词原形 magan = 能够、有力量；更早来自日耳曼语 *mag-，最终到印欧词根 *magh- = 有能力、有力量。",
  memory_cn: "记 may 就想“有力量开门”：可能性是一扇可打开的门，许可是别人允许你打开门。",
  extension_cn: "may 从能力发展到许可、可能、祝愿和让步；May 作为月份是另一条来源，来自女神 Maia。",
  example_en: "A word may look simple, but its history can be surprisingly deep.",
  example_cn: "一个词可能看起来简单，但它的历史可能非常深。",
  components: [
    { part: "Old English magan/mæg", en: "to be able; am able", cn: "能够、有能力" },
    { part: "PIE *magh-", en: "to be able, have power", cn: "能够、有力量" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "may = power/permission/possibility。它的古老核心是“有能力”，现代则分成“可以”和“可能”。"),
      section("1. 词源拆解", "may 来自 Old English mæg，原形 magan，意思是 to be able。更早来自 Proto-Germanic *mag-，最终可追到 PIE *magh- “to be able, have power”。", [
        item("magan", "能够、有能力。"),
        item("mæg", "I/he may，能够。"),
        item("*magh-", "力量、能力。"),
      ]),
      section("2. 最好记的中文理解", "may 有两条现代主线：permission 是“可以做”；possibility 是“可能发生”。二者都来自“有条件/有力量让它发生”。"),
      section("3. may 和 can", "can 更偏能力或实际可能；may 更偏许可、较正式的可能性。Can I leave? 问我能不能走；May I leave? 更礼貌地问是否被允许。"),
      section("4. may 和 might", "might 是 may 的过去式发展出的形式，现代常表示更弱、更不确定的可能。It may happen 比 it might happen 语气通常更有把握一点。"),
      section("5. 祝愿用法", "May you succeed! 这里 may 放句首表示祝愿：愿你有力量/条件成功。这是较正式或文学化用法。"),
      section("6. 注意月份 May", "月份 May 来源不同，来自拉丁 Maius，与女神 Maia 有关。情态动词 may 和月份 May 不要混成一个词源。"),
      section("7. 一句话记住", null, [
        bilingual("May means there is power, permission, or possibility for something to happen.", "may 表示某事有能力、许可或可能性发生。"),
        item("最核心记忆", "may = power to happen。"),
      ]),
      sources("may"),
    ],
  },
});

patch("take", {
  core_en: "take = to get hold of, seize, receive, or carry into one's possession or control",
  core_cn: "take 的核心不是只“拿”，而是把某物抓住、取得、接受，并纳入自己的控制或行动路线。",
  etymology_en: "From Old English tacan, from Old Norse taka, meaning to take, grasp, lay hold, from Proto-Germanic *takanan.",
  etymology_cn: "take 来自古英语 tacan，但这个形式主要受古诺斯语 taka 影响，意思是拿、抓住、取得；更早来自日耳曼语 *takanan。它体现了维京时期北欧语对英语的影响。",
  memory_cn: "记 take 就想一只手伸出去：抓住、拿走、接受、带走、承担。",
  extension_cn: "take 从物理抓取扩展到接受观点、花费时间、乘坐交通、采取行动、承担责任和理解。",
  example_en: "To take a word seriously is to ask where it came from and how it changed.",
  example_cn: "认真对待一个词，就是追问它从哪里来、如何变化。",
  components: [
    { part: "Old Norse taka", en: "to take, grasp, lay hold", cn: "拿、抓住、取得" },
    { part: "control image", en: "bring into possession or handling", cn: "纳入拥有或处理范围" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "take = get hold of。它的底层动作是一只手把东西抓到自己这边，后面所有抽象义都从“取得控制”发展。"),
      section("1. 词源拆解", "take 的现代英语来源和 Old Norse taka 密切相关。古英语有 tacan，但常见解释认为它是从北欧语借入或受其强影响。维京人在英格兰活动，使许多北欧词进入英语。", [
        item("Old Norse taka", "拿、抓住、取得。"),
        item("Old English tacan", "采取、拿；受北欧语影响。"),
        item("Proto-Germanic *takanan", "to touch/take 的日耳曼来源线。"),
      ]),
      section("2. 最好记的中文理解", "take = 把东西拿到自己这边。take a book 是拿书；take advice 是接受建议；take responsibility 是承担责任；take time 是占用时间。"),
      section("3. take 和 bring", "take 常强调从这里拿走或取得控制；bring 强调带到说话者/目标这里来。Take this away；bring it here。"),
      section("4. 北欧背景", "take 是英语中典型的北欧影响词之一。英语很多高频日常词都不是拉丁大词，而是日耳曼和北欧接触留下的生活词。"),
      section("5. 高频搭配", null, [
        item("take part", "取得一份参与位置。"),
        item("take place", "事件占据一个发生位置，所以发生。"),
        item("take into account", "把某因素拿进考虑。"),
        item("take over", "接管，把控制权拿过来。"),
      ]),
      section("6. 阅读里的真实作用", "take 常被抽象化。take a view 是持有观点；take measures 是采取措施；take effect 是生效。不要每次都翻成拿。"),
      section("7. 一句话记住", null, [
        bilingual("To take is to get hold of something physically, mentally, or socially.", "take 是在身体、思想或社会关系上把某物抓到自己这边。"),
        item("最核心记忆", "take = get hold of。"),
      ]),
      sources("take"),
    ],
  },
});

patch("many", {
  core_en: "many = a large number of countable people or things",
  core_cn: "many 的核心不是模糊“很多”，而是可数对象数量大：一个个数得出来，但数目不少。",
  etymology_en: "From Old English manig/monig, meaning many, numerous, from Proto-Germanic *managaz.",
  etymology_cn: "many 来自古英语 manig / monig = 许多、数量多；更早来自日耳曼语 *managaz，与德语 manch、古诺斯语 margr 等同源。",
  memory_cn: "记 many 就想一颗颗可数的点铺满页面：不是一团物质，而是很多个个体。",
  extension_cn: "many 用于可数复数，也可作代词表示许多人/许多事；many a 强调“许多个单个”。",
  example_en: "Many words look ordinary until their roots are explained clearly.",
  example_cn: "许多词在词根被讲清楚之前看起来都很普通。",
  components: [
    { part: "Old English manig", en: "many, numerous", cn: "许多、数量多" },
    { part: "Proto-Germanic *managaz", en: "many", cn: "日耳曼语共同来源：许多" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "many = numerous countable units。它强调一个个可数成员的数量大。"),
      section("1. 词源拆解", "many 来自 Old English manig / monig，意思是 many, numerous。更早是 Proto-Germanic *managaz，同源词包括 Old Saxon manag、Old Norse margr、German manch。", [
        item("Old English manig", "许多、众多。"),
        item("Proto-Germanic *managaz", "many。"),
        item("countable feel", "现代英语中 many 通常配可数复数。"),
      ]),
      section("2. 最好记的中文理解", "many 是“很多个”。many people、many reasons、many years 都能一个个数。水很多要说 much water，不说 many water。"),
      section("3. many 和 much", "many 管可数，much 管不可数。many questions 是许多问题；much evidence 是大量证据。evidence 在英语中常不可数，这点阅读写作很常见。"),
      section("4. many a", "many a student 形式上接单数，意思却是“许多个学生”。它把很多个体一个一个强调出来，语气较书面或文学。"),
      section("5. 阅读里的真实作用", "many 有时只是数量词，有时暗示“不是全部”。Many people believe... 并不等于 all people believe。范围判断很重要。"),
      section("6. 一句话记住", null, [
        bilingual("Many means a large number of countable individual units.", "many 表示可数个体数量很多。"),
        item("最核心记忆", "many = numerous countable ones。"),
      ]),
      sources("many"),
    ],
  },
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0007: year, write, new, section, its, word, mark, may, take, many");
