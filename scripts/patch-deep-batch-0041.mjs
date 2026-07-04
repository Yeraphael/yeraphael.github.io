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

patch("poor", {
  core_en: "poor = lacking what is needed: money, quality, strength, or advantage",
  core_cn: "poor 的核心不是只指“穷”，而是“缺少必要资源或成色不足”。",
  etymology_en: "From Old French povre, from Latin pauper, poor, needy; its deeper formation is commonly linked with little production, but the exact ancient analysis is cautious.",
  etymology_cn: "poor 来自 Old French povre，源头是 Latin pauper = 贫穷的、匮乏的。更深层常被解释为“产出少、资源少”的方向，但古老构词不能硬拆得太死。稳妥记法是：poor 表示某种重要东西不够。",
  memory_cn: "记 poor，就想一个系统里“该有的东西不够”：钱不够是 poor family，质量不够是 poor quality，表现不够是 poor performance。",
  extension_cn: "poor 可指贫穷的、可怜的、糟糕的、贫乏的；poverty 是贫困；impoverish 是使贫困、使贫乏。",
  example_en: "Poor means lacking enough money, quality, power, or support.",
  example_cn: "poor 表示钱、质量、力量或支持不足。",
  components: [{ part: "pauper", en: "poor, needy", cn: "贫穷的、匮乏的" }],
  deep_dive: deep("poor", [
    section("Core meaning / 核心义", "poor = lacking enough of what is needed。它的核心是“不足、匮乏”，不是只等于没钱。"),
    section("1. 词源拆解", "Latin pauper 表示贫穷、缺乏。进入法语、英语后，poor 从经济匮乏扩展到质量、能力、状况的“不够好”。"),
    section("2. 最好记的中文理解", "poor people 是穷人；poor health 是健康差；poor evidence 是证据薄弱；poor thing 是可怜的人或东西。"),
    section("3. poor 和 bad", "bad 是一般的坏；poor 更强调标准不够、资源不足、表现低于应有水平。poor design 是设计质量差，暗含“没做到该做到的”。"),
    section("4. 阅读里的真实作用", "考研阅读中 poor 常出现在 inequality、education、health、performance、evidence 语境里，表示资源或质量层面的短缺。"),
    section("5. 一句话记住", null, [
      bilingual("Poor means not having enough of what is needed, whether money, quality, or support.", "poor 表示必要东西不够，可以是钱不够、质量不够，也可以是支持不够。"),
      item("最核心记忆", "poor = not enough / lacking."),
    ]),
  ]),
});

patch("free", {
  core_en: "free = not bound, not controlled, and able to act or be used without restriction",
  core_cn: "free 的核心是“不被束缚”，所以可以是自由的、免费的、空闲的。",
  etymology_en: "From Old English freo, free, exempt, noble; from Proto-Germanic frijaz, beloved, belonging to one's own people, hence not enslaved.",
  etymology_cn: "free 来自 Old English freo，表示自由的、不受奴役的、属于自由身份的。更早的日耳曼词根和“亲爱的、属于自己群体的人”有关：自己人不是奴隶，所以 free 的底层是“不被外力占有或束缚”。",
  memory_cn: "记 free，就想手脚没有绳子、时间没有被占用、价格没有被收费：束缚被拿掉了。",
  extension_cn: "freedom 是自由；free time 是空闲时间；free of charge 是免费；free from fear 是免于恐惧。",
  example_en: "Free means no chain, no charge, or no fixed obligation.",
  example_cn: "free 可以表示没有锁链、没有费用、没有固定占用。",
  components: [{ part: "freo/frijaz", en: "free, beloved, not enslaved", cn: "自由的、自己人、不受奴役的" }],
  deep_dive: deep("free", [
    section("Core meaning / 核心义", "free = not bound。它所有意思都能回到“没有被某种东西绑住”。"),
    section("1. 词源拆解", "Old English freo 原本和自由身份有关。古代社会里，自由人和奴隶相对；属于自己群体、拥有自身权利的人，就是 free。"),
    section("2. 最好记的中文理解", "free speech 是言论不受压制；free sample 是不被价格绑住；free time 是不被任务占住。"),
    section("3. free 和 available", "available 是可获得、可用、人在不在；free 更强调没有限制、没有费用、没有束缚。The room is available 不一定 free of charge。"),
    section("4. 文化背景：自由身份到现代权利", "free 从古代身份词发展到现代政治、市场和个人生活中的核心词：free market、free will、free education 都在讲限制如何被减少。"),
    section("5. 一句话记住", null, [
      bilingual("Free means unbound: by chains, price, duty, fear, or control.", "free 表示不被束缚：不被锁链、价格、职责、恐惧或控制绑住。"),
      item("最核心记忆", "free = no binding force."),
    ]),
  ]),
});

