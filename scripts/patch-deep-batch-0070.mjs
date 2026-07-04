import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.includes("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");
const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) => section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);

function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    ...c,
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
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${encodeURIComponent(word)}`, `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`] },
  };
}

patch("supply", {
  core_en: "supply = to fill up what is lacking; the amount available for use",
  core_cn: "supply 的核心是“补足缺口”：把缺的东西填上，也指可供使用的存量。",
  etymology_en: "From Old French soupleer, from Latin supplere, to fill up, from sub- up from below + plere fill.",
  etymology_cn: "supply 来自 Latin supplere = fill up。sub- 在这里有从下往上补的感觉，plere = fill。供应就是把需求里的空缺填满。",
  memory_cn: "记 supply，就想水位下降后从下面继续注水，把空出来的部分补满。",
  extension_cn: "plenty、complete、deplete 都和 fill/full 的意义场有关；supplier 是供应商；supply chain 是供应链。",
  example_en: "Supply fills a need by providing what is missing or required.",
  example_cn: "supply 通过提供缺少或需要的东西来填补需求。",
  components: [{ part: "sub-/sup-", en: "up from below, under", cn: "从下补上、在下" }, { part: "plere/ply", en: "to fill", cn: "填满" }],
  core: "supply = fill up a lack. 核心是“补给、供给”。",
  ety: "supply 的 ply 来自 fill。需求像一个空槽，供给把它补满。所以 supply 既是动作 provide，也可指市场上可用的总量。",
  mem: "water supply 是供水；supply goods 是供应商品；supply and demand 是供给与需求。抓住“填补需求”。",
  cmp: "supply 和 provide：provide 泛指提供；supply 更强调持续供给、补足需求或市场存量。",
  read: "经济和社会阅读里 supply 常与 demand、shortage、chain、resource 连用。它回答“可用量从哪里来”。",
  one_en: "Supply means filling a need with what is available or provided.",
  one_cn: "supply 是用可获得或被提供的东西填补需求。",
  hook: "supply = sup + plere = fill up.",
});

patch("argument", {
  core_en: "argument = a reasoned case; also a disagreement built from competing reasons",
  core_cn: "argument 的核心是“用理由摆出的说法”：可以是论点论据，也可以是争论。",
  etymology_en: "From Latin argumentum, evidence, proof, from arguere, to make clear, prove, accuse.",
  etymology_cn: "argument 来自 arguere = make clear/prove。它本来不是单纯吵架，而是把理由拿出来使事情清楚、证明某个观点。",
  memory_cn: "记 argument，就想法庭上把证据和理由一条条摆出来；双方都摆理由时，就成了争论。",
  extension_cn: "argue 是争论/论证；argumentative 是好争辩的；arguable 是可争论的。",
  example_en: "An argument is a set of reasons meant to make a point clear or convincing.",
  example_cn: "argument 是用来说明或说服某观点的一组理由。",
  components: [{ part: "arguere/argu-", en: "make clear, prove, accuse", cn: "阐明、证明、指控" }, { part: "-ment", en: "result or means", cn: "结果或工具" }],
  core: "argument = reasoned proof/case. 核心是“拿理由说明”。",
  ety: "argument 的词源解释了为什么它既是“论据/论证”，又是“争吵”。当一个人拿理由证明观点，是 argument；两方各自拿理由互不相让，就是 an argument。",
  mem: "strong argument 是有力论证；have an argument 是发生争吵；the author's argument 是作者论点。看上下文决定是学术论证还是日常争吵。",
  cmp: "argument 和 debate：argument 可指一套理由或争吵；debate 更正式，强调双方围绕议题公开讨论。",
  read: "考研阅读里 argument 常指作者的中心论证，不一定是吵架。要找 claim、reason、evidence 三件事。",
  one_en: "An argument is a reasoned attempt to make a point clear or accepted.",
  one_cn: "argument 是用理由让观点变清楚或被接受的表达。",
  hook: "argument = argue to make clear.",
});

patch("relate", {
  core_en: "relate = to carry back as a story, or connect one thing with another",
  core_cn: "relate 的核心是“把东西带回并连起来”：讲述经历，也表示建立关联。",
  etymology_en: "From Latin relatus, past participle of referre, to carry back, report, from re- back + ferre carry.",
  etymology_cn: "relate 的历史和 referre = carry back/report 有关。把事情带回给别人，就是讲述；把一件事带回另一件事旁边，就是关联。",
  memory_cn: "记 relate，就想把一条线从 A 拉到 B：可以拉出故事，也可以拉出关系。",
  extension_cn: "relation 是关系；relative 是亲属/相对的；refer 是提及、指向；translate 也含 carry across 的 ferre/latus 线。",
  example_en: "To relate is to tell something or show how things are connected.",
  example_cn: "relate 是讲述某事，或说明事物之间如何相连。",
  components: [{ part: "re-", en: "back", cn: "回、再" }, { part: "ferre/lat-", en: "carry, bring", cn: "携带、带来" }],
  core: "relate = carry back/connect. 核心是“讲述或关联”。",
  ety: "relate 的两个意思能统一：讲故事是把发生过的事带回听者面前；建立关系是把两个对象带到同一张意义网中。",
  mem: "relate a story 是讲述故事；relate A to B 是把 A 和 B 联系起来；relate to someone 是理解/有共鸣。",
  cmp: "relate 和 connect：connect 更泛，任何连接都可；relate 更强调意义、逻辑、经验或人际上的关联。",
  read: "阅读里 relate 常是论证连接词：作者把现象和原因、理论和事实、个人经历和社会问题联系起来。",
  one_en: "To relate is to carry meaning back as a story or across as a connection.",
  one_cn: "relate 是把意义作为故事带回，或作为关系连接起来。",
  hook: "relate = re + lat/fer = carry back/connect.",
});

patch("effective", {
  core_en: "effective = producing the intended effect or result",
  core_cn: "effective 的核心是“能产生效果”：不是看起来好，而是真的把结果做出来。",
  etymology_en: "From Latin effectivus, productive, from efficere/effectus, to bring about, from ex- out + facere make/do.",
  etymology_cn: "effective 来自 effect，而 effect 的深层是 ex- + facere = make out / bring about。有效就是能把预期结果做出来。",
  memory_cn: "记 effective，就想按下开关后机器真的启动了：有结果，才叫有效。",
  extension_cn: "effect 是效果；efficient 是高效，强调少浪费；affect 是影响；defect 是缺陷。",
  example_en: "Something effective actually brings about the result it is meant to produce.",
  example_cn: "effective 的东西确实产生它本该产生的结果。",
  components: [{ part: "ex-/ef-", en: "out", cn: "出来" }, { part: "facere/fect", en: "make, do", cn: "做、制造" }, { part: "-ive", en: "having the quality", cn: "具有……性质" }],
  core: "effective = making the result come out. 核心是“产生效果”。",
  ety: "effective 的 fect 是 make/do。方法、药物、政策如果 effective，就是它不仅存在，而且把目标结果做出来了。",
  mem: "effective method 是有效方法；effective immediately 是立即生效；effective communication 是能达到理解效果的沟通。",
  cmp: "effective 和 efficient：effective 问有没有达到目标；efficient 问达到目标时是否省时省力省资源。",
  read: "阅读里 effective 常用于评价政策、教育、治疗、沟通。看到它，要问效果标准是什么、证据是什么。",
  one_en: "Effective means able to make the intended result happen.",
  one_cn: "effective 表示能够让预期结果真正发生。",
  hook: "effective = effect + ive = result-producing.",
});

patch("prevent", {
  core_en: "prevent = to come before something and stop it from happening",
  core_cn: "prevent 的核心是“提前挡住”：在坏事发生前先到一步，把它拦下来。",
  etymology_en: "From Latin praeventus, past participle of praevenire, to come before, from prae- before + venire come.",
  etymology_cn: "prevent 来自 prae- = before，venire = come。原义是先到、走在前面；现代意思是提前介入，阻止某事发生。",
  memory_cn: "记 prevent，就想保安比危险先到门口，把危险挡在外面。",
  extension_cn: "prevention 是预防；event、intervene、convene 都和 venire = come 有关。",
  example_en: "To prevent is to arrive before a problem and stop it.",
  example_cn: "prevent 是在问题出现前先介入并阻止它。",
  components: [{ part: "pre-/prae-", en: "before", cn: "在前、预先" }, { part: "venire/vent", en: "to come", cn: "来、到来" }],
  core: "prevent = come before to stop. 核心是“预先阻止”。",
  ety: "prevent 的词源特别直观：如果你比事故、疾病、错误先到，就能阻止它发生。预防医学、风险管理、法律限制都用这个逻辑。",
  mem: "prevent disease 是预防疾病；prevent accidents 是防止事故；prevent sb from doing sth 是阻止某人做某事。",
  cmp: "prevent 和 stop：stop 可在事情正在发生时停止；prevent 更强调事情发生之前先阻止。",
  read: "阅读里 prevent 常用于因果链：某措施是否能在结果出现前切断原因。注意 from doing 结构。",
  one_en: "To prevent is to come before a harmful event and block it.",
  one_cn: "prevent 是在有害事件之前到达并把它挡住。",
  hook: "prevent = pre + vent = come before.",
});

patch("pattern", {
  core_en: "pattern = a model, repeated design, or regular arrangement",
  core_cn: "pattern 的核心是“可照着看/可重复的样式”：图案、模式、规律。",
  etymology_en: "From patron/paternum by historical development, originally a model or example to be copied; related to patron.",
  etymology_cn: "pattern 历史上和 patron/paternal 的“范本、保护者、父式模型”有联系，后来稳定为可复制的样式、图案和规律。",
  memory_cn: "记 pattern，就想裁缝纸样：先有一个模板，布料照着它裁，重复就形成模式。",
  extension_cn: "patterned 是有图案的；behavior pattern 是行为模式；patron 是赞助人/主顾，词源上有“提供模型或保护”的历史背景。",
  example_en: "A pattern is a model or arrangement that can be recognized or repeated.",
  example_cn: "pattern 是能被识别或重复的模型、图案或安排。",
  components: [{ part: "pattern/patron line", en: "model, example to copy", cn: "模型、可仿照的样式" }],
  core: "pattern = model/repeated arrangement. 核心是“样式和规律”。",
  ety: "pattern 不适合按现代拼写硬拆。最好记“model to copy”：衣服有纸样，行为有模式，数据有规律，社会有结构性 pattern。",
  mem: "pattern of behavior 是行为模式；flower pattern 是花纹；follow a pattern 是遵循某种规律。",
  cmp: "pattern 和 model：model 可指理论模型、样板或榜样；pattern 更强调可重复、可识别的排列或行为规律。",
  read: "考研阅读里 pattern 常用于数据、行为、历史变化。看到它，要找重复性和规律性，而不是孤立事件。",
  one_en: "A pattern is a recognizable model or repeated arrangement.",
  one_cn: "pattern 是可识别的模型或重复排列。",
  hook: "pattern = model to copy -> repeated form.",
});

patch("baby", {
  core_en: "baby = a very young child; by extension, something small, new, or cherished",
  core_cn: "baby 的核心是“幼小而被照护的生命”：婴儿，也可指宝贝、心爱的项目。",
  etymology_en: "Probably from nursery speech, related to babbling sounds made by infants.",
  etymology_cn: "baby 很可能来自儿语/咿呀声，类似婴儿发出的 ba-ba 音。它不是拉丁词根词，而是人类照护婴儿时自然形成的亲昵称呼。",
  memory_cn: "记 baby，就想婴儿咿呀发出的 ba-ba 声，以及大人自然放轻声音照护它。",
  extension_cn: "babysit 是照看孩子；babyish 是孩子气的；baby boom 是婴儿潮。",
  example_en: "A baby is an infant, and figuratively something new or lovingly cared for.",
  example_cn: "baby 是婴儿，也可比喻新生或被珍爱的东西。",
  components: [{ part: "nursery ba-ba", en: "infant-like sound", cn: "婴儿咿呀声" }],
  core: "baby = infant/cherished young thing. 核心是“幼小、需要照护”。",
  ety: "baby 的来源提醒我们：有些词不是学术词根，而是生活声音。婴儿发出简单重复音，大人用类似声音称呼它，词就稳定下来。",
  mem: "a baby girl 是女婴；my baby 可亲昵称呼爱人或宝贝；baby a project 是像照顾婴儿一样小心照料项目。",
  cmp: "baby 和 infant：baby 日常、亲切；infant 更正式，常用于医学、法律或统计。",
  read: "阅读里 baby 可指真实婴儿，也可能是 metaphor：a baby industry 新生行业、someone's baby 某人心血项目。",
  one_en: "Baby means a very young child, or anything new and carefully cherished.",
  one_cn: "baby 是婴儿，也可指新生且被珍爱的东西。",
  hook: "baby = ba-ba nursery word.",
});

patch("search", {
  core_en: "search = to look carefully through an area, data, or mind for something",
  core_cn: "search 的核心是“仔细翻找”：在某个范围里有目标地搜寻。",
  etymology_en: "From Old French cerchier, from Late Latin circare, to go around, from Latin circus, circle.",
  etymology_cn: "search 的深层和 circle/circus 的“绕圈”有关。原始画面像在一个范围里来回绕、逐处查，直到找到目标。",
  memory_cn: "记 search，就想警察或搜索引擎在一个区域里一圈圈扫描，不放过角落。",
  extension_cn: "research 是反复深入搜索；circle、circulate、circumstance 都有 circle/around 的意义场。",
  example_en: "To search is to examine a space or set carefully in order to find something.",
  example_cn: "search 是为了找到某物而仔细检查一个空间或集合。",
  components: [{ part: "circare/circ-", en: "go around, circle", cn: "绕行、环绕搜索" }],
  core: "search = look around carefully. 核心是“搜寻”。",
  ety: "search 的 circle 画面很有帮助：不是随便看一眼，而是在范围内绕着查、逐点查。互联网 search 也是在信息空间里找目标。",
  mem: "search for evidence 是搜寻证据；search the internet 是上网搜索；in search of 是寻找。",
  cmp: "search 和 seek：seek 强调追求目标；search 强调具体搜查动作和范围。",
  read: "阅读里 search 可用于科学探索、信息检索、身份寻找。注意 search for 后面的目标和 search through 后面的范围。",
  one_en: "To search is to look carefully around a defined space for a target.",
  one_cn: "search 是在明确范围里仔细寻找目标。",
  hook: "search = circle around to find.",
});

patch("itself", {
  core_en: "itself = it, emphasized as the very thing and not something else",
  core_cn: "itself 的核心是“它自己本身”：强调对象自身，而不是别的东西或外部因素。",
  etymology_en: "From it + self; self from Old English self/sylf, one's own person or same identity.",
  etymology_cn: "itself 是 it + self。self 表示自身、同一身份。合起来就是“它这个东西自己”，用于反身或强调。",
  memory_cn: "记 itself，就想把聚光灯只打在“它本身”上：不是原因、环境、使用者，而是它自己。",
  extension_cn: "myself、yourself、himself、themselves 都是反身代词；selfish、self-control 也来自 self。",
  example_en: "Itself points back to the thing and emphasizes its own identity.",
  example_cn: "itself 指回那个事物，并强调它自己的身份。",
  components: [{ part: "it", en: "the thing already mentioned", cn: "前面提到的事物" }, { part: "self", en: "own identity", cn: "自身、自己" }],
  core: "itself = it + self. 核心是“它自身”。",
  ety: "itself 构词透明，但用法重要。反身时，the machine repairs itself，动作回到它自己；强调时，the idea itself，表示就这个想法本身而言。",
  mem: "by itself 是独自地；in itself 是本身；the system itself 是系统本身。它常用来排除外部因素。",
  cmp: "itself 和 it：it 普通指代；itself 强调自身或动作回指自身，语气更集中。",
  read: "阅读里 itself 常用于精确限定：not the policy itself but its implementation。看到 itself，要找作者排除了什么外部因素。",
  one_en: "Itself means the thing itself, emphasized or referred back to.",
  one_cn: "itself 表示那个事物自身，被强调或被动作指回。",
  hook: "itself = it + self.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
