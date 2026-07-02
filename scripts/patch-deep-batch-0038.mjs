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

patch("under", {
  core_en: "under = below, beneath, subject to, or within the influence of",
  core_cn: "under 的核心是在下面，后来扩展成受某物支配、影响或覆盖。",
  etymology_en: "From Old English under, beneath, below, among, between, from Proto-Germanic *under.",
  etymology_cn: "under 来自古英语 under，意思是下面、低处，也可有在……之间/之中的旧用法。它的核心空间画面是处于某物下方，由此发展出受控制、受压力、在条件之下。",
  memory_cn: "记 under，就想站在一个东西下面，被它覆盖或压着。",
  extension_cn: "under 可表示在下、低于、受……影响；understand、undergo、underground 都相关。",
  example_en: "Under pressure means the pressure is above you, bearing down.",
  example_cn: "under pressure 就像压力在你上方压下来。",
  components: [{ part: "under", en: "beneath, below", cn: "在下方、低于" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "under = below and subject to what is above。"),
    section("1. 词源拆解", "under 是古老空间词，先是物理下方，再扩展到权力、条件和影响下方。"),
    section("2. 最好记的中文理解", "under the table 是桌下；under law 是依法/受法律约束；under 18 是低于 18 岁。"),
    section("3. under 和 below", "below 更偏位置低；under 更容易带覆盖、支配、压力和条件关系。"),
    section("4. 阅读里的真实作用", "under 常用于条件、制度、压力、年龄、数量限制，要看它上方那件事是什么。"),
    section("5. 一句话记住", null, [
      bilingual("Under means below something, often within its cover, pressure, or authority.", "under 是在某物下方，常处在它的覆盖、压力或权力之下。"),
      item("最核心记忆", "under = beneath influence。"),
    ]),
    sources("under"),
  ]),
});

patch("activity", {
  core_en: "activity = the state or action of being active, doing, moving, or working",
  core_cn: "activity 的核心是活跃地动起来、做起来、运作起来的状态或行为。",
  etymology_en: "From active + -ity; active from Latin activus, from agere to do, drive, act.",
  etymology_cn: "activity 来自 active + -ity。active 背后是拉丁 agere = to do, drive, act。activity 因此不是静态存在，而是行动、活动、运作的状态。",
  memory_cn: "记 activity，就想静止画面变成有人行动、有东西运转。",
  extension_cn: "activity 可表示活动、活跃、行动；active、action、agent 都与 agere 相关。",
  example_en: "Activity is evidence that something is doing, moving, or working.",
  example_cn: "activity 是某物正在做、动或运作的证据。",
  components: [
    { part: "agere", en: "to do, drive, act", cn: "做、驱动、行动" },
    { part: "-ity", en: "state or quality", cn: "状态或性质" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "activity = state of active doing。"),
    section("1. 词源拆解", "activity 的根在 action。它强调能量进入行动，而不是静止潜力。"),
    section("2. 最好记的中文理解", "physical activity 是身体活动；economic activity 是经济活动；brain activity 是脑活动。"),
    section("3. activity 和 action", "action 更像具体动作；activity 可指一类活动或活跃状态。"),
    section("4. 阅读里的真实作用", "activity 常表示系统、市场、身体或大脑正在运作。"),
    section("5. 一句话记住", null, [
      bilingual("Activity is the state of something doing, moving, or operating.", "activity 是某物正在行动、移动或运作的状态。"),
      item("最核心记忆", "activity = active + ity。"),
    ]),
    sources("activity"),
  ]),
});

