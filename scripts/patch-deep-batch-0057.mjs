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

patch("field", {
  core_en: "field = an open area, then any area of activity, study, or force",
  core_cn: "field 的核心是“一片开阔区域”，再引申为领域、场。",
  etymology_en: "From Old English feld, open land, plain, pasture.",
  etymology_cn: "field 来自 Old English feld，指开阔土地、田野、牧地。人在某片地上活动，后来抽象成研究领域、比赛场地、力场。",
  memory_cn: "记 field，就想一片展开的土地：种庄稼、踢球、做研究都在各自的场域里。",
  extension_cn: "battlefield 是战场；fieldwork 是实地工作；field of study 是研究领域。",
  example_en: "A field is an open area where something grows, happens, or is studied.",
  example_cn: "field 是某物生长、发生或被研究的一片区域。",
  components: [{ part: "feld", en: "open land, plain", cn: "开阔土地、田野" }],
  core: "field = open area/domain。核心是“展开的一片区域”。",
  ety: "从田地到领域，靠的是 area 这个共同画面：有边界、有活动、有对象。",
  mem: "rice field 是稻田；football field 是足球场；medical field 是医学领域；magnetic field 是磁场。",
  cmp: "field 和 area：area 很泛；field 更强调某种活动、力量或专业在其中展开。",
  read: "field 常用于专业领域、实地研究和物理场。看搭配决定是土地、学科还是力场。",
  one_en: "Field means an open area, physical or abstract, where activity unfolds.",
  one_cn: "field 是活动展开的一片区域，可以具体也可以抽象。",
  hook: "field = open land -> domain.",
});

patch("pass", {
  core_en: "pass = to move across, go by, hand over, or get through",
  core_cn: "pass 的核心是“经过并穿过”。",
  etymology_en: "From Old French passer, to pass, cross, go by, from Latin passus, step, pace.",
  etymology_cn: "pass 来自法语 passer，和 Latin passus = step 步伐有关。核心是一步步经过某处，进而有通过考试、递给别人、时间流逝等义。",
  memory_cn: "记 pass，就想一个人一步步从门口穿过去。",
  extension_cn: "passage 是通道、文章段落；passport 是护照；passerby 是路人。",
  example_en: "To pass is to move through a point, test, time, or handoff.",
  example_cn: "pass 是穿过地点、测试、时间或传递关系。",
  components: [{ part: "passus", en: "step, pace", cn: "步伐、一步" }],
  core: "pass = step through。核心是“经过/通过”。",
  ety: "passus 的步伐画面解释了空间经过，也解释了抽象门槛：pass an exam 是跨过考试门槛。",
  mem: "pass a test 是通过考试；pass time 是时间过去；pass the ball 是传球。",
  cmp: "pass 和 cross：cross 强调横越边界；pass 更广，可指经过、通过、递交、消逝。",
  read: "pass 在阅读里常是 through 的动作，也可能是法律通过：pass a law。",
  one_en: "Pass means to step through, go by, or hand something on.",
  one_cn: "pass 表示经过、通过或把东西传下去。",
  hook: "pass = passus = step through.",
});

patch("below", {
  core_en: "below = in a lower place, rank, amount, or later part of text",
  core_cn: "below 的核心是“在更低处”。",
  etymology_en: "From be- by + low; low comes from Old Norse lagr, low.",
  etymology_cn: "below 由 be- + low 构成，核心就是在低的位置。它可指空间下面、等级更低、数量低于标准，也可指下文。",
  memory_cn: "记 below，就想一条水平线，目标在这条线下面。",
  extension_cn: "low 是低的；below average 是低于平均；below the surface 是表面之下。",
  example_en: "Below means under a point, level, or standard.",
  example_cn: "below 表示在某个点、水平或标准之下。",
  components: [{ part: "be-", en: "by, near", cn: "在旁、处于" }, { part: "low", en: "low", cn: "低" }],
  core: "below = lower than。核心是“低于”。",
  ety: "below 的透明结构帮助记忆：be + low，处在低的位置。",
  mem: "below zero 是零度以下；see below 是见下文；below expectations 是低于预期。",
  cmp: "below 和 under：under 更强调正下方或覆盖关系；below 更强调水平、等级或数值更低。",
  read: "below 常用于数据比较，below average/standard 是低于基准。",
  one_en: "Below means lower than a place, level, number, or standard.",
  one_cn: "below 表示低于某个地点、水平、数字或标准。",
  hook: "below = be low.",
});

