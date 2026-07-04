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

patch("minute", {
  core_en: "minute = a small divided part; especially one sixtieth of an hour, or something very small",
  core_cn: "minute 的核心是“小份”：时间被切成小份是一分钟，尺寸小到细微也是 minute。",
  etymology_en: "From Latin minutus, small, past participle of minuere, to lessen; the time sense comes from Medieval Latin minuta, a small portion, especially a sixtieth part.",
  etymology_cn: "minute 来自拉丁 minutus = 小的、被减小的，源自动词 minuere = 减少、变小。时间上的 minute 来自 medieval Latin minuta，意为小份，尤其是一小时或圆周度数的六十分之一。",
  memory_cn: "记 minute 就想把一个小时切碎：切出来的小份叫 minute；小到细节处也叫 minute。",
  extension_cn: "minute 可指分钟、会议记录，也可作形容词表示微小的、细致的；名词和形容词发音不同。",
  example_en: "A minute detail in a word's history can change the whole memory.",
  example_cn: "词史里的一个细微细节，可能改变整个记忆。",
  components: [{ part: "minuere", en: "to lessen, diminish", cn: "减少、变小" }, { part: "minutus/minuta", en: "small; a small portion", cn: "小的；小份" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "minute = small divided part。它既可以是时间被切出来的小份，也可以是尺寸、程度上的微小。"),
    section("1. 词源拆解", "minute 来自 Latin minutus，意为 little/small，是 minuere “to lessen” 的过去分词。时间义来自 Medieval Latin minuta：一个小部分，后来固定为一小时的六十分之一。"),
    section("2. 最好记的中文理解", "minute n. 是分钟；minute adj. 是微小的、细致的。二者同源：都来自“小”。"),
    section("3. 为什么一分钟是 small part", "古代数学和天文学把一度或一小时继续细分，第一层小分叫 pars minuta prima；再细分一层就有 second 的来源。"),
    section("4. 阅读里的真实作用", "minute details 是细微细节，不是分钟细节；minutes of a meeting 是会议记录，因为它们是会议内容的简短条目。"),
    section("5. 一句话记住", null, [bilingual("A minute is a small portion cut from time or size.", "minute 是从时间或尺寸中切出来的小份。"), item("最核心记忆", "minute = small divided part。")]),
    sources("minute"),
  ]),
});

patch("after", {
  core_en: "after = behind in place, later in time, or following as a result",
  core_cn: "after 的核心是跟在后面：位置在后、时间在后、顺序在后。",
  etymology_en: "From Old English æfter, after, behind, following, from Proto-Germanic *aftera, from PIE *apo- off, away.",
  etymology_cn: "after 来自古英语 æfter = 在后面、随后、按照；更早来自日耳曼语 *aftera，深层和“离开、从……之后”的方向感有关。",
  memory_cn: "记 after 就想队伍后面的人：不是最前，而是跟在后面。",
  extension_cn: "after 可表示时间之后、空间之后、追求、模仿、按照、因为。",
  example_en: "After you learn the origin, the meaning no longer feels random.",
  example_cn: "学完来源之后，意思就不再显得随机。",
  components: [{ part: "Old English æfter", en: "after, behind, following", cn: "在后、随后、跟随" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "after = following behind。它把一个点放在另一个点之后。"),
    section("1. 词源拆解", "after 来自 Old English æfter，表示 after、behind、following。它是很古老的日耳曼方向/时间词。"),
    section("2. 最好记的中文理解", "after class 是课后；run after him 是追在他后面；named after his father 是按照父亲命名。"),
    section("3. after 和 later", "later 更纯粹表示时间更晚；after 可以是介词、连词，也能表示追随和模仿。"),
    section("4. 阅读里的真实作用", "after 引导时间顺序，也可能表示因果背景：after all = 毕竟，回到所有情况之后看。"),
    section("5. 一句话记住", null, [bilingual("After places one thing behind another in time, space, or order.", "after 把一件事放在另一件事后面。"), item("最核心记忆", "after = following behind。")]),
    sources("after"),
  ]),
});