patch("national", {
  core_en: "national = relating to a nation, people, country, or shared birth community",
  core_cn: "national 的核心是属于一个 nation：国家、民族、共同体层面的。",
  etymology_en: "From nation + -al; nation from Latin natio, birth, race, people, from nasci to be born.",
  etymology_cn: "national 来自 nation + -al。nation 的源头是拉丁 natio，意思是出生、族群、人民，背后是 nasci = be born。national 因此不仅是国家机器，也和共同出生、共同族群、共同政治体有关。",
  memory_cn: "记 national，就想一群人被共同身份和国家框架连接起来。",
  extension_cn: "national 可表示国家的、民族的、全国性的；nation、native、natural 都和 birth 线相关。",
  example_en: "A national policy operates at the level of the whole country or people.",
  example_cn: "national policy 是在整个国家或人民层面运作的政策。",
  components: [
    { part: "natio", en: "birth, people, nation", cn: "出生、族群、国家" },
    { part: "-al", en: "relating to", cn: "与……有关的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "national = relating to a nation or people as a whole。"),
    section("1. 词源拆解", "national 的 nation 背后是 birth/people 线，这让它不只是行政单位，也有共同体含义。"),
    section("2. 最好记的中文理解", "national exam 是全国考试；national identity 是国家/民族身份。"),
    section("3. national 和 local", "national 是国家整体层面；local 是地方层面。"),
    section("4. 阅读里的真实作用", "national 常连接政策、身份、经济、文化和安全。"),
    section("5. 一句话记住", null, [
      bilingual("National means belonging to or operating at the level of a nation and its people.", "national 是属于或作用于国家及其人民整体层面的。"),
      item("最核心记忆", "national = nation + al。"),
    ]),
    sources("national"),
  ]),
});

patch("brain", {
  core_en: "brain = the organ of thought, nerve control, and mental processing",
  core_cn: "brain 的核心是大脑：思考、神经控制和信息处理的器官。",
  etymology_en: "From Old English brægen, brain, from Proto-Germanic *bragnan.",
  etymology_cn: "brain 来自古英语 brægen，是古老身体器官词。它最初就是头颅里的脑组织，后来扩展成智力、头脑、策划者，因为大脑被看作思维和控制中心。",
  memory_cn: "记 brain，就想身体的控制室和思考室。",
  extension_cn: "brain 可表示大脑、智力、聪明人、策划核心；brainy、brainstorm 都相关。",
  example_en: "The brain is the organ that turns signals into thought, movement, and control.",
  example_cn: "brain 是把信号变成思想、动作和控制的器官。",
  components: [{ part: "brægen", en: "brain", cn: "大脑" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "brain = organ of thought and control。"),
    section("1. 词源拆解", "brain 是基础身体词，重点在从器官义扩展到智力和控制中心。"),
    section("2. 最好记的中文理解", "human brain 是人脑；use your brain 是动脑；the brains behind 是幕后智囊。"),
    section("3. brain 和 mind", "brain 是生物器官；mind 更偏心理、意识和思想活动。"),
    section("4. 阅读里的真实作用", "brain 在神经科学中指器官，在日常中也常指智力和策划者。"),
    section("5. 一句话记住", null, [
      bilingual("Brain is the physical organ that supports thought, control, and intelligent action.", "brain 是支撑思考、控制和智能行动的身体器官。"),
      item("最核心记忆", "brain = thinking organ。"),
    ]),
    sources("brain"),
  ]),
});

patch("level", {
  core_en: "level = flat, even, or a measured height, rank, or degree",
  core_cn: "level 的核心是平：同一高度，由此发展成水平、等级和程度。",
  etymology_en: "From Old French livel, level, from Latin libella, small balance, diminutive of libra balance.",
  etymology_cn: "level 来自拉丁 libella，小天平、水准仪一类的平衡工具，背后是 libra = balance。它的底层是判断是否平、是否在同一高度。后来 level 扩展成水平、等级、程度。",
  memory_cn: "记 level，就想水准仪里的气泡居中：平了。",
  extension_cn: "level 可表示水平、等级、平的、弄平；level up、sea level 都高频。",
  example_en: "A level compares things against a line of even height or measured degree.",
  example_cn: "level 是把事物放到一条平线或程度尺度上比较。",
  components: [
    { part: "libella", en: "small balance, level", cn: "小天平、水准工具" },
    { part: "libra", en: "balance", cn: "天平、平衡" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "level = even line or measured degree。"),
    section("1. 词源拆解", "level 的天平/水准工具背景很适合记：平衡之后才有水平线。"),
    section("2. 最好记的中文理解", "sea level 是海平面；high level 是高水平；level the ground 是把地弄平。"),
    section("3. level 和 degree", "degree 更偏程度刻度；level 更像一个平台或高度层级。"),
    section("4. 阅读里的真实作用", "level 常用于教育、经济、技术、地理和抽象程度比较。"),
    section("5. 一句话记住", null, [
      bilingual("Level begins with an even line and becomes a measured height, rank, or degree.", "level 从一条平线开始，发展成可测量的高度、等级或程度。"),
      item("最核心记忆", "level = balance line。"),
    ]),
    sources("level"),
  ]),
});