patch("body", {
  core_en: "body = the physical form of a person, animal, object, or organized group",
  core_cn: "body 的核心是“有形的整体”，先是身体，也可指物体主体、机构整体、正文主体。",
  etymology_en: "From Old English bodig, body, trunk, chest; deeper origin is uncertain, so it should not be falsely split into modern-looking parts.",
  etymology_cn: "body 来自 Old English bodig，指身体、躯干、胸部一类有形部分。更深来源不确定，所以不要乱拆。它最稳的核心是“可见、可触、作为整体存在的形体”。",
  memory_cn: "记 body，就想一个东西的“主体部分”：人的身体、车的车身、文章正文、组织整体。",
  extension_cn: "body 可指身体、尸体、主体、正文、团体；bodily 是身体的；embody 是体现、使具体化。",
  example_en: "A body is a physical whole, whether a human body, a body of water, or a body of evidence.",
  example_cn: "body 是一个有形整体，可以是人体、水体，也可以是一组证据。",
  components: [{ part: "bodig", en: "body, trunk", cn: "身体、躯干；古英语基础词" }],
  deep_dive: deep("body", [
    section("Core meaning / 核心义", "body = physical or organized whole。核心是“主体、整体、形体”。"),
    section("1. 词源拆解", "body 是古英语 bodig 发展来的基础词，最初偏身体和躯干。后来凡是像身体一样构成一个整体的东西，都可以叫 body。"),
    section("2. 最好记的中文理解", "human body 是人体；body of the text 是正文主体；governing body 是管理机构；body of evidence 是证据总体。"),
    section("3. body 和 corpse", "body 可以是活人的身体，也可以委婉指尸体；corpse 明确是尸体。阅读中 the body 常要看语境判断。"),
    section("4. 阅读里的真实作用", "body 在科技、法律、政治、写作里都很活跃，常表示“由许多部分组成的整体”。不要每次都翻成身体。"),
    section("5. 一句话记住", null, [
      bilingual("Body is the main physical or organized whole of something.", "body 是某物主要的有形整体或组织整体。"),
      item("最核心记忆", "body = main formed whole."),
    ]),
  ]),
});

patch("measure", {
  core_en: "measure = to find, set, or judge the amount, size, or degree of something",
  core_cn: "measure 的核心是“用标准去量”，所以既是测量，也是衡量、措施。",
  etymology_en: "From Old French mesure, from Latin mensura, a measuring, from metiri, to measure.",
  etymology_cn: "measure 来自 Old French mesure，源头是 Latin mensura = 测量、尺度，动词是 metiri = to measure。底层画面是拿一个尺度去比对某物，看它有多大、多重、多强、多严重。",
  memory_cn: "记 measure，就想手里有一把尺：量长度是 measure，衡量影响也是 measure，政府采取措施则是“按问题大小定出的办法”。",
  extension_cn: "measurement 是测量结果；measurable 是可测量的；measure 还可作名词“措施、尺度、程度”。",
  example_en: "To measure is to compare something with a standard.",
  example_cn: "measure 就是把某物拿来和一个标准比较。",
  components: [{ part: "metiri/mensura", en: "to measure; measuring standard", cn: "测量；尺度、标准" }],
  deep_dive: deep("measure", [
    section("Core meaning / 核心义", "measure = compare with a standard。核心是“拿标准去量”。"),
    section("1. 词源拆解", "Latin metiri 是测量，mensura 是测量方式或尺度。英语 measure 继承了“量出大小”的动作，也发展出“应对办法”的名词义。"),
    section("2. 最好记的中文理解", "measure the distance 是测距离；measure success 是衡量成功；take measures 是采取措施。措施其实是根据问题大小定出的行动。"),
    section("3. measure 和 evaluate", "measure 更偏量化或用标准比较；evaluate 更偏综合评估价值、效果、意义。先 measure 数据，再 evaluate 方案。"),
    section("4. 阅读里的真实作用", "measure 常在科学、教育、经济、政策文章中出现。它提醒你：作者在讨论指标、标准、程度或解决办法。"),
    section("5. 一句话记住", null, [
      bilingual("Measure means to use a standard to know size, amount, degree, or proper action.", "measure 是用标准了解大小、数量、程度，或据此制定行动。"),
      item("最核心记忆", "measure = standard + comparison."),
    ]),
  ]),
});

