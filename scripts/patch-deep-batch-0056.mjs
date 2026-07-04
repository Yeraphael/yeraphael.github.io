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
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);
function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    core_en: c.core_en,
    core_cn: c.core_cn,
    etymology_en: c.etymology_en,
    etymology_cn: c.etymology_cn,
    memory_cn: c.memory_cn,
    extension_cn: c.extension_cn,
    example_en: c.example_en,
    example_cn: c.example_cn,
    components: c.components,
    deep_dive: { sections: [
      section("Core meaning / 核心义", c.core),
      section("1. 词源拆解", c.ety),
      section("2. 最好记的中文理解", c.mem),
      section("3. 词义辨析", c.cmp),
      section("4. 阅读里的真实作用", c.read),
      section("5. 一句话记住", null, [bilingual(c.one_en, c.one_cn), item("最核心记忆", c.hook)]),
      sources(word),
    ] },
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("room", {
  core_en: "room = space available to enter, live, move, or contain something",
  core_cn: "room 的核心先是“空间”，房间只是被墙围出的空间。",
  etymology_en: "From Old English rum, space, extent, roomy place.",
  etymology_cn: "room 来自 Old English rum，原义是空间、宽阔处。后来具体化为房间。make room 仍保留原义：腾出空间。",
  memory_cn: "记 room，不要只想卧室客厅；先想可容纳、可活动的空间。",
  extension_cn: "roomy 是宽敞的；classroom 是教室；room for improvement 是改进空间。",
  example_en: "Room is space that allows something to be there or move.",
  example_cn: "room 是允许某物存在或移动的空间。",
  components: [{ part: "rum", en: "space, extent", cn: "空间、范围" }],
  core: "room = available space。核心是“可用空间”。",
  ety: "room 的空间义早于房间义。房间是建筑中的空间，机会空间也是 room。",
  mem: "living room 是客厅；make room 是腾地方；no room for doubt 是没有怀疑空间。",
  cmp: "room 和 space：space 更泛、更抽象；room 更常指可用空间或具体房间。",
  read: "room for 后常表示可能性和余地：room for debate/improvement。",
  one_en: "Room is usable space, whether inside walls or inside possibility.",
  one_cn: "room 是可用空间，可以在墙内，也可以在可能性中。",
  hook: "room = space before room-with-walls.",
});

patch("appear", {
  core_en: "appear = to come into sight or seem to be a certain way",
  core_cn: "appear 的核心是“来到可见处”，也就是出现或显得。",
  etymology_en: "From Latin apparere, to appear, become visible, from ad- to + parere come forth, be visible.",
  etymology_cn: "appear 来自 Latin apparere：ad- 朝向，parere = come forth/be visible 出现、显现。先是进入视野，再引申为看起来似乎如何。",
  memory_cn: "记 appear，就想舞台幕布打开，东西从看不见处走到光下。",
  extension_cn: "appearance 是外表、出现；apparent 是明显的、表面上的；disappear 是消失。",
  example_en: "To appear is to come into view or present a visible impression.",
  example_cn: "appear 是进入视野，或呈现某种可见印象。",
  components: [{ part: "ad-/ap-", en: "to, toward", cn: "朝向" }, { part: "parere", en: "to come forth, be visible", cn: "出现、显现" }],
  core: "appear = become visible。核心是“显现”。",
  ety: "parere 的显现感解释两义：物理出现，以及在观察者眼中显得如何。",
  mem: "appear suddenly 是突然出现；appear to be true 是似乎是真的；appear in court 是出庭。",
  cmp: "appear 和 seem：appear 更有视觉/出现感；seem 更偏主观判断。",
  read: "appear to 常提示作者保留判断：看起来如此，不一定事实如此。",
  one_en: "Appear means to come into view or seem visible in a certain way.",
  one_cn: "appear 表示进入视野，或以某种方式显得可见。",
  hook: "appear = come forth into sight.",
});

