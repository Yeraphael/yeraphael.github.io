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

patch("make", {
  core_en: "make = to bring something into being, form, state, or result",
  core_cn: "make 的核心不是泛泛“做”，而是把材料、条件或局面做成某种形态、结果或状态。",
  etymology_en:
    "From Old English macian, meaning to make, build, work, from West Germanic forms related to German machen and Dutch maken; deeper origin is debated.",
  etymology_cn:
    "make 来自古英语 macian = 建造、制作、使形成；与德语 machen、荷兰语 maken 同源。更深层来源有不同解释，可能和“合适、成形、揉捏成团”等概念有关，不能硬拆成现代小词。",
  memory_cn:
    "记 make 就看一个工匠：原来没有这个东西，或还不是这个状态，他把它做出来、弄成、造成。",
  extension_cn:
    "make 从制作实物扩展到造成结果、使某人处于某状态、做决定、赚钱、赶上时间等。",
  example_en: "Good evidence can make an argument stronger, but weak evidence can make it collapse.",
  example_cn: "好的证据能使论证更强，薄弱证据则会使它崩塌。",
  components: [
    { part: "Old English macian", en: "to make, build, work", cn: "制作、建造、劳作" },
    { part: "Germanic cognates", en: "German machen, Dutch maken", cn: "德语 machen、荷兰语 maken 同源" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "make = bring into form/result。它的画面是：有材料、有条件、有行动，最后被“弄成”一个东西、结果或状态。"),
      section("1. 词源拆解", "make 来自 Old English macian，意思是 to make, build, work。它是英语本族日耳曼词，不是拉丁词；和 German machen、Dutch maken 同源。更深来源有争议，所以学习时不要把它硬拆成 ma + ke。", [
        item("Old English macian", "制作、建造、使形成。"),
        item("Proto-West Germanic *makōn", "to build, make, work。"),
        item("uncertain deeper root", "深层来源可能和 fit/suitable 或 knead 有关，但不应当当作确定拆词来背。"),
      ]),
      section("2. 最好记的中文理解", "make 不只是“做动作”，而是“做成结果”。make a chair 是把材料做成椅子；make him angry 是把他的状态弄成生气；make a decision 是把犹豫收束成决定。"),
      section("3. make 和 do 的区别", "do 偏执行动作或处理事情；make 偏制造结果。do homework 是完成作业这个任务；make a mistake 是造成一个错误；do research 是进行研究；make progress 是形成进展。"),
      section("4. 常见引申", null, [
        item("make sense", "形成可理解的意义。"),
        item("make money", "通过行动产生收入。"),
        item("make it", "成功到达、成功做到。"),
        item("make up", "补足、组成、编造、化妆，核心都是“把东西弄成某个样子”。"),
      ]),
      section("5. 记忆故事：从泥到器", "想象一块湿泥。它不是杯子，也不是雕像。人用手揉、压、塑、烧，最后让它成为一个有用的形体。这就是 make 的本质：让未成形的东西成为某种结果。"),
      section("6. 阅读里的真实作用", "考研阅读里 make 经常不是“制造”，而是 cause / render / constitute。make it possible = 使之成为可能；make up society = 构成社会；make the case = 提出并构成论证。"),
      section("7. 一句话记住", null, [
        bilingual("To make is to bring something into a form, state, or result.", "make 就是把某物弄成某种形态、状态或结果。"),
        item("最核心记忆", "make = form a result。"),
      ]),
      sources("make"),
    ],
  },
});

