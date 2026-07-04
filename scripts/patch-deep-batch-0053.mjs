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

patch("interview", {
  core_en: "interview = a meeting where people look at and question each other",
  core_cn: "interview 的核心是“相互看见并问答的会面”。",
  etymology_en: "From French entrevue, a seeing each other, from entre- between + voir, to see.",
  etymology_cn: "interview 来自 French entrevue，字面是 seeing each other 彼此看见。inter-/entre- 是 between，view/voir 是看。采访和面试都是双方在互动中观察、提问、判断。",
  memory_cn: "记 interview，就想两个人面对面：我看你，你看我，问题在中间来回。",
  extension_cn: "interviewer 是采访者/面试官；interviewee 是被采访者/应聘者；view 是看法、视野。",
  example_en: "An interview is a structured between-view with questions.",
  example_cn: "interview 是带问题结构的相互观察。",
  components: [{ part: "inter-/entre-", en: "between", cn: "在……之间" }, { part: "view/voir", en: "to see", cn: "看" }],
  core: "interview = between-view。核心是“双方相看”。",
  ety: "entrevue 是互相看见。现代 interview 不只是问话，也包含观察、判断和信息交换。",
  mem: "job interview 是求职面试；TV interview 是电视采访；interview questions 是面试/采访问题。",
  cmp: "interview 和 conversation：conversation 可随意聊天；interview 有目的、有角色分工、有提问结构。",
  read: "阅读里 interview 常用于研究方法、媒体报道、招聘。要看谁问、谁答、目的是什么。",
  one_en: "An interview is a purposeful meeting where people see, ask, and judge each other.",
  one_cn: "interview 是人们有目的地相互观察、提问和判断的会面。",
  hook: "interview = inter + view = see between.",
});

patch("stop", {
  core_en: "stop = to block, close, or bring movement to an end",
  core_cn: "stop 的核心是“堵住，让运动或过程停下来”。",
  etymology_en: "From Old English stoppian, to block up, close, plug, from a Germanic/Latin-related word family for plugging or stuffing.",
  etymology_cn: "stop 来自古英语 stoppian，原义是堵住、塞住、关闭。先有“把洞堵上”，再有“让运动停止”：路被堵，流程就停。",
  memory_cn: "记 stop，就想塞子塞进瓶口，流动被堵住。",
  extension_cn: "stopper 是塞子；stoppage 是停止、堵塞；bus stop 是公交停靠点。",
  example_en: "To stop is to block movement so it cannot continue.",
  example_cn: "stop 是堵住运动，使它不能继续。",
  components: [{ part: "stoppian", en: "to block, plug, close", cn: "堵住、塞住、关闭" }],
  core: "stop = block continuation。核心是“堵停”。",
  ety: "stop 的塞住画面解释了停止义。不是抽象停止，而是流动、行动、声音、计划被堵住。",
  mem: "stop the car 是停车；stop smoking 是停止吸烟；stop a leak 是堵漏。",
  cmp: "stop 和 pause：pause 是暂停，可能继续；stop 是终止或阻止继续。",
  read: "stop 常在政策和因果中表示阻断过程：stop the spread, stop people from doing。",
  one_en: "Stop means to block or end the continuation of movement or action.",
  one_cn: "stop 表示阻断或结束运动和行动的继续。",
  hook: "stop = plug the flow.",
});

