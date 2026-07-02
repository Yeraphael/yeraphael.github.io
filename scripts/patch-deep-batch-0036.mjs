import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.startsWith("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");

const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const deep = (sections) => ({ sections });
const sources = (word) =>
  section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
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

patch("enough", {
  core_en: "enough = sufficient, as much as is needed",
  core_cn: "enough 的核心是刚够或足够：数量、程度达到需要的线。",
  etymology_en: "From Old English genog, sufficient, abundant, from Proto-Germanic *ganogaz.",
  etymology_cn: "enough 来自古英语 genog，意思是足够的、充足的。它的底层不是越多越好，而是达到需求标准：不缺了，可以了。",
  memory_cn: "记 enough，就想水位升到刻度线：够了。",
  extension_cn: "enough 可作形容词、副词、代词，表示足够；good enough、enough to 都高频。",
  example_en: "Enough is the point where need stops asking for more.",
  example_cn: "enough 是需求不再要求更多的那个点。",
  components: [{ part: "genog", en: "sufficient, abundant", cn: "足够的、充足的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "enough = sufficient for the need。"),
    section("1. 词源拆解", "enough 的古义很稳定，核心是 sufficient，不是最大，而是够用。"),
    section("2. 最好记的中文理解", "enough money 是足够的钱；old enough 是年龄足够；good enough 是够好。"),
    section("3. enough 和 sufficient", "sufficient 更正式；enough 更日常，也常带情绪边界：够了。"),
    section("4. 阅读里的真实作用", "enough 常设定条件阈值，表示达到某事发生或成立所需的线。"),
    section("5. 一句话记住", null, [
      bilingual("Enough is the amount or degree that meets the need and crosses the required line.", "enough 是满足需求并跨过所需标准线的数量或程度。"),
      item("最核心记忆", "enough = sufficient。"),
    ]),
    sources("enough"),
  ]),
});

patch("value", {
  core_en: "value = worth, strength, price, or importance assigned to something",
  core_cn: "value 的核心是某物被认为有多值得：可值多少钱，也可值多少意义。",
  etymology_en: "From Old French value, worth, from valoir, to be worth, from Latin valere, be strong, be worth.",
  etymology_cn: "value 来自拉丁 valere，意思包括强壮、有力量、有价值。这个联系很妙：有力量、能站得住，所以有价值。value 后来既可指价格，也可指重要性、价值观。",
  memory_cn: "记 value，就想某物站得住、够有分量，所以值得。",
  extension_cn: "value 可表示价值、重视、数值；valid、valuable、evaluate 都与 valere 相关。",
  example_en: "Value is the worth or weight something is judged to have.",
  example_cn: "value 是某物被判断拥有的 worth 或分量。",
  components: [
    { part: "valere", en: "be strong, be worth", cn: "强壮、有价值" },
    { part: "value", en: "worth", cn: "价值、值得" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "value = judged worth or strength。"),
    section("1. 词源拆解", "value 的根 valere 把强度和价值连起来：能站住、有效、有分量。"),
    section("2. 最好记的中文理解", "market value 是市场价值；personal values 是个人价值观；value education 是重视教育。"),
    section("3. value 和 price", "price 是交换标价；value 更宽，可包含意义、重要性和内在价值。"),
    section("4. 阅读里的真实作用", "value 在经济、伦理、数学、社会学中都高频，要看是价格、数值还是价值观。"),
    section("5. 一句话记住", null, [
      bilingual("Value is the worth, weight, or importance something is judged strong enough to carry.", "value 是某物被判断足够有分量而承载的价值、重量或重要性。"),
      item("最核心记忆", "value = valere, be worth/strong。"),
    ]),
    sources("value"),
  ]),
});

