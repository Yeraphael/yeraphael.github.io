import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.startsWith("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");

const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({
  title,
  ...(body ? { body } : {}),
  ...(items ? { items } : {}),
});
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
      sources: [
        `https://www.etymonline.com/word/${word}`,
        `https://en.wiktionary.org/wiki/${word}`,
      ],
    },
  };
}

patch("set", {
  core_en: "set = to put something firmly in a place, position, condition, or arrangement",
  core_cn: "set 的核心不是某一个中文义，而是把东西放定、安置好、让它进入某种位置或状态。",
  etymology_en: "From Old English settan, to set, put, place, appoint, from Proto-Germanic *satjanan, causative of sit.",
  etymology_cn: "set 来自古英语 settan，意思是放置、安置、指定、安排。它和 sit 很近：sit 是自己坐着，set 是让某物坐到位、落到位。因为“放到位”这个动作太基础，set 后来长出了设定、安排、凝固、集合、布景等大量义项。",
  memory_cn: "记 set，就想把一个东西按到位，让它稳住。",
  extension_cn: "set 可表示放置、设定、安排、凝固、一套、集合；setting、settle、setback 都能帮助记忆。",
  example_en: "To set a rule is to put it firmly in place so others can act around it.",
  example_cn: "set a rule 就是把规则放定，让其他行为围着它展开。",
  components: [
    { part: "settan", en: "to put, place, appoint", cn: "放置、安置、指定" },
    { part: "sit link", en: "cause to sit or be placed", cn: "使坐定、使到位" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "set = put into a fixed place or state。"),
    section("1. 词源拆解", "set 的义项很多，但核心不乱：让某物从游离状态变成到位状态。"),
    section("2. 最好记的中文理解", "set the table 是摆桌；set a goal 是设目标；the sun sets 是太阳落到地平线下。"),
    section("3. set 和 put", "put 强调放的动作；set 更强调放定后的状态、安排和固定。"),
    section("4. 阅读里的真实作用", "set 在英语里极高频，因为它能处理位置、规则、时间、状态、集合、舞台等多种“安置”。"),
    section("5. 一句话记住", null, [
      bilingual("Set means to put something into place so that it stands, stays, or functions there.", "set 就是把某物放到位，让它在那里稳定、停留或发挥作用。"),
      item("最核心记忆", "set = put firmly in place。"),
    ]),
    sources("set"),
  ]),
});

patch("something", {
  core_en: "something = an unspecified thing, some thing that exists or matters",
  core_cn: "something 的核心就是某个东西：不知道、没说清或不必说清，但它确实在那里。",
  etymology_en: "From some + thing; literally some thing, an unspecified object, fact, or matter.",
  etymology_cn: "something 是透明复合词：some + thing。some 给出“不确定但存在”的范围，thing 给出“事物、事情、对象”。所以 something 不是空无，而是有一个东西，只是说话者暂时不点名。",
  memory_cn: "记 something，就想雾里有个东西，看不清，但确定有。",
  extension_cn: "something 可表示某物、某事、某种东西、重要人物或事物；somebody、somewhere 可一起记。",
  example_en: "Something is vague, but it is not nothing.",
  example_cn: "something 是模糊的，但不是没有。",
  components: [
    { part: "some", en: "an unspecified one or amount", cn: "某个、一些、不确定的" },
    { part: "thing", en: "object, matter, event", cn: "东西、事情、事项" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "something = some unspecified thing。"),
    section("1. 词源拆解", "something 没有神秘词根，它的力量恰恰来自透明：some + thing。"),
    section("2. 最好记的中文理解", "something happened 是有事发生；something important 是某个重要东西；be something 是有点了不起。"),
    section("3. something 和 anything", "something 暗示有某个东西；anything 更开放，任何一个都可能。"),
    section("4. 阅读里的真实作用", "something 常用来先占位，等后文再解释具体是什么。"),
    section("5. 一句话记住", null, [
      bilingual("Something is a real but unspecified thing held in language as a placeholder.", "something 是语言里先占住位置的某个真实但未具体说明的东西。"),
      item("最核心记忆", "something = some + thing。"),
    ]),
    sources("something"),
  ]),
});