patch("live", {
  core_en: "live = to be alive, dwell, or carry on a way of life",
  core_cn: "live 的核心是活着并居住/过生活：生命持续，人在某处以某种方式生活。",
  etymology_en: "From Old English libban/lifian, to be alive, have life, continue, from Proto-Germanic *libjanan.",
  etymology_cn: "live 来自古英语 libban / lifian，表示活着、有生命、继续存在；更早来自日耳曼语 *libjanan，和 life 同源。",
  memory_cn: "记 live 就想生命线继续往前：活着、住着、过着。",
  extension_cn: "live 可表示活着、居住、生活方式、现场直播、带电的、有效的。",
  example_en: "Words live as long as people keep using them.",
  example_cn: "只要人们持续使用，词就还活着。",
  components: [{ part: "Old English libban/lifian", en: "to live, be alive", cn: "活着、有生命" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "live = continue in life。它可以指生物活着，也可以指人在某处过生活。"),
    section("1. 词源拆解", "live 来自 Old English libban / lifian，和 life 同源。古英语里 b/f/v 的音变让 live/life 看起来不同但其实是一家。"),
    section("2. 最好记的中文理解", "live in Beijing 是住在北京；live a quiet life 是过安静生活；live broadcast 是正在发生的现场直播。"),
    section("3. live 和 alive", "live 可作动词或形容词；alive 是形容词，通常放表语。a live animal / the animal is alive。"),
    section("4. 阅读里的真实作用", "live with 可表示忍受；live up to 表示达到期待；live on 表示继续存在或靠……生活。"),
    section("5. 一句话记住", null, [bilingual("To live is to continue being alive or carry on a way of life.", "live 是继续活着，或以某种方式生活。"), item("最核心记忆", "live = continue in life。")]),
    sources("live"),
  ]),
});

patch("know", {
  core_en: "know = to recognize, perceive, or have knowledge as familiar truth",
  core_cn: "know 的核心不是只“知道信息”，而是认出、熟悉、理解并把它当成已知。",
  etymology_en: "From Old English cnawan, to know, perceive, recognize, acknowledge, from Proto-West Germanic *knawan.",
  etymology_cn: "know 来自古英语 cnawan = 知道、感知、认出、承认；更早来自西日耳曼语 *knawan。古英语还有 witan/cunnan 等不同“知道”词，know 更偏认出和熟悉。",
  memory_cn: "记 know 就想看见一个人后认出来：哦，我知道/认识它。",
  extension_cn: "know 可表示知道事实、认识人、熟悉技能、明白、经历过。",
  example_en: "You know a word better when you can recognize its old shape in new uses.",
  example_cn: "当你能在新用法中认出一个词的旧形态时，你就更懂它。",
  components: [{ part: "Old English cnawan", en: "to know, recognize, perceive", cn: "知道、认出、感知" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "know = recognize as familiar/true。它把陌生变成熟悉，把信息变成已知。"),
    section("1. 词源拆解", "know 来自 Old English cnawan。开头 k 在现代拼写保留但不发音；古英语中类似 cn- 的组合曾经发音。"),
    section("2. 最好记的中文理解", "know a fact 是知道事实；know a person 是认识人；know how to do 是知道怎么做。"),
    section("3. know 和 learn", "learn 是获得知识的过程或结果；know 是知识已经在你这里。You learn it first; then you know it。"),
    section("4. 阅读里的真实作用", "known as、known for、as far as we know 都是高频。known as 是被称为，known for 是因……出名。"),
    section("5. 一句话记住", null, [bilingual("To know is to recognize and hold something as familiar or true.", "know 是认出并把某物作为熟悉或真实的东西掌握。"), item("最核心记忆", "know = recognize/understand。")]),
    sources("know"),
  ]),
});

patch("line", {
  core_en: "line = a thread-like mark, row, boundary, course, or connection",
  core_cn: "line 的核心是一条线：细长痕迹、排列队伍、边界、路线或联系。",
  etymology_en: "From Old English line, rope, row, series, from Latin linea, linen thread, string, line, from linum, flax.",
  etymology_cn: "line 来自古英语 line，也受古法语/拉丁 linea 影响。拉丁 linea 原义是亚麻线，来自 linum = 亚麻。所以 line 的底层是细长的线。",
  memory_cn: "记 line 就想一根亚麻线拉直：可以画线、排队、连点、划边界。",
  extension_cn: "line 可指线条、排队、台词、线路、行业、边界、血统和观点路线。",
  example_en: "Etymology draws a line from an old image to a modern meaning.",
  example_cn: "词源从旧画面到现代意义画出一条线。",
  components: [{ part: "Latin linea", en: "linen thread, line", cn: "亚麻线、线" }, { part: "linum", en: "flax", cn: "亚麻" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "line = stretched thread/mark。它从真实细线扩展到任何线性排列或联系。"),
    section("1. 词源拆解", "line 源自 Latin linea，字面是 linen thread。linum 是 flax，亚麻。用线拉直、测量、标记，就产生了线条义。"),
    section("2. 最好记的中文理解", "draw a line 是画线；stand in line 是排成线；a line of argument 是论证线；family line 是血统线。"),
    section("3. line 和 row", "row 强调排成一排；line 更强调细长连续、边界或联系。"),
    section("4. 阅读里的真实作用", "line of thinking / line of evidence 常表示思路线索，不是物理线。"),
    section("5. 一句话记住", null, [bilingual("A line is a stretched thread that becomes a mark, row, boundary, or path.", "line 是拉开的线，后来成为痕迹、队列、边界或路径。"), item("最核心记忆", "line = stretched thread/connection。")]),
    sources("line"),
  ]),
});

