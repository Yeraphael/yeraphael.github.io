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

patch("security", {
  core_en: "security = freedom from danger, anxiety, or unauthorized access",
  core_cn: "security 的核心是“免于危险和担忧的稳妥状态”。",
  etymology_en: "From Latin securitas, freedom from care, safety, from securus, free from care, secure.",
  etymology_cn: "security 来自 Latin securitas，源头 securus = free from care 无忧、安全。安全不是只有门锁，也是一种危险被控制、心里不必担忧的状态。",
  memory_cn: "记 security，就想门锁、制度和信任一起让人睡得安稳。",
  extension_cn: "secure 是安全的；insecure 是不安全的；cybersecurity 是网络安全。",
  example_en: "Security is safety strong enough to remove fear or risk.",
  example_cn: "security 是足以消除恐惧或风险的安全状态。",
  components: [{ part: "securus", en: "free from care, safe", cn: "无忧、安全" }],
  core: "security = secure safety。核心是“无忧安全”。",
  ety: "securus 中 cura 是忧虑，se- 是离开。security 就是从担忧和危险中被释放出来。",
  mem: "national security 是国家安全；job security 是工作保障；security check 是安检。",
  cmp: "security 和 safety：safety 更泛指不受伤害；security 更强调防护、保障和风险控制系统。",
  read: "security 常出现在国家、网络、金融、就业中，问的是风险如何被控制。",
  one_en: "Security means being protected enough to be free from danger or worry.",
  one_cn: "security 表示受到足够保护，从而免于危险或担忧。",
  hook: "security = securus = free from care.",
});

patch("pressure", {
  core_en: "pressure = force pressing on something physically, socially, or mentally",
  core_cn: "pressure 的核心是“压在某物上的力”。",
  etymology_en: "From Latin pressura, a pressing, from premere, to press.",
  etymology_cn: "pressure 来自 Latin premere = press 压。物理压力是力压在表面上；社会压力、心理压力是要求和期待压在人身上。",
  memory_cn: "记 pressure，就想一只手往下压，下面的东西开始变形或紧张。",
  extension_cn: "press 是按压、媒体；compress 是压缩；depress 是压低、使沮丧。",
  example_en: "Pressure is force pressing on a surface, person, or system.",
  example_cn: "pressure 是压在表面、人或系统上的力。",
  components: [{ part: "premere/press", en: "to press", cn: "压、按" }],
  core: "pressure = pressing force。核心是“压迫力”。",
  ety: "press 的按压画面解释所有义项：气压、血压、工作压力、舆论压力。",
  mem: "blood pressure 是血压；peer pressure 是同伴压力；under pressure 是承压。",
  cmp: "pressure 和 stress：pressure 是外部或系统施压；stress 是被压后产生的紧张状态。",
  read: "pressure 常是因果力量：economic pressure, social pressure 会推动行为改变。",
  one_en: "Pressure is a pressing force applied to something or someone.",
  one_cn: "pressure 是施加到某物或某人身上的压迫力。",
  hook: "pressure = press made into force.",
});

patch("gap", {
  core_en: "gap = an opening, space, or difference between two things",
  core_cn: "gap 的核心是“两者之间裂开的空隙”。",
  etymology_en: "From Old Norse gap, opening, chasm; related to gaping open.",
  etymology_cn: "gap 来自 Old Norse gap，表示开口、裂缝、深口。空间上是缝隙，抽象上是收入差距、理解分歧、代沟。",
  memory_cn: "记 gap，就想两块板中间裂开一条缝。",
  extension_cn: "generation gap 是代沟；gap year 是间隔年；gaping 是张开的。",
  example_en: "A gap is the open space or difference between two sides.",
  example_cn: "gap 是两边之间张开的空间或差异。",
  components: [{ part: "gap", en: "opening, chasm", cn: "开口、裂缝" }],
  core: "gap = open between。核心是“中间裂口”。",
  ety: "gap 的开口画面很强：抽象差距也是两端没接上的空白。",
  mem: "income gap 是收入差距；fill the gap 是填补空缺；gap between theory and practice 是理论与实践差距。",
  cmp: "gap 和 difference：difference 是差异；gap 更像可被看见或感受到的距离/裂缝。",
  read: "gap 常用于社会差距、知识缺口、供需缺口。看两端分别是什么。",
  one_en: "A gap is an opening or distance between two sides.",
  one_cn: "gap 是两边之间的开口、距离或差距。",
  hook: "gap = open crack between.",
});