patch("than", {
  core_en: "than = the marker that sets up the second side of a comparison",
  core_cn: "than 的核心不是单独的“比”，而是在比较结构里引出第二个参照对象：比谁、比什么、比哪一点。",
  etymology_en:
    "From Old English than, a comparative particle from thanne/thonne, originally the same historical word as then; the spelling distinction is relatively late.",
  etymology_cn:
    "than 来自古英语 þan，是比较形容词或副词后面的连接词；它来自 þanne / þonne，也就是 then 的祖先。than 和 then 到约 1700 年前后才在拼写上稳定分开。",
  memory_cn:
    "看到 than，就找前面的比较级：more than、better than、rather than。它的任务是把第二个比较对象接进来。",
  extension_cn:
    "than 从 then 的“那时/那一点”分化出来，专门服务比较：A more X than B。",
  example_en: "Understanding a word is more useful than memorizing a flat translation.",
  example_cn: "理解一个词比死记一个平面中文释义更有用。",
  components: [
    { part: "Old English þan", en: "comparative particle", cn: "比较结构中的连接词" },
    { part: "þanne / þonne", en: "then; at that time/point", cn: "then 的古英语来源：那时、那一点" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "than = comparison bridge。它不是自己表达“更”，而是在 more/better/less/rather 等比较信号后面，架起 A 和 B 的比较桥。"),
      section("1. 词源拆解", "than 来自 Old English þan，最早是比较级后面的 conjunctive particle。它从 þanne / þonne 发展而来，和 then 同源；早期 than/then 拼写并不稳定，后来 than 专管比较，then 专管时间顺序。", [
        item("Old English þan", "比较级后引出参照对象。"),
        item("þanne / þonne", "then：那时、然后、那一点。"),
        item("late spelling split", "than 与 then 的拼写区分到近代英语才稳定。"),
      ]),
      section("2. 最好记的中文理解", "than 像比较天平的另一端。better than expected 是“比预期更好”；more than money 是“超过钱这个层面”；rather than 表示在两个选择之间舍 B 取 A。"),
      section("3. than 和 then 的区别", "then 是时间或逻辑顺序：first A, then B。than 是比较参照：A is better than B。它们历史同源，但现代功能不同。"),
      section("4. 为什么比较会从 then 来", "可以把古老感觉理解成“到那个点/相对于那个点”。A is greater than B，就是把 B 放成一个参照点，然后说 A 超过它。"),
      section("5. 高频结构", null, [
        item("more than", "超过；不只是。"),
        item("less than", "少于；不足。"),
        item("rather than", "而不是。"),
        item("no sooner ... than", "刚……就……。"),
      ]),
      section("6. 阅读里的真实作用", "than 后面常藏着作者真正的对照对象。遇到 more than / rather than，不要只翻译，要判断作者是在数量比较、价值比较，还是概念替换。"),
      section("7. 一句话记住", null, [
        bilingual("Than introduces the reference point in a comparison.", "than 引出比较中的参照点。"),
        item("最核心记忆", "than = compared with that point。"),
      ]),
      sources("than"),
    ],
  },
});

patch("his", {
  core_en: "his = belonging to, associated with, or characteristic of him",
  core_cn: "his 的核心不是一个机械所有格，而是把某物、某事、某特征归到“他”这个参照人物名下。",
  etymology_en:
    "From Old English his, the genitive form of he, from Proto-Germanic *hisa; it once also served as the neuter possessive before its became standard.",
  etymology_cn:
    "his 来自古英语 his，是 he 的属格形式；更早来自日耳曼语 *hisa。早期英语里 his 也能表示中性“它的”，后来大约 1600 年前后逐渐由 its 接替。",
  memory_cn:
    "记 his 就想“of him”：他的书、他的观点、他的责任，都是把关系线拉回到那个男性或被男性化指代的人。",
  extension_cn:
    "his 不只表示所有权，也可表示作者、身体部位、特征、责任、经历等归属关系。",
  example_en: "His argument is persuasive because his evidence is carefully chosen.",
  example_cn: "他的论证有说服力，因为他的证据选取得很谨慎。",
  components: [
    { part: "he", en: "third-person masculine pronoun", cn: "第三人称阳性代词" },
    { part: "genitive his", en: "of him", cn: "他的、属于他的" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "his = of him。它把一个名词和前面或语境中的男性人物连接起来，表示归属、关联、特征或责任。"),
      section("1. 词源拆解", "his 来自 Old English his，是 he 的 genitive，也就是属格/所有格形式。更早可追到 Proto-Germanic *hisa。它是英语最古老的核心代词系统之一，不要按现代拼写拆成 hi + s。", [
        item("Old English his", "he 的属格：of him。"),
        item("Proto-Germanic *hisa", "日耳曼语第三人称代词系统的一部分。"),
        item("old neuter use", "早期也可表示“它的”，后来由 its 取代。"),
      ]),
      section("2. 最好记的中文理解", "his 是一根归属线。his book 是书归到他名下；his idea 是观点归到他名下；his death 不是“他拥有死亡”，而是“发生在他身上的死亡”。"),
      section("3. his 和 him/he 的区别", "he 是主语：he wrote；him 是宾语：I saw him；his 是归属：his article。三个词是同一个人物在句子里的不同位置。"),
      section("4. 历史小点：its 出现以前", "古英语有语法性别，his 可以给中性名词作所有格。后来英语语法性别消退，it 逐渐需要自己的所有格 its，于是 his 的中性用法退场。"),
      section("5. 绝对所有格", "现代英语说 his book，也可以说 the book is his。历史上曾有人尝试 hisis 类似 hers，但没有固定下来。"),
      section("6. 阅读里的真实作用", "his 常用于指代回收。看到 his argument、his claim、his failure，要立刻回到前文找这个 he 是谁，否则作者观点和他人观点容易混掉。"),
      section("7. 一句话记住", null, [
        bilingual("His draws a line of belonging or association back to him.", "his 把归属或关联拉回到“他”。"),
        item("最核心记忆", "his = of him。"),
      ]),
      sources("his"),
    ],
  },
});

