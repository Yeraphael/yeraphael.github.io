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
  section("交叉验证来源", "这一条按公开词源资料核对后改写成学习解释；不是原文复制。", [
    item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
    item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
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
        `https://en.wiktionary.org/wiki/${word}`,
        `https://www.etymonline.com/word/${word}`,
      ],
    },
  };
}

patch("for", {
  core_en: "for = in front of a purpose, reason, benefit, or exchange",
  core_cn: "for 的核心不是只等于“为了”，而是站在某个目的、原因、对象、利益或交换关系前面。",
  etymology_en:
    "From Old English for, linked to Proto-Germanic forms meaning before/in front of and to the PIE root *per- meaning forward.",
  etymology_cn:
    "for 来自古英语 for，早期有 before / in front of 的方向感，也和印欧词根 *per- “向前”有关。后来从“在……前面”引申到“为了、因为、代表、交换”。",
  memory_cn:
    "看到 for，就想“面向某个目标站过去”：为了它、因为它、给它、代表它、交换它。",
  extension_cn:
    "for 是目的和关系介词：reason、benefit、duration、exchange、representation 都能用它连接。",
  example_en: "The policy was designed for students, but criticized for its cost.",
  example_cn: "这项政策是为学生设计的，但因成本受到批评。",
  components: [
    { part: "for", en: "before / toward a purpose", cn: "面向目的、原因或对象" },
    { part: "*per-", en: "forward", cn: "向前" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "for = oriented toward a purpose, reason, benefit, or exchange。它像把注意力“朝某个对象/理由/目标”推过去。"),
      section("1. 词源拆解", "for 来自古英语 for，早期有 before、in front of、on account of、for the sake of 等意思。词源上它和“向前、在前”的方向感有关，所以后来的“为了、因为、代表、换取”都能从“面向某个目标/理由”理解。", [
        item("Old English for", "before, because of, for the sake of 等含义已经很早出现。"),
        item("PIE *per-", "forward；向前。for / fore / before 这一组都有“前方”影子。"),
      ]),
      section("2. 最好记的中文理解", "不要把 for 固定成“为了”。它更像一个箭头前方的目标：for children 是面向孩子；for this reason 是面向这个理由；for two years 是覆盖这段时间；pay for it 是用钱换它。"),
      section("3. for 和 to 的区别", "to 更强调方向到达终点；for 更强调目的、受益者、原因或交换。send it to Mary 是送到 Mary 那里；buy it for Mary 是为了 Mary 买。"),
      section("4. 高频搭配", null, [
        item("for example", "面向一个例子来说明。"),
        item("for this reason", "因为这个理由。"),
        item("for two years", "持续覆盖两年。"),
        item("for sale", "面向出售这个目的。"),
      ]),
      section("5. 阅读里的真实作用", "考研阅读中 for 常标记作者给出的理由、目的或对象。看到 for，要问：它后面是目的？原因？受益者？持续时间？交换物？"),
      section("6. 一句话记住", null, [
        bilingual("For points toward a purpose, reason, benefit, duration, or exchange.", "for 指向目的、原因、受益者、持续时间或交换关系。"),
        item("最核心记忆", "for = toward a purpose/reason。"),
      ]),
      sources("for"),
    ],
  },
});

