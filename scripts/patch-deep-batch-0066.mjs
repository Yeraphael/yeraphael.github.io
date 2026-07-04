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
const sources = (word) =>
  section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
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
    deep_dive: {
      sections: [
        section("Core meaning / 核心义", c.core),
        section("1. 词源拆解", c.ety),
        section("2. 最好记的中文理解", c.mem),
        section("3. 词义辨析", c.cmp),
        section("4. 阅读里的真实作用", c.read),
        section("5. 一句话记住", null, [
          bilingual(c.one_en, c.one_cn),
          item("最核心记忆", c.hook),
        ]),
        sources(word),
      ],
    },
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: {
      status: "verified",
      sources: [`https://www.etymonline.com/word/${encodeURIComponent(word)}`, `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`],
    },
  };
}

patch("event", {
  core_en: "event = something that comes out or happens as a result in time",
  core_cn: "event 的核心不是单纯“事情”，而是“发生出来、显现出来的一件事”，尤其是有结果、有节点感的事情。",
  etymology_en: "From Latin eventus, occurrence or result, from evenire, to come out or happen, from e- out + venire come.",
  etymology_cn: "event 来自 Latin evenire：e-/ex- = out，venire = come。原始画面是某件事“走出来、发生出来”，所以 event 既能指事件，也能指事情发展的结果。",
  memory_cn: "记 event，要想“事情从时间线里冒出来”：原本只是背景，某个节点突然发生，就成了一个 event。",
  extension_cn: "同根词 convene 是 come together 召集；intervene 是 come between 介入；venture/venue 也和 come 这条拉丁线有关。",
  example_en: "An event is something that comes out as a noticeable happening.",
  example_cn: "event 是从时间或形势中发生出来、值得注意的一件事。",
  components: [{ part: "e-/ex-", en: "out", cn: "向外、出来" }, { part: "venire/vent", en: "to come", cn: "来、到来" }],
  core: "event = something that comes out and happens. 核心是“发生出来的节点”。",
  ety: "event 的拉丁底层是 e- + venire。venire 是“来”，e- 是“向外”。所以 event 不是杂乱的 thing，而是某个结果从背景中“出来了”：事故发生、会议举行、历史节点出现。",
  mem: "a political event 是政治事件；in any event 是不管事情怎么发展；current events 是正在发生的时事。你要把 event 记成“时间线上冒出来的事”。",
  cmp: "event 和 incident：event 更中性，可以大可以小，常有计划性或历史意义；incident 更像插曲、事故、小事件，常带突发或麻烦色彩。",
  read: "考研阅读里 event 常指社会、历史、科学或个人经历中的关键节点。看到 events，要问：作者把哪些发生的事当作因果链里的节点？",
  one_en: "An event is a happening that comes out on the timeline and becomes noticeable.",
  one_cn: "event 是从时间线里发生出来、变得可被注意的一件事。",
  hook: "event = e + venire = come out -> happen.",
});

patch("either", {
  core_en: "either = one or the other of two; also used to link two alternatives",
  core_cn: "either 的核心是“两者中的任意一边”：左边也行，右边也行，但范围通常是两个。",
  etymology_en: "From Old English aegther, contracted from a gehwaether, each of two, related to aye/ever and whether.",
  etymology_cn: "either 来自古英语表示“两者各自、两者之一”的结构。它不是拉丁词根词，最好按功能记：面对两个选择，either 指其中任一边。",
  memory_cn: "记 either，就想岔路口左右两条路：either road = 两条路里任一条；either A or B = 要么 A，要么 B。",
  extension_cn: "neither 是 not either，表示“两者都不”；whether 保留了“两者选择”的老感觉。",
  example_en: "Either points to one side or the other when there are two choices.",
  example_cn: "either 在两个选择中指向任意一边。",
  components: [{ part: "Old English aegther", en: "each of two, either", cn: "两者各自、两者之一" }],
  core: "either = one of two. 核心是“两边中的任意一边”。",
  ety: "either 是古英语底层功能词，来源和“两者各自/两者之一”的表达有关。它的重点不在词根拆分，而在二选一逻辑：两个选项都摆在你面前，你可以指这一边，也可以指那一边。",
  mem: "either hand 是任一只手；on either side 是在两边；either you leave or I do 是要么你走，要么我走。不要只背“两者之一”，要记住它天然带“二选一/两边”的结构。",
  cmp: "either 和 any：either 通常限于两个；any 可用于三个或更多，也可表示任意数量中的一个。either side 是两边任一边，any side 就不像自然的二元结构。",
  read: "阅读里 either...or... 常建立并列选择或排他选择。看到它，要马上找 A 和 B 两个分支，判断作者是在说两种可能都可行，还是必须二选一。",
  one_en: "Either means one side or the other when two choices are in view.",
  one_cn: "either 表示在两个选择里取这一边或那一边。",
  hook: "either = one of two sides.",
});