patch("play", {
  core_en: "play = free movement, game, performance, or acting within a field of action",
  core_cn: "play 的核心不是单一“玩”，而是在规则或空间里自由活动、游戏、表演、发挥。",
  etymology_en: "From Old English plegian, to exercise, frolic, make sport, from a Germanic source meaning brisk movement or activity.",
  etymology_cn: "play 来自古英语 plegian，意思包括运动、嬉戏、游戏。它的底层有 free active movement 的感觉：身体、声音、角色或想象力在一个空间里活动起来。后来它自然扩展成玩、比赛、演奏、扮演、戏剧。",
  memory_cn: "记 play，就想一个人在场地里动起来：可以玩，可以演，也可以奏。",
  extension_cn: "play 可表示玩、比赛、演奏、扮演、戏剧；player、playground、playful 都与它同线。",
  example_en: "To play a role is to move within a part the way a child moves within a game.",
  example_cn: "play a role 就像孩子在游戏里进入一个角色，在角色空间里活动。",
  components: [{ part: "plegian", en: "to exercise, frolic, play", cn: "活动、嬉戏、游戏" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "play = active free movement within a game, role, or performance。"),
    section("1. 词源拆解", "play 的底层不是幼稚，而是活跃运动。游戏、音乐、表演都需要在规则内活动。"),
    section("2. 最好记的中文理解", "play football 是踢球；play music 是演奏；play a role 是扮演角色。"),
    section("3. play 和 game", "game 更像规则化的游戏或比赛；play 更像参与其中的活动动作。"),
    section("4. 阅读里的真实作用", "play 在社会科学和议论文里常抽象成作用发挥，如 play an important part。"),
    section("5. 一句话记住", null, [
      bilingual("Play is active movement inside a game, performance, role, or field of action.", "play 是在游戏、表演、角色或行动场域中活动起来。"),
      item("最核心记忆", "play = active movement in a field。"),
    ]),
    sources("play"),
  ]),
});

patch("likely", {
  core_en: "likely = having the appearance, fitness, or probability of being true or happening",
  core_cn: "likely 的核心不是硬确定，而是看起来合乎情理、很可能会发生。",
  etymology_en: "From like + -ly; originally having the same form or appearance, suitable, pleasing, probable.",
  etymology_cn: "likely 来自 like + -ly。它早期和“像、相似、合适、看起来有样子”有关。一个结果 likely，就是它看起来符合已有线索，像是会发生；不是已经发生，而是形势长得像那个方向。",
  memory_cn: "记 likely，就想线索的形状已经像那个结果了。",
  extension_cn: "likely 可表示可能的、有希望的、合适的；unlikely、likelihood、like 都能一起记。",
  example_en: "A likely explanation fits the evidence well enough to look probable.",
  example_cn: "一个 likely explanation 是和证据贴合得很好，所以看起来很可能的解释。",
  components: [
    { part: "like", en: "similar, fitting", cn: "相似、合适" },
    { part: "-ly", en: "adjective/adverb forming suffix", cn: "构词后缀" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "likely = looking fitting enough to be probable。"),
    section("1. 词源拆解", "likely 的 probable 义来自 appearance and fitness：它看起来像会这样。"),
    section("2. 最好记的中文理解", "a likely cause 是可能原因；It is likely that... 是很可能……"),
    section("3. likely 和 possible", "possible 只是有可能；likely 是根据迹象看起来更可能。"),
    section("4. 阅读里的真实作用", "likely 常用于审慎判断，表示概率较高但仍不是确定事实。"),
    section("5. 一句话记住", null, [
      bilingual("Likely means the evidence makes something look fitting and probable.", "likely 是证据让某事看起来合适而且很可能。"),
      item("最核心记忆", "likely = like enough to happen。"),
    ]),
    sources("likely"),
  ]),
});