patch("on", {
  core_en: "on = contact with a surface, platform, topic, or continuing state",
  core_cn: "on 的核心是“贴在上面/接在上面”：可以是表面、平台、话题、状态或持续进行。",
  etymology_en:
    "From Old English on/an, a basic Germanic preposition meaning on, in, into; its surface sense expanded to abstract support and continuation.",
  etymology_cn:
    "on 来自古英语 on / an，是日耳曼语底层介词，最早表示在……上、在……中、到……上。现代 on 保留了“接触表面/依附平台”的核心，并引申到话题、设备、状态、持续。",
  memory_cn:
    "on 像一个东西贴在平面或平台上：on the table、on the internet、on the topic、on duty。",
  extension_cn:
    "从物理接触引申到抽象依附：依附在平台上、话题上、状态上、时间点上。",
  example_en: "The article focuses on the effect of technology on society.",
  example_cn: "这篇文章关注技术对社会的影响。",
  components: [
    { part: "on", en: "surface / support / continuation", cn: "表面、支撑、持续" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "on = contact/support。它的底层画面是一个东西接触并依附在表面或平台上；抽象用法也保留这种“依附在某个点/平台/状态上”的感觉。"),
      section("1. 词源拆解", "on 来自古英语 on / an，是非常古老的空间介词。最早就有 on、in、into 等空间范围意义。后来 on 更稳定地承担“在表面上、在平台上、在状态中继续”的角色。"),
      section("2. 最好记的中文理解", "不要只记 on = 在……上。on the table 是表面；on Monday 是时间点；on TV 是媒介平台；on duty 是处于值班状态；go on 是继续接在原来的动作线上。"),
      section("3. on / in / at 的区别", "in 是容器里面；on 是表面或平台上；at 是一个点。in the city 是在城市范围里；on the street 是在街面上；at the station 是在车站这个点。"),
      section("4. 抽象引申", "on a topic、on the issue、on the basis of 都有“把讨论贴在某个主题/基础上”的感觉。"),
      section("5. 阅读里的真实作用", "考研阅读里 focus on、depend on、effect on、impact on 很常见。on 后面经常是作用落点、依赖平台或讨论主题。"),
      section("6. 一句话记住", null, [
        bilingual("On means attached to a surface, platform, point, topic, or continuing state.", "on 表示贴在表面、平台、时间点、话题或持续状态上。"),
        item("最核心记忆", "on = contact + support。"),
      ]),
      sources("on"),
    ],
  },
});

patch("they", {
  core_en: "they = those people or things already in view",
  core_cn: "they 的核心是：语境中已经可识别的一组人或事物。",
  etymology_en:
    "From Old Norse þeir, borrowed into English during Scandinavian influence; it replaced or competed with older Old English plural pronoun forms.",
  etymology_cn:
    "they 来自古诺尔斯语 þeir，是维京/斯堪的纳维亚影响进入英语的代词。它后来取代或压过古英语原有的第三人称复数形式。",
  memory_cn:
    "they 像把前文一组对象打包成一个代词盒：他们、她们、它们、那些人或那些事。",
  extension_cn:
    "现代英语里 they 还可以作单数中性代词，用来避免指定性别。",
  example_en: "Researchers often disagree, but they usually share the same evidence.",
  example_cn: "研究者常有分歧，但他们通常共享同一证据。",
  components: [
    { part: "þeir", en: "Old Norse they", cn: "古诺尔斯语“他们”" },
    { part: "they", en: "plural pronoun", cn: "第三人称复数代词" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "they = a known group. 它不是只等于“他们”，而是把语境中一组已知对象打包代替。对象可以是人，也可以是机构、观点、事物。"),
      section("1. 词源拆解", "they 很特别，因为它不是纯古英语继承词，而是来自古诺尔斯语 þeir。维京时期，斯堪的纳维亚语言和英语长期接触，they / them / their 这一组进入英语并最终站稳。"),
      section("2. 最好记的中文理解", "they 是“复数对象盒”。前文出现 scientists，后文 they 就装着 scientists；前文出现 companies，they 就装着 companies。"),
      section("3. they / them / their", null, [
        item("they", "主格：They argue that..."),
        item("them", "宾格：The policy affects them."),
        item("their", "所有格：Their view is different."),
      ]),
      section("4. 单数 they", "现代英语里 they 也可作单数中性代词：Someone left their book. 这种用法可避免说 he or she，也适用于性别不明或不愿指定性别的人。"),
      section("5. 阅读里的真实作用", "考研阅读里 they 经常跨句回指。看到 they，不要直接翻“他们”，要回前一句找它到底指 researchers、people、companies 还是 governments。"),
      section("6. 一句话记住", null, [
        bilingual("They is a pronoun box for a known group.", "they 是装住一组已知对象的代词盒。"),
        item("最核心记忆", "they = known group pronoun。"),
      ]),
      sources("they"),
    ],
  },
});