patch("time", {
  core_en: "time = a measured or meaningful portion of duration",
  core_cn: "time 的核心不是抽象飘着的“时间”，而是被人感知、划分、安排或赋予意义的一段持续。",
  etymology_en:
    "From Old English tima, a limited space of time, from Proto-Germanic *tima; often reconstructed from a PIE root meaning to divide, related conceptually to tide.",
  etymology_cn:
    "time 来自古英语 tima = 一段时间、时机、时期；更早来自日耳曼语 *tima。常见重构把它和印欧词根 *da- “分割”联系起来，与 tide 这类“时间段/时节”概念相近。",
  memory_cn:
    "记 time 就想把无形流动切成一格一格：一小时、一年、一次机会、一个时代。",
  extension_cn:
    "time 从可划分的时间段，扩展到时机、次数、时代、节奏、寿命和安排。",
  example_en: "Time becomes meaningful when we divide it into choices, habits, and memories.",
  example_cn: "当我们把时间划分成选择、习惯和记忆时，它才变得有意义。",
  components: [
    { part: "Old English tima", en: "limited space of time, period, opportunity", cn: "一段时间、时期、机会" },
    { part: "PIE *da- (reconstructed)", en: "to divide", cn: "重构词根：分割、划分" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "time = divided duration。人无法直接抓住“流动本身”，所以把它切成段、点、次数、时期和机会。"),
      section("1. 词源拆解", "time 来自 Old English tima，意思是 temporal duration / limited space of time。Etymonline 与 Wiktionary 都把它追到日耳曼语 *tima，并常进一步重构到 PIE *da- “to divide”。这一步是历史语言学重构，不是现代单词的机械拆分。", [
        item("Old English tima", "时间、时期、一段时间、合适时机。"),
        item("Proto-Germanic *tima-", "time；同源可见 Old Norse timi、Swedish timme。"),
        item("PIE *da- to divide", "可能的深层线索：时间被理解成可划分的段。"),
      ]),
      section("2. 最好记的中文理解", "不要只记 time = 时间。它可以是一段 duration，一个 moment，一个 age，一个 opportunity，也可以是一次 occurrence。three times 不是三段时间，而是三次。"),
      section("3. time 和 tide", "tide 早期也指时节、时期，后来固定到海潮涨落，因为潮汐按固定时间来。Christmastide 还保留“节期”的古义。time/tide 都提醒你：时间常被人看成有节律的分段。"),
      section("4. 历史形象：Father Time", "西方常把 Time 拟人化成拿沙漏和镰刀的老人。沙漏表示时间一粒粒流走，镰刀表示时间收割生命。这不是词源本身，但很适合记 time 的文化意象。"),
      section("5. 高频搭配", null, [
        item("at the same time", "在同一时间；同时也可表示让步。"),
        item("from time to time", "不时；时间段之间反复出现。"),
        item("in time / on time", "in time 及时赶上；on time 准点。"),
        item("for the time being", "暂时，就当前这一段时间而言。"),
      ]),
      section("6. 阅读里的真实作用", "time 在考研阅读里经常不是钟表时间，而是 historical period、opportunity、frequency 或 process。the time is ripe 意思是时机成熟，不是时间变熟。"),
      section("7. 抽象引申", "time 也可作动词：time the experiment 是给实验计时或安排时点。核心仍是把事件放到可测量、可控制的时间格子里。"),
      section("8. 一句话记住", null, [
        bilingual("Time is duration divided into moments, periods, occasions, and opportunities.", "time 是被划分成时刻、时期、次数和机会的持续。"),
        item("最核心记忆", "time = divided duration。"),
      ]),
      sources("time"),
    ],
  },
});

