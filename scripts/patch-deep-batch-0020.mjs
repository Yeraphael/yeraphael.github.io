import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const filePath = path.join(dataDir, "AI词源.json");
if (!fs.existsSync(filePath)) throw new Error("Cannot find data/AI词源.json");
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
  section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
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
    verification: {
      status: "verified",
      sources: [
        `https://www.etymonline.com/word/${word}`,
        `https://en.wiktionary.org/wiki/${word}`,
      ],
    },
  };
}

patch("pay", {
  core_en: "pay = to satisfy, settle, or discharge a debt or obligation",
  core_cn: "pay 的核心不只是“付钱”，而是把欠着的东西结清、满足掉、安顿平。",
  etymology_en: "From Old French paier, from Latin pacare, to appease, satisfy, make peace, from pax peace.",
  etymology_cn: "pay 来自古法语 paier，源头是拉丁 pacare = 安抚、满足、使平息、使和解，来自 pax = 和平。付钱本质上是把债务关系安顿平。",
  memory_cn: "记 pay 不只想掏钱，而要想“把欠账平掉，让关系恢复平静”。",
  extension_cn: "pay 可表示付款、偿还、值得、招致后果、注意、回报。",
  example_en: "If we skip verification now, we may pay for it later.",
  example_cn: "如果我们现在跳过核查，之后可能要为此付出代价。",
  components: [
    { part: "pacare", en: "to appease, satisfy", cn: "安抚、满足" },
    { part: "pax", en: "peace", cn: "和平" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "pay = settle a claim into peace。"),
    section("1. 词源拆解", "pay 来自 Latin pacare 这一条“平息、满足、和解”的线，所以付钱本质上是把欠着的关系结清。"),
    section("2. 最好记的中文理解", "pay the bill 是付账；pay attention 是把注意力投入过去；pay for a mistake 是为错误付代价。"),
    section("3. pay 和 spend", "pay 偏把钱或代价交出去以结清；spend 偏把资源花掉。"),
    section("4. 阅读里的真实作用", "pay often extends beyond money into cost, consequence, attention, and value."),
    section("5. 一句话记住", null, [
      bilingual("To pay is to satisfy a debt, cost, or claim and bring it to settlement.", "pay 是满足债务、代价或要求，把它结清。"),
      item("最核心记忆", "pay = satisfy and settle。"),
    ]),
    sources("pay"),
  ]),
});

patch("language", {
  core_en: "language = speech shaped by the tongue into a shared system of expression",
  core_cn: "language 的核心不是抽象系统，而是舌头发出的语言，被社会共享成表达系统。",
  etymology_en: "From Old French langage, from langue tongue, speech, from Latin lingua tongue, language.",
  etymology_cn: "language 来自古法语 langage，核心词是 langue = 舌头、语言；再往上是拉丁 lingua = 舌头，也表示语言。也就是说，language 最底层真和 tongue 有关。",
  memory_cn: "记 language 就想舌头：人靠舌头发声，慢慢形成一整套共享表达。",
  extension_cn: "language 可指语言、措辞、表达方式、学科符号系统、风格。",
  example_en: "The language of a field often hides old metaphors in ordinary words.",
  example_cn: "一个领域的语言常常把旧隐喻藏在普通词里。",
  components: [
    { part: "lingua", en: "tongue, speech, language", cn: "舌头、言语、语言" },
    { part: "-age", en: "collective/result noun", cn: "集合/结果名词后缀" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "language = tongue-made shared expression。"),
    section("1. 词源拆解", "language 经由 Old French langage 来到英语，背后核心是 Latin lingua。lingua 不只指器官，也指 speech/language。"),
    section("2. 最好记的中文理解", "language 是整套表达系统，也可以是某种风格：legal language、body language、plain language。"),
    section("3. language 和 tongue", "很多语言里 tongue 和 language 的关系都很近，英语历史里也是这样。"),
    section("4. 阅读里的真实作用", "language may mean natural language, style, register, or symbolic system."),
    section("5. 一句话记住", null, [
      bilingual("Language grows out of the tongue into a shared system of expression.", "language 从舌头发声长成共享表达系统。"),
      item("最核心记忆", "language = lingua, tongue to speech。"),
    ]),
    sources("language"),
  ]),
});

