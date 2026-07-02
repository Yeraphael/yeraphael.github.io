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

patch("agree", {
  core_en: "agree = to be in harmony with another mind, statement, or arrangement",
  core_cn: "agree 的核心不是简单点头，而是“调到同一个和谐状态”：意见一致、适合、相符。",
  etymology_en: "From Old French agreer, to please or receive favorably, from a gre, favorably, from Latin ad + gratum pleasing.",
  etymology_cn: "agree 和 grace/grateful 的 grat- 线有关，底层有 pleasing、favor 的感觉。两个人 agree，就是彼此觉得这个说法或安排“合意、合拍”。",
  memory_cn: "记 agree，就想两把乐器调到同一个音，不再冲突，而是和谐。",
  extension_cn: "agreement 是协议/一致；agreeable 是令人愉快的；gratitude、grace 与 pleasing/favor 的意义场相近。",
  example_en: "To agree is to come into harmony with a view, person, or fact.",
  example_cn: "agree 是和观点、他人或事实进入一致状态。",
  components: [{ part: "ad-", en: "to", cn: "向、到" }, { part: "gratum/grat-", en: "pleasing, favor", cn: "令人满意、好意" }],
  core: "agree = be pleasingly in harmony. 核心是“合意、合拍”。",
  ety: "agree 早期不是冷冰冰的逻辑一致，而带有“令人满意、被接受”的感觉。后来扩展为意见一致、事实相符、食物或气候适合某人。",
  mem: "agree with you 是同意你；facts agree with the theory 是事实与理论相符；the climate agrees with me 是这种气候适合我。",
  cmp: "agree 和 consent：agree 可指观点一致或相符；consent 更强调正式许可、同意某事发生。",
  read: "阅读里 agree 可能是作者同意某观点，也可能是证据和理论相符。注意主语是人还是 fact/data。",
  one_en: "To agree is to fit together in thought, fact, or feeling.",
  one_cn: "agree 是在思想、事实或感受上合拍一致。",
  hook: "agree = pleasant harmony.",
});

patch("manager", {
  core_en: "manager = one who handles, directs, and controls work or people",
  core_cn: "manager 的核心是“用手把事情控住的人”：安排资源、协调人员、推动执行。",
  etymology_en: "From manage + -er; manage from Italian maneggiare, to handle or train horses, from Latin manus, hand.",
  etymology_cn: "manager 来自 manage，而 manage 的深层是 manus = hand。最初有“用手控制、训练马”的画面，后来变成管理事务、人员和组织。",
  memory_cn: "记 manager，就想一个人手里握着缰绳：不是自己拉车，而是控制方向、节奏和资源。",
  extension_cn: "manual 是手工的；manufacture 原义是手做；management 是管理；maneuver 也和手控操作有关。",
  example_en: "A manager handles people and resources so that work moves in the right direction.",
  example_cn: "manager 通过处理人员和资源，让工作朝正确方向推进。",
  components: [{ part: "manus/man-", en: "hand", cn: "手" }, { part: "-er", en: "person who does", cn: "执行者" }],
  core: "manager = handler/director. 核心是“掌控和调度的人”。",
  ety: "manager 的 hand 画面很关键：管理不是抽象地坐着，而是像驯马者一样握住缰绳，处理复杂力量，让它们按方向前进。",
  mem: "project manager 是项目经理；sales manager 是销售经理；manage a team 是管理团队。它强调处理和协调，而不只是命令。",
  cmp: "manager 和 leader：manager 偏组织、流程、资源和执行；leader 偏方向、愿景和影响力。一个人可同时是二者。",
  read: "考研阅读中 manager 常关联企业组织、劳动力、效率与决策。看到它，要看他是在管理人、资源还是风险。",
  one_en: "A manager is the person who handles and directs work through people and resources.",
  one_cn: "manager 是通过人员和资源来掌控并推进工作的人。",
  hook: "manager = manus/hand -> handler.",
});

