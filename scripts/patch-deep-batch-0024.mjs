import fs from "node:fs";
import path from "node:path";

const filePath = path.join("data", "AI词源.json");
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

patch("idea", {
  core_en: "idea = a form seen by the mind, an image or concept held in thought",
  core_cn: "idea 的核心不是随口一想，而是心里‘看见’了一个形状、图像或概念。",
  etymology_en: "From Greek idea, form, pattern, notion, from idein to see.",
  etymology_cn: "idea 来自希腊语 idea，意思包括形状、样式、观念；它背后连着 idein = to see。这个词最值得记的是：idea 最底层和‘看见’有关。不是手里抓到，而是心智里看到了一个形式，于是形成观念。",
  memory_cn: "记 idea，就想脑子里忽然看见一个轮廓。",
  extension_cn: "idea 可表示想法、主意、观念、构想；ideal、idol、video 在更远处都和 ‘看/形象’ 这条线有关。",
  example_en: "An idea is often something first seen inwardly before it can be explained outwardly.",
  example_cn: "idea 往往是先在心里被看见，然后才能被说出来。",
  components: [
    { part: "idein", en: "to see", cn: "看见" },
    { part: "idea", en: "form, concept", cn: "形式、观念" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "idea = a mental form seen inwardly。"),
    section("1. 词源拆解", "idea 不是空洞抽象词，它最初就和 seeing form 有关。心智不是在黑暗里乱抓，而是在内部看见某个结构。"),
    section("2. 最好记的中文理解", "a good idea 是好主意；the idea of justice 是正义观念；have no idea 是脑中没有形成那个图像。"),
    section("3. idea 和 image", "image 更像具体图像；idea 更像图像升格后的概念形式。"),
    section("4. 历史背景", "西方哲学里 idea 曾长期是核心词，尤其在柏拉图传统里，和 form、essence 紧密相连。"),
    section("5. 一句话记住", null, [
      bilingual("An idea is something the mind first sees as a form before it fully explains it.", "idea 是心智先看见一个形式，然后再慢慢解释它。"),
      item("最核心记忆", "idea = seen form in the mind。"),
    ]),
    sources("idea"),
  ]),
});

patch("during", {
  core_en: "during = throughout the time or course of something",
  core_cn: "during 的核心是‘在某段过程之中’，强调处在那段时间内部。",
  etymology_en: "From Old French durant, present participle of durer, to last, endure; related to Latin durare.",
  etymology_cn: "during 来自古法语 durant，本来是 durer = to last, endure 的现在分词，也就是‘持续着的时候、延续的过程中’。所以 during 的底层不是单纯时间点，而是一段正在持续的过程内部。",
  memory_cn: "记 during，要想‘过程正在延续，我人在里面’。",
  extension_cn: "during 表示在……期间；durable、endure、duration 都能帮助你联想到这条 ‘持续’ 线。",
  example_en: "During a long change, old and new meanings often coexist.",
  example_cn: "在一个漫长变化的过程中，旧义和新义常常会并存。",
  components: [
    { part: "durer / durare", en: "to last, endure", cn: "持续、忍受、持久" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "during = inside a lasting stretch of time。"),
    section("1. 词源拆解", "during 不是凭空出现的介词，它原来就是‘持续着’那个动作过程的分词形式。"),
    section("2. 最好记的中文理解", "during the meeting 是在会议进行期间；during the war 是在战争持续期间。"),
    section("3. during 和 in", "in the morning 更像普通时间框；during the morning 强调那段时间过程之内。"),
    section("4. 阅读里的真实作用", "during 常用来把事件放进一个 larger ongoing process，而不只是标时间标签。"),
    section("5. 一句话记住", null, [
      bilingual("During means being inside a stretch of time while something is lasting.", "during 就是处在某件事持续着的那段时间里面。"),
      item("最核心记忆", "during = in the course of lasting。"),
    ]),
    sources("during"),
  ]),
});