patch("step", {
  core_en: "step = one movement of the foot; by extension, one stage in a process",
  core_cn: "step 的核心是“一脚迈出去的一步”，引申为过程中的一个阶段、一个步骤。",
  etymology_en: "From Old English steppan, to step or tread, from a Germanic base meaning to step.",
  etymology_cn: "step 来自古英语 steppan，表示迈步、踩踏。身体动作的一步，后来自然变成抽象流程里的一步。",
  memory_cn: "记 step，就想脚落在地上的那一下：一步一步走路，也一步一步解题、执行计划。",
  extension_cn: "step by step 是一步一步；footstep 是脚步声/足迹；stepfather 里的 step- 是另一个来源，表示姻亲关系，不要混淆。",
  example_en: "A step is one foot movement, or one stage in doing something.",
  example_cn: "step 是脚的一步，也可以是做事流程中的一步。",
  components: [{ part: "steppan", en: "to step, tread", cn: "迈步、踩踏" }],
  core: "step = one foot movement -> one stage. 核心是“一步”。",
  ety: "step 是日耳曼底层词，最初就是身体动作：脚抬起、向前、落下。抽象意义很直观：复杂任务不能一下完成，就像走路一样，被分成一个个 step。",
  mem: "take a step 是迈一步；the first step 是第一步；step in 是介入；step down 是下台。所有这些都保留“位置改变一步”的画面。",
  cmp: "step 和 stage：step 强调操作顺序中的一小步，常和 instructions、process 连用；stage 强调发展阶段，范围更大，更像一段时期。",
  read: "阅读中的 step 常用于方法、政策、实验流程。看到 step，要注意它是具体行动，还是论证里推动结果的阶段。",
  one_en: "A step is one movement forward, with the foot or in a process.",
  one_cn: "step 是身体或流程向前推进的一步。",
  hook: "step = foot movement -> process stage.",
});

patch("habit", {
  core_en: "habit = a way of acting that one has and keeps through repetition",
  core_cn: "habit 的核心是“反复拥有并穿在身上的行为模式”：做久了，就像随身带着一样。",
  etymology_en: "From Latin habitus, condition, appearance, dress, from habere, to have or hold.",
  etymology_cn: "habit 来自 Latin habere = have/hold，habitus 指拥有的状态、外表、服装。习惯就是一个人长期“拥有”的行为状态，像穿在身上的模式。",
  memory_cn: "记 habit，不要只想“习惯”，要想“你每天重复到像穿衣服一样带着的行为”。",
  extension_cn: "inhabit 是住在里面；habitat 是栖息地；habitual 是习惯性的；这些都和 have/hold 的持续状态有关。",
  example_en: "A habit is a repeated behavior that a person comes to have as part of daily life.",
  example_cn: "habit 是一个人反复做、最后成为日常一部分的行为。",
  components: [{ part: "habere/habit", en: "to have, hold; condition", cn: "拥有、保持；状态" }],
  core: "habit = a behavior you have and keep. 核心是“持续拥有的行为模式”。",
  ety: "habit 的词源很适合记忆：habere 是 have。习惯不是一次行为，而是你长期拥有、维持的状态。它甚至和衣着、外观有关，所以可以把 habit 想成“穿在身上的行为外衣”。",
  mem: "good habit 是好习惯；eating habits 是饮食习惯；out of habit 是出于习惯。它强调重复造成的稳定模式，而不是临时选择。",
  cmp: "habit 和 custom：habit 偏个人反复行为；custom 偏群体、社会、文化传统。一个人早起是 habit，一个国家的节日礼俗是 custom。",
  read: "考研阅读常用 habit 讨论消费、学习、健康、媒介使用。注意作者是在说个人自动行为，还是社会长期模式。",
  one_en: "A habit is a repeated behavior you have so long that it becomes part of you.",
  one_cn: "habit 是你反复拥有到几乎成为自身一部分的行为模式。",
  hook: "habit = have/hold a repeated pattern.",
});