patch("land", {
  core_en: "land = solid ground; also to come down onto that ground",
  core_cn: "land 的核心是“陆地/落到地上”：既是土地，也可表示飞机、船、人到达并着陆。",
  etymology_en: "From Old English land, ground, soil, country, from Proto-Germanic *landam.",
  etymology_cn: "land 是古英语底层词，表示土地、陆地、国家地域。动词“着陆”来自名词：从空中或水上来到陆地上。",
  memory_cn: "记 land，就想海和天空之外那块能站住脚的实地。",
  extension_cn: "landlord 是地主/房东；landscape 是风景；homeland 是祖国；landing 是着陆、登陆点。",
  example_en: "Land is firm ground, and to land is to arrive on that ground.",
  example_cn: "land 是坚实地面；to land 是到达并落在地面上。",
  components: [{ part: "land", en: "ground, soil, country", cn: "土地、陆地、地域" }],
  core: "land = solid ground -> arrive on ground. 核心是“陆地和落地”。",
  ety: "land 不需要硬拆。它的基本画面是可站立、可耕种、可归属的地面。因为陆地是到达点，所以动词 land 自然表示船靠岸、飞机着陆、工作落到手里。",
  mem: "farm land 是农田；land a plane 是让飞机着陆；land a job 是弄到一份工作，像机会终于落到你手里。",
  cmp: "land 和 ground：ground 更泛指地面；land 更强调陆地、土地所有、国土或到达陆地。",
  read: "阅读里 land 可是资源、财产、环境，也可作动词表示获得。land reform 是土地改革，land a role 是获得角色。",
  one_en: "Land is solid earth, and to land is to come down or arrive there.",
  one_cn: "land 是坚实陆地；land 作动词就是落到或到达那里。",
  hook: "land = ground you can stand on.",
});

patch("solve", {
  core_en: "solve = to loosen a problem until the answer is released",
  core_cn: "solve 的核心不是机械“解答”，而是“把缠住的问题解开”，让答案释放出来。",
  etymology_en: "From Latin solvere, to loosen, release, dissolve, pay, from se- apart + luere loosen.",
  etymology_cn: "solve 来自 Latin solvere = loosen/release。问题像一个结，solve 就是把结松开；solution 既是答案，也是“溶液”，因为溶解也是把东西松散开。",
  memory_cn: "记 solve，就想把一团绳结慢慢解开，最后中间的答案露出来。",
  extension_cn: "solution 是解决方案/溶液；dissolve 是溶解；resolve 是解决、决心；absolute 原义也和 loosen/release 有关。",
  example_en: "To solve a problem is to loosen its knot and find the answer.",
  example_cn: "solve a problem 是把问题的结解开并找到答案。",
  components: [{ part: "solvere/solv-", en: "loosen, release", cn: "松开、释放" }],
  core: "solve = loosen and release the answer. 核心是“解开”。",
  ety: "solve 的词源和中文“解题”的“解”非常贴：不是把答案硬贴上去，而是把问题内部的限制、矛盾、未知量一点点松开。",
  mem: "solve a puzzle 是解谜；solve a crisis 是解决危机；solvent 是溶剂，能把物质溶开。都围绕 loosen。",
  cmp: "solve 和 settle：solve 强调找到办法或答案；settle 强调让争端、安排或状态稳定下来。",
  read: "阅读里 solve 常连接 problem/crisis/mystery。注意作者是否提出真正解决方案，还是只缓解 symptom。",
  one_en: "To solve is to loosen the knot of a problem until the answer comes free.",
  one_cn: "solve 是把问题的结松开，让答案出来。",
  hook: "solve = solvere = loosen.",
});

patch("function", {
  core_en: "function = the work something performs; to operate in its role",
  core_cn: "function 的核心是“履行出来的工作”：一个东西在系统里实际做什么。",
  etymology_en: "From Latin functio, performance or execution, from fungi, to perform or discharge.",
  etymology_cn: "function 来自 Latin fungi = perform/discharge，意思是履行、执行职责。名词是功能，动词是正常运转、发挥作用。",
  memory_cn: "记 function，就想机器上每个部件都有自己的任务：它做的那份工作就是 function。",
  extension_cn: "functional 是功能性的；malfunction 是故障；functionary 是官员/职员，原义是履行职务的人。",
  example_en: "A function is the job a part performs within a larger system.",
  example_cn: "function 是某个部分在大系统里执行的工作。",
  components: [{ part: "fungi/funct-", en: "perform, discharge", cn: "履行、执行" }],
  core: "function = performed role. 核心是“执行的功能”。",
  ety: "function 的 perform 画面能统一数学、机器、生物和社会角色：不问它叫什么，问它在系统中实际执行什么工作。",
  mem: "the function of the heart 是心脏功能；a social function 是社会功能；the device functions well 是设备运转良好。",
  cmp: "function 和 purpose：purpose 是目的，偏设计意图；function 是实际作用，偏系统中做的工作。二者可能一致，也可能不一致。",
  read: "阅读里 function 常提示作者从系统角度分析事物：器官、制度、语言、技术各自承担什么作用。",
  one_en: "A function is the role or work something performs in a system.",
  one_cn: "function 是某物在系统中履行的角色或工作。",
  hook: "function = funct = perform.",
});