patch("impact", {
  core_en: "impact = a striking force and the effect it leaves",
  core_cn: "impact 的核心是“撞击，以及撞击留下的影响”。",
  etymology_en: "From Latin impactus, driven in, from impingere, to push into, strike against, from in- into + pangere fasten, drive in.",
  etymology_cn: "impact 来自 Latin impactus，意思是被打入、撞入。物理上是碰撞，抽象上是事件打进系统后留下的效果。",
  memory_cn: "记 impact，就想锤子砸进木头，留下凹痕：影响就是那道痕。",
  extension_cn: "impactful 是有影响力的；impinge 是撞击、侵犯；impact factor 是影响因子。",
  example_en: "Impact is the force of a hit and the change caused by it.",
  example_cn: "impact 是撞击的力量以及它造成的改变。",
  components: [{ part: "in-/im-", en: "into", cn: "进入" }, { part: "pangere/pact", en: "to fasten, drive in", cn: "钉入、固定" }],
  core: "impact = strike into。核心是“撞进去”。",
  ety: "impact 的 pact 不是和平 pact，而来自打入、钉入的动作。抽象影响就是力量进入系统。",
  mem: "environmental impact 是环境影响；impact the economy 是影响经济；a strong impact 是强烈冲击。",
  cmp: "impact 和 influence：impact 更像强冲击和明显结果；influence 更像流入、持续塑造。",
  read: "impact 常用于效果评估。看到它要找冲击源、对象和结果。",
  one_en: "Impact is force driven into something, leaving an effect.",
  one_cn: "impact 是打入某物并留下效果的力量。",
  hook: "impact = im + pact = drive into.",
});

patch("period", {
  core_en: "period = a going-around cycle, a span of time, or a full stop",
  core_cn: "period 的核心是“一圈走完形成的阶段/句点”。",
  etymology_en: "From Greek periodos, a going around, circuit, cycle, from peri- around + hodos way.",
  etymology_cn: "period 来自 Greek periodos：peri- = around，hodos = way 路。原义是绕行一圈、周期。时间一圈成一段，句子走完也用 period 画句点。",
  memory_cn: "记 period，就想沿着圆走一圈，走完就是一个周期或阶段。",
  extension_cn: "periodic 是周期性的；periodical 是期刊；periodization 是分期。",
  example_en: "A period is a completed stretch or cycle of time or expression.",
  example_cn: "period 是完成的一段时间、周期或表达。",
  components: [{ part: "peri-", en: "around", cn: "围绕" }, { part: "hodos/od", en: "way, road", cn: "道路" }],
  core: "period = circuit/span。核心是“走完一段”。",
  ety: "peri + hodos 的绕路画面解释周期、时期和句号：都表示一段完成。",
  mem: "historical period 是历史时期；class period 是一节课；put a period 是加句号。",
  cmp: "period 和 time：time 很泛；period 是有边界、有阶段感的一段时间。",
  read: "period 常用于历史、教育、科学周期。要注意它是否指时期、周期还是标点。",
  one_en: "A period is a bounded span, cycle, or completed expression.",
  one_cn: "period 是有边界的一段、一个周期或完整表达。",
  hook: "period = peri + hodos = way around.",
});

patch("television", {
  core_en: "television = seeing images from far away through electronic transmission",
  core_cn: "television 的核心是“远距离观看”。",
  etymology_en: "From tele- far + vision, seeing, from Latin videre, to see.",
  etymology_cn: "television 是现代混合词：Greek tele- = far 远，vision 来自 Latin videre = see 看。电视就是把远处图像传到眼前，让人远距离看见。",
  memory_cn: "记 television，就想眼睛被技术拉长，看到远处发生的画面。",
  extension_cn: "telegraph、telephone 也有 tele- 远；visual、vision 与 videre 看有关。",
  example_en: "Television is far-seeing made possible by technology.",
  example_cn: "television 是由技术实现的远距离观看。",
  components: [{ part: "tele-", en: "far", cn: "远" }, { part: "vision/videre", en: "seeing, to see", cn: "视觉、看" }],
  core: "television = far-seeing。核心是“远看”。",
  ety: "tele- 和 vision 组合非常透明：远方的视觉内容通过信号来到屏幕。",
  mem: "watch television 是看电视；television program 是电视节目；television industry 是电视行业。",
  cmp: "television 和 video：television 强调远距离广播/电视媒介；video 强调动态图像内容或技术。",
  read: "television 常出现在媒体、文化、儿童教育和广告影响语境。",
  one_en: "Television is technology that lets people see distant images.",
  one_cn: "television 是让人看见远方图像的技术。",
  hook: "television = tele + vision = far seeing.",
});