patch("responsibility", {
  core_en: "responsibility = the duty to answer for something or take care of it",
  core_cn: "responsibility 的核心是“需要回应、需要承担”：事情落到你身上，你要负责回答、处理、后果也与你有关。",
  etymology_en: "From responsible + -ity; responsible from Latin respondere, to answer, from re- back + spondere pledge.",
  etymology_cn: "responsibility 来自 responsible，而 responsible 的深层是 respondere = answer back。更深一层 spondere 有承诺、保证的意思。所以责任就是：被问到时你要回应，被托付时你要承担。",
  memory_cn: "记 responsibility，就想有人问：这件事谁来负责？你必须 answer back，不能沉默逃开。",
  extension_cn: "respond 是回应；response 是回答；sponsor 和 spouse 也与承诺/担保的拉丁线有关。",
  example_en: "Responsibility is the duty to answer for a task, person, or result.",
  example_cn: "responsibility 是对任务、人或结果作出回应并承担的义务。",
  components: [{ part: "re-", en: "back", cn: "回、向后" }, { part: "spondere/respond", en: "pledge, answer", cn: "承诺、回应" }, { part: "-ity", en: "state or quality", cn: "状态、性质" }],
  core: "responsibility = duty to answer for. 核心是“负责回应并承担”。",
  ety: "responsibility 不是抽象地背“责任”就完了。respond 的底层是“回答回来”，spondere 又带承诺感。一个人 responsible，是因为事情与他绑定，别人追问结果时，他要给出回应并承担后果。",
  mem: "take responsibility 是承担责任；social responsibility 是社会责任；responsibility for children 是对孩子负有照料义务。核心都是“这件事问到你头上”。",
  cmp: "responsibility 和 duty：duty 更像职位、道德或法律规定的义务；responsibility 更强调对结果负责、能被追问、需要承担后果。",
  read: "阅读里 responsibility 常出现在公司、政府、家庭、个人道德语境。看到它，要问：谁被要求 answer for what？",
  one_en: "Responsibility is the state of having to answer for and take care of something.",
  one_cn: "responsibility 是必须为某事回应、照管并承担后果的状态。",
  hook: "responsibility = response + duty = answer for it.",
});

patch("similar", {
  core_en: "similar = like in form, quality, or nature, but not exactly the same",
  core_cn: "similar 的核心是“像”：形态、性质或特征接近，但不是完全相同。",
  etymology_en: "From French similaire and Latin similis, like, resembling.",
  etymology_cn: "similar 来自 Latin similis = like/resembling。它强调相似关系：两个东西之间有共同特征，所以看起来、用起来或性质上接近。",
  memory_cn: "记 similar，就想两张照片很像：一眼能看出同类或接近，但细看不是同一张。",
  extension_cn: "simile 是明喻；simulate 是模拟；same 和 assimilate 也在“相同/相似”意义场里。",
  example_en: "Similar things share features without being identical.",
  example_cn: "similar 的事物共享特征，但并非完全一样。",
  components: [{ part: "similis/simil-", en: "like, resembling", cn: "像、相似" }],
  core: "similar = like but not identical. 核心是“相像但不等同”。",
  ety: "similar 的拉丁根 similis 非常直接，就是 like。它适合和 same 区分：same 是同一个或完全一样；similar 是有相似点，但仍然可以有差异。",
  mem: "similar results 是相似结果；similar to 是和……相似；a similar problem 是类似问题。它常帮助作者把一个新对象和已知对象连接起来。",
  cmp: "similar 和 same：same 强调一致或同一；similar 强调相似。similarity 是共同点，identity 才是同一性。",
  read: "考研阅读里 similar 常用于类比、比较和归纳。看到 similar，要找作者认为哪些特征相同，哪些差异仍然存在。",
  one_en: "Similar means like enough to compare, but not exactly the same.",
  one_cn: "similar 是相像到可以比较，但并不完全相同。",
  hook: "similar = similis = like.",
});

patch("necessary", {
  core_en: "necessary = needed because one cannot avoid it or do without it",
  core_cn: "necessary 的核心是“避不开、少不了”：不是可有可无，而是条件逼到那里必须要有。",
  etymology_en: "From Latin necessarius, unavoidable or indispensable, from necesse, unavoidable, perhaps from ne- not + cedere yield/withdraw.",
  etymology_cn: "necessary 来自 Latin necesse，表示不可避免、必需。常见解释把它和 ne- = not、cedere = yield/withdraw 联系起来：不能退让、不能避开，所以就成了“必要”。",
  memory_cn: "记 necessary，就想门口被堵住，没有绕路：这一步不能不做，这个条件不能没有。",
  extension_cn: "necessity 是必要性/必需品；necessarily 是必然地；unnecessary 是不必要的。",
  example_en: "Something necessary cannot be left out if the goal is to be reached.",
  example_cn: "necessary 的东西若被省掉，目标就无法达成。",
  components: [{ part: "ne-", en: "not", cn: "不" }, { part: "cedere/cess", en: "yield, go, withdraw", cn: "退让、离开" }],
  core: "necessary = cannot be avoided or omitted. 核心是“不能缺、不能避”。",
  ety: "necessary 的重点是 constraint：外部条件把你推到一个必须点。词源中的“不可避免”比中文“必要”更有力量：不是我喜欢，而是条件不允许我省略。",
  mem: "necessary condition 是必要条件；if necessary 是如有必要；necessary steps 是必须采取的步骤。把它记成“少了不行”。",
  cmp: "necessary 和 important：important 是重要，可能值得重视；necessary 是必要，少了就不成立。重要的东西未必必要，必要的东西未必显眼。",
  read: "逻辑题和阅读中 necessary 常与 condition、require、must 相关。它提示“无此不可”，要和 sufficient condition 区分。",
  one_en: "Necessary means required because it cannot be avoided or left out.",
  one_cn: "necessary 表示因为无法避免或省略，所以必须需要。",
  hook: "necessary = no retreat -> must have.",
});