patch("across", {
  core_en: "across = from one side to the other side",
  core_cn: "across 的核心是“从一边横穿到另一边”。",
  etymology_en: "From a- on/in + cross; cross comes from Latin crux, cross.",
  etymology_cn: "across 来自 a- + cross。cross 本来是十字交叉，across 的画面是横过一条线、路、河、边界，从一侧到另一侧。",
  memory_cn: "记 across，就想在地图上画一条横线穿过河流。",
  extension_cn: "cross 是交叉、穿过；across from 是在……对面；come across 是偶然遇到。",
  example_en: "Across means crossing from one side to another.",
  example_cn: "across 表示从一侧穿到另一侧。",
  components: [{ part: "a-", en: "on, in", cn: "在……上" }, { part: "cross", en: "cross, go over", cn: "交叉、穿过" }],
  core: "across = cross over。核心是“横穿”。",
  ety: "cross 的交叉线解释 across：运动方向横过一个边界或表面。",
  mem: "walk across the street 是穿过街道；across the world 是遍及世界；get the idea across 是把意思传过去。",
  cmp: "across 和 along：across 是横穿；along 是顺着长度。",
  read: "across 可表示空间穿越，也可表示范围覆盖：across cultures。",
  one_en: "Across means crossing from one side to the other.",
  one_cn: "across 表示从一边横穿到另一边。",
  hook: "across = a + cross.",
});

patch("let", {
  core_en: "let = to allow, permit, or cause something to happen",
  core_cn: "let 的核心现代义是“放行、允许”。",
  etymology_en: "From Old English laetan, to allow, let go, leave.",
  etymology_cn: "let 来自 Old English lætan，表示允许、放开、让离开。核心是把控制松开，让某事发生或让某人去做。",
  memory_cn: "记 let，就想手松开绳子：不再拦着。",
  extension_cn: "let go 是放手；let alone 是更不用说；outlet 是出口。",
  example_en: "To let is to allow by not holding back.",
  example_cn: "let 是通过不再阻拦来允许。",
  components: [{ part: "laetan", en: "allow, let go, leave", cn: "允许、放开、离开" }],
  core: "let = allow/release。核心是“放行”。",
  ety: "let 的古义是放开。let someone do 不是推动对方，而是不拦对方。",
  mem: "let me try 是让我试试；let go 是放手；let it happen 是让它发生。",
  cmp: "let 和 allow：allow 更正式；let 更日常、结构更灵活。",
  read: "let 常在因果结构里表示允许条件成立：let alone 不是让它单独，而是“更不用说”。",
  one_en: "Let means to release control and allow something to happen.",
  one_cn: "let 表示松开控制，让某事发生。",
  hook: "let = let go.",
});

patch("depend", {
  core_en: "depend = to hang from or rely on something for support",
  core_cn: "depend 的核心是“挂在某物上，因此依赖它支撑”。",
  etymology_en: "From Latin dependere, to hang down from, from de- down + pendere hang.",
  etymology_cn: "depend 来自 Latin dependere：de- 向下，pendere = hang 悬挂。依赖就像东西挂在钩子上，钩子不稳，它也掉。",
  memory_cn: "记 depend，就想一个篮子挂在绳子上，绳子就是它依赖的东西。",
  extension_cn: "dependent 是依赖的；independent 是独立的；pendulum 是摆，也与 hang 有关。",
  example_en: "To depend is to hang your result or support on something else.",
  example_cn: "depend 是把结果或支撑挂在另一个东西上。",
  components: [{ part: "de-", en: "down", cn: "向下" }, { part: "pendere/pend", en: "to hang", cn: "悬挂" }],
  core: "depend = hang from。核心是“挂靠”。",
  ety: "pendere 的悬挂感解释 depend on：你的结果吊在条件上。",
  mem: "depend on parents 是依赖父母；It depends 是看情况；dependent variable 是因变量。",
  cmp: "depend 和 rely：rely 更强调信任依靠；depend 更强调条件关系和支撑关系。",
  read: "depend on 是条件逻辑信号：结论取决于什么。",
  one_en: "Depend means to hang on something for support or outcome.",
  one_cn: "depend 表示挂靠某物以获得支撑或结果。",
  hook: "depend = de + pend = hang down from.",
});

patch("especially", {
  core_en: "especially = particularly, marking one case as special among others",
  core_cn: "especially 的核心是“特别挑出其中一个”。",
  etymology_en: "From especial + -ly; especial comes from Latin specialis, particular, from species, kind, appearance.",
  etymology_cn: "especially 来自 special 的词族，源头 species = kind/appearance 种类、样貌。especially 是把一般集合里某一类特别拎出来强调。",
  memory_cn: "记 especially，就想在一堆项目中用荧光笔圈出一个：尤其是它。",
  extension_cn: "special 是特别的；species 是物种；specific 是具体的。",
  example_en: "Especially singles out one case as particularly important.",
  example_cn: "especially 把某一情况单独挑出来强调。",
  components: [{ part: "species/special", en: "kind, particular form", cn: "种类、特殊形式" }, { part: "-ly", en: "in this manner", cn: "以……方式" }],
  core: "especially = specially singled out。核心是“尤其”。",
  ety: "species/special 的特殊类别感解释 especially：从众多情况里挑出一个特殊重点。",
  mem: "especially important 是尤其重要；especially children 是尤其是儿童；not especially 是并不特别。",
  cmp: "especially 和 specially：especially 强调尤其；specially 常强调专门为某目的。",
  read: "especially 是重点标记，后面的对象往往是作者特别强调的例子或群体。",
  one_en: "Especially means one case is being singled out as special.",
  one_cn: "especially 表示某个情况被特别挑出来强调。",
  hook: "especially = special + ly.",
});