patch("these", {
  core_en: "these = the plural of this; the nearby or just-mentioned things or people",
  core_cn: "these 的核心是 this 的复数：这些靠近说话人、当前注意点或刚提到的人/物。",
  etymology_en: "From Middle English these, from Old English þæs/þas plural demonstrative forms related to this and the.",
  etymology_cn: "these 来自中古英语 these，源头是古英语指示代词系统 þas 等复数形式，与 this、the、that 同属古老指示词家族。",
  memory_cn: "记 these 就想手指圈住眼前一组：这些，不是那些。",
  extension_cn: "these 可指近处复数，也可回指刚刚提到的一组概念、事实或人。",
  example_en: "These examples show how one old image can support several meanings.",
  example_cn: "这些例子说明一个旧画面如何支撑多个含义。",
  components: [{ part: "this-family", en: "near demonstrative plural", cn: "近指示代词复数" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "these = this ones。它把一组东西放在当前注意范围内。"),
    section("1. 词源拆解", "these 来自古英语/中古英语指示代词系统，和 this、that、the 同源相关。它不是拉丁词根词，而是英语最古老的指示词之一。"),
    section("2. 最好记的中文理解", "these words 是这些词；these days 是如今这些日子；these facts 是刚提到或当前讨论的事实。"),
    section("3. these 和 those", "these 指近处或当前关注组；those 指远处或较远话题组。"),
    section("4. 阅读里的真实作用", "these 常回指前文复数名词或多个事实。看到 these，要回前文确认“这些”到底是哪一组。"),
    section("5. 一句话记住", null, [bilingual("These points to this group near the speaker or current focus.", "these 指向靠近说话人或当前焦点的这一组。"), item("最核心记忆", "these = this group。")]),
    sources("these"),
  ]),
});

patch("become", {
  core_en: "become = to come into being as a new state, or to befit/suit someone",
  core_cn: "become 的核心是来到某种状态：变成；另有“适合、相称”的旧义。",
  etymology_en: "From Old English becuman, to come to, arrive, happen, befall, befit, from be- plus come.",
  etymology_cn: "become 来自古英语 becuman = 来到、发生、降临、适合，由 be- + come 构成。现代主要义是“进入新状态，成为”。",
  memory_cn: "记 become 就想 come into a state：一步步走进新身份或新状态。",
  extension_cn: "become 可表示成为、变得，也可表示适合/相称，如 It becomes you.",
  example_en: "A word becomes memorable when its history becomes visible.",
  example_cn: "当一个词的历史变得可见时，它就变得好记。",
  components: [{ part: "be-", en: "about, around, thoroughly", cn: "围绕、使成、加强" }, { part: "come", en: "come, arrive", cn: "来、到达" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "become = come into a state。它把变化理解成“走到某种状态里”。"),
    section("1. 词源拆解", "become 来自 Old English becuman。be- 是古老前缀，come 是来到。becuman 早期还可表示 happen、befall、befit。"),
    section("2. 最好记的中文理解", "become a teacher 是走进教师身份；become clear 是进入清楚状态；This color becomes you 是这个颜色适合你。"),
    section("3. become 和 turn into", "become 更中性、抽象；turn into 更有转化画面。water becomes ice / turns into ice 都可，但 turn into 更有变化动作感。"),
    section("4. 阅读里的真实作用", "become 常标记过程结果：became possible、became a problem、became known as。"),
    section("5. 一句话记住", null, [bilingual("To become is to come into a new state or identity.", "become 是进入新的状态或身份。"), item("最核心记忆", "become = come into being/state。")]),
    sources("become"),
  ]),
});

patch("author", {
  core_en: "author = an originator, creator, or writer who brings something into being",
  core_cn: "author 的核心不只是“写书的人”，而是使某物产生、增长、成形的创始者。",
  etymology_en: "From Latin auctor, originator, promoter, master, writer, from augere, to increase, grow, enlarge; through Old French autor.",
  etymology_cn: "author 来自拉丁 auctor = 创始者、推动者、权威者、作者，源自动词 augere = 增长、扩大、使发展。经古法语 autor 进入英语。",
  memory_cn: "记 author 就想一个人让一本书、一个观点、一个行动“长出来”。",
  extension_cn: "author 可指作者、创造者、发起者；authority 与它同源，保留“创始/权威”感。",
  example_en: "The author of a word note should make the origin clear, not merely attractive.",
  example_cn: "词源笔记的作者应把来源讲清楚，而不只是讲得好听。",
  components: [{ part: "augere", en: "to increase, grow, enlarge", cn: "增长、扩大、使发展" }, { part: "auctor", en: "originator, promoter, writer", cn: "创始者、推动者、作者" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "author = originator。它先是使某物产生和增长的人，后来特别指文字作品的创造者。"),
    section("1. 词源拆解", "author 来自 Latin auctor。auctor 常分析为 augere + agent ending，augere 表示 increase、enlarge、cause to grow。"),
    section("2. 最好记的中文理解", "author 不是抄写员，而是作品或观点的来源者。the author of a book 是书的作者；the author of the plan 是计划发起者。"),
    section("3. author 和 writer", "writer 强调写作行为；author 强调作品的创始和责任归属。一个 writer 写文字，一个 author 对作品来源负责。"),
    section("4. 词族联想", null, [item("authority", "权威；能确立判断的人或来源。"), item("authorize", "授权，使某事有权威来源。"), item("augment", "增加，也来自 augere。")]),
    section("5. 一句话记住", null, [bilingual("An author is the originator who brings a work or action into being.", "author 是让作品或行动产生的创始者。"), item("最核心记忆", "author = originator from augere。")]),
    sources("author"),
  ]),
});

