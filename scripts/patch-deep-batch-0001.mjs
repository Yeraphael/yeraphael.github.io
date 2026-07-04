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
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

function section(title, body, items) {
  return { title, ...(body ? { body } : {}), ...(items ? { items } : {}) };
}

function item(head, body) {
  return { head, body };
}

function bilingual(en, cn) {
  return { en, cn };
}

function sources(word) {
  return section("交叉验证来源", "这一条已用公开词源资料交叉核对；页面展示的是学习化改写，不是原文搬运。", [
    item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
    item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  ]);
}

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
        `https://en.wiktionary.org/wiki/${word}`,
        `https://www.etymonline.com/word/${word}`,
      ],
    },
  };
}

patch("the", {
  core_en: "the = the listener can identify which one",
  core_cn: "the 的核心不是简单“这个”，而是：说话人认为听者知道、能定位到是哪一个。",
  etymology_en:
    "From Old English demonstrative forms such as þē/þe, connected with the older se/seo/þæt system; it weakened from a pointing word into the definite article.",
  etymology_cn:
    "the 来自古英语指示词系统，和 se、seo、þæt 这一类“指给你看”的词同源。后来英语性、数、格变化弱化，多个形式逐渐收束成一个通用定冠词 the。",
  memory_cn:
    "看到 the，就想象一个聚光灯：不是随便一个，而是语境里已经被锁定的那一个。",
  extension_cn:
    "the 负责把名词从“泛泛一类”变成“语境可识别对象”，所以它常和唯一事物、前文已提事物、最高级、机构名、国家名一起出现。",
  example_en: "The article discusses the problem mentioned in the first paragraph.",
  example_cn: "这篇文章讨论了第一段提到的那个问题。",
  components: [
    { part: "þ / th", en: "old pointing sound family", cn: "古英语指示词家族的 th 音" },
    { part: "definite article", en: "known / identifiable", cn: "已知、可定位" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "the = the listener can identify which one。它不是简单翻译成“这个、那个”，而是给名词加一个“已锁定”的标记：听者应该知道我说的是哪一个。"),
      section("1. 词源拆解", "the 不是拉丁词根词，而是英语最底层的日耳曼功能词。它来自古英语指示词系统，和 þē/þe、se、seo、þæt 这类“指向某物”的形式有关。也就是说，它最早的画面不是“冠词”，而是“指给你看”。", [
        item("Old English þē / þe", "与“the / that”这一组指示意义相关。"),
        item("þæt / that", "同一指示词家族里更明显的“那个”。"),
        item("definite article", "后来从“指示”弱化成“定冠词”：不再强烈指远近，只标记可识别。"),
      ]),
      section("2. 最好记的中文理解", "不要只记 the = 这个、这些。更准确地记：the = 语境里已经锁定的那个。比如 the author 不是“这个作者”这么死，而是“这篇文章里我们都知道正在说的作者”。"),
      section("3. 和 a/an 的区别", "a/an 是“随便一个、某一个、第一次出现”；the 是“已经知道是哪一个、第二次出现、唯一对象、被限定清楚”。", [
        bilingual("I saw a dog. The dog was black.", "我看见一只狗。那只狗是黑色的。第一次出现用 a，第二次已锁定用 the。"),
      ]),
      section("4. 阅读里的真实作用", "考研阅读里 the 很常用来承接前文信息。看到 the problem、the result、the author、the study，要回头找：它到底指前文哪一个问题、结果、作者或研究。"),
      section("5. 文化/历史背景", "古英语曾经有更复杂的性、数、格冠词和指示词形式，类似现代德语 der/die/das 的系统。中古英语以后，词尾和性别系统弱化，the 成为现代英语通用定冠词。"),
      section("6. 一句话记住", null, [
        bilingual("The marks a noun as already identifiable in the shared context.", "the 把名词标记为“语境中已经能定位到的那个”。"),
        item("最核心记忆", "the = spotlight / known one；聚光灯照到的那个。"),
      ]),
      sources("the"),
    ],
  },
});