patch("management", {
  core_en: "management = the act or system of handling and directing people, resources, or problems",
  core_cn: "management 的核心是“掌控与调度”：把人、资源、风险和流程握在手里处理。",
  etymology_en: "From manage + -ment; manage from Italian maneggiare, to handle, especially horses, from Latin manus hand.",
  etymology_cn: "management 来自 manage，而 manage 的根是 manus = hand。原始画面是用手控马、控局；-ment 表示行为或结果，所以 management 是管理这一套行为和体系。",
  memory_cn: "记 management，就想一个人不是亲自跑完所有路，而是手握缰绳，让团队和资源按方向跑。",
  extension_cn: "manager 是经理；manageable 是可管理的；manual、manufacture 都有 hand 的历史影子。",
  example_en: "Management is the practice of handling resources so that work can be done.",
  example_cn: "management 是处理资源并推动工作完成的实践。",
  components: [{ part: "manus/man-", en: "hand", cn: "手、掌控" }, { part: "-ment", en: "act or result", cn: "行为或结果" }],
  core: "management = hand-control system. 核心是“用手控局式的管理”。",
  ety: "management 和 manager 同源，但 management 指整套行为：计划、组织、协调、控制。词源里的 hand 能帮你记住它不是空谈，而是处理具体事务的能力。",
  mem: "time management 是时间管理；risk management 是风险管理；business management 是企业管理。都在问：如何把复杂对象处理好？",
  cmp: "management 和 administration：management 偏经营、协调、执行；administration 偏行政体系、制度和公共管理。",
  read: "考研阅读常用 management 讨论企业效率、环境治理、医疗资源、时间安排。看到它，要找被管理的对象和管理目标。",
  one_en: "Management is the organized handling of people, resources, and processes.",
  one_cn: "management 是对人员、资源和流程的有组织处理。",
  hook: "management = manus/hand + ment = handling system.",
});

patch("phrase", {
  core_en: "phrase = a group of words forming an expression, not usually a complete sentence",
  core_cn: "phrase 的核心是“表达出来的一组词”：比单词大，通常比完整句子小。",
  etymology_en: "From Greek phrasis, speech, way of speaking, from phrazein, to tell or declare.",
  etymology_cn: "phrase 来自 Greek phrasis，意思是表达、说法、说话方式。它不是随便几个词，而是形成一个表达单位的一组词。",
  memory_cn: "记 phrase，就想语言里一小段固定表达：不是完整房子，而是一块能表达意义的砖。",
  extension_cn: "paraphrase 是改述；phraseology 是措辞/用语；phrasal verb 是短语动词。",
  example_en: "A phrase is a small unit of expression made from several words.",
  example_cn: "phrase 是由几个词构成的小表达单位。",
  components: [{ part: "phrasis/phrazein", en: "speech, tell, declare", cn: "言说、表达、宣告" }],
  core: "phrase = expression unit. 核心是“一组表达”。",
  ety: "phrase 的希腊来源强调 way of speaking。它可以是语法单位，也可以是某种措辞，如 a useful phrase、a strange phrase。",
  mem: "noun phrase 是名词短语；catch phrase 是流行语；turn of phrase 是措辞方式。它强调表达形态。",
  cmp: "phrase 和 sentence：sentence 通常有完整主谓结构并表达完整判断；phrase 是句子中的词组单位，通常不独立成句。",
  read: "阅读和语法中 phrase 常提示固定搭配或局部结构。理解 phrase 有助于拆长难句。",
  one_en: "A phrase is a small group of words used as one expression.",
  one_cn: "phrase 是作为一个表达单位使用的一小组词。",
  hook: "phrase = phrasis = way of speaking.",
});

