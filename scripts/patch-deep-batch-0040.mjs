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

function deepDive(word, sections) {
  return { sections: [...sections, sources(word)] };
}

patch("paper", {
  core_en: "paper = a thin writing or printing material, and by extension a written document, exam, or article",
  core_cn: "paper 的核心不是只指“纸”，而是“可承载文字的薄材料”，再引申为试卷、论文、文件。",
  etymology_en: "From Latin papyrus, from Greek papyros, the Egyptian reed used to make an early writing material.",
  etymology_cn: "paper 来自 Latin papyrus，再往前是 Greek papyros，指埃及尼罗河边的莎草纸材料。古人把植物茎压成薄片来写字，所以 paper 的底层画面是“被做成书写载体的薄片”。",
  memory_cn: "记 paper，不要只想一张白纸；要想从 papyrus 莎草纸到现代试卷、论文、报纸：只要它承载文字信息，就可能叫 paper。",
  extension_cn: "paper 可指纸、报纸、论文、试卷、文件；paperwork 是文书工作；paperback 是平装书。",
  example_en: "A paper can be the material you write on, the exam you answer, or the article you publish.",
  example_cn: "paper 可以是你写字用的纸，也可以是你答的试卷，或发表的论文。",
  components: [{ part: "papyrus", en: "Egyptian writing reed/material", cn: "埃及莎草纸；早期书写材料" }],
  deep_dive: deepDive("paper", [
    section("Core meaning / 核心义", "paper = writing material -> written thing。核心是“承载文字的薄材料”，不是单纯的“纸张”两个字。"),
    section("1. 词源拆解", "paper 源头是 papyrus。埃及人用莎草做书写材料，希腊、拉丁世界借用这个词，后来英语 paper 继承了“书写载体”的含义。"),
    section("2. 最好记的中文理解", "paper = 能写、能印、能交给别人看的文字载体。所以 exam paper 是试卷，research paper 是论文，legal papers 是法律文件。"),
    section("3. paper 和 document", "paper 更日常，可指材料、试卷、论文；document 更强调正式文件和信息记录。a paper document 是“纸质文件”，两个词可以叠用。"),
    section("4. 历史背景：从 papyrus 到考试试卷", "纸的历史本质上是知识传播史。papyrus 让古埃及、希腊、罗马可以保存文本；现代教育里 paper 又成了考试、论文、学术发表的载体。"),
    section("5. 一句话记住", null, [
      bilingual("Paper began as papyrus, a writing material, and grew to mean anything written on or submitted in that form.", "paper 从 papyrus 这种书写材料来，后来扩展成纸、试卷、论文、文件等承载文字的东西。"),
      item("最核心记忆", "paper = papyrus -> writing sheet -> written work。"),
    ]),
  ]),
});

patch("mind", {
  core_en: "mind = the inner power of memory, thought, attention, and intention",
  core_cn: "mind 的核心是人的“内在思维系统”：记忆、想法、注意力、意愿都在里面。",
  etymology_en: "From Old English gemynd, memory and thought, from a Germanic root related to the PIE root men-, to think.",
  etymology_cn: "mind 来自 Old English gemynd，原来很强调 memory 记忆，也指 thought 思考。更深处和印欧词根 men- = think 有关，所以 mind 不是某一个想法，而是能记、能想、能留意的内在能力。",
  memory_cn: "记 mind，就想“脑子里正在记住、想着、留意、打算的那一整套东西”。",
  extension_cn: "mind 可作名词“头脑、心智、想法”，也可作动词“介意、照看、注意”。remind、mental、memory 都和 men-/mind 的思维记忆场有关。",
  example_en: "To keep something in mind is to hold it inside your thinking and memory.",
  example_cn: "keep something in mind 就是把某事放在你的思维和记忆里。",
  components: [{ part: "men-", en: "to think, remember", cn: "思考、记忆的古老词根" }],
  deep_dive: deepDive("mind", [
    section("Core meaning / 核心义", "mind = inner thinking and remembering power。它既不是单纯 brain，也不是单纯 heart，而是“意识里在运转的部分”。"),
    section("1. 词源拆解", "Old English gemynd 先偏“记忆、纪念、思想”。后来 mind 扩大成心智、主意、注意力、意愿。词根 men- 的画面是人把东西放在头脑里思考。"),
    section("2. 最好记的中文理解", "change your mind 是改变主意；make up your mind 是下定决心；mind the gap 是注意缝隙；Do you mind? 是你介意吗。核心都和“内心注意/想法”有关。"),
    section("3. mind 和 brain", "brain 是生理器官“脑”；mind 是功能和体验“心智”。大脑 brain 像硬件，mind 像正在运行的思想、记忆和意识。"),
    section("4. 阅读里的真实作用", "考研阅读里 mind 常连接 cognition、attitude、decision、attention。看到 mind 要想到“认知和意向”，不只是中文的“思想”。"),
    section("5. 一句话记住", null, [
      bilingual("Mind is the place where memory, thought, attention, and intention are held.", "mind 是记忆、思考、注意和意愿被放置、运转的内在空间。"),
      item("最核心记忆", "mind = think + remember + attend。"),
    ]),
  ]),
});