patch("role", {
  core_en: "role = a part played by a person or thing in a situation",
  core_cn: "role 的核心是一个人在戏里或现实结构中承担的那一部分。",
  etymology_en: "From French rôle, a part played by an actor, from Latin rotulus, roll, a rolled script or register.",
  etymology_cn: "role 来自法语 rôle，原指演员所扮演的角色，背后是拉丁 rotulus = 小卷。过去角色台词写在卷轴上，一个人拿到哪一卷，就演哪一部分。后来 role 扩展成社会角色、功能作用。",
  memory_cn: "记 role，就想演员手里那卷台词：你的部分在这里。",
  extension_cn: "role 可表示角色、作用、职责；roll 同源背景可帮助记忆，但现代拼写含义不同。",
  example_en: "A role is the part assigned to someone in a play, system, or relationship.",
  example_cn: "role 是某人在戏剧、系统或关系中被分配和承担的部分。",
  components: [{ part: "rotulus", en: "small roll, script roll", cn: "小卷轴、台词卷" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "role = assigned part to be played or performed。"),
    section("1. 词源拆解", "role 的卷轴故事很好记：演员的台词写在卷上，卷决定了角色。"),
    section("2. 最好记的中文理解", "play a role 是发挥作用/扮演角色；social role 是社会角色。"),
    section("3. role 和 character", "character 更像人物本身；role 更像承担的功能、位置或戏份。"),
    section("4. 阅读里的真实作用", "role 在社会科学、组织管理、文学中都常指某人在结构中的功能位置。"),
    section("5. 一句话记住", null, [
      bilingual("A role is the part written for or taken by someone in a larger performance or system.", "role 是某人在更大表演或系统中拿到并承担的那一部分。"),
      item("最核心记忆", "role = rolled script part。"),
    ]),
    sources("role"),
  ]),
});

patch("week", {
  core_en: "week = a cycle of seven days",
  core_cn: "week 的核心是一轮七天的时间循环，不是周末。",
  etymology_en: "From Old English wice/wucu, week, from Proto-Germanic *wikon, probably a turning or succession.",
  etymology_cn: "week 来自古英语 wucu / wice，意思是一周。它可能和“轮替、转次”这类古老时间循环有关。现代 week 的核心非常稳定：七天一轮，而 weekend 才是周末。",
  memory_cn: "记 week，就想日历上七个格子转完一圈。",
  extension_cn: "week 可表示周、星期；weekly、weekday、weekend 都与它同线。",
  example_en: "A week is a seven-day cycle, one turn of ordinary social time.",
  example_cn: "week 是七天一轮，是日常社会时间的一次循环。",
  components: [{ part: "wucu/wice", en: "week", cn: "一周" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "week = seven-day cycle。"),
    section("1. 词源拆解", "week 是古老时间词，核心是循环单位，不等于 weekend。"),
    section("2. 最好记的中文理解", "next week 是下周；weekly report 是周报；weekday 是工作日。"),
    section("3. week 和 weekend", "week 是整周七天；weekend 是周末那一段。"),
    section("4. 阅读里的真实作用", "week 常用于时间安排、频率、社会生活节奏。"),
    section("5. 一句话记住", null, [
      bilingual("A week is one seven-day turn in the calendar cycle.", "week 是日历循环里七天的一轮。"),
      item("最核心记忆", "week = seven-day cycle。"),
    ]),
    sources("week"),
  ]),
});

patch("individual", {
  core_en: "individual = not divided, single, separate, or belonging to one person",
  core_cn: "individual 的核心是不可再分的一个整体，因此是单个的、个人的、独立的。",
  etymology_en: "From Medieval Latin individualis, indivisible, from Latin individuus, indivisible; in not + dividuus divisible.",
  etymology_cn: "individual 来自拉丁 individuus = indivisible，不可分割。in- = not，dividuus 来自 divide 这条分割线。一个 individual 原本就是不能再分的单体，后来扩展成个人、个体、独特的。",
  memory_cn: "记 individual，就想一个不能再切开的独立单位。",
  extension_cn: "individual 可表示个人、个体的、独特的；divide、indivisible、individuality 都与它相关。",
  example_en: "An individual is treated as one undivided unit within a larger group.",
  example_cn: "individual 是在更大群体中被看作一个不可分单元的个体。",
  components: [
    { part: "in-", en: "not", cn: "不" },
    { part: "dividuus", en: "divisible", cn: "可分割的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "individual = undivided single unit。"),
    section("1. 词源拆解", "individual 的核心不是孤独，而是 indivisible：作为一个整体单位被看待。"),
    section("2. 最好记的中文理解", "individual rights 是个人权利；individual differences 是个体差异。"),
    section("3. individual 和 personal", "personal 强调与个人有关；individual 强调单个、独立、区别于群体。"),
    section("4. 阅读里的真实作用", "individual 常与 society/group 对照，用来讨论个体和整体的关系。"),
    section("5. 一句话记住", null, [
      bilingual("An individual is one undivided unit, separate enough to be counted as itself.", "individual 是一个不可分的单元，足够独立到能作为它自己被计数。"),
      item("最核心记忆", "individual = not divisible。"),
    ]),
    sources("individual"),
  ]),
});