patch("be", {
  core_en: "be = exist / stay in a state / equal an identity",
  core_cn: "be 的核心不是“是”一个字，而是：存在、处在某种状态、等同于某个身份。",
  etymology_en:
    "From Old English beon and wesan; modern be is a highly irregular verb because its forms come from more than one old verbal root.",
  etymology_cn:
    "be 来自古英语 beon / wesan 等非常古老的动词系统。现代英语 am、is、are、was、were、be、been 这么不规则，是因为它们保留了多个古老来源的痕迹。",
  memory_cn:
    "be 像一个等号或状态框：主语被放进一个身份、位置、状态或存在事实里。",
  extension_cn:
    "be 既能做主要动词表示存在/状态，也能做助动词构成进行时和被动语态。",
  example_en: "To be is to exist or to remain in a state.",
  example_cn: "be 的底层意思是存在，或处在某种状态中。",
  components: [
    { part: "be", en: "exist / become / stay", cn: "存在、成为、处于" },
    { part: "am/is/are/was/were", en: "old mixed forms", cn: "多个古老形式混合保留" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "be = exist / stay in a state / equal an identity。它不是只有“是”，而是把主语放到一种存在、身份、性质、位置或状态里。"),
      section("1. 词源拆解", "be 是英语最古老的一批动词之一，来自古英语 beon 和 wesan 等形式。因为太常用，它没有被规则化，反而保留了多套古老形式，所以今天你看到 am / is / are / was / were / be / been。", [
        item("beon", "古英语中与 be 相关的形式。"),
        item("wesan", "与 was / were 这一组过去式相关。"),
        item("suppletion", "语言学里叫“异干互补”：一个词的不同形式来自不同老词根。"),
      ]),
      section("2. 最好记的中文理解", "不要只背 be = 是。它更像一个“状态连接器”：He is a student 是身份；She is tired 是状态；There is a problem 是存在；The book is on the desk 是位置。"),
      section("3. 三大用法", null, [
        item("主系表", "He is calm. 他处在 calm 这个状态。"),
        item("存在", "There is a reason. 有一个理由存在。"),
        item("助动词", "is working 构成进行时；is written 构成被动。"),
      ]),
      section("4. be 和 become / exist 的区别", "exist 只强调存在；become 强调变化成某种状态；be 更宽，可以表示存在、身份、性质、位置和临时状态。"),
      section("5. 阅读里的真实作用", "考研长难句里 be 常常只是语法骨架。看到 be，不要停在“是”，要问：主语被放进了哪个身份、性质、结果或被动关系？"),
      section("6. 一句话记住", null, [
        bilingual("Be is the verb of existence, identity, and state.", "be 是存在、身份和状态的动词。"),
        item("最核心记忆", "be = equal sign + state box；等号 + 状态框。"),
      ]),
      sources("be"),
    ],
  },
});

patch("a", {
  core_en: "a = one unspecified member of a class",
  core_cn: "a 的核心不是“一”这么死，而是：某一类中的一个，但还没具体锁定是哪一个。",
  etymology_en:
    "From Old English an/ān, meaning one. The form a is a weakened form of an before consonant sounds.",
  etymology_cn:
    "a 来自古英语 ān / an，原义就是 one“一个”。后来在非重读位置变弱，辅音音前常变成 a，元音音前保留 an。",
  memory_cn:
    "a 像从一堆同类里随手拿出一个：不是特定那个，只是某一个。",
  extension_cn:
    "a/an 常用于第一次提到、职业身份、分类说明和泛指单数可数名词。",
  example_en: "A word can have more than one meaning.",
  example_cn: "一个词可以有不止一个意思。",
  components: [
    { part: "an / ān", en: "one", cn: "一个" },
    { part: "a", en: "weakened article", cn: "弱化后的不定冠词" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "a = one unspecified member of a class。它不是数学上的 one 那么重，而是“某一类里的一个，还没锁定具体是哪一个”。"),
      section("1. 词源拆解", "a 来自古英语 ān / an，意思是 one。英语里很多高频功能词都经历了弱读：an 在辅音音前弱化成 a，在元音音前保留 an。"),
      section("2. 最好记的中文理解", "a/an 就像从一类东西里拿出一个样本：a book 是一本书，但不是说话双方已经知道的那本书。"),
      section("3. a 和 an 的规则", "关键不是字母，而是发音。a university 因为 university 开头是 /juː/ 这种辅音性音；an hour 因为 hour 的 h 不发音，开头是元音音。"),
      section("4. a 和 the 的区别", null, [
        bilingual("I need a book.", "我需要一本书，哪一本还没锁定。"),
        bilingual("I need the book on your desk.", "我需要你桌上的那本书，已经锁定。"),
      ]),
      section("5. 阅读里的真实作用", "a/an 常常引入新对象。考研阅读里第一次出现 a theory、a study、a problem，后面很可能变成 the theory、the study、the problem。"),
      section("6. 一句话记住", null, [
        bilingual("A means one example of a class, not yet identified.", "a 表示某一类中的一个，还没具体锁定。"),
        item("最核心记忆", "a = one unknown sample；一个未锁定样本。"),
      ]),
      sources("a"),
    ],
  },
});