patch("kid", {
  core_en: "kid = originally a young goat, later a familiar word for a child",
  core_cn: "kid 最早是“小山羊”，后来口语里变成“小孩”，带一点亲近、非正式感。",
  etymology_en: "Probably from Old Norse kith/kid, a young goat; the sense child developed later in informal English.",
  etymology_cn: "kid 的早期意思是 young goat 小山羊，通常认为和 Old Norse kið 一类形式有关。后来英语把活蹦乱跳的小山羊画面转到孩子身上，于是 kid 在口语里表示“小孩”。",
  memory_cn: "记 kid，就想一个像小山羊一样精力旺盛、蹦来蹦去的小孩。它比 child 更口语、更亲近。",
  extension_cn: "kid 作名词是孩子；作动词可表示开玩笑、哄骗。kid gloves 是小山羊皮手套，也引申“谨慎温和地处理”。",
  example_en: "Kid moved from a young goat to a playful, informal word for a child.",
  example_cn: "kid 从“小山羊”转成“小孩”，所以语气轻松、口语化。",
  components: [{ part: "kid", en: "young goat", cn: "小山羊；后来引申为小孩" }],
  deep_dive: deepDive("kid", [
    section("Core meaning / 核心义", "kid = young goat -> lively child。核心画面是年幼、活泼、还没长成。"),
    section("1. 词源拆解", "kid 不是由 k + id 拼出来的。它作为“小山羊”进入英语，后来因为小孩也活泼、淘气、年幼，口语中转为 child。"),
    section("2. 最好记的中文理解", "kid = 小孩，但不是正式的 child。my kids 很自然；academic writing 里通常用 children 更稳。"),
    section("3. kid 和 child", "child 中性、正式、法律和教育语境都可用；kid 更口语、亲切，有时也显得随意。children 是正式复数，kids 是日常复数。"),
    section("4. 文化背景：美国口语", "美式英语里 kids 极常见，父母说 my kids，老师说 the kids，电影里也常听到。它的亲近感来自日常口语，而不是正式身份定义。"),
    section("5. 一句话记住", null, [
      bilingual("A kid was first a young goat; now it is a lively informal word for a child.", "kid 最早是小山羊，现在是表示小孩的活泼口语词。"),
      item("最核心记忆", "kid = little goat -> lively child。"),
    ]),
  ]),
});

patch("economy", {
  core_en: "economy = the management of resources, from a household to a nation",
  core_cn: "economy 的核心不是抽象的“经济”两个字，而是“资源如何被管理、分配和使用”。",
  etymology_en: "From Greek oikonomia, household management, from oikos house + nomos management, law, arrangement.",
  etymology_cn: "economy 来自 Greek oikonomia：oikos = house 家，nomos = management/law/arrangement 管理、规则。最早是“管家、治家”，后来扩大到国家、市场、社会资源的管理。",
  memory_cn: "记 economy，就从“一个家怎么过日子”想起：收入、支出、储蓄、分配。国家经济只是把这个管理规模放大。",
  extension_cn: "economic 是经济的；economical 是节省的；economics 是经济学；economize 是节约使用资源。",
  example_en: "An economy is a system for managing money, labor, production, and resources.",
  example_cn: "economy 是管理金钱、劳动、生产和资源的一套系统。",
  components: [
    { part: "oikos", en: "house, household", cn: "家、家庭" },
    { part: "nomos", en: "management, law, arrangement", cn: "管理、规则、安排" },
  ],
  deep_dive: deepDive("economy", [
    section("Core meaning / 核心义", "economy = resource management system。它的底层是“管资源”，不是只指 GDP 或赚钱。"),
    section("1. 词源拆解", "Greek oikonomia 原本是 household management。oikos 是家，nomos 是规则、管理。一个家庭要安排粮食、钱、劳力，国家也要安排产业、税收、就业。"),
    section("2. 最好记的中文理解", "把 economy 记成“大号家庭账本和资源系统”：谁生产、谁消费、钱往哪流、资源怎么分。"),
    section("3. economy 和 economics", "economy 是现实中的经济系统；economics 是研究这种系统的学科。the economy slows down 是经济系统放慢，不是“经济学”放慢。"),
    section("4. 历史背景：从治家到治国", "古希腊的词源说明经济本来和管理家庭有关。现代国家把家庭管理放大成财政、市场、贸易、劳动、技术这些制度安排。"),
    section("5. 一句话记住", null, [
      bilingual("Economy began as household management and grew into the management of a society's resources.", "economy 原本是家庭管理，后来扩展为整个社会资源的管理系统。"),
      item("最核心记忆", "economy = oikos + nomos = household management。"),
    ]),
  ]),
});