patch("quite", {
  core_en: "quite = completely, or to a noticeable degree depending on context",
  core_cn: "quite 的核心原本是“完全”，现代也可表示“相当”。",
  etymology_en: "From quite/quit, free, clear, completely, from Old French quite, free, discharged.",
  etymology_cn: "quite 与 quit 的历史相近，早期有 free/clear 完全清掉、摆脱的感觉，所以 quite originally 可表示 completely。现代英美用法中也常变成程度副词“相当”。",
  memory_cn: "记 quite，就想事情被清得很彻底；但现代口语里要看语境，有时只是相当。",
  extension_cn: "quit 是离开、停止；quite so 是正是如此；not quite 是不完全。",
  example_en: "Quite can mean completely or rather noticeably, depending on use.",
  example_cn: "quite 可表示完全，也可表示相当，要看语境。",
  components: [{ part: "quite/quit", en: "free, clear, completely", cn: "自由、清掉、完全" }],
  core: "quite = clear/completely -> rather。核心是“程度到位”。",
  ety: "quite 的完全义来自清除、摆脱后的彻底状态；弱化后成为相当、颇为。",
  mem: "quite right 是完全正确；quite good 可是相当好；not quite ready 是还没完全准备好。",
  cmp: "quite 和 very：very 单纯加强；quite 的强度随英美语境和搭配变化，可能是完全，也可能是相当。",
  read: "quite 是细节词，尤其 not quite = 不完全，不能当成完全否定。",
  one_en: "Quite marks degree, from completely to rather, depending on context.",
  one_cn: "quite 标记程度，可从完全到相当，取决于语境。",
  hook: "quite = cleared completely, then degree word.",
});

patch("position", {
  core_en: "position = the place, posture, rank, or stance in which something is placed",
  core_cn: "position 的核心是“被放置的位置”，可指地点、姿势、职位、立场。",
  etymology_en: "From Latin positio, a placing, position, from ponere, to put, place.",
  etymology_cn: "position 来自 Latin positio，源头 ponere = put/place 放置。身体怎么放是姿势，人在组织里怎么放是职位，观点放在哪边是立场。",
  memory_cn: "记 position，就想把一个棋子放在棋盘某格：位置决定关系和可能动作。",
  extension_cn: "positive、compose、oppose、pose 都在 ponere/pose 放置意义场中。",
  example_en: "A position is where something is placed physically, socially, or mentally.",
  example_cn: "position 是某物在物理、社会或思想上被放置的位置。",
  components: [{ part: "ponere/pose", en: "to put, place", cn: "放置" }],
  core: "position = placed state。核心是“放置点”。",
  ety: "ponere 的放置解释所有义项：空间位置、身体姿态、工作岗位、论证立场。",
  mem: "position in line 是队伍中的位置；take a position 是采取立场；job position 是职位。",
  cmp: "position 和 location：location 更偏地理地点；position 更广，可指姿态、职位、观点。",
  read: "position 在阅读题里常是作者立场，不能只理解成位置。",
  one_en: "Position is where something is placed in space, society, argument, or posture.",
  one_cn: "position 是某物在空间、社会、论证或姿态中的放置点。",
  hook: "position = ponere = put/place.",
});

patch("attitude", {
  core_en: "attitude = a mental posture toward someone or something",
  core_cn: "attitude 的核心是“心理姿态”，像身体姿势一样面向某物。",
  etymology_en: "From Italian attitudine, disposition, posture, from Late Latin aptitudo, fitness, from aptus, fitted.",
  etymology_cn: "attitude 经由意大利语，早期与 posture 姿态、disposition 倾向有关，深处和 aptus = fitted 合适、适配有关。身体有姿势，心理也有朝向和姿态。",
  memory_cn: "记 attitude，就想一个人身体前倾、后退、抱臂；心理上也会支持、反感、中立。",
  extension_cn: "aptitude 是才能、适性；attitudinal 是态度的；apt 是合适的、易于的。",
  example_en: "An attitude is the posture your mind takes toward something.",
  example_cn: "attitude 是你的心智面对某事时采取的姿态。",
  components: [{ part: "aptus/aptitude", en: "fitted, disposition", cn: "适配、倾向、姿态" }],
  core: "attitude = mental posture。核心是“心的姿势”。",
  ety: "attitude 从身体姿态发展到心理倾向：你怎样面对某事，就是你的 attitude。",
  mem: "positive attitude 是积极态度；attitude toward work 是对工作的态度；change one's attitude 是改变态度。",
  cmp: "attitude 和 opinion：opinion 是具体看法；attitude 是更稳定的心理倾向和姿态。",
  read: "作者态度题里的 attitude 要抓评价方向：支持、批评、怀疑、中立。",
  one_en: "Attitude is the mental posture one takes toward a person, idea, or event.",
  one_cn: "attitude 是人面对某人、观点或事件时采取的心理姿态。",
  hook: "attitude = posture of the mind.",
});