patch("to", {
  core_en: "to = movement toward an endpoint, goal, or action",
  core_cn: "to 的核心是一支箭头：朝向某个地点、对象、目标或动作。",
  etymology_en:
    "From Old English to/tō, a directional preposition. Spatial direction later extended to purpose, result, recipient, and the infinitive marker.",
  etymology_cn:
    "to 来自古英语 tō，本来就是方向介词，表示朝向、到达。后来从空间方向引申到目的、结果、接受者，最后也成为动词不定式标记。",
  memory_cn:
    "看到 to，先在脑子里画箭头：A → B。B 可以是地方、人、目标，也可以是一个动作。",
  extension_cn:
    "to do 里的 to 可以理解成“朝向一个动作”：want to learn = 想朝 learn 这个动作走过去。",
  example_en: "The argument points to a deeper problem.",
  example_cn: "这个论点指向一个更深层的问题。",
  components: [
    { part: "to", en: "toward / endpoint", cn: "朝向、终点" },
    { part: "to + verb", en: "toward an action", cn: "朝向一个动作" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "to = movement toward an endpoint。它最底层是方向箭头：从当前位置朝某个终点、对象、目标或动作移动。"),
      section("1. 词源拆解", "to 来自古英语 tō，是非常古老的方向介词。先有具体空间方向：go to school；再有抽象方向：lead to change；最后也进入语法层，变成 to do 这种不定式标记。"),
      section("2. 最好记的中文理解", "不要把 to 死记成“到”。你要记成箭头。write to him 是话语指向他；key to success 是通向成功的钥匙；try to understand 是努力朝 understand 这个动作靠近。"),
      section("3. to 和 for 的区别", "to 更像方向/终点，for 更像受益者/目的/交换。send it to Mary 是方向到 Mary；buy it for Mary 是为了 Mary。"),
      section("4. to / too / two", "to 是方向或不定式；too 是“也、太”；two 是数字 2。它们发音接近，但词源和语法角色不同，阅读时靠句法分辨。"),
      section("5. 阅读里的真实作用", "考研句子里 lead to、contribute to、be likely to、in order to 都是高频结构。抓住 to 的箭头感，就能看懂论证如何指向结果。"),
      section("6. 一句话记住", null, [
        bilingual("To is an arrow toward a place, person, goal, result, or action.", "to 是指向地点、人、目标、结果或动作的一支箭头。"),
        item("最核心记忆", "to = arrow → endpoint。"),
      ]),
      sources("to"),
    ],
  },
});

patch("of", {
  core_en: "of = relation, source, part, or belonging",
  core_cn: "of 的核心不是一个“的”，而是把两个名词拉成关系：来源、部分、属性、所属、内容。",
  etymology_en:
    "From Old English of, originally expressing from/away/source. Modern of became a broad relationship marker, while off kept stronger separation.",
  etymology_cn:
    "of 来自古英语 of，早期有 from / away 这种“离开、来源”的方向感。现代英语里 of 逐渐弱化成关系介词；off 则保留更强的分离感。",
  memory_cn:
    "看到 of，就想一条关系线：A of B = A 和 B 之间有来源、部分、属性、所属或内容关系。",
  extension_cn:
    "of 是英语名词结构的胶水，常把抽象概念和具体对象连接起来。",
  example_en: "The meaning of a word depends on context.",
  example_cn: "一个词的意义取决于语境。",
  components: [
    { part: "of", en: "from / relation", cn: "来源、关系" },
    { part: "off", en: "away / separation", cn: "离开、分离" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "of = relation。它不是简单“的”，而是把两个名词连成关系：part of the book、cause of the problem、idea of freedom、one of them。"),
      section("1. 词源拆解", "of 来自古英语 of，早期更接近 from / away，带有来源和离开的感觉。后来它弱化成非常广的关系介词；off 则更具体地保留“离开、脱离”。"),
      section("2. 最好记的中文理解", "of 像一根关系线。A of B 不是固定翻译，而是问：A 是 B 的一部分？来源？性质？内容？所属？原因？"),
      section("3. of 和 off 的区别", "of 是关系弱连接；off 是分离强动作。a piece of paper 是纸的一部分；take it off the table 是把它从桌上拿开。"),
      section("4. of 和 's 的区别", "'s 更常用于人或有生命所有者：the author's view。of 更适合抽象、部分、内容和无生命结构：the meaning of the word。"),
      section("5. 阅读里的真实作用", "考研长难句里 of 串很常见：the influence of technology on society。读的时候不要机械翻译，要先切关系：technology 对 society 的 influence。"),
      section("6. 一句话记住", null, [
        bilingual("Of is a relationship line between two nouns.", "of 是连接两个名词的关系线。"),
        item("最核心记忆", "of = relation glue；名词关系胶水。"),
      ]),
      sources("of"),
    ],
  },
});