patch("here", {
  core_en: "here = in this place or at this point",
  core_cn: "here 的核心是“说话者所在的这个点”。",
  etymology_en: "From Old English her, in this place.",
  etymology_cn: "here 来自 Old English her，是基础指示词，表示“这个地方”。它以说话者或文本当前位置为中心。",
  memory_cn: "记 here，就想手指点在脚下：就是这里。",
  extension_cn: "hereby 是特此；hereafter 是此后；here and now 是此时此地。",
  example_en: "Here points to the speaker's present place or point in discussion.",
  example_cn: "here 指向说话者当前地点或讨论中的当前点。",
  components: [{ part: "her", en: "in this place", cn: "在这里" }],
  core: "here = this place。核心是“这里”。",
  ety: "here 是古英语基础词，不要硬拆。它是定位词，把空间或文本中心定在当前点。",
  mem: "come here 是过来；here is the problem 是问题在这里；from here on 是从这里开始。",
  cmp: "here 和 there：here 靠近说话者/当前点；there 远离说话者/当前点。",
  read: "here 在文章中常指“在本文/此处论证中”，不一定是物理地点。",
  one_en: "Here marks this place or this point in the text or situation.",
  one_cn: "here 标记当前地点、文本点或情境点。",
  hook: "here = this point.",
});

patch("communication", {
  core_en: "communication = the sharing of meaning between people or systems",
  core_cn: "communication 的核心是“把意义共同分享出去”。",
  etymology_en: "From Latin communicare, to share, make common, from communis, common.",
  etymology_cn: "communication 来自 Latin communicare = share/make common 分享、使共同，源头 communis = common 共同。沟通不是单向发声，而是让意义在双方之间变成共同的东西。",
  memory_cn: "记 communication，就想两个人把同一张图放到中间一起看。",
  extension_cn: "communicate 是沟通；community 是共同体；communicative 是善于交流的。",
  example_en: "Communication makes meaning common between minds.",
  example_cn: "communication 让意义在头脑之间变成共同内容。",
  components: [{ part: "communis", en: "common, shared", cn: "共同的、共享的" }, { part: "-ation", en: "process", cn: "过程" }],
  core: "communication = making meaning common。核心是“意义共享”。",
  ety: "communicare 的 make common 解释沟通本质：信息被传出去还不够，双方要共享理解。",
  mem: "communication skills 是沟通能力；mass communication 是大众传播；communication breakdown 是沟通中断。",
  cmp: "communication 和 information：information 是信息；communication 是信息被传递并产生共同理解的过程。",
  read: "communication 常在媒体、组织、教育、技术中出现。关注渠道、误解和反馈。",
  one_en: "Communication is the process of making meaning shared.",
  one_cn: "communication 是让意义被共同分享的过程。",
  hook: "communication = make common.",
});

patch("protect", {
  core_en: "protect = to cover or shield in front of something against harm",
  core_cn: "protect 的核心是“在前面遮住，挡住伤害”。",
  etymology_en: "From Latin protegere, to cover in front, protect, from pro- before + tegere cover.",
  etymology_cn: "protect 来自 Latin protegere：pro- = before/in front，tegere = cover 覆盖。保护就是在危险和对象之间盖上一层盾。",
  memory_cn: "记 protect，就想盾牌挡在身体前面。",
  extension_cn: "protection 是保护；protective 是保护性的；detect 的 tect 有覆盖/揭开相关意义场。",
  example_en: "To protect is to cover or shield something from harm.",
  example_cn: "protect 是覆盖或遮挡某物，使其免受伤害。",
  components: [{ part: "pro-", en: "in front, before", cn: "在前面" }, { part: "tegere/tect", en: "to cover", cn: "覆盖、遮住" }],
  core: "protect = cover in front。核心是“前置遮挡”。",
  ety: "pro + tegere 的盾牌画面非常直观：保护不是消灭危险，而是在危险前加防护层。",
  mem: "protect children 是保护儿童；protect data 是保护数据；protect against disease 是预防疾病。",
  cmp: "protect 和 defend：protect 强调保护免受伤害；defend 强调抵抗攻击或辩护。",
  read: "protect 常连环境、权利、隐私、安全。要看保护对象和威胁来源。",
  one_en: "Protect means to cover or shield something before harm reaches it.",
  one_cn: "protect 表示在伤害抵达前遮住或护住某物。",
  hook: "protect = pro + tect = cover in front.",
});

patch("performance", {
  core_en: "performance = the carrying out of an action, role, work, or show",
  core_cn: "performance 的核心是“把该做的事完成并表现出来”。",
  etymology_en: "From perform + -ance; perform comes through Anglo-French from par/per- through, completely + fournir, furnish, accomplish.",
  etymology_cn: "performance 来自 perform。perform 的核心是把事情做完、履行出来。表演是把角色做出来；机器性能是它实际运行出来的表现；工作表现是任务完成状况。",
  memory_cn: "记 performance，就想一个计划不只写在纸上，而是在舞台或现实中被做出来。",
  extension_cn: "perform 是执行、表演；performer 是表演者；high-performance 是高性能的。",
  example_en: "Performance is how an action, role, or system is carried out.",
  example_cn: "performance 是行动、角色或系统被实际执行出来的样子。",
  components: [{ part: "perform", en: "carry out, accomplish", cn: "执行、完成" }, { part: "-ance", en: "process/result", cn: "过程或结果" }],
  core: "performance = carried-out action。核心是“实际做出来”。",
  ety: "perform 的完成义解释 performance 的广度：艺术表演、机器运行、员工表现都是实际输出。",
  mem: "stage performance 是舞台表演；job performance 是工作表现；machine performance 是机器性能。",
  cmp: "performance 和 show：show 偏演出展示；performance 更广，可指任何系统或人实际运行的效果。",
  read: "performance 在教育、经济、科技中常是评价指标，关注实际结果而不是计划。",
  one_en: "Performance is the actual carrying out and visible result of an action or role.",
  one_cn: "performance 是行动或角色的实际执行及其可见结果。",
  hook: "performance = what is performed, not just planned.",
});