patch("financial", {
  core_en: "financial = related to money, public revenue, funding, or economic accounts",
  core_cn: "financial 的核心是“与钱、资金和账务安排有关”。",
  etymology_en: "From finance + -al; finance comes through French from finer, to settle a debt, pay a ransom, from fin, end.",
  etymology_cn: "financial 来自 finance。finance 的早期词源和 fin = end 有关，表示结清、了结债务或付款。钱的问题本质上常是账如何结、资金如何安排。",
  memory_cn: "记 financial，就想一笔账最终要结清：收入、支出、债务、投资都归到钱的安排。",
  extension_cn: "finance 是金融、财政；financially 是财政上；financier 是金融家。",
  example_en: "Financial matters concern how money is obtained, managed, owed, or paid.",
  example_cn: "financial matters 涉及钱如何获得、管理、欠付或支付。",
  components: [{ part: "fin", en: "end, settlement", cn: "结束、结清" }, { part: "-al", en: "related to", cn: "与……有关的" }],
  core: "financial = money-settlement related。核心是“钱和账”。",
  ety: "finance 从结清债务、付款发展到资金管理。financial 是这一领域的形容词。",
  mem: "financial crisis 是金融危机；financial support 是资金支持；financial aid 是助学金/财政援助。",
  cmp: "financial 和 economic：financial 更偏钱、资金、账务；economic 更偏经济系统、生产消费和资源配置。",
  read: "financial 常在公司、家庭、政府财政和危机语境中出现，要看资金来源、风险和支付能力。",
  one_en: "Financial means related to money, funding, debt, and accounts.",
  one_cn: "financial 表示与钱、资金、债务和账务有关。",
  hook: "financial = finance = settling money matters.",
});

patch("reach", {
  core_en: "reach = to stretch out and arrive at a point, person, or level",
  core_cn: "reach 的核心是“伸出去并够到”。",
  etymology_en: "From Old English raecan, to stretch out, extend, reach.",
  etymology_cn: "reach 来自 Old English ræcan，表示伸出、延伸、够到。手伸到物体是 reach；道路延伸到城市是 reach；努力达到水平也是 reach。",
  memory_cn: "记 reach，就想手臂伸长，终于碰到目标。",
  extension_cn: "reachable 是可到达的；outreach 是外展服务；within reach 是够得着。",
  example_en: "To reach is to extend far enough to touch or arrive.",
  example_cn: "reach 是延伸到足以碰到或到达。",
  components: [{ part: "raecan", en: "to stretch, extend", cn: "伸展、延伸" }],
  core: "reach = stretch to arrive。核心是“伸达”。",
  ety: "reach 的 stretch 画面很稳定：空间、数量、影响、目标都可以被“够到”。",
  mem: "reach the station 是到达车站；reach a goal 是达到目标；reach people 是触达受众。",
  cmp: "reach 和 arrive：arrive 强调到达终点；reach 强调延伸或努力终于够到目标。",
  read: "reach 常用于目标、影响范围、数字水平。看到 reach 10 million 要理解为数量达到某点。",
  one_en: "Reach means to stretch far enough to arrive at a point or level.",
  one_cn: "reach 表示伸展到足以到达某点或水平。",
  hook: "reach = stretch until contact.",
});

patch("professional", {
  core_en: "professional = related to a declared profession, trained work, or expert standard",
  core_cn: "professional 的核心是“属于公开职业身份和专业标准的”。",
  etymology_en: "From profession, from Latin profiteri, to declare publicly, from pro- forth + fateri confess, acknowledge.",
  etymology_cn: "professional 来自 profession，而 profession 的源头是 Latin profiteri = 公开声明。最早是公开宣称某种信仰、职责或知识；现代职业是公开承认并承担的一套专业工作身份。",
  memory_cn: "记 professional，就想一个人公开挂出职业招牌：我受过训练，按这个领域的标准做事。",
  extension_cn: "profession 是职业、专业；professor 同源；professionalism 是职业精神。",
  example_en: "Professional means belonging to trained, publicly recognized work.",
  example_cn: "professional 表示属于受训练、被社会承认的职业工作。",
  components: [{ part: "pro-", en: "forth, publicly", cn: "向前、公开" }, { part: "fateri/profess", en: "to acknowledge, declare", cn: "承认、声明" }],
  core: "professional = professed trained work。核心是“公开承认的专业身份”。",
  ety: "profess 是公开声明。professional 不只是会做，而是以职业身份承担标准、责任和报酬。",
  mem: "professional skills 是专业技能；professional athlete 是职业运动员；professional advice 是专业建议。",
  cmp: "professional 和 expert：professional 强调职业身份和标准；expert 强调能力水平很高。",
  read: "professional 常联系职业化、专业伦理、资格认证和劳动市场。",
  one_en: "Professional means tied to a declared, trained, and socially recognized field of work.",
  one_cn: "professional 表示与公开、受训、被社会承认的职业领域有关。",
  hook: "professional = one who professes a field.",
});