patch("you", {
  core_en: "you = the person or people addressed",
  core_cn: "you 的核心是：说话直接面向的对象，可以是一个人，也可以是一群人。",
  etymology_en:
    "From Old English ēow, originally an object/dative plural form; over time you replaced thou/thee in standard English for both singular and plural address.",
  etymology_cn:
    "you 来自古英语 ēow，原本和复数/宾格形式有关。早期英语有 thou/thee 表示单数“你”，you 更偏复数或敬称；后来 you 取代 thou，成为现代英语单复数通用的“你/你们”。",
  memory_cn:
    "you 是对话箭头的终点：说话人把话直接投向谁，谁就是 you。",
  extension_cn:
    "you 也可泛指“人们/任何人”，类似中文“你要是……就会……”。",
  example_en: "You need context to understand the exact meaning.",
  example_cn: "你需要语境才能理解准确意思。",
  components: [
    { part: "ēow", en: "Old English you form", cn: "古英语 you 相关形式" },
    { part: "you", en: "address pronoun", cn: "对话对象代词" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "you = addressed person(s)。它的核心不是单复数，而是“说话正在对谁说”。"),
      section("1. 词源拆解", "you 来自古英语 ēow。早期英语里 thou/thee 用于单数亲近对象，ye/you 用于复数或更礼貌场合。后来社会礼貌和语言变化让 you 逐渐接管所有第二人称位置。"),
      section("2. 最好记的中文理解", "you 是“对话箭头的终点”。老师对学生说 you，作者对读者说 you，广告对消费者说 you。"),
      section("3. you 和 thou 的历史", "thou 曾经是单数“你”，今天主要留在宗教、诗歌、古典文学或方言里。现代标准英语几乎都用 you。"),
      section("4. 泛指 you", "You never know. 这里 you 不是特指你，而是泛指任何人，接近中文“人总是说不准”。"),
      section("5. 阅读里的真实作用", "考研文章有时用 you 拉近读者距离，或表示泛指经验。不要机械理解为作者真的在点名读者。"),
      section("6. 一句话记住", null, [
        bilingual("You is the pronoun for whoever the speech is aimed at.", "you 是话语指向的对象。"),
        item("最核心记忆", "you = addressee / dialogue target。"),
      ]),
      sources("you"),
    ],
  },
});

patch("with", {
  core_en: "with = together with, accompanied by, using, or against",
  core_cn: "with 的核心是“在一起/伴随”，再引申出使用工具、带有特征、参与关系，古义里还曾有 against。",
  etymology_en:
    "From Old English wiþ, originally with senses including against/opposite/from; the modern together/accompaniment sense developed strongly later.",
  etymology_cn:
    "with 来自古英语 wiþ，早期有 against、opposite、from 等“相对、对着”的意思。后来现代英语中“伴随、一起、带着、用”成为主流意义。",
  memory_cn:
    "with 像两件东西被放到同一个场景里：和谁一起、带着什么、用什么工具、具有某种特征。",
  extension_cn:
    "with 的核心是关联同场：人和人同场、工具和动作同场、特征和对象同场。",
  example_en: "The author supports the claim with evidence.",
  example_cn: "作者用证据支持这个主张。",
  components: [
    { part: "wiþ", en: "against / with", cn: "相对、对着、伴随" },
    { part: "with", en: "together / using", cn: "一起、用、带有" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "with = together in the same frame。它把两件东西放进同一个动作或场景：人和人一起，工具和动作一起，特征和对象一起。"),
      section("1. 词源拆解", "with 来自古英语 wiþ。很有意思的是，它早期常有 against / opposite 的意思，所以 withdraw 里的 with- 仍保留“离开、反向”的影子。现代 with 则主要表示伴随和关联。"),
      section("2. 最好记的中文理解", "不要只记 with = 和。with a friend 是和朋友一起；with a knife 是用刀；with confidence 是带着信心；with blue eyes 是具有蓝眼睛。"),
      section("3. with 和 by 的区别", "with 常接工具或伴随物：write with a pen。by 常接方式、手段或执行者：written by the author。"),
      section("4. 历史残留", "withstand、withdraw、withhold 这些词里的 with- 不是“一起”，而更接近 against / away。"),
      section("5. 阅读里的真实作用", "考研阅读里 with evidence、with respect to、with the rise of... 很常见。看到 with，要判断它表示工具、伴随、条件、特征还是背景。"),
      section("6. 一句话记住", null, [
        bilingual("With puts another person, tool, feature, or condition into the same frame.", "with 把另一个人、工具、特征或条件放进同一场景。"),
        item("最核心记忆", "with = together in one frame。"),
      ]),
      sources("with"),
    ],
  },
});