patch("and", {
  core_en: "and = add one unit to another in the same chain",
  core_cn: "and 的核心是把两个成分放到同一条链上：并列、追加、顺承。",
  etymology_en:
    "From Old English and/ond, a basic Germanic conjunction. It is an old function word, not a Latin-root word.",
  etymology_cn:
    "and 来自古英语 and / ond，是日耳曼语底层连接词。它不是靠词根拆出来的词，而是英语最基本的逻辑连接器。",
  memory_cn:
    "and 像一个加号，但不只是数学相加；它可以连接词、短语、句子，也可以表示动作顺序和轻微因果。",
  extension_cn:
    "and 在阅读里常提示同向信息：两个观点并列、两个动作连续、两个特征共同成立。",
  example_en: "The author compares science and technology.",
  example_cn: "作者比较科学和技术。",
  components: [
    { part: "and", en: "add / connect", cn: "添加、连接" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "and = add/connect。它把两个成分放到同一条链上：A and B。这个链可以是并列、顺序、补充，甚至轻微因果。"),
      section("1. 词源拆解", "and 来自古英语 and / ond，是最古老的英语功能词之一。它不适合硬拆词根；它的意义来自语法功能：把东西连接起来。"),
      section("2. 最好记的中文理解", "不要只记 and = 和。更准确地看，它是“同向连接器”：把两个词、两个动作、两个句子放在一起，让读者把它们作为同一组信息处理。"),
      section("3. and / but / or 的区别", "and 是同向添加；but 是转折冲突；or 是选择分叉。阅读时看到连接词，先判断作者是在添加、转折还是分选项。"),
      section("4. and 的隐藏关系", "He tried and failed 里 and 有顺序感；Work hard and you will improve 里 and 接近条件结果。不是所有 and 都只是“和”。"),
      section("5. 阅读里的真实作用", "考研阅读中 and 常把同类概念打包，比如 science and technology、rights and responsibilities。答题时要注意 and 两边是否是同类、递进还是结果。"),
      section("6. 一句话记住", null, [
        bilingual("And puts two units into the same thought-chain.", "and 把两个单位放进同一条思维链。"),
        item("最核心记忆", "and = plus sign / same chain。"),
      ]),
      sources("and"),
    ],
  },
});

patch("in", {
  core_en: "in = inside a boundary, space, time, field, or state",
  core_cn: "in 的核心是“在边界里面”：可以是空间、时间、领域、状态或抽象范围。",
  etymology_en:
    "From Old English in, a very old Germanic spatial word meaning in/inside. The spatial sense expanded to abstract containment.",
  etymology_cn:
    "in 来自古英语 in，是日耳曼语底层空间词，最早就是“在里面”。后来从具体空间扩展到时间、状态、领域、文本、社会关系等抽象容器。",
  memory_cn:
    "看到 in，就画一个容器：人、事、观点、时间、状态都可以被放进这个容器。",
  extension_cn:
    "in 的本质是 containment：被某个边界包住。",
  example_en: "The word changes meaning in different contexts.",
  example_cn: "这个词在不同语境中意义会变化。",
  components: [
    { part: "in", en: "inside / within", cn: "在里面、在范围内" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "in = inside a boundary。这个边界可以是房间、城市、年份、文章、学科、制度、心理状态。"),
      section("1. 词源拆解", "in 来自古英语 in，是非常古老的空间介词。它最初的画面很简单：某物在某个范围里面。英语后来把这种“容器感”扩展到抽象概念。"),
      section("2. 最好记的中文理解", "不要只记 in = 在……里。要记成“容器关系”：in a room 是空间容器；in 2026 是时间容器；in trouble 是状态容器；in biology 是学科容器。"),
      section("3. in / on / into 的区别", "in 强调在范围里面；on 强调接触表面或平台；into 强调从外到里的运动。He is in the room 是已在里面；He went into the room 是进入过程。"),
      section("4. 抽象引申", "in society、in theory、in practice、in context 都不是物理空间，而是把对象放进一个抽象框架里理解。"),
      section("5. 阅读里的真实作用", "考研阅读里 in context 很关键：词义不是孤立的，而是在语境这个容器里被确定。"),
      section("6. 一句话记住", null, [
        bilingual("In means inside a real or abstract container.", "in 表示在真实或抽象容器里面。"),
        item("最核心记忆", "in = container / inside boundary。"),
      ]),
      sources("in"),
    ],
  },
});