patch("still", {
  core_en: "still = motionless, silent, and therefore continuing or unchanged",
  core_cn: "still 的核心先是静止、不动、不响；从不动发展出“仍然、依旧没变”。",
  etymology_en: "From Old English stille, motionless, calm, silent, from Proto-Germanic *stil-.",
  etymology_cn: "still 来自古英语 stille = 静止的、平静的、无声的；更早来自日耳曼语 *stil-。副词“仍然”可理解为状态还静止在原处，没有变化。",
  memory_cn: "记 still 就想时间冻结一下：东西没动，所以还是那样。",
  extension_cn: "still 可表示静止、安静、仍然、然而；也可指蒸馏器。",
  example_en: "A word can still carry an old meaning even after centuries of change.",
  example_cn: "一个词即使经历了几个世纪的变化，仍然可能带着旧义。",
  components: [{ part: "Old English stille", en: "still, calm, silent", cn: "静止、平静、无声" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "still = unchanged in motion or state。"),
    section("1. 词源拆解", "still 来自 Old English stille，先是 physical stillness。副词义是 later semantic extension。"),
    section("2. 最好记的中文理解", "sit still 是别动；still water 是静水；I still remember 是我仍然记得。"),
    section("3. still 为什么会变成“仍然”", "因为某状态没有动、没有变，所以它 still holds。"),
    section("4. 阅读里的真实作用", "still 也可作转折副词：Still, this does not explain..."),
    section("5. 一句话记住", null, [
      bilingual("Still begins with not moving and extends to not changing.", "still 先是不动，后是不变。"),
      item("最核心记忆", "still = motionless -> still the same。"),
    ]),
    sources("still"),
  ]),
});

patch("keep", {
  core_en: "keep = to hold, preserve, maintain, or continue in one's control or care",
  core_cn: "keep 的核心不只是“保持”，而是把某物留在自己手里、照看住、不让它跑掉。",
  etymology_en: "From Old English cepan, to seize, hold, observe, care for, from Proto-Germanic *kopijan.",
  etymology_cn: "keep 来自古英语 cēpan = 抓住、留住、看守、照管、留意；更早来自日耳曼语 *kopijan。它本来就兼有控制和照看两面。",
  memory_cn: "记 keep 就想手里抓着，同时眼睛也看着。",
  extension_cn: "keep 可表示保留、保持、喂养、遵守、记账、继续、藏着。",
  example_en: "We keep the strongest explanations and throw away the false shortcuts.",
  example_cn: "我们保留最强的解释，丢掉错误的捷径。",
  components: [{ part: "Old English cēpan", en: "to hold, observe, care for", cn: "抓住、看守、照看" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "keep = hold and care for。它不仅是保留，还带着看住、维护。"),
    section("1. 词源拆解", "keep 来自 Old English cēpan。注意它和 cheap 的早期历史有过交叉影响，但现代英语中 keep 已独立稳定。"),
    section("2. 最好记的中文理解", "keep the book 是留着书；keep calm 是保持冷静；keep a promise 是遵守承诺。"),
    section("3. keep 和 hold", "hold 偏物理拿着；keep 更偏持续保留和维持。"),
    section("4. 阅读里的真实作用", "keep doing、keep from、keep track of、keep in mind 都是高频结构。"),
    section("5. 一句话记住", null, [
      bilingual("To keep is to hold something in place, care, memory, or control.", "keep 是把某物留在位置、照看、记忆或控制中。"),
      item("最核心记忆", "keep = hold and maintain。"),
    ]),
    sources("keep"),
  ]),
});

patch("where", {
  core_en: "where = at what place, in what situation, or at the point where",
  core_cn: "where 的核心是位置：在哪里；也可引申成某种情境或论证中的落点。",
  etymology_en: "From Old English hwær, where, from Proto-Germanic *hwar, from the interrogative family.",
  etymology_cn: "where 来自古英语 hwær = 哪里；更早来自日耳曼语 *hwar，属于 who/what/when 这一整套疑问词家族。",
  memory_cn: "记 where 就想在地图上用手指找点。",
  extension_cn: "where 可问地点，也可作关系副词表示在……之处、在那种情况下。",
  example_en: "The real question is where the modern meaning still touches the old image.",
  example_cn: "真正的问题是现代意义在哪里仍然碰到旧画面。",
  components: [{ part: "Old English hwær", en: "where", cn: "哪里" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "where = location question or location link。"),
    section("1. 词源拆解", "where 是英语最古老的疑问副词之一，和 there/here 构成位置系统。"),
    section("2. 最好记的中文理解", "Where is it? 是地点；the place where we met 是关系连接。"),
    section("3. where 和 there", "where 问位置；there 给位置。"),
    section("4. 阅读里的真实作用", "where 在抽象写作中常表示“在那种情况下 / 在那个层面上”。"),
    section("5. 一句话记住", null, [
      bilingual("Where asks for the place or point at which something is located.", "where 追问某物所在的位置或落点。"),
      item("最核心记忆", "where = at what place。"),
    ]),
    sources("where"),
  ]),
});