patch("modern", {
  core_en: "modern = belonging to the present or recent time, not ancient",
  core_cn: "modern 的核心是“属于现在或近代的”。",
  etymology_en: "From Late Latin modernus, of the present time, from modo, just now.",
  etymology_cn: "modern 来自 Late Latin modernus，源头 modo = just now 刚刚、现在。现代不是永恒先进，而是相对于古代和过去，属于当前时代。",
  memory_cn: "记 modern，就想时间指针指向 now：这是现在这个时代的东西。",
  extension_cn: "modernity 是现代性；modernize 是现代化；postmodern 是后现代的。",
  example_en: "Modern means of the present or recent age.",
  example_cn: "modern 表示属于现在或近代。",
  components: [{ part: "modo/modernus", en: "just now, present time", cn: "刚刚、现在" }],
  core: "modern = of now。核心是“当下时代”。",
  ety: "modo 的 now 感解释 modern：它是时间定位词，不自动等于更好。",
  mem: "modern society 是现代社会；modern technology 是现代技术；modern art 是现代艺术。",
  cmp: "modern 和 contemporary：modern 可指现代时期或现代风格；contemporary 更强调同一时代、当代。",
  read: "modern 常与传统对比，要看作者是在赞美现代性还是批判现代问题。",
  one_en: "Modern means belonging to the present or recent age.",
  one_cn: "modern 表示属于现在或近代时代。",
  hook: "modern = modo = just now.",
});

patch("simply", {
  core_en: "simply = in a simple way; merely or plainly",
  core_cn: "simply 的核心是“单纯地、没有复杂附加”。",
  etymology_en: "From simple + -ly; simple comes from Latin simplex, single, plain, uncompounded.",
  etymology_cn: "simply 来自 simple。simple 的源头 simplex = single/plain 单一、不复合。simply 可表示简单地、明白地，也可表示仅仅。",
  memory_cn: "记 simply，就想把复杂装饰拿掉，只剩一条直线。",
  extension_cn: "simple 是简单的；simplicity 是简单性；simplify 是简化。",
  example_en: "Simply means plainly, in an uncomplicated way, or merely.",
  example_cn: "simply 表示明白简单地，或仅仅。",
  components: [{ part: "simplex", en: "single, plain, uncompounded", cn: "单一、朴素、不复合" }, { part: "-ly", en: "in this manner", cn: "以……方式" }],
  core: "simply = plainly/merely。核心是“单纯”。",
  ety: "simplex 的 single 感解释 simply 的两个方向：方式简单，范围也只是如此。",
  mem: "explain simply 是简单解释；simply impossible 是简直不可能；simply because 是仅仅因为。",
  cmp: "simply 和 merely：merely 主要是“仅仅”；simply 还可表示“简单地/清楚地”。",
  read: "simply 常限制范围或加强语气：not simply A but B 表示不只是 A。",
  one_en: "Simply means in a plain, single, or merely limited way.",
  one_cn: "simply 表示以朴素单一的方式，或仅仅如此。",
  hook: "simply = simplex = single/plain.",
});

patch("farm", {
  core_en: "farm = land or business used for growing crops or raising animals",
  core_cn: "farm 的核心是“经营土地来生产食物或资源”。",
  etymology_en: "From Old French ferme, fixed payment, lease, from Latin firmare, to make firm; land held on lease later became a farm.",
  etymology_cn: "farm 的词源很有转折：来自 ferme，原指固定租金或租约，源头 firmare = 使固定。租地经营农业的人交固定租金，这块经营土地后来就叫 farm。",
  memory_cn: "记 farm，就想租下一块地，稳定经营，种庄稼养牲畜。",
  extension_cn: "farmer 是农民；farming 是农业经营；farmhouse 是农舍。",
  example_en: "A farm is land managed for agricultural production.",
  example_cn: "farm 是被经营来进行农业生产的土地。",
  components: [{ part: "ferme/firmare", en: "fixed rent, lease; make firm", cn: "固定租金、租约；使固定" }],
  core: "farm = leased/managed productive land。核心是“经营性农地”。",
  ety: "从固定租金到农场，历史背景是土地租赁。farm 不是自然田野，而是被经营和生产化的土地。",
  mem: "dairy farm 是奶牛场；farm products 是农产品；farm land 是农田。",
  cmp: "farm 和 field：field 是田地或场域；farm 是整体农业经营单位。",
  read: "farm 常出现在农业、食品、环境和农村经济语境，关注生产方式。",
  one_en: "A farm is managed land used to produce crops, animals, or food.",
  one_cn: "farm 是被经营来生产作物、牲畜或食物的土地。",
  hook: "farm = fixed lease land -> agricultural business.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0064: security, pressure, gap, across, let, depend, especially, modern, simply, farm");