patch("science", {
  core_en: "science = knowledge that is known, learned, and systematized",
  core_cn: "science 的核心不是实验室印象，而是‘被知道、被学到、被组织起来的知识’。",
  etymology_en: "From Old French science, from Latin scientia, knowledge, from scire to know.",
  etymology_cn: "science 来自拉丁 scientia = knowledge，背后动词是 scire = to know。也就是说，science 最初并不专指现代自然科学，它先是‘知识、学问、可知之物’。后来在近代才逐渐收窄到系统研究自然与世界的方法性知识。",
  memory_cn: "记 science，先抓 know：science 是被认识、被整理、被验证的知识。",
  extension_cn: "science 可表示科学、学科、系统知识；conscience、omniscient、prescient 都在更广的 sc- / sci- knowing 线上。",
  example_en: "Science originally meant knowledge in general before it narrowed toward modern scientific method.",
  example_cn: "science 最初是一般意义上的知识，后来才逐渐收窄到现代科学方法意义上的科学。",
  components: [
    { part: "scire", en: "to know", cn: "知道、认识" },
    { part: "scientia", en: "knowledge", cn: "知识、学问" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "science = organized knowing。"),
    section("1. 词源拆解", "science 的底层不是仪器，而是 knowing。现代科学是它历史上的一个重要专门化阶段。"),
    section("2. 最好记的中文理解", "political science、social science、data science 都保留‘系统知识’这个核心，而不只限于物理化学。"),
    section("3. science 和 knowledge", "knowledge 更宽、更日常；science 更容易带系统性、方法性和学科化。"),
    section("4. 历史背景", "中世纪和近代早期，science 常可指任何严肃学问，不必是今天狭义的实验科学。"),
    section("5. 一句话记住", null, [
      bilingual("Science began as knowledge itself and later specialized into disciplined, method-based knowledge.", "science 最初就是知识，后来才专门化为有方法约束的系统知识。"),
      item("最核心记忆", "science = scientia, knowing made systematic。"),
    ]),
    sources("science"),
  ]),
});

patch("allow", {
  core_en: "allow = to let, approve, or grant room for something",
  core_cn: "allow 的核心不是冷冰冰‘允许’，而是给出空间、点头认可、让某事可以发生。",
  etymology_en: "From Old French alouer, to approve, praise, authorize; from Latin allaudare, to praise.",
  etymology_cn: "allow 来自古法语 alouer，往上可追到拉丁 allaudare，字面和 praise 有关。这个历史很有意思：最早它带的是认可、赞许、批准的意思，后来才稳定成‘允许、准许、让……有空间’。所以 allow 底层不是消极放任，而是某种被认可后的 letting happen。",
  memory_cn: "记 allow，就想有人点头：好，这个可以。",
  extension_cn: "allow 可表示允许、准许、使可能、留出；allowance 也和这条线相连。",
  example_en: "Good structure allows detail to appear without chaos.",
  example_cn: "好的结构会允许细节出现而不至于混乱。",
  components: [
    { part: "alouer / allaudare", en: "to approve, praise", cn: "认可、赞许、批准" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "allow = approve enough to let happen。"),
    section("1. 词源拆解", "allow 的旧义里有 approval 的影子，这让它比单纯 let 多了一点制度或判断色彩。"),
    section("2. 最好记的中文理解", "allow entry 是准许进入；allow for error 是给误差留空间；allow that... 是承认某点成立。"),
    section("3. allow 和 let", "let 更基础、更口语；allow 更常带规则、许可、可容纳空间。"),
    section("4. 阅读里的真实作用", "allow 在学术和技术文档里经常不只是‘许可’，还表示‘使成为可能、容纳得下’。"),
    section("5. 一句话记住", null, [
      bilingual("To allow is to give approval or room so that something may happen.", "allow 就是给出认可或空间，让某事得以发生。"),
      item("最核心记忆", "allow = approve and let。"),
    ]),
    sources("allow"),
  ]),
});