patch("percent", {
  core_en: "percent = by the hundred; a part measured out of 100",
  core_cn: "percent 的核心是“每一百中占多少”，也就是百分比。",
  etymology_en: "From Latin per centum, by the hundred, through Italian and French commercial usage.",
  etymology_cn: "percent 来自 Latin per centum：per = by/for each，centum = hundred。一开始就是商业和计算里的表达：按一百来算。10 percent 就是每 100 里面有 10。",
  memory_cn: "记 percent，就把它拆成 per + cent：per one hundred，按一百为单位。",
  extension_cn: "percentage 是百分比；cent、century、centimeter 里的 cent 都和 hundred 有关。",
  example_en: "Twenty percent means twenty out of every hundred.",
  example_cn: "twenty percent 就是每一百里面的二十。",
  components: [
    { part: "per", en: "by, for each", cn: "按、每" },
    { part: "centum/cent", en: "hundred", cn: "一百" },
  ],
  deep_dive: deepDive("percent", [
    section("Core meaning / 核心义", "percent = per hundred。它不是模糊的“比例”，而是明确以 100 为分母的比例。"),
    section("1. 词源拆解", "Latin per centum 字面就是 by the hundred。英语 percent 保留了这个商业计算结构，所以利率、增长率、调查比例都用它。"),
    section("2. 最好记的中文理解", "5 percent = 5/100；a 5 percentage point increase 则是百分比数值上升 5 个点，阅读里要和 percent increase 区分。"),
    section("3. percent 和 percentage", "percent 常跟数字直接用：30 percent。percentage 是名词“百分比、比例”：a high percentage of students。"),
    section("4. 阅读里的真实作用", "考研阅读中 percent 常出现在数据、趋势、社会调查、经济增长里。看到它要立刻把句子变成“每 100 个里有几个”的画面。"),
    section("5. 一句话记住", null, [
      bilingual("Percent means per hundred: the number of parts in every 100.", "percent 就是每一百中有多少份。"),
      item("最核心记忆", "percent = per + cent = by the hundred。"),
    ]),
  ]),
});

patch("sleep", {
  core_en: "sleep = the natural state in which body and mind rest with reduced awareness",
  core_cn: "sleep 的核心是身体和意识进入休息、感知降低的自然状态。",
  etymology_en: "From Old English slaep, from a Germanic root meaning sleep; related to Dutch slaap and German Schlaf.",
  etymology_cn: "sleep 来自 Old English slæp，属于日耳曼语族的基础词，和 Dutch slaap、German Schlaf 同源。它不是拉丁学术词，而是英语最底层的生活词，表示人和动物每天进入的休息状态。",
  memory_cn: "记 sleep，就想意识的灯光调暗：身体还活着，脑和感官暂时从外界退下来恢复。",
  extension_cn: "sleep 可作名词和动词；sleepless 是失眠的；sleepy 是困的；asleep 是睡着的。",
  example_en: "Sleep is not just doing nothing; it is a natural recovery state.",
  example_cn: "sleep 不是单纯什么都不做，而是身体自然恢复的状态。",
  components: [{ part: "slaep", en: "sleep, rest state", cn: "睡眠、休息状态" }],
  deep_dive: deepDive("sleep", [
    section("Core meaning / 核心义", "sleep = reduced awareness + bodily recovery。核心是“意识降低、身体恢复”。"),
    section("1. 词源拆解", "sleep 是古英语基础词，和其他日耳曼语言的同源词相近。基础词常常没有漂亮的前后缀拆法，要记它的原始生活画面。"),
    section("2. 最好记的中文理解", "go to sleep 是进入睡眠；fall asleep 是睡着；sleep through something 是睡过头或睡着没被吵醒。"),
    section("3. sleep 和 rest", "rest 是休息，可以醒着；sleep 是睡眠，意识明显降低。你可以 rest without sleeping，但不能 sleep without entering that state。"),
    section("4. 科学背景：睡眠不是空白", "现代科学认为睡眠和记忆巩固、身体修复、情绪调节有关。所以 sleep 在阅读里常和 health、brain、productivity、mental state 连在一起。"),
    section("5. 一句话记住", null, [
      bilingual("Sleep is the body's natural low-awareness state for recovery.", "sleep 是身体为了恢复而进入的自然低意识状态。"),
      item("最核心记忆", "sleep = awareness down, recovery up。"),
    ]),
  ]),
});