patch("sign", {
  core_en: "sign = a mark that points to meaning, identity, warning, or agreement",
  core_cn: "sign 的核心是“指向某种意义的标记”。",
  etymology_en: "From Latin signum, mark, token, indication, sign.",
  etymology_cn: "sign 来自 Latin signum = mark/token 标记、信号。路牌、迹象、手势、签名都是某种可见标记，用来指向信息、身份或意图。",
  memory_cn: "记 sign，就想一个箭头牌：它本身不等于目的地，但指向意义。",
  extension_cn: "signal 是信号；signature 是签名；design、assign 也含 sign 标记意义场。",
  example_en: "A sign is a visible mark that carries meaning beyond itself.",
  example_cn: "sign 是承载超出自身意义的可见标记。",
  components: [{ part: "signum/sign", en: "mark, token, indication", cn: "标记、象征、迹象" }],
  core: "sign = meaning mark。核心是“有意义的标记”。",
  ety: "signum 是标志。sign 的强大之处在于它把可见东西连接到不可见意义：危险、身份、同意、方向。",
  mem: "road sign 是路标；sign of illness 是疾病迹象；sign a contract 是签合同。",
  cmp: "sign 和 symbol：sign 更广，任何指示标记都可；symbol 更强调象征意义和文化解释。",
  read: "sign 常用于证据和提示：a sign of change 意味着变化的可见迹象。",
  one_en: "A sign is a mark that points beyond itself to meaning.",
  one_cn: "sign 是指向自身之外意义的标记。",
  hook: "sign = signum = meaningful mark.",
});

patch("earth", {
  core_en: "earth = the ground, soil, and the planet we live on",
  core_cn: "earth 的核心是“脚下的土地”，再扩大为整个地球。",
  etymology_en: "From Old English eorthe, ground, soil, dry land, world.",
  etymology_cn: "earth 来自 Old English eorthe，表示土地、土壤、陆地、世界。人先认识脚下的泥土和大地，再把整个居住世界称为 Earth。",
  memory_cn: "记 earth，就想脚踩泥土：从一把土到整个星球，都是我们站立的地。",
  extension_cn: "earthly 是世俗的；earthquake 是地震；earthen 是泥土制的。",
  example_en: "Earth is the ground beneath us and the planet as a whole.",
  example_cn: "earth 是脚下的大地，也是整个地球。",
  components: [{ part: "eorthe", en: "ground, soil, world", cn: "土地、土壤、世界" }],
  core: "earth = ground/world。核心是“大地”。",
  ety: "earth 是古英语基础词，不要硬拆。它从土壤、陆地扩展为人类居住的整个星球。",
  mem: "the Earth 是地球；earth and water 是泥土和水；come down to earth 是回到现实。",
  cmp: "earth 和 soil：soil 是土壤；earth 更大，可指大地或地球。",
  read: "earth 在环境和科学文章中可能指地球系统，在日常语境中可能指泥土。",
  one_en: "Earth is the soil underfoot and the planet that holds life.",
  one_cn: "earth 是脚下的土和承载生命的星球。",
  hook: "earth = ground beneath us -> planet.",
});

patch("project", {
  core_en: "project = something thrown forward as a plan, or to throw/extend forward",
  core_cn: "project 的核心是“向前投出去”，所以是计划、项目、投射。",
  etymology_en: "From Latin proiectum, something thrown forth, from proicere, to throw forward, from pro- forward + iacere throw.",
  etymology_cn: "project 来自 Latin proicere：pro- = forward 向前，iacere = throw 投。项目就是被投向未来的计划；投影是把图像投出去；预测是把趋势投向未来。",
  memory_cn: "记 project，就想把一支矛向前投出：意图被抛到未来，形成一个项目。",
  extension_cn: "projection 是投射、预测；projector 是投影仪；subject/object/inject 也有 ject 投放词根。",
  example_en: "A project is a plan thrown forward into future action.",
  example_cn: "project 是被投向未来行动的计划。",
  components: [{ part: "pro-", en: "forward", cn: "向前" }, { part: "iacere/ject", en: "to throw", cn: "投、抛" }],
  core: "project = throw forward。核心是“向前投”。",
  ety: "pro + ject 的投掷画面解释名词和动词：项目、投影、预测都是把东西向前放出去。",
  mem: "research project 是研究项目；project an image 是投影图像；project future growth 是预测未来增长。",
  cmp: "project 和 plan：plan 是方案；project 是被组织起来、要执行的一整项计划任务。",
  read: "project 在学术、商业、技术中常指有目标、时间和资源安排的任务。",
  one_en: "Project means to throw an idea, image, or plan forward.",
  one_cn: "project 表示把想法、图像或计划向前投出去。",
  hook: "project = pro + ject = throw forward.",
});