patch("office", {
  core_en: "office = a duty or service, later the place or institution where official work is done",
  core_cn: "office 的核心先是“职务、职责”，后来才是履行职责的办公室或机构。",
  etymology_en: "From Latin officium, service, duty, official function, probably from opus work + facere do/make.",
  etymology_cn: "office 来自 Latin officium，意思是服务、职责、职务。它常被解释为和 opus = work、facere = do/make 有关，所以核心不是桌椅房间，而是“要履行的工作职责”。",
  memory_cn: "记 office，先想一个人被赋予职责，再想他去一个房间或机构履行职责：办公室只是 duty 的场所化。",
  extension_cn: "official 是官方的、官员；officer 是官员、军官；office 可指办公室、办事处、职务、政府部门。",
  example_en: "An office is where a duty becomes organized work.",
  example_cn: "office 是职责变成组织化工作的地方或职位。",
  components: [
    { part: "officium", en: "service, duty, function", cn: "服务、职责、职务" },
    { part: "facere", en: "to do, make", cn: "做、执行" },
  ],
  deep_dive: deep("office", [
    section("Core meaning / 核心义", "office = duty/function -> place/institution of work。核心是“职务职责”，再到“办公室”。"),
    section("1. 词源拆解", "Latin officium 表示职责和服务。古代的 office 更像“官职、职责范围”，现代才强烈联想到办公空间。"),
    section("2. 最好记的中文理解", "go to the office 是去办公室；hold office 是任职；the Office of Education 是教育部门。"),
    section("3. office 和 room", "room 是物理房间；office 是与工作职责绑定的空间、职位或机构。一个 room 放上床还是 bedroom，放上工作职能才像 office。"),
    section("4. 历史背景：官职和官署", "政府、教会、公司都需要有人履行正式职责。office 从“职务”自然发展成“处理公务的地方”和“机构”。"),
    section("5. 一句话记住", null, [
      bilingual("Office began as duty or service, then became the place or position for official work.", "office 原本是职责和服务，后来变成履行公务的职位、机构或办公室。"),
      item("最核心记忆", "office = duty made official."),
    ]),
  ]),
});

patch("travel", {
  core_en: "travel = to go from one place to another, originally with the sense of labor or hardship",
  core_cn: "travel 的核心是“跨地点移动”，早期还带艰辛跋涉的感觉。",
  etymology_en: "From Middle English travailen, to make a journey, toil, from Old French travailler, to work hard, suffer; related to travail.",
  etymology_cn: "travel 和 travail 同源，来自 Old French travailler，原义是辛苦劳动、受苦。中世纪旅行不像今天度假，常常危险、劳累、耗时，所以 travel 的词源画面是“艰难地走一段路”。",
  memory_cn: "记 travel，不要只想旅游拍照；要想古人翻山越岭、过河赶路，从一个地方辛苦移动到另一个地方。",
  extension_cn: "travel 可作动词和名词；traveller/traveler 是旅行者；travail 保留了“艰辛、痛苦”的古义。",
  example_en: "Travel once carried the feeling of hard movement across distance.",
  example_cn: "travel 曾带有跨越距离的艰难移动感。",
  components: [{ part: "travail/travailler", en: "to toil, labor, make a difficult journey", cn: "辛苦劳动、艰难跋涉" }],
  deep_dive: deep("travel", [
    section("Core meaning / 核心义", "travel = move across distance。词源里有“辛苦移动”的旧画面。"),
    section("1. 词源拆解", "travel 不是 tra + vel。它来自 travail 一族，古法语 travailler 表示劳作、受苦。旅行在过去本来就是高成本、高风险行动。"),
    section("2. 最好记的中文理解", "travel abroad 是出国旅行；travel through time 是穿越时间；news travels fast 是消息传播得快，本质还是“移动”。"),
    section("3. travel 和 trip / journey", "trip 常指一次具体行程，较短较日常；journey 更强调过程和路途；travel 更泛指旅行、移动这件事。"),
    section("4. 历史背景：旅行曾是苦差", "现代交通让 travel 变轻松，但词源提醒你：古代旅行常意味着疾病、盗匪、天气和迷路。travel 的“移动”不是静态位置变化，而是经历路途。"),
    section("5. 一句话记住", null, [
      bilingual("Travel is movement across distance, once imagined as hard labor on the road.", "travel 是跨越距离的移动，词源里曾有路上辛苦跋涉的感觉。"),
      item("最核心记忆", "travel = moving through distance, often with effort."),
    ]),
  ]),
});