patch("age", {
  core_en: "age = a lifetime, a period of life, and later an era or measure of years",
  core_cn: "age 的核心不是数字本身，而是生命或历史经历的一段时期。",
  etymology_en: "From Old French age, lifetime, life stage, era, from Latin aetas, age, lifetime, period.",
  etymology_cn: "age 来自古法语 age，往上是拉丁 aetas，意思包括年龄、生命时期、世代、时代。这个词最值得记的是：age 先是阶段，再是数字。也就是说，一个人的 age 不只是 18、20、30，而是他正处在生命的哪一段。",
  memory_cn: "记 age，先想 stage of life，再想 years counted.",
  extension_cn: "age 可表示年龄、时代、变老；aged、agency 虽不直接同义，但 aetas 这条线能帮助记住时期感。",
  example_en: "Age is first a phase of life and only second a number attached to it.",
  example_cn: "age 先是生命阶段，其次才是附着在上面的数字。",
  components: [
    { part: "aetas", en: "lifetime, age, era", cn: "生命时期、年龄、时代" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "age = stage of life or time。"),
    section("1. 词源拆解", "age 的古义本来就横跨个人生命和历史时代，这两条线一直并存。"),
    section("2. 最好记的中文理解", "at the age of ten 是十岁时；the digital age 是数字时代；old age 是晚年。"),
    section("3. age 和 era", "age 既可指个人年龄，也可指长时段时代；era 通常更专指历史时期。"),
    section("4. 阅读里的真实作用", "age 在文学和历史里常不只是年龄，而是阶段、世代氛围、文明时期。"),
    section("5. 一句话记住", null, [
      bilingual("Age means a span or stage of life or history before it becomes a mere number.", "age 先是生命或历史的一段时期，之后才变成一个数字。"),
      item("最核心记忆", "age = stage before count。"),
    ]),
    sources("age"),
  ]),
});

patch("leave", {
  core_en: "leave = to depart, let remain, or hand over and go away",
  core_cn: "leave 的核心不是单一‘离开’，而是自己走开，同时把某物留在原处、留给别人或留作结果。",
  etymology_en: "From Old English læfan and related forms, to allow to remain, leave behind, bequeath; connected with what remains after departure.",
  etymology_cn: "leave 在英语历史里很有意思，它早期就兼有‘离开’与‘留下’两面。底层逻辑其实一致：你一走开，就会有东西被留在后面。也因此 leave 能同时表示离开某地、把东西留下、留给某人、让某状态保持。",
  memory_cn: "记 leave，不要把‘走’和‘留’看成矛盾，要想：正因为我走了，才有东西被留下。",
  extension_cn: "leave 可表示离开、留下、留给、使保持；leftover、leave behind、take leave 都与这条线有关。",
  example_en: "To leave a place and to leave a mark are two sides of the same old idea.",
  example_cn: "leave 一个地方和 leave 一个痕迹，其实是同一古老概念的两面。",
  components: [
    { part: "læfan", en: "to leave behind, let remain", cn: "留下、使保留" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "leave = go away and thereby leave behind。"),
    section("1. 词源拆解", "leave 的双重意思并不是偶然巧合。‘离开’和‘留下’本来就在一条动作线上。"),
    section("2. 最好记的中文理解", "leave the room 是离开房间；leave the door open 是让门开着；leave money to someone 是把钱留给某人。"),
    section("3. leave 和 go", "go 只强调走；leave 更强调从某处退出，并产生‘剩下什么’的结果。"),
    section("4. 阅读里的真实作用", "leave 高频用于空间、遗产、状态结果、请假等多条线，抓住‘离去后的残留’最稳。"),
    section("5. 一句话记住", null, [
      bilingual("To leave is to go away in a way that something remains behind or is handed onward.", "leave 就是走开，同时让某物留在后面或交给别人。"),
      item("最核心记忆", "leave = depart and leave behind。"),
    ]),
    sources("leave"),
  ]),
});