patch("turn", {
  core_en: "turn = to rotate, change direction, or move into a different state or role",
  core_cn: "turn 的核心不是单纯“转”，而是方向、位置、状态发生旋转或转变。",
  etymology_en: "From Old English turnian, tyrnan, from Latin tornare, to turn on a lathe, from tornus lathe.",
  etymology_cn: "turn 进入英语时受到拉丁 tornare 影响，tornare 指在车床上旋转、加工，背后是 tornus = lathe。这个词源画面很清楚：物体围着轴转，形状或方向随之改变。后来 turn 就扩展成转向、轮到、变成、转折。",
  memory_cn: "记 turn，就想车床上的木头一边转一边变形。",
  extension_cn: "turn 可表示转动、转向、轮流、变成、转折；turning、return、turnover 都与它相关。",
  example_en: "A small turn in meaning can change the whole direction of a word.",
  example_cn: "词义一次小小的 turn，就可能改变整个单词的发展方向。",
  components: [
    { part: "tornare", en: "to turn on a lathe", cn: "在车床上旋转加工" },
    { part: "tornus", en: "lathe", cn: "车床" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "turn = rotate into another direction or state。"),
    section("1. 词源拆解", "turn 的车床画面特别适合记：旋转不是空转，旋转会带来方向或形态变化。"),
    section("2. 最好记的中文理解", "turn left 是左转；turn red 是变红；take turns 是轮流。"),
    section("3. turn 和 change", "change 更宽；turn 更带方向、状态或角色的转换感。"),
    section("4. 阅读里的真实作用", "turn 常用于逻辑转折、历史变化、命运转向和轮次转换。"),
    section("5. 一句话记住", null, [
      bilingual("To turn is to rotate or shift into another direction, state, or role.", "turn 就是转动或转向另一个方向、状态或角色。"),
      item("最核心记忆", "turn = rotate and shift。"),
    ]),
    sources("turn"),
  ]),
});

patch("course", {
  core_en: "course = a running path, route, process, or organized path of study",
  core_cn: "course 的核心不是学校课程本身，而是一条跑出来、走下去的路线或进程。",
  etymology_en: "From Old French cours, from Latin cursus, running, course, from currere to run.",
  etymology_cn: "course 来自拉丁 cursus，意思是奔跑、路线、过程，背后动词是 currere = to run。这个词的底层画面是 running path：河流有 course，事情有 course，学习也有 course，因为它们都有一条按时间展开的路径。",
  memory_cn: "记 course，就想一条被跑出来的路线。",
  extension_cn: "course 可表示课程、过程、路线、一道菜；current、curriculum、cursor 都和 currere 这条线有关。",
  example_en: "A course of study is a path you run through step by step.",
  example_cn: "course of study 就是一条你一步步走完的学习路径。",
  components: [
    { part: "currere", en: "to run", cn: "跑、流动" },
    { part: "cursus", en: "running, course, route", cn: "奔跑、路线、进程" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "course = a path or process that runs forward。"),
    section("1. 词源拆解", "course 的所有主要义项都能被 running path 收住，不要只记“课程”。"),
    section("2. 最好记的中文理解", "a river's course 是河道；in the course of time 是在时间进程中；take a course 是上课。"),
    section("3. course 和 class", "class 是按标准分出的班或类；course 是一条学习路径或进程。"),
    section("4. 阅读里的真实作用", "course 在学术、历史、自然、餐饮中都高频，核心都是一段按顺序推进的路线。"),
    section("5. 一句话记住", null, [
      bilingual("A course is the path along which something runs, whether water, events, or study.", "course 是某物运行的路径，不管是水流、事件还是学习。"),
      item("最核心记忆", "course = running path。"),
    ]),
    sources("course"),
  ]),
});