patch("able", {
  core_en: "able = having the power, fitness, or capacity to do something",
  core_cn: "able 的核心是能做：具备能力、条件或适合性。",
  etymology_en: "From Old French able, from Latin habilis, easily handled, apt, fit, from habere to have, hold.",
  etymology_cn: "able 来自拉丁 habilis，意思是容易处理的、合适的、有能力的，背后与 habere = have, hold 有关。able 的底层可以理解成“手里有这个本事，条件合适，能做到”。",
  memory_cn: "记 able，就想手里确实握着完成这件事的本事。",
  extension_cn: "able 可表示有能力的、能够的；ability、enable、disable 都与它同线。",
  example_en: "Able means the capacity is actually there, not merely wished for.",
  example_cn: "able 表示能力真的在那里，而不只是想要。",
  components: [{ part: "habilis", en: "apt, fit, easily handled", cn: "合适的、有能力的、容易处理的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "able = fit and capable to do。"),
    section("1. 词源拆解", "able 的拉丁源 habilis 把能力和适合性连在一起。"),
    section("2. 最好记的中文理解", "be able to read 是能够阅读；able leader 是有能力的领导者。"),
    section("3. able 和 possible", "able 多说人或主体有能力；possible 多说事情有可能发生或完成。"),
    section("4. 阅读里的真实作用", "able 常用于能力、资格、条件，常和 to do 搭配。"),
    section("5. 一句话记住", null, [
      bilingual("Able means having the fitness or capacity needed to do something.", "able 是具备做某事所需的适合性或能力。"),
      item("最核心记忆", "able = fit/capable。"),
    ]),
    sources("able"),
  ]),
});

patch("run", {
  core_en: "run = to move quickly on foot, flow, operate, or continue along a course",
  core_cn: "run 的核心是沿着路径快速持续运动：人跑、水流、机器运转、程序运行。",
  etymology_en: "From Old English rinnan/iernan and Old Norse rinna, to run, flow, from Proto-Germanic *rinnan.",
  etymology_cn: "run 来自古英语 rinnan/iernan，并受古诺斯语 rinna 影响，意思是跑、流动。它的核心不是只有两腿跑，而是沿着路线持续流动或运转。因此 river runs，machine runs，program runs。",
  memory_cn: "记 run，就想东西沿着一条路线不停向前。",
  extension_cn: "run 可表示跑、流动、运行、经营、连续；runner、running、runoff 都相关。",
  example_en: "A program runs because language treats operation as movement along a path.",
  example_cn: "program runs 是因为语言把运行看成沿路径运动。",
  components: [{ part: "rinnan/rinna", en: "to run, flow", cn: "跑、流动" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "run = continuous movement along a course。"),
    section("1. 词源拆解", "run 的 flow 义和跑步义一样古老，帮助统一大量现代用法。"),
    section("2. 最好记的中文理解", "run fast 是跑得快；run a company 是经营公司；run software 是运行软件。"),
    section("3. run 和 go", "go 是去、移动；run 更强调连续、快速或沿系统运转。"),
    section("4. 阅读里的真实作用", "run 是超级高频动词，常表示人、液体、机器、组织、时间线的运行。"),
    section("5. 一句话记住", null, [
      bilingual("Run means to move or operate continuously along a path or system.", "run 是沿着路径或系统连续运动或运转。"),
      item("最核心记忆", "run = flow/move along。"),
    ]),
    sources("run"),
  ]),
});

patch("past", {
  core_en: "past = gone by, beyond a point, or time that has passed",
  core_cn: "past 的核心是已经越过：时间过去了，位置也越过了某一点。",
  etymology_en: "From pass + -ed/-t; pass from Latin passus step, later go by, move past.",
  etymology_cn: "past 来自 pass 的过去分词形式，核心是已经 passed：走过、越过、过去。它既可指时间，也可指空间，因为二者都能想象成穿过某个点。",
  memory_cn: "记 past，就想你已经走过那个路标，路标在身后了。",
  extension_cn: "past 可表示过去、经过、超过；pass、passage、pastime 都可联想。",
  example_en: "The past is time that has already passed beyond the present point.",
  example_cn: "past 是已经越过现在这个点的时间。",
  components: [{ part: "pass", en: "to go by, move beyond", cn: "经过、越过" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "past = passed beyond a point。"),
    section("1. 词源拆解", "past 的 pass 背景很直观：已经走过去，所以在身后。"),
    section("2. 最好记的中文理解", "in the past 是过去；walk past 是走过；past ten 是超过十点。"),
    section("3. past 和 history", "past 是已经过去的时间；history 是被记录、解释的过去。"),
    section("4. 阅读里的真实作用", "past 同时是时间词和空间词，还可表示超过某个限度。"),
    section("5. 一句话记住", null, [
      bilingual("Past means having passed beyond the point we are standing at now.", "past 是已经越过我们现在所站的点。"),
      item("最核心记忆", "past = passed by。"),
    ]),
    sources("past"),
  ]),
});