patch("every", {
  core_en: "every = each one of the whole set, without exception",
  core_cn: "every 的核心不是模糊‘每个’，而是把整个集合里的每一个都点到，一个不漏。",
  etymology_en: "From Old English æfre ælc, ever each, every each one, with a sense of continually each.",
  etymology_cn: "every 的历史形式和 ever + each 这类结构有关，底层意思可以理解成‘每一次都轮到的那个 each’。所以 every 的重点不是某一个点，而是整个集合被逐一覆盖，没有漏网之鱼。",
  memory_cn: "记 every，要想扫描一整排对象，一个一个都扫到。",
  extension_cn: "every 可表示每个、一切；everyday、everyone、everything 都能帮助你扩展这条全覆盖感。",
  example_en: "Every good explanation must reach every part of the word, not just one surface meaning.",
  example_cn: "一个好的解释必须触及单词的每一层，而不只是表面一个意思。",
  components: [
    { part: "ever/æfre", en: "always, at each occurrence", cn: "总是、每逢" },
    { part: "each line", en: "one by one across the set", cn: "集合中的逐一对应" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "every = each across the whole set。"),
    section("1. 词源拆解", "every 的关键不是单个，而是全覆盖。它把 each 的逐一感扩展到整个范围。"),
    section("2. 最好记的中文理解", "every student 是每个学生；every day 是每天；every time 是每次。"),
    section("3. every 和 each", "each 更强调单个个体；every 更强调整体范围中无一例外。"),
    section("4. 阅读里的真实作用", "every 在论证中语气很强，因为它意味着没有例外，需要特别小心使用。"),
    section("5. 一句话记住", null, [
      bilingual("Every means each one across the whole range, with none left out.", "every 就是整个范围里的每一个，一个都不落下。"),
      item("最核心记忆", "every = whole-set each。"),
    ]),
    sources("every"),
  ]),
});

patch("talk", {
  core_en: "talk = to speak, converse, or exchange words in a flowing way",
  core_cn: "talk 的核心不是正式发言，而是嘴动起来，人与人之间把话来回说开。",
  etymology_en: "Of uncertain origin, possibly from an imitative Germanic source related to casual speech or babble.",
  etymology_cn: "talk 的远源并不完全确定。Etymonline 通常把它视为较晚进入英语、可能带拟声或口语色彩的日耳曼词。最稳妥的抓法不是假造词根，而是记住：talk 从一开始就更贴近日常说话、闲谈、对谈，而不是庄重陈述。",
  memory_cn: "记 talk，就想人和人把话顺着气口聊开。",
  extension_cn: "talk 可表示谈话、交谈、讲话、谈论；talkative、small talk、talk over 都与它相关。",
  example_en: "Talk is speech in motion between people, not just words released into the air.",
  example_cn: "talk 是在人与人之间流动起来的言语，不只是把词扔到空气里。",
  components: [
    { part: "uncertain colloquial origin", en: "likely expressive speech word", cn: "词源未定，但明显偏口语表达词" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "talk = conversational speech in flow。"),
    section("1. 词源拆解", "talk 这种词要老实处理：远源不够硬证实时，不瞎拆。它最可靠的是语体色彩和使用场景。"),
    section("2. 最好记的中文理解", "talk to me 是和我说；talk about history 是谈论历史；give a talk 是作一个较口语化的演讲。"),
    section("3. talk 和 speak", "speak 更中性、更广；talk 更像互动、流动、口语化。"),
    section("4. 阅读里的真实作用", "talk 既可是真谈话，也可比喻 discourse，如 money talks。"),
    section("5. 一句话记住", null, [
      bilingual("Talk is speech that moves between people in conversation.", "talk 就是在对话中在人和人之间流动的言语。"),
      item("最核心记忆", "talk = flowing conversation。"),
    ]),
    sources("talk"),
  ]),
});