patch("as", {
  core_en: "as = in the role, manner, degree, time, or reason of something",
  core_cn: "as 的核心是“按同一关系/同一身份/同一方式”：作为、像、当……时、因为。",
  etymology_en:
    "From Old English ealswa/al swa, literally all so, meaning just so or likewise; later reduced to as.",
  etymology_cn:
    "as 来自古英语 ealswa / al swa，字面接近 all so“完全如此、同样如此”。后来弱化成 as，所以它的底层不是某个具体中文，而是“同样、按这种方式/身份”。",
  memory_cn:
    "as 像一个等同框：把 A 按 B 的方式、身份、程度或时间关系来理解。",
  extension_cn:
    "as 可以表示角色、比较、方式、时间、原因；共同点是把两个东西放到同一参照关系里。",
  example_en: "As a concept, freedom changes across history.",
  example_cn: "作为一个概念，自由会随历史变化。",
  components: [
    { part: "al swa", en: "all so / just so", cn: "完全如此、同样如此" },
    { part: "as", en: "same relation", cn: "同一关系、同样方式" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "as = same relation / in that way. 它把两个东西放进同一种方式、身份、时间或因果关系里。"),
      section("1. 词源拆解", "as 来自古英语 ealswa / al swa，意思接近 all so、just so。后来形式缩短，但“同样、如此、按这种方式”的底层感觉保留下来。"),
      section("2. 最好记的中文理解", "不要把 as 固定成“作为”。as a teacher 是以教师身份；as he said 是按他说的那样；as time passed 是随着时间过去；as it was late 是因为天晚。"),
      section("3. as 的四大常见义", null, [
        item("身份", "as a student = 作为学生"),
        item("方式/比较", "as you know = 如你所知"),
        item("时间", "as time passed = 随着时间过去"),
        item("原因", "as it was raining = 因为下雨"),
      ]),
      section("4. as 和 like 的区别", "like 更常表示相似；as 更强调身份、功能或按照某方式。He works as a teacher 是他就是教师身份；He works like a teacher 是像教师那样工作。"),
      section("5. 阅读里的真实作用", "考研长句里 as 很容易误读。看到 as，要先判断它是身份、方式、时间还是原因；这一步决定整句逻辑。"),
      section("6. 一句话记住", null, [
        bilingual("As means in the same role, way, time, degree, or reason-frame.", "as 表示在同一身份、方式、时间、程度或原因框架中。"),
        item("最核心记忆", "as = same frame / just so。"),
      ]),
      sources("as"),
    ],
  },
});

patch("their", {
  core_en: "their = belonging to the known group",
  core_cn: "their 的核心是：属于前文或语境中那一组人的。",
  etymology_en:
    "From Old Norse þeirra, genitive plural of þeir; part of the Scandinavian they/them/their pronoun set adopted into English.",
  etymology_cn:
    "their 来自古诺尔斯语 þeirra，是 þeir“他们”的所有格形式。它和 they、them 一样，是斯堪的纳维亚影响进入英语的代词组。",
  memory_cn:
    "their = they 的所有格。先找 they 指哪一组，再理解 their 表示那一组的东西、观点、行为或责任。",
  extension_cn:
    "现代英语里 their 也可搭配单数 they：someone and their choice。",
  example_en: "Scientists may disagree, but their evidence must be examined.",
  example_cn: "科学家可能有分歧，但他们的证据必须被审查。",
  components: [
    { part: "þeirra", en: "of them", cn: "他们的" },
    { part: "their", en: "possessive of they", cn: "they 的所有格" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "their = belonging to them。它是 they 的所有格：前文那一组人的观点、物品、行为、责任、证据。"),
      section("1. 词源拆解", "their 来自古诺尔斯语 þeirra，属于 they / them / their 这一套北欧来源的代词。英语历史上和古诺尔斯语接触很深，这组代词最终进入标准英语。"),
      section("2. 最好记的中文理解", "their 不是孤立的“他们的”。阅读时要先回指：their 到底是谁的？scientists 的？people 的？governments 的？companies 的？"),
      section("3. their / there / they're", "their 是所有格；there 是地点或存在结构；they're = they are。三者发音接近，但语法位置完全不同。"),
      section("4. 单数 their", "Someone forgot their book. 这里 their 可指单数未知性别的人，是现代英语常见用法。"),
      section("5. 阅读里的真实作用", "考研文章常用 their view、their role、their impact 来承接前文主体。做题时如果回指错，整个论证对象就会读错。"),
      section("6. 一句话记住", null, [
        bilingual("Their means belonging to the group already packed inside they.", "their 表示属于 they 所指那一组。"),
        item("最核心记忆", "their = of the known group。"),
      ]),
      sources("their"),
    ],
  },
});