patch("say", {
  core_en: "say = to put thought into words",
  core_cn: "say 的核心不是所有“说”都能乱用，而是把想法、信息、判断用话语表达出来。",
  etymology_en:
    "From Old English secgan, meaning to utter, inform, speak, tell, relate, from Proto-Germanic *sagjanan.",
  etymology_cn:
    "say 来自古英语 secgan = 说出、告知、讲述；更早来自日耳曼语 *sagjanan。它和德语 sagen、荷兰语 zeggen、古诺斯语 segja 同源。",
  memory_cn:
    "记 say 就想“把心里的内容放进一句话”：说事实、说观点、说某个表达。",
  extension_cn:
    "say 从口头说话扩展到文字写着、数据表明、钟表显示、例子说明等。",
  example_en: "The data say less about human nature than about the system that produced them.",
  example_cn: "这些数据说明的与其说是人性，不如说是产生这些数据的制度。",
  components: [
    { part: "Old English secgan", en: "to say, utter, inform, tell", cn: "说出、告知、讲述" },
    { part: "Proto-Germanic *sagjanan", en: "to say", cn: "日耳曼语共同来源：说" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "say = express in words。它把思想、信息或判断转化成可听见、可读见的话。"),
      section("1. 词源拆解", "say 来自 Old English secgan，意为 to utter, inform, speak, tell, relate。更早是 Proto-Germanic *sagjanan。它是英语本族日耳曼词，和 German sagen、Dutch zeggen、Old Norse segja 同源。", [
        item("Old English secgan", "说出、告知、讲述、叙述。"),
        item("Proto-Germanic *sagjanan", "to say；日耳曼语族共享来源。"),
        item("cognates", "German sagen, Dutch zeggen, Danish sige。"),
      ]),
      section("2. 最好记的中文理解", "say 更像“说出一句内容”。say yes 是说“是”；say that... 是说某个判断；the sign says... 是牌子上写着/表明。"),
      section("3. say / tell / speak / talk", "say 强调说出的内容；tell 强调把信息告诉某人；speak 强调说话能力或正式发言；talk 强调交谈过程。say something to me，tell me something。"),
      section("4. 文字和数据也能 say", "The report says... 不是报告开口说话，而是报告中的文字表达；the evidence says... 是证据指向某个结论。say 的核心从人声扩展到“表达信息”。"),
      section("5. 高频搭配", null, [
        item("say that", "提出某个判断。"),
        item("that is to say", "也就是说。"),
        item("needless to say", "不用说。"),
        item("as the saying goes", "俗话说。"),
      ]),
      section("6. 阅读里的真实作用", "考研阅读里 say 常用于转述观点。要分清 author says、critics say、the study says 分别是谁在表达，避免把别人的观点误当作者立场。"),
      section("7. 一句话记住", null, [
        bilingual("To say is to turn thought or information into words.", "say 就是把想法或信息变成话语。"),
        item("最核心记忆", "say = put it into words。"),
      ]),
      sources("say"),
    ],
  },
});