patch("machine", {
  core_en: "machine = a device or system that uses parts to apply power and do work",
  core_cn: "machine 的核心是“由部件组成、利用力量做工的装置”。",
  etymology_en: "From Latin machina, machine, engine, device, from Greek makhana, contrivance, means.",
  etymology_cn: "machine 来自 Greek makhana/Latin machina，意思是装置、机械、巧妙办法。机器的关键是把部件组织起来，让力量按设计完成工作。",
  memory_cn: "记 machine，就想齿轮、轴、动力和目的连接成一个系统。",
  extension_cn: "mechanic、mechanism 与 Greek mekhane 的机械/方法意义场相关；machinery 是机器总称。",
  example_en: "A machine is an organized device that turns power into work.",
  example_cn: "machine 是把力量转化为工作的有组织装置。",
  components: [{ part: "mekhane/machina", en: "device, contrivance, engine", cn: "装置、机械、巧妙办法" }],
  core: "machine = power-working device。核心是“用力做工的装置”。",
  ety: "Greek mekhane 不只是机器，也有巧妙手段。机器就是把手段结构化、部件化。",
  mem: "washing machine 是洗衣机；machine learning 是机器学习；political machine 是政治机器/组织。",
  cmp: "machine 和 tool：tool 是工具，可很简单；machine 通常有多个部件和动力转换。",
  read: "machine 在科技语境可实指设备，在社会政治中可比喻高效但冷硬的组织系统。",
  one_en: "A machine is a structured device that uses power through parts to do work.",
  one_cn: "machine 是通过部件利用力量来做工的结构化装置。",
  hook: "machine = organized contrivance.",
});

patch("clear", {
  core_en: "clear = bright, open, free from obstruction, doubt, or confusion",
  core_cn: "clear 的核心是“没有遮挡和混浊，所以明亮、清楚、畅通”。",
  etymology_en: "From Old French cler, from Latin clarus, clear, bright, famous.",
  etymology_cn: "clear 来自 Latin clarus = clear/bright 明亮、清楚、响亮。没有云雾就是 clear sky，没有混乱就是 clear idea，没有障碍就是 clear path。",
  memory_cn: "记 clear，就想雾散了，路、光和意思都显出来了。",
  extension_cn: "clarify 是澄清；clarity 是清晰；clearance 是清除、许可。",
  example_en: "Clear means free enough from blockage or confusion to be seen or understood.",
  example_cn: "clear 表示没有阻碍或混乱，因此能被看见或理解。",
  components: [{ part: "clarus/clear", en: "bright, clear", cn: "明亮、清楚" }],
  core: "clear = unobstructed brightness。核心是“无遮而明”。",
  ety: "clarus 的明亮感解释了视觉和理解：光线清楚，思想也清楚。",
  mem: "clear water 是清水；clear explanation 是清楚解释；clear the table 是清理桌子。",
  cmp: "clear 和 obvious：clear 强调没有模糊阻碍；obvious 强调显而易见、容易被看出。",
  read: "clear 常评价论证和证据：clear evidence 表示证据不模糊。",
  one_en: "Clear means bright, open, and free from confusion or obstruction.",
  one_cn: "clear 表示明亮、通畅，并且没有混乱或阻碍。",
  hook: "clear = clarus = bright and plain.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0056: room, appear, impact, period, television, quite, position, attitude, machine, clear");