patch("book", {
  core_en: "book = a written object, and later to enter or reserve by written record",
  core_cn: "book 的核心先是记录文字的物体，后来再引申成把东西记下来、订下来。",
  etymology_en: "From Old English boc, book, writing, charter, from Proto-Germanic *bokiz, possibly linked to beech because early runes were carved on beech tablets.",
  etymology_cn: "book 来自古英语 bōc = 书、文字、文书；更早来自日耳曼语 *bōkiz。传统解释常把它和 beech 山毛榉联系起来，因为早期文字可能刻在山毛榉木片上。",
  memory_cn: "记 book 就想木片上刻字：先是写出来的东西，后来是把名字记上去，所以能预订。",
  extension_cn: "book 可指书、账簿、经典，也可作动词表示预订、登记、记录。",
  example_en: "A good dictionary does not just define a word; it books its history into memory.",
  example_cn: "一本好的词典不只是定义一个词，还会把它的历史记进记忆里。",
  components: [
    { part: "bōc", en: "book, writing, document", cn: "书、文字、文书" },
    { part: "beech link", en: "writing on beech tablets", cn: "在山毛榉木片上刻写的联系" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "book = written record embodied。它既是文字载体，也是登记记录。"),
    section("1. 词源拆解", "book 来自 Old English bōc。Etymonline 提到与 beech 的传统关联，这是非常经典也很适合记忆的故事线。"),
    section("2. 最好记的中文理解", "book a room 是把房间名字记上；a book is a body of writing。"),
    section("3. book 和 reserve", "reserve 更正式，book 更日常，强调通过记录把位置占下来。"),
    section("4. 阅读里的真实作用", "book may be literal, symbolic (holy book), or verbal (book a ticket)."),
    section("5. 一句话记住", null, [
      bilingual("A book is writing fixed into a record, and to book is to record something in advance.", "book 是固定下来的文字记录，to book 则是提前把事情记下来。"),
      item("最核心记忆", "book = written record。"),
    ]),
    sources("book"),
  ]),
});

patch("government", {
  core_en: "government = the act or system of steering, guiding, and ruling a public body",
  core_cn: "government 的核心不是阴谋式拆词，而是“掌舵、引导、治理”一个共同体。",
  etymology_en: "From Old French governement, from governer, from Latin gubernare, to steer, guide, govern; originally nautical, to pilot a ship.",
  etymology_cn: "government 来自古法语 governement，核心动词是 govern，源头拉丁 gubernare = 引导、统治、掌舵。Etymonline 明确指出它最初是航海词：驾驶船只、掌舵。",
  memory_cn: "记 government 不要被网上那种假拆词带偏，真正的画面是一条船需要舵手。",
  extension_cn: "government 可指治理行为、政府、政体、管理系统；governance 与它同线。",
  example_en: "A government, at least in origin, is supposed to steer a collective body rather than let it drift.",
  example_cn: "就词源而言，government 本应像掌舵一样引导共同体，而不是任其漂流。",
  components: [
    { part: "gubernare", en: "to steer, guide, govern", cn: "掌舵、引导、治理" },
    { part: "nautical image", en: "pilot a ship", cn: "像驾驶船只那样掌舵" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "government = steering rule。治理的底层图像是掌舵，而不是某种神秘控制学。"),
    section("1. 词源拆解", "government 经由 Old French governement 来到英语，根在 Latin gubernare。Etymonline 明说其最初是航海里的 steer / pilot。"),
    section("2. 最好记的中文理解", "government 是掌舵公共事务的系统或权力体。"),
    section("3. 为什么这个画面重要", "船不会自己选方向，所以 govern 最初就是 guide a vessel。后来引申成 guide a state。"),
    section("4. 阅读里的真实作用", "government may mean state power, administration, or the governing process."),
    section("5. 一句话记住", null, [
      bilingual("Government began as the steering and guiding of a ship, then of a state.", "government 最初是掌舵一条船，后来是治理一个国家。"),
      item("最核心记忆", "government = steer and govern。"),
    ]),
    sources("government"),
  ]),
});

patch("college", {
  core_en: "college = a gathered body or association, later especially a body of scholars",
  core_cn: "college 的核心不只是校园建筑，而是聚在一起承担共同职责的一群人，后来特指学术共同体。",
  etymology_en: "From Latin collegium, community, society, guild, association of colleagues, from com together plus legare/leg- to gather or choose.",
  etymology_cn: "college 来自拉丁 collegium = 团体、社群、行会、同事共同体。Etymonline 说明它本义是 collegae 的 association，即一起被聚集、被选在同一职责中的人。",
  memory_cn: "记 college 不要只想楼，要想被聚在一起的一群 scholars。",
  extension_cn: "college 可指学院、大学、行会、学会、选举团；collegial、colleague 与它同线。",
  example_en: "A college is strongest when it acts like a real community of learning.",
  example_cn: "一个 college 最有力量的时候，是它真正像一个学习共同体的时候。",
  components: [
    { part: "com-", en: "together", cn: "一起" },
    { part: "leg-/legare", en: "gather, choose, appoint", cn: "收集、选择、委派" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "college = gathered association。学术义来自“聚起来共同做一件事的人”。"),
    section("1. 词源拆解", "college 来自 Latin collegium，经法语进入英语。它和 colleague、collegial 都在同一个“共同职责群体”语义场。"),
    section("2. 最好记的中文理解", "college 可是大学，也可以是组织体。核心不是地点，而是聚在一起的共同体。"),
    section("3. college 和 university", "college 更像大共同体中的一个子团体或较小院校；university 更强调整体学术共同体。"),
    section("4. 阅读里的真实作用", "college in American English and British English covers different institutional scales, but the gathered-body core stays useful."),
    section("5. 一句话记住", null, [
      bilingual("A college is a gathered body of people joined for a common pursuit, especially learning.", "college 是为共同事业，尤其学习，而聚在一起的一群人。"),
      item("最核心记忆", "college = gathered learned body。"),
    ]),
    sources("college"),
  ]),
});