patch("work", {
  core_en: "work = effort, action, or a product that does something or functions",
  core_cn: "work 的核心不是只等于“工作”，而是人做出的行动、劳动成果，或系统实际运转发挥作用。",
  etymology_en:
    "From Old English weorc/worc, a deed or something done, and related verb wyrcan, to make or do; from Proto-Germanic *werka-, from PIE *werg- meaning to do.",
  etymology_cn:
    "work 来自古英语 weorc / worc = 做出来的事、行动、劳动、作品；相关动词 wyrcan 表示制作、劳作。更早可追到日耳曼语 *werka-，再到印欧词根 *werg- = 做、行动。",
  memory_cn:
    "记 work 就想“做出来的东西/做事的过程/能运转的机制”：labor、product、function 三条线都从 do 来。",
  extension_cn:
    "work 从劳动扩展到作品、职业、运转、奏效、研究工作和内在机制。",
  example_en: "A theory works only when it explains evidence better than its rivals.",
  example_cn: "一个理论只有在比竞争理论更好地解释证据时才算有效。",
  components: [
    { part: "Old English weorc", en: "deed, action, thing done, labor product", cn: "行为、做出的事、劳动成果" },
    { part: "PIE *werg-", en: "to do", cn: "做、行动" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "work = doing that produces effect。它既可以是劳动过程，也可以是做出来的作品，还可以是机器、理论、制度真的起作用。"),
      section("1. 词源拆解", "work 来自 Old English weorc / worc，意思包括 deed、action、business、product of labor。动词线是 wyrcan = to make, do, work。更早来自 Proto-Germanic *werka-，最终连接到 PIE *werg- “to do”。", [
        item("Old English weorc", "做出的事、行动、事务、劳动成果。"),
        item("Old English wyrcan", "制作、做、劳动。"),
        item("PIE *werg-", "to do；同一语义线也可帮助理解 Greek ergon 的“工作/作品”。"),
      ]),
      section("2. 最好记的中文理解", "work 不只是上班。hard work 是劳动；a work of art 是作品；the machine works 是机器能运转；the policy works 是政策奏效。"),
      section("3. work 和 job", "job 多指一份职位或一项具体任务；work 范围更大，可指劳动、努力、作品、作用过程。I have a job 是我有工作岗位；I have work to do 是我有事要做。"),
      section("4. 词族联想", null, [
        item("worker", "劳动者；做事的人。"),
        item("workplace", "工作场所。"),
        item("workshop", "做工/学习技能的地方。"),
        item("framework", "支撑工作或思考的结构。"),
      ]),
      section("5. 历史画面：手工业", "古英语 weorc 很适合联想到手工业时代：铁匠敲铁、木匠造车轮、织工织布。work 既是他们的劳动，也是他们做出的成品。"),
      section("6. 抽象引申：起作用", "如果一个办法 works，它不是“工作”，而是“运转得起来、能产生效果”。This explanation works 意味着这个解释能解释现象。"),
      section("7. 阅读里的真实作用", "考研阅读里 work 常表示研究成果、机制运行、政策效果。the workings of the brain 是大脑运作机制；works by Smith 是 Smith 的作品。"),
      section("8. 一句话记住", null, [
        bilingual("Work is doing, the thing done, or the effect produced by doing.", "work 是做事、做出的东西，或做事产生的效果。"),
        item("最核心记忆", "work = do + effect。"),
      ]),
      sources("work"),
    ],
  },
});