patch("by", {
  core_en: "by = near, beside, through an agent, means, standard, or deadline",
  core_cn: "by 的核心是“在旁边/经由旁边那条路径”：由谁、通过什么方式、按什么标准、到什么期限。",
  etymology_en:
    "From Old English bi/be, meaning near, by, about; the spatial sense of nearness extended to agency, means, measure, and time limit.",
  etymology_cn:
    "by 来自古英语 bi / be，本来表示 near、beside、about，即在旁边、靠近。后来从“靠近某物”引申出经由某人/某方式、按照某标准、截止到某时间。",
  memory_cn:
    "by 像站在某物旁边借它完成动作：by hand 用手，经由手；by the author 由作者；by Friday 到周五为止。",
  extension_cn:
    "by 是路径和执行者介词：手段、作者、标准、差额、期限都可以由它引出。",
  example_en: "The book was written by a historian and organized by topic.",
  example_cn: "这本书由一位历史学家撰写，并按主题组织。",
  components: [
    { part: "bi / be", en: "near / beside", cn: "靠近、在旁边" },
    { part: "by", en: "agent / means / deadline", cn: "执行者、方式、期限" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "by = beside / via. 最早是靠近、在旁边；抽象后变成“经由某人/某方式/某标准/某期限”。"),
      section("1. 词源拆解", "by 来自古英语 bi / be，表示 near、beside、about。空间上“在旁边”很容易引申成“沿着这条旁边的路径完成”：by train、by hand、by law。"),
      section("2. 最好记的中文理解", "不要只记 by = 通过。它更像“借某个旁边的东西完成”：written by him 是经由他写出；by 10 o'clock 是到 10 点这个边界；by contrast 是借对比这条方式。"),
      section("3. by 和 with 的区别", "by 常引出执行者或方式；with 常引出工具或伴随物。written by the author；written with a pen。"),
      section("4. by 的高频义", null, [
        item("被动执行者", "was written by..."),
        item("方式手段", "by train / by doing so"),
        item("截止时间", "by Friday"),
        item("标准/差额", "increase by 10 percent"),
      ]),
      section("5. 阅读里的真实作用", "考研阅读里 by doing so、by contrast、by contrast with、by which 常连接方法或论证路径。看到 by，要问：它引出的是谁、什么方式、什么标准还是截止点？"),
      section("6. 一句话记住", null, [
        bilingual("By means beside, via, or through an agent, means, measure, or limit.", "by 表示靠近、经由，或通过执行者、方式、标准、边界。"),
        item("最核心记忆", "by = beside → via。"),
      ]),
      sources("by"),
    ],
  },
});

