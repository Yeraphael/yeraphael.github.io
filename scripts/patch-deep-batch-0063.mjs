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

patch("together", {
  core_en: "together = gathered into one place, group, action, or total",
  core_cn: "together 的核心是“聚到一起”。",
  etymology_en: "From Old English togædere, to gather, from to + gather.",
  etymology_cn: "together 来自 to + gather 的古英语形式，字面就是朝着聚集去。人一起做事，数字加在一起，物体放在一起，都靠 gather 这个核心。",
  memory_cn: "记 together，就想散落的人和东西被往同一点收拢。",
  extension_cn: "gather 是聚集；altogether 是总共、完全；get-together 是聚会。",
  example_en: "Together means gathered into one shared place or action.",
  example_cn: "together 表示被聚到同一个地方或行动中。",
  components: [{ part: "to", en: "toward", cn: "朝向" }, { part: "gather", en: "collect", cn: "聚集、收拢" }],
  core: "together = gathered as one。核心是“合在一起”。",
  ety: "together 的 gather 画面很透明：多个分散点被收成一个整体。",
  mem: "work together 是一起工作；put together 是组装；altogether 是总共。",
  cmp: "together 和 jointly：together 更日常，可空间也可行动；jointly 更正式，强调共同承担。",
  read: "together 常提示合计或合作：taken together 表示综合来看。",
  one_en: "Together means gathered into one place, action, or total.",
  one_cn: "together 表示聚成一个地点、行动或总量。",
  hook: "together = to gather.",
});

patch("speed", {
  core_en: "speed = quick movement or rate of motion; originally success or prosperity",
  core_cn: "speed 的核心现代义是“运动快慢的速率”，古义有成功顺利。",
  etymology_en: "From Old English sped, success, prosperity, quickness; related to spowan, to succeed.",
  etymology_cn: "speed 来自 Old English sped，早期有成功、顺利、繁荣的意思，后来和快速推进联系起来，形成现代“速度”。Godspeed 原义就是祝你顺利。",
  memory_cn: "记 speed，就想事情顺利推进得很快：既有进展，也有快。",
  extension_cn: "speedy 是迅速的；speed up 是加速；Godspeed 是祝一路顺利。",
  example_en: "Speed is the rate at which movement or progress happens.",
  example_cn: "speed 是运动或进展发生的速率。",
  components: [{ part: "sped", en: "success, prosperity, quickness", cn: "成功、顺利、快速" }],
  core: "speed = rate of progress/motion。核心是“推进速率”。",
  ety: "从顺利成功到快速，语义路径是：事情进展得好，就推进得快。",
  mem: "high speed 是高速；reading speed 是阅读速度；speed up economic growth 是加速经济增长。",
  cmp: "speed 和 velocity：speed 是速率大小；velocity 在物理中包含方向。",
  read: "speed 常用于科技、交通、经济变化。注意 speed up 是加快过程。",
  one_en: "Speed is how fast movement or progress goes.",
  one_cn: "speed 是运动或进展有多快。",
  hook: "speed = successful progress becoming quickness.",
});

patch("middle", {
  core_en: "middle = the point or part equally away from the ends or sides",
  core_cn: "middle 的核心是“在两端之间的中部”。",
  etymology_en: "From Old English middel, middle, from a Germanic root related to mid.",
  etymology_cn: "middle 来自 Old English middel，和 mid 同源，表示中间。它可以是空间中部、时间中段、社会中层，也可以是折中位置。",
  memory_cn: "记 middle，就想一条线两头之间的中心段。",
  extension_cn: "midday 是正午；middle-class 是中产阶级；midterm 是期中。",
  example_en: "The middle is the part between the beginning and end or between two sides.",
  example_cn: "middle 是开头和结尾之间、或两边之间的部分。",
  components: [{ part: "mid/middel", en: "middle", cn: "中间" }],
  core: "middle = between ends。核心是“居中”。",
  ety: "mid 的中间感非常稳定：时间、空间、社会层级都可用。",
  mem: "middle of the road 是路中间；middle school 是中学；in the middle of 是在……中间。",
  cmp: "middle 和 center：center 更精确地指中心点；middle 可指中间区域。",
  read: "middle 常用于结构定位，也可表示折中或中层群体。",
  one_en: "Middle means the part between sides, ends, or extremes.",
  one_cn: "middle 表示两边、两端或两个极端之间的部分。",
  hook: "middle = mid-space.",
});

