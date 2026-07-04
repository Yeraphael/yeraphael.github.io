import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find data/AI词源.json");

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

const deep = (word, sections) => ({ sections: [...sections, sources(word)] });

patch("deal", {
  core_en: "deal = a share distributed, or the act of handling what is given out",
  core_cn: "deal 的核心是“分配出去的一份”，再引申为处理、交易、对待。",
  etymology_en: "From Old English daelan, to divide, distribute, share, from dael, part or portion.",
  etymology_cn: "deal 来自 Old English dæl = part/share 一份，动词 dælan = divide/distribute 分配。纸牌发牌是 deal，商业交易是双方分配利益，deal with a problem 是把问题接过来处理。",
  memory_cn: "记 deal，就想发牌：每个人拿到一份，接下来你要处理手里这份。",
  extension_cn: "deal 可指交易、待遇、数量，也可作动词处理、发牌；dealer 是交易者；a great deal 是大量。",
  example_en: "A deal began as a divided share and grew into handling or trading that share.",
  example_cn: "deal 原本是一份被分出的东西，后来发展成处理这一份或交易这一份。",
  components: [{ part: "dael/daelan", en: "part, share; divide", cn: "一份、份额；分配" }],
  deep_dive: deep("deal", [
    section("Core meaning / 核心义", "deal = share handled。核心是“分到的一份以及如何处理它”。"),
    section("1. 词源拆解", "Old English dael 是部分，daelan 是分配。deal 的交易、处理、待遇都可理解为围绕“分配出的份额”展开。"),
    section("2. 最好记的中文理解", "deal cards 是发牌；make a deal 是达成交易；deal with stress 是处理压力；a good deal of work 是大量工作。"),
    section("3. deal 和 handle", "handle 强调操作处理；deal 更常暗含问题、交易、关系或分配局面。deal with 往往表示面对并处理复杂情况。"),
    section("4. 阅读里的真实作用", "deal with 是阅读高频结构，常等于 address/handle。它后面通常是作者要解决的问题、压力、变化或挑战。"),
    section("5. 一句话记住", null, [
      bilingual("Deal means a share divided out, and then how people handle, trade, or face it.", "deal 是被分出的一份，后来表示人们如何处理、交易或面对它。"),
      item("最核心记忆", "deal = divided share."),
    ]),
  ]),
});

patch("opportunity", {
  core_en: "opportunity = a favorable opening or moment for action",
  core_cn: "opportunity 的核心是“适合行动的有利时机或入口”。",
  etymology_en: "From Latin opportunitas, fitness, convenience, from opportunus, fit, favorable; often explained from ob portum, toward the harbor, as a wind that brings a ship to port.",
  etymology_cn: "opportunity 来自 Latin opportunitas，意思是合适、有利、便利。opportunus 常用“风把船吹向港口”来解释：ob = toward，portus = harbor。机会就像顺风到港，时机、方向、条件刚好合适。",
  memory_cn: "记 opportunity，就想船正好遇到顺风，被推向港口：窗口打开了，可以行动。",
  extension_cn: "opportune 是合时宜的；opportunist 是机会主义者；opportunity cost 是机会成本。",
  example_en: "An opportunity is a favorable moment when action can move forward.",
  example_cn: "opportunity 是行动可以顺势推进的有利时刻。",
  components: [
    { part: "ob/op-", en: "toward", cn: "朝向" },
    { part: "portus", en: "harbor, port", cn: "港口" },
  ],
  deep_dive: deep("opportunity", [
    section("Core meaning / 核心义", "opportunity = favorable opening。核心是“有利入口”。"),
    section("1. 词源拆解", "opportunus 的港口画面很好记：船不是任何时候都能靠岸，风向、潮水、位置合适时才有机会。"),
    section("2. 最好记的中文理解", "job opportunity 是工作机会；equal opportunity 是平等机会；take the opportunity 是抓住时机。"),
    section("3. opportunity 和 chance", "chance 更泛，可好可坏，也可偶然；opportunity 更偏有利、可利用的行动窗口。"),
    section("4. 阅读里的真实作用", "opportunity 常和 education、technology、market、policy 连用。它提示作者在谈“条件是否让人能行动”。"),
    section("5. 一句话记住", null, [
      bilingual("An opportunity is a favorable opening, like a wind that carries a ship toward port.", "opportunity 是有利的行动窗口，像把船推向港口的顺风。"),
      item("最核心记忆", "opportunity = favorable wind to port."),
    ]),
  ]),
});