patch("buy", {
  core_en: "buy = to obtain something by paying value for it",
  core_cn: "buy 的核心是付出价值，把某物换到自己这边来。",
  etymology_en: "From Old English bycgan, to buy, pay for, acquire in exchange.",
  etymology_cn: "buy 来自古英语 bycgan，意思就是购买、付钱取得。它是一条很古老也很稳定的日耳曼词线。buy 的核心不是单纯拿到东西，而是通过支付完成交换，把所有权换过来。",
  memory_cn: "记 buy，就想钱从你手里出去，东西从对方那里过来。",
  extension_cn: "buy 可表示购买、相信、接受；buyer、buyout、buy into 都与它相关。",
  example_en: "To buy is to move value one way and ownership the other way.",
  example_cn: "buy 就是价值往一边走，所有权往另一边走。",
  components: [{ part: "bycgan", en: "to buy, pay for", cn: "购买、付款取得" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "buy = acquire by paying value。"),
    section("1. 词源拆解", "buy 的词源很稳定，没有必要假拆。重点是交换：pay and acquire。"),
    section("2. 最好记的中文理解", "buy a book 是买书；buy time 是争取时间；I don't buy it 是我不相信。"),
    section("3. buy 为什么能表示“相信”", "因为 accept an idea 像是在心理上买下它，愿意把价值交给它。"),
    section("4. 阅读里的真实作用", "buy 在商业语境是购买，在口语和论证语境可表示接受观点。"),
    section("5. 一句话记住", null, [
      bilingual("To buy is to gain something by giving value for it.", "buy 就是通过付出价值来取得某物。"),
      item("最核心记忆", "buy = pay to acquire。"),
    ]),
    sources("buy"),
  ]),
});

patch("understand", {
  core_en: "understand = to grasp the meaning, standing mentally in relation to it",
  core_cn: "understand 的核心不是机械翻译，而是在心里站到一个能把握意义的位置。",
  etymology_en: "From Old English understandan, to comprehend, literally under + stand, though the exact semantic force of under is debated.",
  etymology_cn: "understand 来自古英语 understandan，表面上是 under + stand。这里不能粗暴理解成“站在下面就懂了”，因为 under 在古英语里有多种空间和关系含义。更稳的理解是：理解像是把自己放到某个关系位置上，使意义能站得住、被把握住。",
  memory_cn: "记 understand，就想你站到了一个位置，终于看清整体结构。",
  extension_cn: "understand 可表示理解、明白、领会；understanding、misunderstand 都与它同线。",
  example_en: "To understand a word is to stand in the right relation to its form, history, and use.",
  example_cn: "understand 一个词，就是站到能看清它形式、历史和用法的关系位置上。",
  components: [
    { part: "under", en: "under, among, in relation to", cn: "在下、在内、处于关系中" },
    { part: "stand", en: "to stand, take position", cn: "站立、处于位置" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "understand = stand in a mental relation that lets meaning be grasped。"),
    section("1. 词源拆解", "understand 很容易被讲成俗套假故事，所以要谨慎：它确实是 under + stand，但 under 的历史语义比现代中文“下面”复杂。"),
    section("2. 最好记的中文理解", "understand a text 是理解文本；understand why 是明白原因；I understand you 是我懂你的意思。"),
    section("3. understand 和 comprehend", "understand 更日常、更宽；comprehend 更强调把复杂部分整体抓住。"),
    section("4. 阅读里的真实作用", "understand 往往不是认识单词，而是把关系、意图、原因、结构放到心里能站住的位置。"),
    section("5. 一句话记住", null, [
      bilingual("To understand is to take the right mental position toward meaning.", "understand 就是在心里站到能把握意义的位置。"),
      item("最核心记忆", "understand = stand in relation to meaning。"),
    ]),
    sources("understand"),
  ]),
});