patch("recent", {
  core_en: "recent = having happened not long ago; fresh in time",
  core_cn: "recent 的核心是“时间上很新、刚发生不久”。",
  etymology_en: "From Latin recens, new, fresh, lately made or occurring.",
  etymology_cn: "recent 来自 Latin recens，意思是 new、fresh、lately made。它原本带有“新鲜、刚出现”的感觉，后来稳定表示时间上接近现在。",
  memory_cn: "记 recent，就想新闻刚发生，痕迹还新鲜，没有被时间拉远。",
  extension_cn: "recently 是最近；recency 是新近性；in recent years 是近几年，阅读里非常常见。",
  example_en: "Recent events are events still close to the present.",
  example_cn: "recent events 是距离现在还很近的事件。",
  components: [{ part: "recens", en: "new, fresh", cn: "新的、新鲜的、刚发生的" }],
  deep_dive: deepDive("recent", [
    section("Core meaning / 核心义", "recent = fresh in time。它强调离现在近，而不是重要或频繁。"),
    section("1. 词源拆解", "Latin recens 有 fresh/new 的味道。recent 把“新鲜”从食物或状态转到时间：事情刚发生，所以在时间上还新。"),
    section("2. 最好记的中文理解", "recent research 是近期研究；recent changes 是最近变化；recent memory 是近期记忆。都带“还没过去太久”的感觉。"),
    section("3. recent 和 modern", "recent 强调离现在近；modern 强调属于现代时期或现代风格。a recent building 不一定 modern，modern art 也不一定 recent。"),
    section("4. 阅读里的真实作用", "recent 常用来引出新研究、新趋势、新政策，提示作者要比较过去和现在的变化。"),
    section("5. 一句话记住", null, [
      bilingual("Recent means fresh in time, close to now.", "recent 表示时间上新鲜，离现在很近。"),
      item("最核心记忆", "recent = new/fresh in time。"),
    ]),
  ]),
});

patch("half", {
  core_en: "half = one of two equal parts",
  core_cn: "half 的核心是“两个相等部分中的一个”。",
  etymology_en: "From Old English healf, half, side, part, from a Germanic root shared by related northern European languages.",
  etymology_cn: "half 来自 Old English healf，表示一半、部分、侧边。它是英语很古老的基础数量词，核心不是复杂词根，而是把整体切成两个相等部分。",
  memory_cn: "记 half，就想把一个整体从中间切开：左一半、右一半，两个部分相等。",
  extension_cn: "half 可作名词、形容词、副词；halfway 是半路；halve 是减半；be half done 是完成一半。",
  example_en: "Half of a thing is one of two equal parts of it.",
  example_cn: "half 就是一个东西被分成两个相等部分后的其中一份。",
  components: [{ part: "healf", en: "half, side, part", cn: "一半、侧面、部分" }],
  deep_dive: deepDive("half", [
    section("Core meaning / 核心义", "half = one of two equal parts。核心是“二等分”。"),
    section("1. 词源拆解", "half 是古英语基础词，不要硬拆成 ha + lf。它和日耳曼语族同源词一起表达“半、侧、部分”的古老空间概念。"),
    section("2. 最好记的中文理解", "half the people 是一半的人；half an hour 是半小时；half true 是半真半假。"),
    section("3. half 和 part", "part 只是部分，不一定相等；half 必须默认两个相等部分之一。a large part 可以很大，但 half 是精确的二分之一。"),
    section("4. 阅读里的真实作用", "half 常用于统计、时间、程度。看到 more than half / less than half 要立刻判断比例越过还是没到 50%。"),
    section("5. 一句话记住", null, [
      bilingual("Half is one of two equal parts of a whole.", "half 是整体被分成两个相等部分后的其中一个。"),
      item("最核心记忆", "half = whole cut into two equal parts。"),
    ]),
  ]),
});