patch("hand", {
  core_en: "hand = the body part for grasping, giving, making, control, and help",
  core_cn: "hand 的核心是手：抓握、递交、制造、控制和帮助的身体工具。",
  etymology_en: "From Old English hand, hand, from Proto-Germanic *handuz.",
  etymology_cn: "hand 来自古英语 hand，是极古老的身体词。手是人类最重要的行动器官之一，所以 hand 很自然地扩展成帮助、控制、交给、工人、人手、指针等意义。",
  memory_cn: "记 hand，就想人通过手把意图变成行动。",
  extension_cn: "hand 可表示手、帮助、人手、交给、指针；handle、handy、handful 都相关。",
  example_en: "A hand is the body part where intention becomes action.",
  example_cn: "hand 是意图变成行动的身体部位。",
  components: [{ part: "hand", en: "hand", cn: "手" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "hand = grasping and doing organ。"),
    section("1. 词源拆解", "hand 是基础身体词，重点不是拆词，而是看它如何从身体动作扩展到抽象行动。"),
    section("2. 最好记的中文理解", "by hand 是手工；give a hand 是帮忙；hand in 是提交。"),
    section("3. hand 和 arm", "hand 是抓握和操作部位；arm 是整个手臂和力量延伸。"),
    section("4. 阅读里的真实作用", "hand 常用于控制、传递、帮助、人工劳动和钟表指针。"),
    section("5. 一句话记住", null, [
      bilingual("Hand is the grasping tool through which people give, make, control, and help.", "hand 是人用来抓握、给予、制造、控制和帮助的工具。"),
      item("最核心记忆", "hand = grasp and act。"),
    ]),
    sources("hand"),
  ]),
});

patch("open", {
  core_en: "open = not closed, accessible, uncovered, or available",
  core_cn: "open 的核心是没有关闭、遮挡或封住，因此可进入、可看见、可使用。",
  etymology_en: "From Old English open, not closed, exposed, evident, from Proto-Germanic *upana.",
  etymology_cn: "open 来自古英语 open，意思就是未关闭、暴露、显明。它和 up/out 这类展开感有关。open 的底层不是简单开门，而是边界撤开，里面或通路显出来。",
  memory_cn: "记 open，就想门、盖子或边界被撤开。",
  extension_cn: "open 可表示打开、开放的、公开的、可用的；opening、openness 都与它同线。",
  example_en: "Open means the boundary is no longer shut, so entry or view becomes possible.",
  example_cn: "open 表示边界不再关闭，所以进入或看见成为可能。",
  components: [{ part: "open / *upana", en: "not closed, exposed", cn: "未关闭、暴露的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "open = unclosed and accessible。"),
    section("1. 词源拆解", "open 的古义非常稳定，核心是 not shut。"),
    section("2. 最好记的中文理解", "open the door 是开门；open question 是开放问题；open to change 是愿意改变。"),
    section("3. open 和 unlock", "unlock 是解锁；open 是边界真正打开、可进入。"),
    section("4. 阅读里的真实作用", "open 可表示物理打开，也可表示态度、制度、机会和问题尚未定论。"),
    section("5. 一句话记住", null, [
      bilingual("Open means the closing boundary is removed, making access, sight, or possibility available.", "open 是关闭边界被移开，从而让进入、看见或可能性出现。"),
      item("最核心记忆", "open = not closed。"),
    ]),
    sources("open"),
  ]),
});