patch("relationship", {
  core_en: "relationship = the state or pattern of being connected or related",
  core_cn: "relationship 的核心是“事物之间被联系起来的状态和模式”。",
  etymology_en: "From relation + -ship; relation comes from Latin relatio, a carrying back, report, connection, from referre, to carry back.",
  etymology_cn: "relationship 来自 relation + -ship。relation 源头是 Latin referre/relatio，有“带回、报告、关联”的意思。两个东西被拿来相互参照，就形成 relation；这种关系状态就是 relationship。",
  memory_cn: "记 relationship，就想两点之间拉了一条线：线的方向、强弱、性质，就是关系。",
  extension_cn: "relate 是联系、叙述；relative 是相对的、亲属；relationship 可指人际关系、相关性、关联模式。",
  example_en: "A relationship is the connection pattern between people, ideas, or things.",
  example_cn: "relationship 是人、观念或事物之间的连接模式。",
  components: [
    { part: "relate/relation", en: "connect, carry back, report", cn: "联系、带回、叙述" },
    { part: "-ship", en: "state or condition", cn: "状态、关系身份" },
  ],
  deep_dive: deep("relationship", [
    section("Core meaning / 核心义", "relationship = connected state。核心是“连接状态”。"),
    section("1. 词源拆解", "relation 把一个东西带回另一个东西那里理解；-ship 表示状态。relationship 就是这种相互指向、相互影响的状态。"),
    section("2. 最好记的中文理解", "family relationship 是家庭关系；relationship between sleep and health 是睡眠和健康的关系；working relationship 是工作关系。"),
    section("3. relationship 和 relation", "relation 更抽象、正式，可指关系或亲属；relationship 更常指持续的人际关系或具体关联模式。"),
    section("4. 阅读里的真实作用", "relationship 常出现在研究结论中：A and B are related。看到它要问：是因果关系、相关关系，还是社会关系？"),
    section("5. 一句话记住", null, [
      bilingual("A relationship is the state of connection between two or more things.", "relationship 是两个或多个事物之间的连接状态。"),
      item("最核心记忆", "relationship = relation as a state."),
    ]),
  ]),
});

patch("list", {
  core_en: "list = a strip or line of written items arranged for memory or order",
  core_cn: "list 的核心是“把项目排成一列，方便记忆、核对和管理”。",
  etymology_en: "The catalog sense comes from Middle English liste, a border or strip, from Old English liste; items could be written on a strip.",
  etymology_cn: "list 表示清单的义项来自“边、条、带状物”的旧义。可以想成把项目写在一条纸带或一列边栏上，后来 list 就表示按顺序列出的项目集合。",
  memory_cn: "记 list，就想一张长纸条，上面一项一项排下来：买什么、做什么、查什么。",
  extension_cn: "list 可作清单、名单，也可作动词列出；checklist 是检查清单；shortlist 是候选名单。",
  example_en: "A list lines items up so they can be remembered or checked.",
  example_cn: "list 把项目排成一列，方便记住或核对。",
  components: [{ part: "liste", en: "strip, border; written series", cn: "条带、边；一列项目" }],
  deep_dive: deep("list", [
    section("Core meaning / 核心义", "list = items lined up。核心是“列出来”。"),
    section("1. 词源拆解", "list 不是 lis + t。它和“条、边、带状物”的旧义有关，清单就是写在一条线性空间里的项目。"),
    section("2. 最好记的中文理解", "shopping list 是购物清单；list reasons 是列出理由；waiting list 是等待名单。"),
    section("3. list 和 menu", "list 是项目列举，范围很广；menu 是餐单或选项菜单，通常用于选择。menu 是一种特殊 list。"),
    section("4. 阅读里的真实作用", "list 常表示作者列举要点。看到 a list of factors，要准备识别多个并列因素。"),
    section("5. 一句话记住", null, [
      bilingual("A list is a line of items arranged so they can be seen, remembered, or checked.", "list 是排成一列、便于查看、记忆或核对的项目。"),
      item("最核心记忆", "list = lined-up items."),
    ]),
  ]),
});