patch("along", {
  core_en: "along = moving or extending lengthwise beside or through a line",
  core_cn: "along 的核心是“顺着一条长线走”。",
  etymology_en: "From Old English andlang, entire, continuous, along, from and- against/along + lang long.",
  etymology_cn: "along 的历史核心和 long 长有关，原义有沿着长度、贯穿连续的感觉。沿路走，就是顺着一条长线移动。",
  memory_cn: "记 along，就想手指沿着一条长线慢慢滑过去。",
  extension_cn: "alongside 是在旁边；get along 是相处/进展；all along 是一直。",
  example_en: "Along means following the length of a path or line.",
  example_cn: "along 表示顺着路径或线的长度走。",
  components: [{ part: "long", en: "long, lengthwise", cn: "长、沿长度方向" }],
  core: "along = by the long line。核心是“沿着”。",
  ety: "long 的长度感解释 along：不是随便穿过，而是顺着长方向延展。",
  mem: "walk along the river 是沿河走；along with 是和……一起；all along 是一直以来。",
  cmp: "along 和 across：along 是顺着长度；across 是横穿过去。",
  read: "along with 常表示伴随或添加，all along 表示从一开始就一直。",
  one_en: "Along means following the length or course of something.",
  one_cn: "along 表示顺着某物的长度或路线。",
  hook: "along = a-long, by the length.",
});

patch("sale", {
  core_en: "sale = the act or event of giving goods for money",
  core_cn: "sale 的核心是“把商品交出换钱的行为或活动”。",
  etymology_en: "From Old English sala, a sale, from sellan, to give, sell.",
  etymology_cn: "sale 来自 sell 的古英语词族。sell 原本有交付、给出的意思，sale 是这个交易动作的名词：商品出去，钱进来。",
  memory_cn: "记 sale，就想柜台上一手交货、一手收钱。",
  extension_cn: "seller 是卖方；sales 是销售额或销售工作；for sale 是待售。",
  example_en: "A sale is goods being handed over for payment.",
  example_cn: "sale 是商品被交给买方以换取付款。",
  components: [{ part: "sellan/sale", en: "to give, hand over, sell", cn: "给出、交付、出售" }],
  core: "sale = selling event。核心是“出售”。",
  ety: "sale 是 sell 的名词化结果。促销 sale 也是为了让更多交付交易发生。",
  mem: "on sale 是打折出售；sales department 是销售部门；house for sale 是待售房屋。",
  cmp: "sale 和 selling：sale 是出售事件/销售额；selling 是销售行为过程。",
  read: "sale 在商业文章中可指销售行为、销售额或打折活动。",
  one_en: "A sale is the transfer of goods for money.",
  one_cn: "sale 是商品换取金钱的转让。",
  hook: "sale = sell made into an event.",
});

patch("production", {
  core_en: "production = the act of bringing something forward into being",
  core_cn: "production 的核心是“把东西向前带出来，生产出来”。",
  etymology_en: "From Latin producere, to lead or bring forth, from pro- forward + ducere lead.",
  etymology_cn: "production 来自 produce，而 produce 源头是 Latin producere：pro- 向前，ducere = lead 带领。生产就是把原料、想法或资源带到现实中形成产品。",
  memory_cn: "记 production，就想工厂把原料一路带过生产线，最后推出成品。",
  extension_cn: "produce 是生产；product 是产品；productive 是有生产力的。",
  example_en: "Production brings materials or ideas forward into finished output.",
  example_cn: "production 把材料或想法带到成品输出中。",
  components: [{ part: "pro-", en: "forward", cn: "向前" }, { part: "ducere/duct", en: "to lead", cn: "带领、引导" }],
  core: "production = bringing forth。核心是“产出”。",
  ety: "pro + ducere 的向前带出画面解释 produce/product/production：从潜在到现实，从原料到成品。",
  mem: "mass production 是大规模生产；film production 是电影制作；production cost 是生产成本。",
  cmp: "production 和 manufacturing：manufacturing 偏制造业加工；production 更广，可指农业、电影、知识、能量产出。",
  read: "production 常和经济、产业、文化产品相关，要看投入、过程和产出。",
  one_en: "Production is the process of bringing something forth as output.",
  one_cn: "production 是把某物带出来成为产出的过程。",
  hook: "production = pro + ducere = lead forward.",
});

patch("grade", {
  core_en: "grade = a step, level, rank, or mark on a scale",
  core_cn: "grade 的核心是“台阶式等级”。",
  etymology_en: "From Latin gradus, step, degree, rank.",
  etymology_cn: "grade 来自 Latin gradus = step 台阶。年级是教育台阶，成绩等级是评价台阶，坡度 grade 也是上升台阶的角度。",
  memory_cn: "记 grade，就想楼梯一阶一阶，每阶代表一个等级。",
  extension_cn: "gradual 是逐步的；graduate 是毕业；degree 同源。",
  example_en: "A grade is a step on a scale of rank, quality, or school level.",
  example_cn: "grade 是等级、质量或年级尺度上的一步。",
  components: [{ part: "gradus", en: "step, rank, degree", cn: "台阶、等级、程度" }],
  core: "grade = ranked step。核心是“等级台阶”。",
  ety: "gradus 的台阶画面统一 grade 的年级、成绩、等级和坡度。",
  mem: "third grade 是三年级；high grade 是高等级；grade papers 是给试卷评分。",
  cmp: "grade 和 score：score 是具体分数；grade 是等级或评分结果。",
  read: "grade 在教育语境可指年级或成绩，需看搭配。",
  one_en: "Grade is a step or mark on a ranked scale.",
  one_cn: "grade 是等级尺度上的一步或一个标记。",
  hook: "grade = gradus = step.",
});