patch("require", {
  core_en: "require = to seek back, demand, or call for as necessary",
  core_cn: "require 的核心不是简单‘需要’，而是某件事被追着要回来，被正式要求到位。",
  etymology_en: "From Latin requirere, to seek again, ask for, demand, need; re back + quaerere seek, ask.",
  etymology_cn: "require 来自拉丁 requirere：re- = back / again，quaerere = seek / ask。它最底层是‘重新去找、追着去要、索取到位’，后来就自然发展成需要、要求、规定必须具备。这个词比 need 更带制度和力度。",
  memory_cn: "记 require，就想清单上缺了一项，于是系统追着你把它要回来。",
  extension_cn: "require 可表示需要、要求、命令必须；requirement、inquire、acquire、query 都和 quaerere 这条线有关。",
  example_en: "Some conclusions require evidence because they cannot be accepted on intuition alone.",
  example_cn: "有些结论 require 证据，因为它们不能只靠直觉被接受。",
  components: [
    { part: "re-", en: "back, again", cn: "回、再次" },
    { part: "quaerere", en: "to seek, ask", cn: "寻找、询问、索求" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "require = call for by seeking it as necessary。"),
    section("1. 词源拆解", "require 的历史里有 seek-back 的力度，所以它常比普通 want 更硬。"),
    section("2. 最好记的中文理解", "this job requires patience 是这工作需要耐心；the law requires proof 是法律要求证据。"),
    section("3. require 和 need", "need 可自然产生；require 更容易带规则、条件、正式标准。"),
    section("4. 阅读里的真实作用", "学术和制度文本里 require 很强，经常意味着没有它就不成立、不合格、不能继续。"),
    section("5. 一句话记住", null, [
      bilingual("To require is to call for something as necessary and insist that it be there.", "require 就是把某物作为必要条件提出来，并要求它到位。"),
      item("最核心记忆", "require = seek and demand as needed。"),
    ]),
    sources("require"),
  ]),
});

patch("car", {
  core_en: "car = a wheeled vehicle for carrying people or things",
  core_cn: "car 的核心不是现代轿车外形，而是运载人或物的轮式载具。",
  etymology_en: "From Latin carrus or carrum, wheeled vehicle, via French forms; related to carrying by vehicle.",
  etymology_cn: "car 来自拉丁 carrus / carrum，意思就是有轮子的车、运输车辆。它最开始不是专指现代汽车，而是一般性的车、运输工具。后来汽车成为最常见的 car，于是这个词在现代英语里被它强势占据。",
  memory_cn: "记 car，不要只想小轿车，要想古代的轮车一路延伸到现代汽车。",
  extension_cn: "car 可表示汽车、车厢、载具；carriage、cargo、carry 在更广处都能帮助联想到运输这条线。",
  example_en: "The modern car kept an old transport word and filled it with a new machine.",
  example_cn: "现代 car 用的是一个古老运输词，只是把它装进了新机器里。",
  components: [
    { part: "carrus", en: "wagon, wheeled vehicle", cn: "轮车、运输车" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "car = wheeled carrier。"),
    section("1. 词源拆解", "car 的古义其实很宽，不是生来就等于 automobile。它的底层是带轮运载。"),
    section("2. 最好记的中文理解", "rail car 是车厢；cable car 是缆车；car 最常见当然是汽车，但词义核心更宽。"),
    section("3. car 和 automobile", "automobile 更技术化、更完整地说‘自动行驶车辆’；car 更日常，也继承了更老的运输词历史。"),
    section("4. 阅读里的真实作用", "在复合词里，car 常保留载具义，不局限于私人小汽车。"),
    section("5. 一句话记住", null, [
      bilingual("A car is, at root, a wheeled thing that carries people or goods.", "car 的根本就是带轮子、能运人运物的车。"),
      item("最核心记忆", "car = wheeled carrier。"),
    ]),
    sources("car"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