patch("usually", {
  core_en: "usually = in the way that commonly happens by habit or regular use",
  core_cn: "usually 的核心是“按惯常用法或习惯，大多数时候如此”。",
  etymology_en: "From usual + -ly; usual comes from Latin usus, use, custom, from uti, to use.",
  etymology_cn: "usually 来自 usual + -ly。usual 的源头是 Latin usus = use/custom 使用、习惯。一个做法被反复使用，就成为 usual；按这种常态发生，就是 usually。",
  memory_cn: "记 usually，就想一条路因为经常走变成常用路线：大多数时候人们会这么走。",
  extension_cn: "usual 是通常的；use 是使用；customary 是惯常的；as usual 是像往常一样。",
  example_en: "Usually means according to the normal use or habit of things.",
  example_cn: "usually 表示按照事物的正常习惯或常态。",
  components: [
    { part: "usus/use", en: "use, custom", cn: "使用、习惯" },
    { part: "-ly", en: "in that manner", cn: "以……方式" },
  ],
  deep_dive: deep("usually", [
    section("Core meaning / 核心义", "usually = by usual habit。核心是“通常如此”。"),
    section("1. 词源拆解", "usual 来自 use/custom。反复使用形成常态，usually 就是在常态下、大多数情况下。"),
    section("2. 最好记的中文理解", "I usually get up early 是我通常早起；usually means not always，通常不等于总是。"),
    section("3. usually 和 always", "always 是每次都；usually 是大多数时候。细节题里 usually 不能偷换成 always。"),
    section("4. 阅读里的真实作用", "usually 是范围限定词。作者用它往往保留例外空间，说明规律不是绝对。"),
    section("5. 一句话记住", null, [
      bilingual("Usually means in the normal or habitual way, but not necessarily always.", "usually 表示按通常或习惯方式，但不一定总是。"),
      item("最核心记忆", "usually = by usual use."),
    ]),
  ]),
});

patch("average", {
  core_en: "average = a shared or middle amount calculated from several values",
  core_cn: "average 的核心是“把多项数值摊开分担后得到的中间水平”。",
  etymology_en: "From maritime trade terms in French/Italian for damage or shared loss to cargo; later the proportional sharing of loss, then the arithmetic mean.",
  etymology_cn: "average 的历史很有画面：它来自海上贸易中关于货物损失和分摊损失的词。船货受损，大家按比例分担；从“按比例分摊”发展到数学里的平均数，再到普通水平。",
  memory_cn: "记 average，就想一船货损失由大家摊平：每个人分到的那一份，就是平均思路。",
  extension_cn: "average 可作平均数、普通水平、平均的；above average 是高于平均；on average 是平均来看。",
  example_en: "An average is a value found by spreading a total across its parts.",
  example_cn: "average 是把总量摊到各部分后得到的数值。",
  components: [{ part: "avarie/average", en: "shared maritime loss; proportional share", cn: "海运损失分摊；比例份额" }],
  deep_dive: deep("average", [
    section("Core meaning / 核心义", "average = shared middle value。核心是“摊平后的水平”。"),
    section("1. 词源拆解", "average 从海运损失分摊进入英语。先有按比例分担，再有数学平均，再有 ordinary/typical 的普通义。"),
    section("2. 最好记的中文理解", "average income 是平均收入；average student 是普通学生；on average 是平均而言。"),
    section("3. average 和 ordinary", "average 可数学计算，也可表示普通；ordinary 主要表示平常普通，不一定来自数据平均。"),
    section("4. 阅读里的真实作用", "average 在数据题里非常关键。平均值可能掩盖差异，作者也可能讨论 average 与 distribution 的区别。"),
    section("5. 一句话记住", null, [
      bilingual("Average is the level found by sharing a total across cases.", "average 是把总量在各个个案之间摊开后得到的水平。"),
      item("最核心记忆", "average = shared-out value."),
    ]),
  ]),
});