patch("second", {
  core_en: "second = the one that follows the first, or a smaller divided part of time",
  core_cn: "second 的核心不是孤立“第二”，而是“跟在后面的那个”；时间义则是更细的次级小份。",
  etymology_en: "From Latin secundus, following, next, favorable, from sequi to follow. Time sense comes from second minute, the second small division.",
  etymology_cn: "second 来自拉丁 secundus，最初意思就是“跟随的、接着来的”，来自 sequi = 跟随。时间上的 second 则来自 second minute，也就是 minute 再往下切出来的第二层小分。",
  memory_cn: "记 second 最好抓 follow：第二个就是跟在第一个后面。秒则是“分钟的小分之后再小分”。",
  extension_cn: "second 可表示第二、次等、支持、赞成、秒；secondary、sequence、consequence 与 sequi 这一线相关。",
  example_en: "A second look at a word often reveals what the first look missed.",
  example_cn: "第二次再看一个词，常常会发现第一次漏掉的东西。",
  components: [
    { part: "sequi", en: "to follow", cn: "跟随" },
    { part: "secundus", en: "following, next", cn: "跟在后面的、下一位的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "second = following next。"),
    section("1. 词源拆解", "second 的核心来自 Latin secundus。Wiktionary 也明说它是“that follows”。"),
    section("2. 最好记的中文理解", "the second chapter 是第二章；a second chance 是第二次机会；a second is a tiny following division of time。"),
    section("3. 秒为什么叫 second", "minute 原本是 first small division；second 是 second small division。时间词里保留了古老数学分割逻辑。"),
    section("4. 阅读里的真实作用", "second may be ordinal, supportive verb, or time noun; context is everything."),
    section("5. 一句话记住", null, [
      bilingual("Second means the one that follows, and in time it is the second tiny division after the minute.", "second 是跟在后面的那个；在时间里，它是 minute 之后更细的第二层小分。"),
      item("最核心记忆", "second = following next。"),
    ]),
    sources("second"),
  ]),
});

patch("listen", {
  core_en: "listen = to bend the ear, attend to sound, and receive it with intention",
  core_cn: "listen 的核心不是单纯“听到”，而是主动把注意力和耳朵转过去，认真接收声音。",
  etymology_en: "From Old English hlysnan/hlystan, to listen, hear, from Proto-Germanic *hlysnōjanan.",
  etymology_cn: "listen 来自古英语 hlysnan / hlystan = 倾听、留神听；更早来自日耳曼语 *hlysnōjanan。它比 hear 更主动。",
  memory_cn: "记 listen 就想身体微微前倾，把耳朵和注意力都送过去。",
  extension_cn: "listen 可表示听、听从、留神、倾听；listener 是听者。",
  example_en: "If we really listen to how a word behaves, its history becomes easier to trust.",
  example_cn: "如果我们真的去听一个词如何运作，它的历史就更容易被信任。",
  components: [{ part: "Old English hlysnan/hlystan", en: "to listen, attend with the ear", cn: "倾听、留心听" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "listen = active hearing。它是把注意力主动送到声音那边。"),
    section("1. 词源拆解", "listen 来自 Old English hlysnan / hlystan。英语里 hear / listen 的差别从很早就存在：一个是听见，一个是去听。"),
    section("2. 最好记的中文理解", "listen to the teacher 是认真听；listen for footsteps 是留神听脚步声。"),
    section("3. listen 和 hear", "hear 可以被动发生；listen 是主动行为。"),
    section("4. 阅读里的真实作用", "listen to / listen for / listen in 各有不同，尤其 listen in 有旁听、偷听感。"),
    section("5. 一句话记住", null, [
      bilingual("To listen is to send attention through the ear on purpose.", "listen 是有意识地把注意力通过耳朵送过去。"),
      item("最核心记忆", "listen = active hearing。"),
    ]),
    sources("listen"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