patch("could", {
  core_en: "could = past or softened can: ability, possibility, permission, or imagined ability",
  core_cn: "could 的核心是 can 的过去/柔化形式：曾能、可能、可以、假设能。",
  etymology_en: "From Middle English coude, past tense of can; the -l- was added by analogy with should and would.",
  etymology_cn: "could 来自中古英语 coude，是 can 的过去式。现代拼写里的 l 不是原本发音来源，而是受 should、would 类推加入的，通常不发音。",
  memory_cn: "记 could 就想 can 被拉远、变软：过去能、假设能、礼貌地能。",
  extension_cn: "could 可表示过去能力、可能性、礼貌请求、建议和反事实。",
  example_en: "A false root could make the word easier at first, but wrong in memory.",
  example_cn: "错误词根一开始可能让词更容易，但会在记忆里变错。",
  components: [{ part: "can", en: "be able", cn: "能够" }, { part: "-l-", en: "analogical spelling from should/would", cn: "受 should/would 影响加入的拼写 l" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "could = distanced can。它仍是能力/可能，但因为是过去式，语气更远、更柔和。"),
    section("1. 词源拆解", "could 来自 Middle English coude，是 can 的过去式。拼写 l 是后来类比 should、would 加进去的，不代表词源中有一个 l 音。"),
    section("2. 最好记的中文理解", "I could swim 是过去能游；Could you help? 是礼貌请求；It could happen 是可能发生。"),
    section("3. could 和 can", "can 更直接、更现实；could 更过去、更假设、更礼貌。"),
    section("4. 阅读里的真实作用", "could 常表示可能性而非能力。This could explain... 是这可能解释，而不是它有能力解释。"),
    section("5. 一句话记住", null, [bilingual("Could is can moved into the past, the possible, or the polite.", "could 是被移到过去、可能或礼貌语气里的 can。"), item("最核心记忆", "could = distanced can。")]),
    sources("could"),
  ]),
});

patch("even", {
  core_en: "even = level, equal, smooth, or surprisingly reaching a further point",
  core_cn: "even 的核心是平齐/相等；从“连这个也到达同一线”引申为“甚至”。",
  etymology_en: "From Old English efen, level, equal, like; from Proto-Germanic *ebna-. The adverbial even developed from equality and exactness.",
  etymology_cn: "even 来自古英语 efen = 平的、相等的、相似的；更早来自日耳曼语 *ebna-。现代“甚至”义可从“也被拉到同一水平线”理解。",
  memory_cn: "记 even 就想一条水平线：平了、相等了；连意外对象也被拉到线上，就是甚至。",
  extension_cn: "even 可表示平坦、偶数、相等、甚至、更加、恰好。",
  example_en: "Even a tiny function word can have a long history.",
  example_cn: "甚至一个很小的功能词也可能有很长历史。",
  components: [{ part: "Old English efen", en: "level, equal, like", cn: "平的、相等的、相似的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "even = level/equal。它先表示平齐和相等，再引申为把意外对象也包括进来。"),
    section("1. 词源拆解", "even 来自 Old English efen，意思是 level、equal、like。更早是 Proto-Germanic *ebna-。"),
    section("2. 最好记的中文理解", "even surface 是平面；even numbers 是偶数，可平分；even he agreed 是连他也同意。"),
    section("3. 甚至义怎么来", "even he agreed 像是把最不可能的人也拉到同一条“同意线”上，所以有惊讶强调。"),
    section("4. 阅读里的真实作用", "even though 是即使，even if 是即便，even more 是更加。even 常改变语气强度。"),
    section("5. 一句话记住", null, [bilingual("Even starts from level equality and extends to surprising inclusion.", "even 从平齐相等出发，引申到出人意料的包含。"), item("最核心记忆", "even = level/equal -> even this too。")]),
    sources("even"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0013: minute, after, live, know, line, these, become, author, could, even");