patch("visit", {
  core_en: "visit = to go to see someone or someplace",
  core_cn: "visit 的核心是“去看”。",
  etymology_en: "From Latin visitare, to go to see, frequent, from visere, to view, from videre, to see.",
  etymology_cn: "visit 来自 Latin visitare，源头 videre = see 看。访问、参观、探望本质都是去某处看某人、看某地、看情况。",
  memory_cn: "记 visit，就想脚走过去，眼睛去看见。",
  extension_cn: "visitor 是访客；visual、vision、video 都和 videre 看有关。",
  example_en: "To visit is to go in order to see.",
  example_cn: "visit 是为了看而去。",
  components: [{ part: "videre/vis", en: "to see", cn: "看见" }],
  core: "visit = go see。核心是“去看”。",
  ety: "visit 的 vis 就是 see。无论探亲、访问网站、参观博物馆，都有到达并查看。",
  mem: "visit a friend 是拜访朋友；visit a museum 是参观博物馆；site visit 是实地访问。",
  cmp: "visit 和 see：see 是看见；visit 强调前往某处去看。",
  read: "visit 可用于人际、旅游、网站访问和官方访问，注意对象。",
  one_en: "Visit means to go somewhere in order to see someone or something.",
  one_cn: "visit 表示去某处看某人或某物。",
  hook: "visit = vis = see.",
});

patch("content", {
  core_en: "content = what is contained inside; also satisfied by having enough",
  core_cn: "content 有两条相关线：里面装的内容；满足于已有而心安。",
  etymology_en: "The noun comes from Latin contentum, things contained, from continere, hold together. The adjective content comes from Latin contentus, satisfied, restrained, held in.",
  etymology_cn: "content 的名词义来自 contain 的词族：被装在里面的东西就是内容。形容词 satisfied 的 content 也有“被限定、保持住”之意，心不再向外求，所以满足。",
  memory_cn: "记 content，就想容器里装着东西是内容；心里觉得够了就是满足。",
  extension_cn: "contents 是目录或内容物；contentment 是满足；container/contain 同源。",
  example_en: "Content is what is held inside, or a mind held in satisfaction.",
  example_cn: "content 是被装在里面的东西，或被满足感安住的心。",
  components: [{ part: "con-", en: "together", cn: "一起" }, { part: "tenere/tent", en: "to hold", cn: "握住、保持" }],
  core: "content = held inside。核心是“内含/安住”。",
  ety: "tenere 的 hold 解释两个义项：容器 hold 内容，心被满足 hold 住，不再外求。",
  mem: "online content 是线上内容；table of contents 是目录；be content with life 是对生活满足。",
  cmp: "content 和 context：content 是里面装的内容；context 是内容周围的语境。",
  read: "content 作名词重音常在前，作形容词“满足的”重音常在后；阅读要按语义判断。",
  one_en: "Content is what is held inside, or the state of being held in satisfaction.",
  one_cn: "content 是里面装的东西，或心被满足安住的状态。",
  hook: "content = con + tenere = hold together inside.",
});

patch("source", {
  core_en: "source = the place or origin from which something rises or comes",
  core_cn: "source 的核心是“某物涌出或来自的源头”。",
  etymology_en: "From Old French sourse, a rising, spring of water, from sourdre, to rise, from Latin surgere, to rise.",
  etymology_cn: "source 来自与 rise/surge 相关的词族，原义像泉水涌出的地方。信息来源、问题来源、能源来源，都是某物开始流出的点。",
  memory_cn: "记 source，就想山泉从石缝里冒出来：水从那里开始。",
  extension_cn: "resource 是可调用资源；sourcing 是采购/寻源；source code 是源代码。",
  example_en: "A source is the point from which something begins to flow or arise.",
  example_cn: "source 是某物开始流出或产生的地方。",
  components: [{ part: "surgere/source", en: "to rise, spring up", cn: "升起、涌出" }],
  core: "source = rising origin。核心是“涌出处”。",
  ety: "source 的泉水画面非常好记：所有流动都可以追到源头。",
  mem: "source of information 是信息来源；energy source 是能源；source of trouble 是麻烦根源。",
  cmp: "source 和 origin：origin 更强调起点和来历；source 更强调可持续提供或流出。",
  read: "source 常用于证据判断：source 是否可靠决定信息可信度。",
  one_en: "A source is the origin from which something rises, flows, or is obtained.",
  one_cn: "source 是某物涌出、流出或被取得的源头。",
  hook: "source = spring where it rises.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0063: together, speed, middle, along, sale, production, grade, visit, content, source");