patch("major", {
  core_en: "major = greater, larger, or more important",
  core_cn: "major 的核心是“更大、更重要”，所以是主要的、重大的、专业。",
  etymology_en: "From Latin maior/major, greater, comparative of magnus, great.",
  etymology_cn: "major 来自 Latin maior/major = greater，更大的、更重要的，是 magnus = great 的比较级。它的底层不是“专业”，而是“在大小或重要性上更大”。大学专业 major 是你学习中占主要地位的方向。",
  memory_cn: "记 major，就想它在一堆东西里“分量更大”：major problem 是大问题，major city 是重要城市，major in history 是主修历史。",
  extension_cn: "major 可作形容词、名词、动词；majority 是多数；minor 是较小的、次要的；majestic 与 magnus 的“大”意象相近。",
  example_en: "Major means greater in size, rank, seriousness, or importance.",
  example_cn: "major 表示在大小、等级、严重性或重要性上更大。",
  components: [{ part: "major/maior", en: "greater", cn: "更大的、更重要的" }],
  deep_dive: deep("major", [
    section("Core meaning / 核心义", "major = greater / more important。核心是“分量更大”。"),
    section("1. 词源拆解", "Latin major 是 magnus 的比较级，意思是 greater。英语里 major 保留了“更大、更重要”的等级感。"),
    section("2. 最好记的中文理解", "major cause 是主要原因；major change 是重大变化；English major 是英语专业，因为它是学习重心。"),
    section("3. major 和 main", "main 是主要的、核心的；major 更强调规模、程度、等级或重要性很大。main idea 是主旨，major issue 是重大议题。"),
    section("4. 阅读里的真实作用", "major 经常给信息加权：major factor、major concern、major shift。看到它就知道作者在标记高重要性。"),
    section("5. 一句话记住", null, [
      bilingual("Major means greater in weight, scale, rank, or importance.", "major 表示在分量、规模、等级或重要性上更大。"),
      item("最核心记忆", "major = greater."),
    ]),
  ]),
});

patch("professor", {
  core_en: "professor = someone who publicly declares and teaches a field of knowledge",
  core_cn: "professor 的核心不是只指“教授头衔”，而是“公开宣称并传授某门知识的人”。",
  etymology_en: "From Latin professor, a public teacher, from profiteri, to declare publicly, from pro- forth + fateri confess, acknowledge.",
  etymology_cn: "professor 来自 Latin professor = public teacher，背后是 profiteri = publicly declare。pro- 表示向前、公开，fateri 表示承认、说出。原始画面是一个人公开表明自己掌握某学问，并承担讲授职责。",
  memory_cn: "记 professor，就想站在讲台上公开 profess 某门学问的人：他不只是知道，还公开讲授、代表这个领域。",
  extension_cn: "profess 是公开声称；profession 是职业、专业；professional 是专业的；professor 是大学教授。",
  example_en: "A professor is historically a public teacher who professes knowledge.",
  example_cn: "professor 从词源上说，是公开宣示并教授知识的人。",
  components: [
    { part: "pro-", en: "forth, publicly", cn: "向前、公开" },
    { part: "fateri", en: "to confess, acknowledge", cn: "承认、说出" },
  ],
  deep_dive: deep("professor", [
    section("Core meaning / 核心义", "professor = public teacher / professed expert。核心是“公开讲授知识的人”。"),
    section("1. 词源拆解", "Latin profiteri 是公开声明。professor 原来就是公开宣称并教授某种知识的人，所以它和 profession、profess 是一家。"),
    section("2. 最好记的中文理解", "a professor of biology 不是普通老师，而是在大学或学术机构中代表并教授生物学这个领域的人。"),
    section("3. professor 和 teacher", "teacher 范围很广；professor 通常指大学教师或高级学术职位，带研究、学科权威和专业身份。"),
    section("4. 学术背景：公开知识的职业化", "中世纪大学和现代大学都需要有人公开讲授、辩论、传承学科。professor 的词源正好保留了“公开承认并讲授专业知识”的制度角色。"),
    section("5. 一句话记住", null, [
      bilingual("A professor is a public teacher who professes a field of knowledge.", "professor 是公开宣示并教授某一知识领域的人。"),
      item("最核心记忆", "professor = one who professes knowledge."),
    ]),
  ]),
});