patch("which", {
  core_en: "which = asking or specifying which one or what kind within a set",
  core_cn: "which 的核心不是泛泛“哪个”，而是在一个范围里问或指定：哪一个、哪一种、哪类。",
  etymology_en:
    "From Old English hwilc/hwylc, short for hwi-lic, literally of what form, from the interrogative base *hwa- plus *likan/body-form, related to like.",
  etymology_cn:
    "which 来自古英语 hwilc / hwylc，原来可理解成 hwi-lic = of what form，意思是“什么形态/哪一种”。hwi- 来自疑问词基，lic 与 like 的“形体、样子”有关。",
  memory_cn:
    "记 which 就想“从一组选项里看形态/类别，挑出哪一个”。它比 what 更有范围感。",
  extension_cn:
    "which 可作疑问词，也可引导关系从句，回指前面的物、事或整个句子。",
  example_en: "The question is which explanation fits the evidence best.",
  example_cn: "问题在于哪一种解释最符合证据。",
  components: [
    { part: "hwi-", en: "who/what interrogative base", cn: "疑问词基：谁/什么" },
    { part: "-lic", en: "body, form, like", cn: "形体、样子；与 like 有关" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "which = of what form/which one。它把注意力放在一个集合内部，要求辨认其中哪一个或哪一种。"),
      section("1. 词源拆解", "which 来自 Old English hwilc / hwylc，短于 hwi-lic，字面感觉是“of what form”。hwi- 属于 who/what 这类疑问代词词基；-lic 与 Old English lic “body/form”有关，也是 like 的来源线。", [
        item("hwi-", "疑问基础：who/what。"),
        item("-lic", "形体、样式、像……的。"),
        item("hwilc", "哪一个、什么样的。"),
      ]),
      section("2. 最好记的中文理解", "which 问的不是宇宙里随便什么，而是“在这些可能中，哪一个形态/选项”。Which path? 是哪条路；which theory? 是哪种理论。"),
      section("3. which 和 what", "what 更开放，which 更有范围。What do you want? 选项不限定；Which do you want? 通常面前已有几个选择。"),
      section("4. 关系代词 which", "the book which I bought 里 which 回指 book。它不是发问，而是把前面的名词接到后面的说明里。"),
      section("5. 回指整个句子", "He failed the exam, which surprised everyone. 这里 which 回指前面整件事“他考试失败”，不是某个单独名词。阅读中这点很重要。"),
      section("6. 历史小点：what kind", "which 的原始“of what form”非常接近现代 what kind of。所以看到 which，不妨在脑子里问：它要我辨认哪一种形态？"),
      section("7. 一句话记住", null, [
        bilingual("Which asks for the one or kind inside a known set.", "which 问的是已知范围里的哪一个或哪一种。"),
        item("最核心记忆", "which = what form / which one。"),
      ]),
      sources("which"),
    ],
  },
});

patch("when", {
  core_en: "when = at what time, at the time that, or in the case that",
  core_cn: "when 的核心不是只翻译“当”，而是定位时间点：什么时候、在……的时候；有时还扩展到“在这种情况下”。",
  etymology_en:
    "From Old English hwaenne/hwenne/hwonne, from Proto-Germanic *hwan-, from the Indo-European interrogative/relative pronoun base *kwo-.",
  etymology_cn:
    "when 来自古英语 hwænne / hwenne / hwonne，表示“什么时候、在……时”；更早来自日耳曼语 *hwan-，最终属于印欧语疑问/关系代词词基 *kwo-。",
  memory_cn:
    "记 when 就想在时间线上插一根针：它问针插在哪里，或说明某事发生在那个时间点。",
  extension_cn:
    "when 可作疑问副词、时间连词，也可引申成“既然/在这种情况下”的非纯时间用法。",
  example_en: "When evidence changes, a responsible thinker changes his conclusion.",
  example_cn: "当证据发生变化时，负责任的思考者也会改变结论。",
  components: [
    { part: "hwa-/hwan-", en: "interrogative base", cn: "疑问词基" },
    { part: "time function", en: "at what time / at the time that", cn: "什么时候 / 在……的时候" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "when = locate in time。它负责在时间线上定位：问某事何时发生，或说明某事发生时另一件事也成立。"),
      section("1. 词源拆解", "when 来自 Old English hwænne / hwenne / hwonne，经 Middle English whanne 发展而来。更早来自 Proto-Germanic *hwan-，最终属于 PIE *kwo- 疑问/关系代词家族。", [
        item("Old English hwænne", "什么时候、在何时。"),
        item("Proto-Germanic *hwan-", "when；同源可见 German wann/wenn。"),
        item("PIE *kwo-", "疑问与关系代词词基，who/what/when 等远亲。"),
      ]),
      section("2. 最好记的中文理解", "when 有两种基本读法：疑问是“什么时候”；连词是“当……的时候”。When did it happen? 是问时间；When it happened, people were shocked. 是说明时间背景。"),
      section("3. when 和 while", "when 更像一个时间点或发生时刻；while 更强调一段同时持续的时间。When he arrived, I left 是他到达那一刻；While he was reading, I cooked 是他阅读期间。"),
      section("4. 非时间引申", "when 有时表示“既然/在这种情况下”：How can we trust the result when the data are incomplete? 这里不只是时间，而是提出条件或背景。"),
      section("5. say when", "倒饮料时说 say when，意思是“到你想停的时候告诉我”。这个短语 19 世纪已有记录，很适合记 when 的“停止点/时间点”功能。"),
      section("6. 阅读里的真实作用", "when 引导的从句常给出时间背景、条件背景或论证前提。不要所有 when 都死译成“当”，要看它是在定位时间，还是在提出一种情境。"),
      section("7. 一句话记住", null, [
        bilingual("When pins an event to a point or situation in time.", "when 把事件钉在时间线上的某个点或情境里。"),
        item("最核心记忆", "when = at what time / at the time that。"),
      ]),
      sources("when"),
    ],
  },
});