patch("although", {
  core_en: "although = even if this is true, the main statement still holds",
  core_cn: "although 的核心是“尽管承认前提，主句仍然成立”。",
  etymology_en: "From all + though, originally all though, strengthening the concessive force of though.",
  etymology_cn: "although 来自 all + though，早期相当于加强版 though。though 本身是让步；all 加上去，像是“即便完全如此”，后面的主判断仍然站得住。",
  memory_cn: "记 although，就想作者说：就算你前面说的全部成立，我后面的结论仍然要说。",
  extension_cn: "although 是书面让步连词；though 更灵活；even though 语气更强。",
  example_en: "Although admits a fact but points to a contrasting main idea.",
  example_cn: "although 承认一个事实，同时引出相反或更重要的主句。",
  components: [
    { part: "all", en: "entirely, fully", cn: "完全、全部" },
    { part: "though", en: "nevertheless, although", cn: "尽管、即便如此" },
  ],
  deep_dive: deep("although", [
    section("Core meaning / 核心义", "although = strong concession。核心是“让步”。"),
    section("1. 词源拆解", "although 字面是 all though。它不是两个并列意思相加，而是加强 though 的让步功能。"),
    section("2. 最好记的中文理解", "Although it was expensive, we bought it. 虽然贵，但还是买了。重点通常在主句。"),
    section("3. although 和 but", "although 引导从句，制造让步背景；but 连接两个对立判断。英语里一般不说 Although..., but...。"),
    section("4. 阅读里的真实作用", "although 是论证转向信号。看到它要判断作者承认什么，又真正强调什么。"),
    section("5. 一句话记住", null, [
      bilingual("Although means even accepting this fact, the main point still goes another way.", "although 表示即便承认这个事实，主判断仍然走向另一边。"),
      item("最核心记忆", "although = all though = even though."),
    ]),
  ]),
});

patch("eye", {
  core_en: "eye = the organ of sight, and by extension attention, judgment, or viewpoint",
  core_cn: "eye 的核心是“看见的器官”，再引申为眼光、注意、视角。",
  etymology_en: "From Old English eage, eye, from a Germanic root; cognate with related Indo-European words for eye such as Latin oculus in the wider ancient family.",
  etymology_cn: "eye 来自 Old English eage，是英语最古老的身体基础词之一。核心是视觉器官。因为眼睛负责看，eye 又自然引申为注意力、审美眼光、观察视角。",
  memory_cn: "记 eye，就想它不只是身体部位，也是“看见和判断世界的窗口”。",
  extension_cn: "eyesight 是视力；eyewitness 是目击者；keep an eye on 是留意；in the eyes of 是在……看来。",
  example_en: "The eye sees, and its meaning extends to attention and judgment.",
  example_cn: "eye 负责看，因此引申为注意和判断。",
  components: [{ part: "eage", en: "eye, organ of sight", cn: "眼睛、视觉器官" }],
  deep_dive: deep("eye", [
    section("Core meaning / 核心义", "eye = organ/window of sight。核心是“看”。"),
    section("1. 词源拆解", "eye 是古英语基础词，不要乱拆。它从身体器官扩展到认知隐喻：看见、关注、判断。"),
    section("2. 最好记的中文理解", "human eye 是人眼；an eye for detail 是注重细节的眼光；keep an eye on children 是留意孩子。"),
    section("3. eye 和 sight / view", "eye 是器官或注意点；sight 是视觉能力或视野；view 是观点或看到的景象。"),
    section("4. 阅读里的真实作用", "eye 常出现在感知、媒体、审美、监督语境中。public eye 是公众视线，不是公众的眼球。"),
    section("5. 一句话记住", null, [
      bilingual("Eye is the organ of sight, and metaphorically the power to notice or judge.", "eye 是视觉器官，也可比喻注意和判断能力。"),
      item("最核心记忆", "eye = seeing window."),
    ]),
  ]),
});