patch("win", {
  core_en: "win = to gain, struggle for, or achieve victory or possession",
  core_cn: "win 的核心不是只“赢比赛”，而是通过努力争取得到胜利、奖赏或某物。",
  etymology_en: "From Old English winnan, to labor, strive, fight, win, from Proto-Germanic *winnan.",
  etymology_cn: "win 来自古英语 winnan，早期意思包括劳动、奋斗、战斗、争取。也就是说，win 最早并不只是结果“赢了”，而是经历 struggle 后获得。胜利是争取来的。",
  memory_cn: "记 win，就想努力搏斗后把结果赢到手。",
  extension_cn: "win 可表示赢、获得、争取到；winner、winning、win over 都相关。",
  example_en: "To win trust is to gain it through effort, not simply receive it.",
  example_cn: "win trust 是通过努力赢得信任，而不是白白得到。",
  components: [{ part: "winnan", en: "to strive, fight, gain", cn: "奋斗、战斗、赢得" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "win = gain through struggle or success。"),
    section("1. 词源拆解", "win 的 struggle 背景很重要：赢不是静态拥有，而是争取得到。"),
    section("2. 最好记的中文理解", "win a game 是赢比赛；win support 是赢得支持；win a prize 是赢得奖项。"),
    section("3. win 和 beat", "win 强调获得胜利或结果；beat 强调打败对手。"),
    section("4. 阅读里的真实作用", "win 常用于比赛、政治、市场、信任和人心，核心都是争取到。"),
    section("5. 一句话记住", null, [
      bilingual("To win is to gain victory, possession, or support through effort and struggle.", "win 是通过努力和争取获得胜利、拥有或支持。"),
      item("最核心记忆", "win = strive and gain。"),
    ]),
    sources("win"),
  ]),
});

patch("present", {
  core_en: "present = being before, at hand, now, or brought forward as a gift or display",
  core_cn: "present 的核心是在眼前：人在场、时间是现在、东西被呈到面前。",
  etymology_en: "From Latin praesentem, being at hand, present, from prae before + esse be.",
  etymology_cn: "present 来自拉丁 praesentem：prae = before，esse = be。字面就是“在面前存在”。所以 present 可以是现在，因为现在就在眼前；可以是出席，因为人在场；可以是呈现/提出，因为把东西带到面前；gift 义也是被递到面前的东西。",
  memory_cn: "记 present，就想某物被放到你眼前：在场、现在、呈现、礼物都能通。",
  extension_cn: "present 可表示现在、出席的、礼物、呈现、提出；presence、presentation 都相关。",
  example_en: "To present an idea is to bring it before others so it is present to their minds.",
  example_cn: "present an idea 是把想法带到别人面前，让它在他们心中在场。",
  components: [
    { part: "prae", en: "before", cn: "在前、在面前" },
    { part: "esse", en: "to be", cn: "存在、是" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "present = being before or at hand。"),
    section("1. 词源拆解", "present 的多义都能用 before-being 统一：在眼前存在。"),
    section("2. 最好记的中文理解", "at present 是现在；be present 是在场；present a report 是提交/呈现报告；a present 是礼物。"),
    section("3. present 和 current", "current 强调当前流动中的；present 强调此刻在场或眼前。"),
    section("4. 阅读里的真实作用", "present 是多义高频词，先判断词性，再抓“在眼前”这个核心。"),
    section("5. 一句话记住", null, [
      bilingual("Present means being before us, whether as now, attendance, display, or gift.", "present 是在我们面前存在，可以是现在、在场、呈现或礼物。"),
      item("最核心记忆", "present = prae + esse, be before。"),
    ]),
    sources("present"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