patch("chance", {
  core_en: "chance = what falls out unpredictably; opportunity or possibility arising from uncertainty",
  core_cn: "chance 的核心是“不确定中落出来的可能”：可以是偶然，也可以是机会。",
  etymology_en: "From Old French cheance, accident or fortune, from Vulgar Latin cadentia, a falling, from Latin cadere, to fall.",
  etymology_cn: "chance 来自 cadere = fall。原始画面像骰子落下：结果还没定，落成什么就是偶然；有利的落点就成了机会。",
  memory_cn: "记 chance，就想骰子从手里落下。落点不可控，所以是偶然；如果落得好，就是机会。",
  extension_cn: "accident、case、cadence、decay 都和 cadere/fall 这条线有关；by chance 是偶然地；take a chance 是冒险试一试。",
  example_en: "Chance is possibility created by something not fully controlled.",
  example_cn: "chance 是由无法完全控制的事情带来的可能性。",
  components: [{ part: "cadere/cad-", en: "to fall", cn: "落下、掉落" }],
  core: "chance = a falling-out of possibility. 核心是“偶然落出的可能”。",
  ety: "chance 的 fall 画面非常关键：古人用物体落下、骰子落下理解不可预测结果。于是 chance 一边是 accident/fortune 的偶然，一边是 opportunity 的机会。",
  mem: "by chance 是碰巧；a good chance 是很大可能/好机会；take a chance 是冒险抓机会。不要只记“机会”，它底层还有“偶然、不确定”。",
  cmp: "chance 和 opportunity：opportunity 更偏有利时机；chance 范围更宽，可指机会、可能性、偶然性，语气更不确定。",
  read: "阅读里 chance 常用于概率、风险、社会机会和偶然事件。判断它是“机会”还是“可能性/偶然”，要看搭配：chance of, by chance, give someone a chance。",
  one_en: "Chance is the uncertain fall of events that may become possibility or opportunity.",
  one_cn: "chance 是事件不确定地落下后形成的可能或机会。",
  hook: "chance = fall of the dice.",
});

patch("foreign", {
  core_en: "foreign = outside one's own place, country, group, or familiar system",
  core_cn: "foreign 的核心是“在外面”：外来的、外国的、不属于本地或熟悉系统的。",
  etymology_en: "From Old French forain, outside, external, from Latin foris, outside, out of doors.",
  etymology_cn: "foreign 来自 Latin foris = outside/out of doors。它先表示“门外、外部”，再发展成外国的、外来的、陌生的。",
  memory_cn: "记 foreign，就想站在门内看门外：门外来的语言、文化、商品、制度，对你来说都是 foreign。",
  extension_cn: "forest 原本也和 outside 有关，是城镇或围栏之外的地方；forensic 的远亲语义也与公共场所/forum 有关，但不要硬混。",
  example_en: "Foreign means coming from outside the place or system one belongs to.",
  example_cn: "foreign 表示来自自己所属地点或系统之外。",
  components: [{ part: "foris/for-", en: "outside, out of doors", cn: "外面、门外" }],
  core: "foreign = from outside. 核心是“外来的”。",
  ety: "foreign 的底层不是 country，而是 outside。因为国家是一个大的 inside/outside 边界，所以门外之物就能引申为外国的；放到知识或身体语境中，也能表示陌生的、异物的。",
  mem: "foreign language 是外语；foreign policy 是外交政策；foreign body 是异物；foreign to me 是我不熟悉的。核心都是“在我的内部系统之外”。",
  cmp: "foreign 和 overseas：overseas 强调跨海、海外；foreign 强调外部来源或非本土身份，不一定真的在海那边。",
  read: "考研阅读里 foreign 常涉及国际关系、贸易、文化差异，也可抽象表示陌生。看到它，要先判断边界是什么：国家、文化、身体，还是认知系统。",
  one_en: "Foreign means outside the home boundary, whether national, cultural, physical, or mental.",
  one_cn: "foreign 表示在本土边界之外，可以是国家、文化、身体或认知上的外来。",
  hook: "foreign = foris = outside.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