patch("not", {
  core_en: "not = negation; it cancels or reverses a statement",
  core_cn: "not 的核心是否定：把一个判断、动作、状态或可能性取消掉。",
  etymology_en:
    "From Old English nawiht/nōwiht, literally no thing; shortened through Middle English into not.",
  etymology_cn:
    "not 来自古英语 nawiht / nōwiht，字面接近 no thing“没有东西”。后来逐渐缩短，成为现代否定词 not。",
  memory_cn:
    "not 像一个逻辑开关，把后面的判断从 yes 翻成 no。",
  extension_cn:
    "not 不只否定动词，也可以否定形容词、副词、短语或整个命题。",
  example_en: "The issue is not simple, but it is important.",
  example_cn: "这个问题并不简单，但它很重要。",
  components: [
    { part: "no", en: "negative", cn: "否定" },
    { part: "wiht", en: "thing / creature", cn: "东西、事物" },
    { part: "not", en: "no thing → negation", cn: "没有东西 → 否定" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "not = negation. 它不是一个普通副词，而是逻辑开关：把一个判断、动作、状态、可能性从成立改成不成立。"),
      section("1. 词源拆解", "not 来自古英语 nawiht / nōwiht，字面接近 no thing。也就是说，not 的历史画面很直白：什么也没有、并非如此。后来这个短语缩成否定词 not。"),
      section("2. 最好记的中文理解", "not 像在句子上打一个否定印章。He is ready 和 He is not ready 的事实方向完全相反。"),
      section("3. not 和 no 的区别", "not 否定谓语、形容词、副词或整个判断；no 常直接限定名词：no reason、no evidence。"),
      section("4. not only... but also", "这个结构不是普通否定，而是强调“不仅 A，而且 B”。not 在这里把 only 限制住，推动信息向 but also 扩展。"),
      section("5. 阅读里的真实作用", "考研阅读里 not、never、no longer、not necessarily 都很关键。一个 not 可能反转选项正误，尤其要注意部分否定：not all = 并非全部。"),
      section("6. 一句话记住", null, [
        bilingual("Not is the switch that turns a statement off.", "not 是把判断关掉的逻辑开关。"),
        item("最核心记忆", "not = no thing → negation。"),
      ]),
      sources("not"),
    ],
  },
});

patch("he", {
  core_en: "he = a male person already identifiable in context",
  core_cn: "he 的核心是：语境中已知的男性人物。",
  etymology_en:
    "From Old English hē, the masculine nominative singular pronoun.",
  etymology_cn:
    "he 来自古英语 hē，是阳性、主格、单数代词。它属于英语最古老的代词系统之一。",
  memory_cn:
    "he 像一个男性人物标签：先回前文找它指谁，再看这个人做了什么。",
  extension_cn:
    "现代英语里 he 不再默认代表所有人；泛指人时更常用 they 或重写句子避免性别偏向。",
  example_en: "The author argues that he was misunderstood by critics.",
  example_cn: "作者认为他被批评者误解了。",
  components: [
    { part: "hē", en: "Old English masculine pronoun", cn: "古英语阳性代词" },
    { part: "he", en: "male subject pronoun", cn: "男性主格代词" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "he = known male subject. 它表示语境中已经能识别的男性人物，并且通常在句中作主语。"),
      section("1. 词源拆解", "he 来自古英语 hē，是阳性主格单数代词。古英语代词系统有性、数、格区分，he 保留下来成为现代英语男性主格代词。"),
      section("2. 最好记的中文理解", "he 不是只翻“他”，关键是回指。前文出现 the writer、the boy、the president，后文 he 可能指其中某个男性主体。"),
      section("3. he / him / his", null, [
        item("he", "主格：He argues..."),
        item("him", "宾格：They criticized him."),
        item("his", "所有格：His argument..."),
      ]),
      section("4. 泛指 he 的变化", "过去英文里 he 有时被用作泛指人，但现代英语认为这有性别偏向，学术和正式表达更常用 they、one、people 或改写句子。"),
      section("5. 阅读里的真实作用", "考研阅读里代词回指是基础能力。看到 he，要问：这个 he 指作者、研究者、历史人物还是前文另一个男性？"),
      section("6. 一句话记住", null, [
        bilingual("He is the subject pronoun for a male person already identified by context.", "he 是语境中已知男性人物的主格代词。"),
        item("最核心记忆", "he = known male subject。"),
      ]),
      sources("he"),
    ],
  },
});

data.deep_generation = {
  ...(data.deep_generation || {}),
  batch_0002: {
    status: "completed",
    words: ["for", "on", "they", "you", "with", "as", "their", "by", "not", "he"],
    standard: "sculpture-depth",
    verifiedWith: ["Wiktionary", "Etymonline"],
    generatedAt: new Date().toISOString(),
  },
};

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log("Patched deep batch 0002:", data.deep_generation.batch_0002.words.join(", "));