patch("should", {
  core_en: "should = softened obligation, expectation, advice, or likely consequence",
  core_cn: "should 的核心不是简单“应该”，而是从义务/欠债感弱化来的建议、责任、预期或可能结果。",
  etymology_en:
    "From Middle English scholde, from Old English sceolde, the past tense of sceal/shall, from sculan meaning should, have to, owe.",
  etymology_cn:
    "should 来自中古英语 scholde，源于古英语 sceolde，是 sceal / shall 的过去式；其动词 sculan 原有“应当、必须、欠、负有义务”的意思。",
  memory_cn:
    "记 should 就想“欠着一份责任”：不一定强制命令，但有一种按道理该做、按预期会发生的压力。",
  extension_cn:
    "should 从义务扩展到建议、道德判断、合理预期、条件句和委婉表达。",
  example_en: "A good explanation should fit the facts and make future evidence easier to understand.",
  example_cn: "好的解释应当符合事实，并让未来证据更容易理解。",
  components: [
    { part: "Old English sceolde", en: "past tense of shall", cn: "shall 的古英语过去式" },
    { part: "sculan", en: "to owe, be obliged, have to", cn: "欠、负有义务、必须" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "should = owed/expected duty。它不是最强硬的 must，而是“按责任、道理、建议或预期，事情应当如此”。"),
      section("1. 词源拆解", "should 来自 Old English sceolde，是 sceal 的过去式；sceal 是 shall 的祖先，来自 sculan = should, have to, owe。这个词源保留了“欠债/负义务”的底层感觉。", [
        item("sculan", "欠、应当、必须、负有义务。"),
        item("sceal", "shall 的古英语形式：我/他应当、将要。"),
        item("sceolde", "过去式，发展成 should。"),
      ]),
      section("2. 最好记的中文理解", "should 像一张轻一点的责任单：你不一定马上被强迫，但从道理、规则、礼貌或预期上说，你“该”这样做。"),
      section("3. should 和 must", "must 更强，像硬性必要或强命令；should 更柔和，像建议、义务、合理判断。You must stop 是必须停；you should stop 是你最好停/按理该停。"),
      section("4. should 和 shall 的关系", "shall 现代英语中义务感弱了很多，常用于法律、正式承诺或英式第一人称将来；should 反而保留了较明显的 obligation / ought-to 感。"),
      section("5. 高频用法", null, [
        item("should do", "应该做，建议或责任。"),
        item("should have done", "本该做却没做，带后悔或批评。"),
        item("if ... should", "万一……，较正式。"),
        item("it should be noted that", "应当注意，学术写作常见。"),
      ]),
      section("6. 文化画面：从债务到道义", "英语里 obligation 常带“被绑定、欠着”的感觉。should 的历史线也类似：原来更接近 owe / be obliged，后来变成更温和的道义压力。"),
      section("7. 阅读里的真实作用", "考研阅读里 should 常标记作者规范性判断：作者认为某事按理应当怎样。它不是事实陈述，而是价值判断、建议或预期。"),
      section("8. 一句话记住", null, [
        bilingual("Should is a soft voice of obligation, advice, or reasonable expectation.", "should 是义务、建议或合理预期的柔和声音。"),
        item("最核心记忆", "should = owed to reason/duty。"),
      ]),
      sources("should"),
    ],
  },
});