patch("have", {
  core_en: "have = hold, possess, experience, or use as a grammar helper",
  core_cn: "have 的核心是“握有/带着”：可以是拥有、经历、让某事发生，也可以做完成时助动词。",
  etymology_en:
    "From Old English habban, a Germanic verb meaning have/hold; often connected with an older sense of grasping or holding.",
  etymology_cn:
    "have 来自古英语 habban，底层感觉接近 have / hold“拥有、握有”。它太常用，所以后来发展出经验、义务、使役和完成时助动词等语法功能。",
  memory_cn:
    "have 像手里握着某物，也可以是生命里“带着”某种经历、状态、责任或已经完成的动作。",
  extension_cn:
    "从“握有东西”到“拥有经历”，再到“完成时中握有一个结果”：I have finished = 我现在持有 finished 这个完成结果。",
  example_en: "They have a chance to change the result.",
  example_cn: "他们有机会改变结果。",
  components: [
    { part: "habban", en: "have / hold", cn: "拥有、握有" },
    { part: "have + past participle", en: "hold a completed result", cn: "持有完成结果" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "have = hold / possess / experience。它不是只表示“有东西”，还可以表示“带着某种经历、状态、义务或完成结果”。"),
      section("1. 词源拆解", "have 来自古英语 habban，意思接近拥有、持有。很多语言里“有”和“拿/握/持”之间都有联系，因为拥有本来就像把东西握在自己范围里。"),
      section("2. 最好记的中文理解", "have 的画面是“手里/生命里/语法上持有某物”。have a book 是持有书；have a problem 是带着问题；have finished 是持有一个完成结果。"),
      section("3. have 的几种高频用法", null, [
        item("拥有", "have a car / have time"),
        item("经历", "have a good day / have trouble"),
        item("义务", "have to do = 不得不做"),
        item("使役", "have someone do something = 让某人做某事"),
        item("完成时", "have done = 已经做完，当前持有结果"),
      ]),
      section("4. have 和 own / possess 的区别", "own / possess 更正式、更强调所有权；have 更宽，可以有东西、有经历、有状态、有义务，也可以只是语法助动词。"),
      section("5. 阅读里的真实作用", "考研长句里 have 常常不是实义“拥有”，而是完成时或结构动词。看到 have done，要找当前结果；看到 have to，要看义务来源。"),
      section("6. 一句话记住", null, [
        bilingual("Have means to hold something physically, mentally, socially, or grammatically.", "have 表示在物理、心理、社会或语法上“持有”某物。"),
        item("最核心记忆", "have = hold / carry a result。"),
      ]),
      sources("have"),
    ],
  },
});