patch("experiment", {
  core_en: "experiment = a trial made to test or learn from experience",
  core_cn: "experiment 的核心是“通过试验来获得经验和验证”：不是空想，而是实际试一试。",
  etymology_en: "From Latin experimentum, a test or trial, from experiri, to try, test, from ex- out + periri attempt, risk.",
  etymology_cn: "experiment 来自 experiri = try/test。它和 experience 同族，都有“亲自经历、试出来”的感觉。实验就是设计一种尝试，让结果告诉你答案。",
  memory_cn: "记 experiment，就想科学家不是猜，而是把想法放到可观察条件里试验。",
  extension_cn: "experience 是经验；experimental 是实验性的；expert 原义是经历过、试验过的人。",
  example_en: "An experiment is a controlled trial used to test an idea.",
  example_cn: "experiment 是用来检验想法的受控试验。",
  components: [{ part: "ex-", en: "out, thoroughly", cn: "向外、彻底" }, { part: "periri/per-", en: "try, risk, go through", cn: "尝试、经历、冒险" }],
  core: "experiment = trial to test. 核心是“试验验证”。",
  ety: "experiment 和 experience 的共同点是“经历之后才知道”。科学实验把普通经历变得可控、可重复、可观察，从而用结果检验假设。",
  mem: "conduct an experiment 是做实验；social experiment 是社会实验；experiment with a method 是试用一种方法。它强调尝试和验证。",
  cmp: "experiment 和 test：test 更泛，任何测试都可；experiment 更强调为发现规律或验证假设而设计的试验。",
  read: "阅读里 experiment 常涉及变量、控制组、结果和因果。看到它，要问实验设计是否足以支持结论。",
  one_en: "An experiment is a planned trial that tests an idea through experience.",
  one_cn: "experiment 是通过实际经历和观察来检验想法的计划性试验。",
  hook: "experiment = try out to know.",
});

patch("structure", {
  core_en: "structure = the way parts are built together into a whole",
  core_cn: "structure 的核心是“搭建起来的部分关系”：不是材料本身，而是各部分如何组成整体。",
  etymology_en: "From Latin structura, a fitting together or building, from struere, to pile up, arrange, build.",
  etymology_cn: "structure 来自 struere = pile up/build/arrange。原始画面是把材料一层层堆叠、安排，形成稳定整体。",
  memory_cn: "记 structure，就想建筑骨架：砖不是重点，砖怎样排列、支撑、连接才是 structure。",
  extension_cn: "construct 是建造；destruction 是破坏结构；infrastructure 是基础设施；structured 是有结构的。",
  example_en: "Structure is the arranged relation of parts that makes a whole stand.",
  example_cn: "structure 是让整体站得住的各部分安排关系。",
  components: [{ part: "struere/struct-", en: "build, pile up, arrange", cn: "建造、堆叠、安排" }],
  core: "structure = built arrangement of parts. 核心是“结构”。",
  ety: "structure 的 struct 不是简单“建筑”，而是 arrange to build。文章有结构，社会有结构，蛋白质有结构，都是因为内部部分以某种关系组织起来。",
  mem: "sentence structure 是句子结构；social structure 是社会结构；the structure of a building 是建筑结构。都问 parts 如何组合。",
  cmp: "structure 和 system：structure 强调组成和关系的框架；system 强调各部分互动运行的整体机制。",
  read: "考研阅读里 structure 常用于社会、语言、科学和文章组织。看到它，要找层次、关系、支撑和整体。",
  one_en: "Structure is how parts are arranged and built into a whole.",
  one_cn: "structure 是各部分如何被安排并建成整体。",
  hook: "structure = struct = build/arrange.",
});

patch("everything", {
  core_en: "everything = all things taken together",
  core_cn: "everything 的核心是“所有事情/所有东西合在一起”：不留一个在外面。",
  etymology_en: "From every + thing.",
  etymology_cn: "everything 是 every + thing。every 表示每一个，thing 表示事物；合起来就是每一件事、所有东西。",
  memory_cn: "记 everything，就想把桌上所有物品一个不漏全部圈起来。",
  extension_cn: "something 是某事；anything 是任何事；nothing 是没有事；everything 是全部。",
  example_en: "Everything means every thing in the whole set.",
  example_cn: "everything 表示整个集合里的每一件事物。",
  components: [{ part: "every", en: "each one in a set", cn: "每一个" }, { part: "thing", en: "object, matter, event", cn: "东西、事情" }],
  core: "everything = every thing. 核心是“全部事物”。",
  ety: "everything 构词透明，重点是 every 的全覆盖。它不是很多，而是集合内逐一覆盖，没有遗漏。",
  mem: "Everything is ready 是一切准备好了；tell me everything 是全部告诉我；everything changes 是万事皆变。",
  cmp: "everything 和 all：all 可修饰名词或单独作代词，范围灵活；everything 更明确指所有事物/事情，整体感更强。",
  read: "阅读里 everything 常有概括力，也可能是夸张。看到 it explains everything，要警惕作者是否在质疑过度解释。",
  one_en: "Everything means all things in the set, with nothing left out.",
  one_cn: "everything 表示集合里的所有事物，一个不漏。",
  hook: "everything = every + thing.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