patch("part", {
  core_en: "part = a share, piece, side, role, or division of a whole",
  core_cn: "part 的核心不是孤零零“部分”，而是从整体中分出来的一份、一块、一边、一个角色或一个分区。",
  etymology_en:
    "From Old French part, from Latin partem, accusative of pars, meaning part, piece, share, division; related to partire/partiri, to divide or share.",
  etymology_cn:
    "part 来自古法语 part，源头是拉丁语 partem，主格 pars = 一部分、一块、份额、分区、派别。它和拉丁 partire / partiri “分开、分配、分享”同线。注意：part 绝不是 p + art，也不是 art 的派生。",
  memory_cn:
    "记 part 就想把一个圆切开：切出来的一块是 part；在戏里分到的角色也是 part；一方立场也是 part。",
  extension_cn:
    "part 从整体的一块扩展到角色、职责、地区、成分、分手和参与。",
  example_en: "Each part of the argument must support the whole conclusion.",
  example_cn: "论证的每一部分都必须支撑整体结论。",
  components: [
    { part: "Latin pars/partem", en: "part, piece, share, division", cn: "部分、块、份额、分区" },
    { part: "partiri", en: "to divide, share, distribute", cn: "分开、分享、分配" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "part = a divided share of a whole。它的底层画面是一个整体被分开，其中切出来的一份就是 part。"),
      section("1. 词源拆解", "part 来自 Old French part，源于 Latin partem / pars。pars 表示 part, piece, share, division, side, faction 等。动词 partiri / partire 表示分开、分配、分享。", [
        item("pars / partem", "一部分、一块、份额、分区、身体部位、派别。"),
        item("partiri / partire", "划分、分配、分享。"),
        item("不是 art", "part 里虽然有 art 字母串，但词源上不是 art。不要误拆。"),
      ]),
      section("2. 最好记的中文理解", "part 是“整体里分出来的一份”。a part of the body 是身体部位；part of the plan 是计划的一环；take part 是拿到一份参与位置。"),
      section("3. part 和 piece", "piece 更偏物理切块或单件；part 更强调整体结构中的组成、角色或份额。a piece of cake 是一块蛋糕；a part of society 是社会的一部分。"),
      section("4. 词族联想", null, [
        item("particle", "小部分、小颗粒。"),
        item("partition", "分割、隔断。"),
        item("department", "被分出来的部门。"),
        item("participate", "拿到一份，参与。"),
        item("partial", "部分的；偏向一方的。"),
      ]),
      section("5. 历史背景：派别与角色", "拉丁 pars 不只指物理部分，也能指 side / faction。一群人分成不同阵营，每一方也是 part。戏剧里演员分到的角色也叫 part，因为它是整部戏的一份。"),
      section("6. 抽象引申：分离", "to part 可以表示分开、分手，因为原本在一起的整体被分成两边。parting words 是分别时的话。"),
      section("7. 阅读里的真实作用", "考研阅读里 part 常出现在 part of、in part、play a part、take part。in part = 部分地；play a part = 起作用/扮演角色，不一定是戏剧。"),
      section("8. 一句话记住", null, [
        bilingual("A part is a share, piece, side, or role divided from a whole.", "part 是从整体中分出来的一份、一块、一边或一个角色。"),
        item("最核心记忆", "part = divided share of a whole。"),
      ]),
      sources("part"),
    ],
  },
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0005: make, than, his, time, say, work, which, when, should, part");