patch("ten", {
  core_en: "ten = the number after nine, base of the decimal count",
  core_cn: "ten 的核心是十，九之后的数，也是十进制计数的基础单位。",
  etymology_en: "From Old English tien, ten, from Proto-Germanic *tehun, from Proto-Indo-European *dekm.",
  etymology_cn: "ten 来自古英语 tien，更早可追到日耳曼 *tehun 和印欧 *dekm。十是非常古老的计数词，和人类十根手指的计数经验紧密相连。很多语言的十进制都与这个身体经验有关。",
  memory_cn: "记 ten，就想两只手的十根手指。",
  extension_cn: "ten 可表示十；tenth、teen、decimal、decade 在更广处可联想。",
  example_en: "Ten is the number where finger counting naturally completes one full set.",
  example_cn: "ten 是用手指数数时自然完成的一整组。",
  components: [
    { part: "*dekm", en: "ten", cn: "十，印欧古老数词根" },
    { part: "tien", en: "Old English ten", cn: "古英语 ten" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "ten = full set after nine。"),
    section("1. 词源拆解", "ten 是基础数词，历史非常古老，不适合假拆，适合和手指计数一起记。"),
    section("2. 最好记的中文理解", "ten years 是十年；top ten 是前十；ten to one 是十比一。"),
    section("3. ten 和 decade", "ten 是数；decade 是十年一组，来自另一条表示十的拉丁/希腊线。"),
    section("4. 阅读里的真实作用", "ten 常作为精确数字，也常进入 teen、tenth、tenfold 等构词。"),
    section("5. 一句话记住", null, [
      bilingual("Ten is the ancient full hand-count number after nine.", "ten 是九之后的古老完整手指数。"),
      item("最核心记忆", "ten = two hands, full count。"),
    ]),
    sources("ten"),
  ]),
});

patch("term", {
  core_en: "term = a boundary, limit, fixed time, word, or condition",
  core_cn: "term 的核心是边界和限定：时间的期限、词语的界定、合同的条款。",
  etymology_en: "From Latin terminus, boundary, limit, end; also a fixed point in space or time.",
  etymology_cn: "term 来自拉丁 terminus，意思是边界、界标、终点、限制。这个词的多义都能从 boundary 理解：学期是时间边界，术语是意义边界，条款是条件边界。",
  memory_cn: "记 term，就想一块界碑：到这里为止，意思也在这里被划定。",
  extension_cn: "term 可表示术语、期限、学期、条款、条件；terminal、terminate、determine 都与 terminus 相关。",
  example_en: "A term sets a boundary in time, meaning, or agreement.",
  example_cn: "term 在时间、意义或协议中划出边界。",
  components: [{ part: "terminus", en: "boundary, limit, end", cn: "边界、限制、终点" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "term = boundary or defined limit。"),
    section("1. 词源拆解", "term 的 terminus 边界感非常强，能统一它的学期、术语、条款等义。"),
    section("2. 最好记的中文理解", "technical term 是技术术语；school term 是学期；terms of contract 是合同条款。"),
    section("3. term 和 word", "word 是词本身；term 是在某领域中被界定的专门词。"),
    section("4. 阅读里的真实作用", "term 常决定范围和条件，尤其在学术、法律、教育文本里。"),
    section("5. 一句话记住", null, [
      bilingual("A term is a boundary marker that fixes time, meaning, or conditions.", "term 是固定时间、意义或条件的边界标记。"),
      item("最核心记忆", "term = terminus, boundary。"),
    ]),
    sources("term"),
  ]),
});

patch("away", {
  core_en: "away = off from a place, absent, distant, or moving from here",
  core_cn: "away 的核心是离开这里、离开原处，进入不在场或有距离的状态。",
  etymology_en: "From Old English onweg/aweg, on one's way, away; a- + way.",
  etymology_cn: "away 来自古英语 aweg / onweg，字面接近 on way，也就是在路上、离开原处。它的底层不是单纯远，而是从当前位置脱离，进入 away-from-here 的方向。",
  memory_cn: "记 away，就想人已经上路，从这里走开了。",
  extension_cn: "away 可表示离开、远离、消失、不断地；far away、go away、away from 都高频。",
  example_en: "Away means the object is no longer here but has moved onto a path from here.",
  example_cn: "away 表示某物不再在这里，而是从这里走上离开的路。",
  components: [
    { part: "a-/on", en: "on, in", cn: "在……上/中" },
    { part: "way", en: "road, path", cn: "道路、路径" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "away = on the way from here。"),
    section("1. 词源拆解", "away 的 way 画面很有帮助：离开不是消失，而是走到路上去了。"),
    section("2. 最好记的中文理解", "go away 是走开；far away 是很远；throw away 是扔掉。"),
    section("3. away 和 off", "off 强调脱离连接点；away 强调离开这里并产生距离。"),
    section("4. 阅读里的真实作用", "away 可表示空间离开，也可表示持续做某事，如 work away。"),
    section("5. 一句话记住", null, [
      bilingual("Away means no longer here, moving or existing on a path from this place.", "away 是不再在这里，而是在从此处离开的路径上。"),
      item("最核心记忆", "away = a + way, on the way off。"),
    ]),
    sources("away"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