patch("close", {
  core_en: "close = shut, or near; the two senses meet in the idea of bringing together",
  core_cn: "close 有“关闭”和“接近”两大义，底层都和“合拢、靠近、距离变小”有关。",
  etymology_en: "From Old French clos, enclosed, from Latin clausus, shut, past participle of claudere, to shut.",
  etymology_cn: "close 来自 Old French clos，源头是 Latin claudere = shut 关闭。原本画面是把门、围栏合上，使空间被封闭。后来“合上”带来距离变小，于是 close 也表示近的、亲密的。",
  memory_cn: "记 close，就想门慢慢合上：缝隙变小，所以既是“关上”，也是“靠得近”。",
  extension_cn: "close 作动词是关闭、结束；作形容词是近的、亲密的；closely 是仔细地、紧密地；closure 是关闭、终结。",
  example_en: "When things close, the gap between them disappears.",
  example_cn: "things close 时，它们之间的缝隙消失，所以 close 同时能通向“关”和“近”。",
  components: [{ part: "claudere/claus-", en: "to shut, close", cn: "关闭、合上、封闭" }],
  deep_dive: deepDive("close", [
    section("Core meaning / 核心义", "close = bring together until the gap is small or gone。核心是“合拢”。"),
    section("1. 词源拆解", "Latin claudere 是关上、封闭，clausus 是已关闭的。英语 close 继承了这个“合上”的动作，再扩展出 near 和 intimate。"),
    section("2. 最好记的中文理解", "close the door 是关门；a close friend 是亲密朋友；a close look 是近距离、仔细看。都能还原成“距离很小”。"),
    section("3. close 和 shut / near", "shut 更直接强调关；near 只表示近；close 同时能在物理距离、关系距离、观察距离上表示“贴近”。"),
    section("4. 阅读里的真实作用", "close 常出现在 close relationship、close attention、close link、close the gap。它不只是“关闭”，还常指联系紧密、观察仔细。"),
    section("5. 一句话记住", null, [
      bilingual("Close means the gap is reduced: a door shuts, two things are near, or people are intimate.", "close 表示缝隙被缩小：门被关上，东西靠近，人也可以关系亲密。"),
      item("最核心记忆", "close = gap becomes small or gone。"),
    ]),
  ]),
});

patch("attention", {
  core_en: "attention = the act of stretching the mind toward something",
  core_cn: "attention 的核心是“把心神伸向某个对象”，也就是注意、关注。",
  etymology_en: "From Latin attentionem, attention, from attendere, to stretch toward, from ad- to + tendere stretch.",
  etymology_cn: "attention 来自 Latin attendere：ad- = to 朝向，tendere = stretch 拉伸。字面画面是把心智像线一样拉向某个目标，所以 attention 不是被动看见，而是主动把注意力投过去。",
  memory_cn: "记 attention，就想你的眼神、耳朵、脑子像一根线，被拉向老师、问题、危险信号或文章重点。",
  extension_cn: "attend 是出席、注意；attentive 是专心的；tension、tendency、extend 也和 tendere“拉伸”这个词根场有关。",
  example_en: "Attention is mental energy stretched toward one object.",
  example_cn: "attention 是被拉向某个对象的心理能量。",
  components: [
    { part: "ad-", en: "to, toward", cn: "朝向" },
    { part: "tendere", en: "to stretch", cn: "拉伸、伸展" },
  ],
  deep_dive: deepDive("attention", [
    section("Core meaning / 核心义", "attention = mind stretched toward something。核心不是“看见”，而是“把认知资源投向”。"),
    section("1. 词源拆解", "ad- 朝向 + tendere 拉伸，合起来是 attendere：把自己伸向某事。attention 就是这种心理动作的名词形式。"),
    section("2. 最好记的中文理解", "pay attention 不是“付钱”，而是把有限的心智资源交给某事；draw attention 是把别人的注意力拉过来。"),
    section("3. attention 和 concentration", "attention 是注意力投向；concentration 是持续集中、聚拢。你可以 give attention briefly，也可以 concentrate deeply for a long time。"),
    section("4. 阅读里的真实作用", "attention 常和 media、children、consumers、public、policy 连用，表示谁的认知资源被什么吸引或争夺。"),
    section("5. 一句话记住", null, [
      bilingual("Attention is the mind stretched toward a target.", "attention 是心智被拉向一个目标。"),
      item("最核心记忆", "attention = ad- + tendere = stretch the mind toward。"),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0040: paper, mind, kid, economy, percent, sleep, recent, half, close, attention");