patch("offer", {
  core_en: "offer = to bring something forward and present it for acceptance",
  core_cn: "offer 的核心不是简单“给”，而是把东西送到对方面前，让对方可以接受或选择。",
  etymology_en: "From Old French offrir, from Latin offerre, to bring before, present, offer; ob toward + ferre carry.",
  etymology_cn: "offer 来自拉丁 offerre：ob- = toward, before，ferre = carry, bring。字面画面就是把某物带到某人面前。它可以是提供帮助、提出条件、献上祭品、开出报价，核心都是 present for acceptance。",
  memory_cn: "记 offer，就想双手把东西递到对方面前。",
  extension_cn: "offer 可表示提供、提出、报价、献上；offering、offeror 都与它同线。",
  example_en: "An offer is not just possession; it is possession brought forward for someone else to accept.",
  example_cn: "offer 不只是你有东西，而是你把它递出来让别人可以接受。",
  components: [
    { part: "ob-", en: "toward, before", cn: "朝向、在……面前" },
    { part: "ferre", en: "to carry, bring", cn: "携带、带来" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "offer = bring forward for acceptance。"),
    section("1. 词源拆解", "offer 的动作感很强：不是静态拥有，而是向前呈递。"),
    section("2. 最好记的中文理解", "offer help 是提供帮助；offer a price 是报价；offer an explanation 是提出解释。"),
    section("3. offer 和 provide", "provide 偏预先准备并供应；offer 偏把东西呈出来让对方接不接受。"),
    section("4. 阅读里的真实作用", "offer 在商业、学术、日常交往里都常表示‘拿出来给对方考虑’。"),
    section("5. 一句话记住", null, [
      bilingual("To offer is to carry something forward and place it before another for acceptance.", "offer 就是把某物带上前，放到别人面前供其接受。"),
      item("最核心记忆", "offer = carry forward。"),
    ]),
    sources("offer"),
  ]),
});

patch("service", {
  core_en: "service = work done for another, duty, help, or organized provision",
  core_cn: "service 的核心不是口号式“服务”，而是为别人承担工作、履行职责、提供帮助。",
  etymology_en: "From Old French servise, from Latin servitium, slavery, servitude, service, from servus servant, slave.",
  etymology_cn: "service 来自拉丁 servitium，背后是 servus = servant, slave。这个词的历史底色很重：最初和侍从、服役、受役有关，后来才逐渐发展成为他人工作、履行公共职责、提供专业服务。今天的 service 更中性，但“为他人做事”的核心还在。",
  memory_cn: "记 service，先想 servant 的工作，再想现代公共服务和专业服务。",
  extension_cn: "service 可表示服务、服役、维修、公共设施、宗教礼拜；servant、serve、civil service 都与它同线。",
  example_en: "Service means work directed toward another person, group, system, or public need.",
  example_cn: "service 是面向他人、群体、系统或公共需求的工作。",
  components: [
    { part: "servus", en: "servant, slave", cn: "仆人、奴隶" },
    { part: "servitium", en: "service, servitude", cn: "服役、服务、受役状态" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "service = work performed for another or for a duty。"),
    section("1. 词源拆解", "service 的历史提醒我们，它不是抽象礼貌词，而是实际劳动和职责。"),
    section("2. 最好记的中文理解", "customer service 是客户服务；military service 是服兵役；bus service 是公共交通服务。"),
    section("3. service 和 help", "help 更宽、更即时；service 更像有组织、有职责、有持续性的帮助或工作。"),
    section("4. 阅读里的真实作用", "service 在商业、政府、军事、维修、宗教里都有不同用法，但都围绕 work for another。"),
    section("5. 一句话记住", null, [
      bilingual("Service is work done for someone or something beyond oneself, often as a duty or organized function.", "service 是为自己之外的人或系统做的工作，常带职责或组织功能。"),
      item("最核心记忆", "service = work for another。"),
    ]),
    sources("service"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