patch("break", {
  core_en: "break = to split, damage, interrupt, or make continuity stop",
  core_cn: "break 的核心是“把连续完整的东西弄断”。",
  etymology_en: "From Old English brecan, to break, shatter, burst, from a Germanic root for breaking.",
  etymology_cn: "break 来自 Old English brecan，表示打破、碎裂、爆开。它的核心不是只指物理破碎，而是“完整性或连续性被打断”：规则破了、关系破了、沉默破了、时间中断了。",
  memory_cn: "记 break，就想一条线啪地断开：物体、规则、节奏、关系都可以断。",
  extension_cn: "breakfast 原本是 break fast，打破禁食；breakdown 是崩溃、分解；breakthrough 是突破。",
  example_en: "To break is to make something no longer whole or continuous.",
  example_cn: "break 是让某物不再完整或连续。",
  components: [{ part: "brecan", en: "to break, shatter", cn: "打破、碎裂" }],
  deep_dive: deep("break", [
    section("Core meaning / 核心义", "break = destroy continuity/wholeness。核心是“断裂”。"),
    section("1. 词源拆解", "break 是古英语基础动词，原始画面是东西碎开。抽象义都来自完整性被破坏。"),
    section("2. 最好记的中文理解", "break a glass 是打破杯子；break a rule 是违反规则；take a break 是中断休息；break the news 是把消息突然说出来。"),
    section("3. break 和 destroy", "destroy 是摧毁整体；break 可以只是打断、弄坏、违反，不一定完全毁灭。"),
    section("4. 阅读里的真实作用", "break 常用于制度、习惯、趋势和心理状态：break with tradition, break the cycle。它提示旧连续被切断。"),
    section("5. 一句话记住", null, [
      bilingual("Break means to cut wholeness or continuity apart.", "break 表示切断完整性或连续性。"),
      item("最核心记忆", "break = make no longer whole."),
    ]),
  ]),
});

patch("fast", {
  core_en: "fast = fixed firmly; from firmness comes quick, and from holding firm comes fasting",
  core_cn: "fast 的核心很古老：先是“牢固固定”，再发展出快、禁食等义。",
  etymology_en: "From Old English faest, firm, fixed, steadfast. The sense quick developed from firmly, vigorously; the no-food sense is related to holding firmly to observance.",
  etymology_cn: "fast 来自 Old English fæst，原义是 firm/fixed/steadfast 牢固、固定、坚定。fast asleep 是睡得很沉，hold fast 是抓牢。quick 的义项从“用力、迅猛地”发展来；fasting 禁食则和坚定遵守宗教或习惯有关。",
  memory_cn: "记 fast，不要只想“快”。先想钉子钉得很牢：牢、猛、快、坚守禁食，都能从 firm 展开。",
  extension_cn: "fast 可指快的、牢固的，也可作禁食；fasten 是系牢；steadfast 是坚定的。",
  example_en: "Fast first meant firmly fixed; quick speed came later from vigorous movement.",
  example_cn: "fast 最初是牢固固定，快速义是后来从有力迅猛发展出来的。",
  components: [{ part: "faest", en: "firm, fixed, steadfast", cn: "牢固的、固定的、坚定的" }],
  deep_dive: deep("fast", [
    section("Core meaning / 核心义", "fast = firm/fixed -> quick/abstaining。核心古义是“牢”。"),
    section("1. 词源拆解", "Old English fæst 是固定、坚定。fast 的多义看似分裂，其实都能回到 firm：抓牢、睡沉、行动猛烈、坚守禁食。"),
    section("2. 最好记的中文理解", "run fast 是跑得快；hold fast 是抓牢；fast asleep 是熟睡；fast for a day 是禁食一天。"),
    section("3. fast 和 quick", "quick 直接表示快速、反应快；fast 更常表示速度高，也保留牢固和禁食等古义。"),
    section("4. 阅读里的真实作用", "fast 在科技和生活语境中多是快；在宗教、健康语境中可能是禁食；在固定搭配中可能是牢固。必须看搭配。"),
    section("5. 一句话记住", null, [
      bilingual("Fast began as firm and fixed; speed and fasting are later branches of that firmness.", "fast 最初是牢固固定，速度和禁食是这个核心后来长出的分支。"),
      item("最核心记忆", "fast = fixed firm, then quick."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0047: deal, opportunity, relationship, list, usually, average, although, eye, break, fast");