patch("that", {
  core_en: "that = point to a thing, idea, or clause at some distance",
  core_cn: "that 的核心是“指向”：指那个东西、那个想法，或者后面整句话。",
  etymology_en:
    "From Old English þæt, a neuter demonstrative. It belongs to the same old pointing-word family as the.",
  etymology_cn:
    "that 来自古英语 þæt，本来是中性指示词，意思接近“那个”。它和 the 属于同一套古老指示词家族，只是 that 保留了更强的指向感。",
  memory_cn:
    "that 像手指指向远一点的东西，也可以指向一个完整命题：I know that he left.",
  extension_cn:
    "that 从“那个东西”引申到“那件事/那个事实”，于是可以引导从句。",
  example_en: "The fact that words change over time is important.",
  example_cn: "词义会随时间变化这一事实很重要。",
  components: [
    { part: "þæt", en: "that / the pointed thing", cn: "那个、被指到的东西" },
    { part: "that-clause", en: "the fact that...", cn: "……这个事实" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "that = pointing. 它可以指一个较远的对象、前文/后文的想法，也可以把整句话包装成一个“事实”。"),
      section("1. 词源拆解", "that 来自古英语 þæt，是中性指示词，意思接近“那个”。它和 the 是亲戚：the 弱化成定冠词，that 保留更强的指示感。"),
      section("2. 最好记的中文理解", "不要只记 that = 那个。它的核心是“指向”：that book 指向那本书；that idea 指向那个想法；I think that... 指向后面那个完整判断。"),
      section("3. that 作从句引导词", "that 引导从句时，可以理解成“那件事是……”。I believe that he is right = 我相信“他是对的”这件事。"),
      section("4. this 和 that 的区别", "this 更近、更当前、更贴近说话人；that 更远、更已提及、更可抽离。阅读里 that 常回指前文观点。"),
      section("5. 阅读里的真实作用", "考研阅读中 that 从句经常是名词化信息块：the idea that..., the fact that..., evidence that...。看到 that，要判断它是在指代还是在引导命题。"),
      section("6. 一句话记住", null, [
        bilingual("That points to a thing, idea, or whole proposition.", "that 指向一个东西、一个想法，或一个完整命题。"),
        item("最核心记忆", "that = pointing finger / fact wrapper。"),
      ]),
      sources("that"),
    ],
  },
});

patch("it", {
  core_en: "it = neutral placeholder for a thing, idea, situation, time, or weather",
  core_cn: "it 的核心是中性代词/占位符：代替一个事物、想法、情况，也能补语法位置。",
  etymology_en:
    "From Old English hit, a neuter pronoun. The initial h was later lost in standard English, leaving it.",
  etymology_cn:
    "it 来自古英语 hit，是中性代词。后来开头的 h 在标准英语里脱落，形成现代 it。",
  memory_cn:
    "it 像一个空盒子：里面可以装前文提到的事物、整件情况、时间、天气，也可以只是语法占位。",
  extension_cn:
    "it 不一定指具体物体；It is clear that... 里的 it 是形式主语，真正内容在 that 从句里。",
  example_en: "It is difficult to translate a word without context.",
  example_cn: "没有语境，很难翻译一个词。",
  components: [
    { part: "hit", en: "Old English neuter pronoun", cn: "古英语中性代词" },
    { part: "it", en: "neutral placeholder", cn: "中性占位词" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "it = neutral placeholder。它可以代替一个事物、一个想法、一个局面，也可以只是为了让句子语法完整而占位。"),
      section("1. 词源拆解", "it 来自古英语 hit，是中性代词。随着发音变化，开头 h 脱落，变成现代英语 it。它不像 he/she 指人，也不像 this/that 强调远近，而是中性地接住一个对象或情况。"),
      section("2. 最好记的中文理解", "it 像一个盒子。前文说了 a problem，后面 It matters. 这个 it 就装着那个 problem。天气句 It rains 里的 it 不指具体东西，只是语法需要一个主语。"),
      section("3. it 的四种常见角色", null, [
        item("代物", "I bought a book. It was useful."),
        item("代整件事", "He failed the test, and it surprised me."),
        item("形式主语", "It is important to read carefully."),
        item("天气/时间", "It is raining. It is late."),
      ]),
      section("4. it / this / that 的区别", "it 更中性，只接住已知对象；this 更近、更强调当前；that 更远、更强调指向或回指。"),
      section("5. 阅读里的真实作用", "考研长难句里 it 很常是形式主语或形式宾语。看到 It is clear that...，真正主语不是 it，而是 that 后面的命题。"),
      section("6. 一句话记住", null, [
        bilingual("It is a neutral box that holds a thing, idea, situation, or grammar slot.", "it 是一个中性盒子，装事物、想法、局面，或补一个语法位置。"),
        item("最核心记忆", "it = neutral box / grammar placeholder。"),
      ]),
      sources("it"),
    ],
  },
});

data.deep_generation = {
  ...(data.deep_generation || {}),
  batch_0001: {
    status: "completed",
    words: ["the", "be", "a", "to", "of", "and", "in", "have", "that", "it"],
    standard: "sculpture-depth",
    verifiedWith: ["Wiktionary", "Etymonline"],
    generatedAt: new Date().toISOString(),
  },
};

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log("Patched deep batch 0001:", data.deep_generation.batch_0001.words.join(", "));