patch("lecture", {
  core_en: "lecture = a formal reading or talk used to teach",
  core_cn: "lecture 的核心是“读出来并讲授的内容”。",
  etymology_en: "From Latin lectura, a reading, from legere, to read, gather, choose.",
  etymology_cn: "lecture 来自 Latin lectura = reading，源头 legere = read/gather 读、收集、选择。早期讲课常是读经典文本并解释，所以 lecture 从“阅读”发展成“讲座”。",
  memory_cn: "记 lecture，就想老师拿着文本读给学生，并边读边讲。",
  extension_cn: "lecturer 是讲师；lecture hall 是报告厅；election、collect 与 legere 的选择/收集意义场有关。",
  example_en: "A lecture is teaching that grows out of a formal reading or explanation.",
  example_cn: "lecture 是从正式阅读和解释发展出来的教学讲述。",
  components: [{ part: "legere/lect", en: "to read, gather, choose", cn: "读、收集、选择" }],
  core: "lecture = formal teaching reading。核心是“讲读”。",
  ety: "lect 的 read 解释 lecture：大学课堂曾很大程度是读文本、释义、传授。",
  mem: "give a lecture 是讲课/讲座；attend a lecture 是听讲座；lecture notes 是课堂笔记。",
  cmp: "lecture 和 speech：speech 是演讲；lecture 更强调教学、知识传递和课程场景。",
  read: "lecture 常在教育语境，也可作动词表示训斥：像老师一样讲一通。",
  one_en: "A lecture is a formal teaching talk rooted in reading and explanation.",
  one_cn: "lecture 是植根于阅读和解释的正式教学讲话。",
  hook: "lecture = lect = read.",
});

patch("factor", {
  core_en: "factor = something that makes, contributes to, or helps produce a result",
  core_cn: "factor 的核心是“参与造成结果的因素”。",
  etymology_en: "From Latin factor, doer, maker, from facere, to do, make.",
  etymology_cn: "factor 来自 Latin factor = doer/maker 行动者、制造者，源头 facere = 做、造成。因素就是在结果形成中“做了一份事”的东西。",
  memory_cn: "记 factor，就想结果像一道菜，factor 是参与做出味道的原料和力量。",
  extension_cn: "factory 是制造场所；factorial 是因子的；factual 与 fact/facere 的做成事实意义场相关。",
  example_en: "A factor is something that helps make a result happen.",
  example_cn: "factor 是帮助造成某个结果的东西。",
  components: [{ part: "facere/factor", en: "to do, make; maker", cn: "做、造成；制造者" }],
  core: "factor = result-maker。核心是“造就因素”。",
  ety: "factor 原义是 maker。现代抽象为任何促成结果的变量、条件或原因。",
  mem: "risk factor 是风险因素；key factor 是关键因素；factor in 是把……考虑进去。",
  cmp: "factor 和 reason：reason 更像解释理由；factor 是参与结果形成的条件或变量。",
  read: "factor 是因果分析高频词，通常需要找多个因素如何共同作用。",
  one_en: "A factor is a maker-like element that contributes to a result.",
  one_cn: "factor 是像制造者一样参与造成结果的因素。",
  hook: "factor = facere = make.",
});

patch("top", {
  core_en: "top = the highest part, surface, or rank",
  core_cn: "top 的核心是“最高处或最上层”。",
  etymology_en: "From Old English topp, summit, crest, tuft.",
  etymology_cn: "top 来自 Old English topp，表示顶端、冠部、簇。空间上的最上面，引申为等级最高、质量最好、列表首位。",
  memory_cn: "记 top，就想山顶或树冠：所有东西的最上端。",
  extension_cn: "topical 是话题的另源，不要混；topmost 是最顶端的；top-level 是最高层级的。",
  example_en: "Top is the uppermost point or the highest rank.",
  example_cn: "top 是最上面的点或最高等级。",
  components: [{ part: "topp", en: "summit, crest, tuft", cn: "顶端、冠部" }],
  core: "top = highest part。核心是“最上”。",
  ety: "top 的山顶/冠部画面很稳定，从空间高度延伸到排名和重要性。",
  mem: "top of the page 是页顶；top student 是尖子生；on top of 是在……上面，也可表示除……之外。",
  cmp: "top 和 peak：peak 常是尖峰或最高点；top 更日常，可指表面、位置、等级。",
  read: "top 常作为排名词，top priority/top concern 表示最高优先级或最重要关切。",
  one_en: "Top means the highest part, level, or rank.",
  one_cn: "top 表示最高的部分、层级或排名。",
  hook: "top = summit/crest.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0057: field, pass, below, here, communication, protect, performance, lecture, factor, top");