patch("generation", {
  core_en: "generation = the act of producing, or the people born around the same time",
  core_cn: "generation 的核心是“生出/产生”，也指同一时期生出的一代人。",
  etymology_en: "From Latin generatio, begetting, producing, generation, from generare, to beget, produce, from genus, kind, birth.",
  etymology_cn: "generation 来自 Latin generare = produce/beget 生出、产生，源头 genus = 种类、出生。一代人是同一时期出生的人群；发电 generation 是产生电。",
  memory_cn: "记 generation，就想一个源头不断“生出”东西：孩子、电力、想法、数据。",
  extension_cn: "generate 是产生；generator 是发电机/生成器；genetic 与出生、种类词根场相关。",
  example_en: "Generation is production, especially a group born in the same period.",
  example_cn: "generation 是产生，尤其指同一时期出生的一代人。",
  components: [{ part: "genus/generare", en: "birth, kind; produce", cn: "出生、种类；产生" }],
  core: "generation = producing/birth cohort。核心是“生出”。",
  ety: "generare 的生出解释了 generation 的多义：人被生出形成一代，机器产生电，系统生成内容。",
  mem: "younger generation 是年轻一代；power generation 是发电；idea generation 是创意生成。",
  cmp: "generation 和 age group：generation 更有共同历史经验；age group 更只是年龄分类。",
  read: "generation 常连接人口、技术、电力和文化差异。要看是“产生”还是“一代人”。",
  one_en: "Generation means producing something or a cohort born in the same period.",
  one_cn: "generation 表示产生某物，或同一时期出生的一代人。",
  hook: "generation = generare = produce/birth.",
});

patch("standard", {
  core_en: "standard = a fixed banner, model, or level used for comparison",
  core_cn: "standard 的核心是“竖在那里供人对齐和比较的标杆”。",
  etymology_en: "From Old French estandart, rallying flag, military standard; later a recognized measure or model.",
  etymology_cn: "standard 早期指军旗、旗帜，士兵向旗帜聚集。旗帜竖在那里成为对齐中心，后来 standard 扩展为标准、规范、衡量尺度。",
  memory_cn: "记 standard，就想战场上竖起的旗：大家看它、向它靠拢、用它判断位置。",
  extension_cn: "standardize 是标准化；standard of living 是生活水平；high standard 是高标准。",
  example_en: "A standard is a fixed point or model used to measure and compare.",
  example_cn: "standard 是用于衡量和比较的固定点或模型。",
  components: [{ part: "estandart", en: "rallying flag, military standard", cn: "军旗、集合旗、标杆" }],
  core: "standard = rallying measure。核心是“可对齐的标杆”。",
  ety: "从军旗到标准的转变很自然：旗帜是共同参照点，标准也是共同参照点。",
  mem: "safety standard 是安全标准；standard English 是标准英语；standard test 是标准化考试。",
  cmp: "standard 和 criterion：standard 是水平或规范；criterion 是判断某事的具体标准/准则。",
  read: "standard 常与质量、教育、安全、生活水平相关。看到它要问用什么尺度衡量。",
  one_en: "A standard is a fixed model or level people measure against.",
  one_cn: "standard 是人们用来衡量的固定模型或水平。",
  hook: "standard = raised flag -> measuring model.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0053: interview, stop, financial, reach, professional, sign, earth, project, generation, standard");