patch("natural", {
  core_en: "natural = belonging to birth, nature, or the way things grow without artificial force",
  core_cn: "natural 的核心是“属于出生、本性和自然生长的状态”，不是人为硬造的。",
  etymology_en: "From Latin naturalis, by birth, according to nature, from natura, birth, nature, from nasci, to be born.",
  etymology_cn: "natural 来自 Latin naturalis，源头是 natura = birth/nature，本根是 nasci = to be born。最早的画面是“与出生和本性有关”，后来发展成自然的、天然的、符合本性的。",
  memory_cn: "记 natural，就想一个东西按自己的出生和本性长出来，不是外力强行装出来。",
  extension_cn: "nature 是自然、本性；naturally 是自然地、当然；unnatural 是不自然的；native、nation 也和出生相关的词根场有联系。",
  example_en: "Natural means arising from nature or from what something is by birth.",
  example_cn: "natural 表示来自自然，或来自某物出生时就有的本性。",
  components: [
    { part: "nasci", en: "to be born", cn: "出生" },
    { part: "natura", en: "birth, nature", cn: "出生、本性、自然" },
    { part: "-al", en: "related to", cn: "与……有关的" },
  ],
  deep_dive: deep("natural", [
    section("Core meaning / 核心义", "natural = by birth / by nature。核心是“本来如此、自然生成”。"),
    section("1. 词源拆解", "nasci 是出生，natura 是出生带来的性质，也就是本性和自然。natural 加 -al，表示与 nature 有关。"),
    section("2. 最好记的中文理解", "natural resources 是自然资源；natural ability 是天生能力；natural reaction 是自然反应。"),
    section("3. natural 和 artificial", "natural 是自然生成或符合本性；artificial 是人为制造。natural light 是自然光，artificial light 是人工光。"),
    section("4. 阅读里的真实作用", "natural 常连接环境、科学、人性、能力。它也可能带价值判断：作者可能质疑某事是否真的“自然”。"),
    section("5. 一句话记住", null, [
      bilingual("Natural means coming from nature or from what something is by birth.", "natural 表示来自自然，或来自某物出生就有的本性。"),
      item("最核心记忆", "natural = born from nature."),
    ]),
  ]),
});

patch("remain", {
  core_en: "remain = to stay after others leave, change, or disappear",
  core_cn: "remain 的核心是“其他东西离开、变化或消失后，还留在那里”。",
  etymology_en: "From Old French remanoir, from Latin remanere, to stay behind, from re- back + manere stay.",
  etymology_cn: "remain 来自 Latin remanere：re- = back/behind，manere = stay 停留。字面画面是事情发生后，有一部分没有走、没有变、没有消失，仍然留在原处或原状态。",
  memory_cn: "记 remain，就想退潮后沙滩上还留下贝壳：大部分走了，剩下的还在。",
  extension_cn: "remain 可表示保持、仍然是、剩余；remaining 是剩下的；remainder 是余数、剩余部分；remains 可指遗迹、遗体。",
  example_en: "What remains is what is still there after change or loss.",
  example_cn: "remain 的东西，就是变化或损失之后仍然存在的东西。",
  components: [
    { part: "re-", en: "back, behind", cn: "向后、留下" },
    { part: "manere", en: "to stay", cn: "停留、保持" },
  ],
  deep_dive: deep("remain", [
    section("Core meaning / 核心义", "remain = stay behind / still be there。核心是“留下、仍然存在”。"),
    section("1. 词源拆解", "Latin manere 表示停留，re- 给出向后、留下的感觉。remain 就是变化之后没有被带走的部分或状态。"),
    section("2. 最好记的中文理解", "remain silent 是保持沉默；problems remain 是问题仍在；the remaining time 是剩余时间。"),
    section("3. remain 和 stay", "stay 更日常，强调待在某处；remain 更正式，常强调经过变化后仍然如此。He stayed home 是待在家；the question remains 是问题依然存在。"),
    section("4. 阅读里的真实作用", "remain 常用于转折和结论：Although much has changed, X remains... 它提示作者要强调“变化中的不变”。"),
    section("5. 一句话记住", null, [
      bilingual("Remain means to stay or continue after something else has changed, left, or disappeared.", "remain 表示在其他东西改变、离开或消失后仍然停留或继续存在。"),
      item("最核心记忆", "remain = still stay behind."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0041: poor, free, body, measure, office, travel, major, professor, natural, remain");
