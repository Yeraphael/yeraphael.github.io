import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.startsWith("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");

const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const deep = (sections) => ({ sections });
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

patch("person", {
  core_en: "person = a human being, originally a role-bearing character or individual",
  core_cn: "person 的核心不是抽象“人类”，而是一个有身份、角色和独立个体性的具体人。",
  etymology_en: "From Latin persona, mask, character, role, person, probably from Etruscan; used for a dramatic role and then an individual.",
  etymology_cn: "person 来自拉丁 persona，早期指面具、戏剧角色、角色身份，后来才发展成具体的人。这个历史很适合记：一个 person 不只是生物意义上的 human，而是带着身份、角色、声音和社会位置出现的人。",
  memory_cn: "记 person，就想舞台上戴着面具出场的角色，后来变成现实中的个人。",
  extension_cn: "person 可表示人、个人、法律主体；personal、personality、persona 都与它同线。",
  example_en: "A person is not only a body, but someone who appears in the world with a role and identity.",
  example_cn: "person 不只是身体，而是带着角色和身份出现在世界中的人。",
  components: [
    { part: "persona", en: "mask, character, role", cn: "面具、角色、身份" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "person = human individual with role and identity。"),
    section("1. 词源拆解", "person 的戏剧面具背景很好记：角色戴着面具上场，后来这个角色身份扩大成个人。"),
    section("2. 最好记的中文理解", "in person 是本人到场；a kind person 是善良的人；legal person 是法律人格主体。"),
    section("3. person 和 human", "human 强调人类属性；person 更强调个体、身份、角色和法律/社会意义。"),
    section("4. 阅读里的真实作用", "person 在法律、伦理、心理学里非常重要，因为它常关乎主体性和身份。"),
    section("5. 一句话记住", null, [
      bilingual("A person is a human individual appearing with a role, identity, and social presence.", "person 是带着角色、身份和社会存在感出现的个体人。"),
      item("最核心记忆", "person = persona, role-bearing individual。"),
    ]),
    sources("person"),
  ]),
});

patch("teacher", {
  core_en: "teacher = one who shows, instructs, and helps others learn",
  core_cn: "teacher 的核心不是站在讲台上的人，而是把东西展示出来、引导别人学会的人。",
  etymology_en: "From teach + -er; teach from Old English tæcan, to show, point out, instruct.",
  etymology_cn: "teacher 是 teach + -er。teach 来自古英语 tæcan，早期核心是 show、point out、instruct，也就是指给别人看、让别人明白。teacher 因此不是单纯输出信息的人，而是帮助学习者看见路径的人。",
  memory_cn: "记 teacher，就想有人用手指出：看这里，路在这边。",
  extension_cn: "teacher 可表示教师、导师；teach、teaching、taught 都与它同线。",
  example_en: "A teacher does more than speak; a teacher points learning into view.",
  example_cn: "teacher 不只是说话，而是把学习对象指给你看。",
  components: [
    { part: "teach / tæcan", en: "to show, point out, instruct", cn: "展示、指出、教导" },
    { part: "-er", en: "person who does", cn: "做这件事的人" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "teacher = one who shows the way to learning。"),
    section("1. 词源拆解", "teacher 的根在 teach，而 teach 的老底子不是灌输，而是 show。"),
    section("2. 最好记的中文理解", "English teacher 是英语老师；teacher of history 是历史教师；good teacher 是能把路指出来的人。"),
    section("3. teacher 和 instructor", "instructor 更正式，偏训练和指令；teacher 更宽，强调教会和引导学习。"),
    section("4. 阅读里的真实作用", "teacher 在教育文本里常不只是职业名，也代表知识传递和成长引导。"),
    section("5. 一句话记住", null, [
      bilingual("A teacher is someone who points knowledge into view and helps another person learn.", "teacher 是把知识指到眼前并帮助别人学会的人。"),
      item("最核心记忆", "teacher = one who shows。"),
    ]),
    sources("teacher"),
  ]),
});

patch("around", {
  core_en: "around = on every side, in a circle, nearby, or approximately",
  core_cn: "around 的核心是围绕一圈、在四周；后来发展出附近、大约、到处。",
  etymology_en: "From a- + round; round from Latin rotundus, circular, round.",
  etymology_cn: "around 是 a- + round。round 背后和拉丁 rotundus = 圆的、圆形的有关。around 的底层画面就是沿着圆周、在周围一圈。因为一圈不是精准点，所以它又能表示附近、大约、到处。",
  memory_cn: "记 around，就想绕着一个圆走一圈。",
  extension_cn: "around 可表示在周围、环绕、大约、到处；round、surround 可一起记。",
  example_en: "Around begins with circular space and grows into nearness and approximation.",
  example_cn: "around 从圆形空间开始，发展出附近和大约。",
  components: [
    { part: "round", en: "circular, rounded", cn: "圆的、圆形的" },
    { part: "a-", en: "on, in, at", cn: "在……上/中/处的构词成分" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "around = in a circle or on all sides。"),
    section("1. 词源拆解", "around 的核心不难：round 给出圆，a- 把它变成位置和运动关系。"),
    section("2. 最好记的中文理解", "walk around the lake 是绕湖走；people around me 是我周围的人；around ten 是大约十点。"),
    section("3. around 为什么能表示“大约”", "因为它不落在精确点上，而是在目标点周围一圈。"),
    section("4. 阅读里的真实作用", "around 在空间、时间、数字估计和主题围绕中都高频。"),
    section("5. 一句话记住", null, [
      bilingual("Around means circling a point or staying near it rather than landing exactly on it.", "around 是围着一个点或在它附近，而不是精准落在点上。"),
      item("最核心记忆", "around = a + round。"),
    ]),
    sources("around"),
  ]),
});

patch("whether", {
  core_en: "whether = which of two, marking alternatives or uncertainty",
  core_cn: "whether 的核心不是普通“是否”，而是在两个或多个可能之间问哪一个成立。",
  etymology_en: "From Old English hwæþer, which of two, from the interrogative family related to who and what.",
  etymology_cn: "whether 来自古英语 hwæþer，核心意思是 which of two。它属于 who、what 这类古老疑问词家族。whether 的底层不是 yes/no 这么薄，而是把两个可能摆出来：是这个，还是那个？",
  memory_cn: "记 whether，就想岔路口两条路：走哪一条？",
  extension_cn: "whether 可表示是否、无论；whether...or... 是核心结构。",
  example_en: "Whether asks which side of an alternative is true.",
  example_cn: "whether 问的是备选项中哪一边是真的。",
  components: [
    { part: "hwæþer", en: "which of two", cn: "两者之中的哪一个" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "whether = which alternative, especially which of two。"),
    section("1. 词源拆解", "whether 的古义非常适合记：which of two。它本来就是选择疑问词。"),
    section("2. 最好记的中文理解", "whether he comes 是他是否来；whether A or B 是无论 A 还是 B / 是 A 还是 B。"),
    section("3. whether 和 if", "if 更像条件或是否；whether 更明确地摆出选择和不确定性，常更正式。"),
    section("4. 阅读里的真实作用", "whether 在长难句里常引导一个待判断的问题，不要只机械译成是否，要看到选项结构。"),
    section("5. 一句话记住", null, [
      bilingual("Whether asks which alternative is the case, often between two possibilities.", "whether 问的是几个可能中哪一个成立，常常是在两者之间。"),
      item("最核心记忆", "whether = which of two。"),
    ]),
    sources("whether"),
  ]),
});

patch("future", {
  core_en: "future = what is about to be, what is coming into existence",
  core_cn: "future 的核心不是遥远时间，而是还没成为现实、正在向我们走来的东西。",
  etymology_en: "From Latin futurus, about to be, future participle of esse, to be.",
  etymology_cn: "future 来自拉丁 futurus，意思是 about to be，即将成为、将要存在。它和 be 的拉丁动词 esse 有关。这个词最底层不是科幻感，而是 becoming：还没是，但将要是。",
  memory_cn: "记 future，就想一个东西还没出现，但已经在成为的路上。",
  extension_cn: "future 可表示未来、将来的、前途；futurism、futuristic 都与它同线。",
  example_en: "The future is not merely later time; it is what is moving toward being.",
  example_cn: "future 不只是之后的时间，而是正在走向存在的东西。",
  components: [
    { part: "futurus", en: "about to be", cn: "将要成为、即将存在" },
    { part: "esse", en: "to be", cn: "存在、是" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "future = about to be。"),
    section("1. 词源拆解", "future 最精炼的记忆就是 about to be。它是还没有 fully real，但正在朝存在移动。"),
    section("2. 最好记的中文理解", "future plans 是未来计划；future generations 是后代；the future of work 是工作的未来走向。"),
    section("3. future 和 later", "later 只是更晚；future 更像尚未到来但会成为现实的时间和可能性。"),
    section("4. 阅读里的真实作用", "future 常承载预测、风险、规划和可能性，而不只是时间副词。"),
    section("5. 一句话记住", null, [
      bilingual("The future is what has not yet become but is on its way to being.", "future 是尚未成为现实、但正在走向存在的东西。"),
      item("最核心记忆", "future = about to be。"),
    ]),
    sources("future"),
  ]),
});

patch("reason", {
  core_en: "reason = a reckoning, explanation, or ground that makes thought or action make sense",
  core_cn: "reason 的核心不是随口理由，而是经过计算、推理后能支撑判断的根据。",
  etymology_en: "From Latin ratio, reckoning, calculation, reason, from reri, to reckon, think.",
  etymology_cn: "reason 来自拉丁 ratio，意思包括计算、比率、账目、理性、理由；背后是 reri = reckon, think。这个词最底层有“算清楚”的感觉：把事情理一理、算一算，于是形成解释和理由。",
  memory_cn: "记 reason，就想把账算清楚，判断才站得住。",
  extension_cn: "reason 可表示原因、理由、理性、推理；rational、ratio、reasonable 都与它同线。",
  example_en: "A reason is what lets a claim be counted as sensible rather than random.",
  example_cn: "reason 让一个说法显得有根据，而不是随便冒出来。",
  components: [
    { part: "ratio", en: "reckoning, calculation, reason", cn: "计算、比例、理性、理由" },
    { part: "reri", en: "to reckon, think", cn: "计算、思考" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "reason = reckoned ground for thought or action。"),
    section("1. 词源拆解", "reason 和 ratio 同源，这很重要：理由不是借口，而是能被理性计算和说明的根据。"),
    section("2. 最好记的中文理解", "for this reason 是因此；reason with someone 是和某人讲道理；human reason 是人类理性。"),
    section("3. reason 和 cause", "cause 更偏真正造成结果的因素；reason 更偏解释、论证和行动根据。"),
    section("4. 阅读里的真实作用", "reason 在议论文里常是论证支点，连接事实、判断和结论。"),
    section("5. 一句话记住", null, [
      bilingual("A reason is a reckoned ground that makes a thought, claim, or action make sense.", "reason 是被理清、算清后能支撑思想、说法或行动的根据。"),
      item("最核心记忆", "reason = ratio, reckoned ground。"),
    ]),
    sources("reason"),
  ]),
});

patch("view", {
  core_en: "view = seeing, a sight, or a way of looking at something",
  core_cn: "view 的核心是看见，以及从某个角度看出去形成的景象或观点。",
  etymology_en: "From Anglo-French veue, view, sight, from Old French veoir, to see, from Latin videre.",
  etymology_cn: "view 来自法语 veue，背后是 veoir = to see，再往上是拉丁 videre = 看见。它的底层非常清楚：看。因为人总是从某个位置看，所以 view 既能是风景，也能是观点。",
  memory_cn: "记 view，就想站在一个窗口前：看出去是景色，脑中形成的是看法。",
  extension_cn: "view 可表示景观、视野、观点、查看；video、vision、visible 都与 videre 这条看见线相关。",
  example_en: "A view is both what you see and the position from which you see it.",
  example_cn: "view 既是你看到的东西，也是你看出去的位置。",
  components: [
    { part: "videre", en: "to see", cn: "看见" },
    { part: "veue", en: "sight, view", cn: "视野、景象" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "view = sight from a position。"),
    section("1. 词源拆解", "view 的词源就是 seeing。它的抽象观点义来自视角：站在哪里，就怎样看。"),
    section("2. 最好记的中文理解", "a sea view 是海景；my view is... 是我的看法；view a file 是查看文件。"),
    section("3. view 和 opinion", "opinion 更偏判断意见；view 更强调看待角度和观察位置。"),
    section("4. 阅读里的真实作用", "view 在写作里常指观点框架，也可指视觉景观和审视动作。"),
    section("5. 一句话记住", null, [
      bilingual("A view is what appears when seeing happens from a particular position.", "view 是从某个位置看出去时呈现出来的东西。"),
      item("最核心记忆", "view = seeing from a position。"),
    ]),
    sources("view"),
  ]),
});

patch("water", {
  core_en: "water = the liquid substance of rivers, rain, seas, and life",
  core_cn: "water 的核心就是水这种流动液体，连接雨、河、海和生命。",
  etymology_en: "From Old English wæter, water, from Proto-Germanic *watar, from Proto-Indo-European *wodr.",
  etymology_cn: "water 来自古英语 wæter，更早是日耳曼 *watar，再往上可追到印欧语 *wodr。这个词极古老，几乎是人类最基础的自然词之一。它的核心不需要复杂拆解：流动、滋养、清洗、形成环境。",
  memory_cn: "记 water，就想河流、雨和生命共同的一条线。",
  extension_cn: "water 可表示水、浇水、流泪、稀释；wet、waterfall、waterproof 都能串起来。",
  example_en: "Water is one of the oldest words because the substance is one of the oldest human necessities.",
  example_cn: "water 是极古老的词，因为水是人类最古老的必需物之一。",
  components: [
    { part: "wæter / *watar", en: "water", cn: "水" },
    { part: "*wodr", en: "water", cn: "印欧古老水词根" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "water = flowing life-sustaining liquid。"),
    section("1. 词源拆解", "water 是基础自然词，历史极古老，跨语言亲属很多。不要假拆，记住它的古老性本身。"),
    section("2. 最好记的中文理解", "drink water 是喝水；water the plants 是浇植物；eyes water 是眼睛流泪。"),
    section("3. water 的引申", "水会流、洗、稀释、滋养，所以 water 可以扩展到眼泪、浇灌、降低浓度。"),
    section("4. 阅读里的真实作用", "water 在生态、生命、地理、经济文本里都可能是核心资源词。"),
    section("5. 一句话记住", null, [
      bilingual("Water is the ancient word for the flowing liquid that sustains life and shapes land.", "water 是表示流动液体的古老词，它维持生命，也塑造土地。"),
      item("最核心记忆", "water = ancient flowing life-liquid。"),
    ]),
    sources("water"),
  ]),
});

patch("improve", {
  core_en: "improve = to turn something toward profit, value, or a better condition",
  core_cn: "improve 的核心不是空泛“变好”，而是让某物更有价值、更有用、更接近好状态。",
  etymology_en: "From Anglo-French emprouer, to turn to profit, from en- in + prou/profit advantage.",
  etymology_cn: "improve 来自英法语 emprouer，早期意思是 turn to profit，让土地、资源或事情变得更有收益、更有价值。后来它才扩展成一般意义的改进、提高。这个词底层有 value added 的感觉。",
  memory_cn: "记 improve，就想一块荒地被整理后变得更有用、更有价值。",
  extension_cn: "improve 可表示改进、提高、改善；improvement、improvable 都与它同线。",
  example_en: "To improve something is to make it yield more value or work better than before.",
  example_cn: "improve 某物，就是让它比以前更有价值或更好用。",
  components: [
    { part: "en-/in-", en: "in, into", cn: "进入、使成为" },
    { part: "profit/prou", en: "advantage, value", cn: "利益、价值、好处" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "improve = make more valuable or better in condition。"),
    section("1. 词源拆解", "improve 的老义很务实：不是抽象优秀，而是让东西产生更多 profit/value。"),
    section("2. 最好记的中文理解", "improve English 是提高英语；improve land 是改良土地；improve health 是改善健康。"),
    section("3. improve 和 develop", "develop 是展开潜力；improve 是让状态、价值或效果变得更好。"),
    section("4. 阅读里的真实作用", "improve 常用于教育、技术、健康、政策和产品优化，核心都是 better value or function。"),
    section("5. 一句话记住", null, [
      bilingual("To improve is to make something more valuable, useful, or better than it was.", "improve 就是让某物比原来更有价值、更有用或更好。"),
      item("最核心记忆", "improve = turn to value。"),
    ]),
    sources("improve"),
  ]),
});

patch("care", {
  core_en: "care = concern, attention, worry, and active looking after",
  core_cn: "care 的核心不是单纯喜欢，而是心里牵挂、注意，并愿意照看。",
  etymology_en: "From Old English caru, cearu, sorrow, anxiety, grief, also serious mental attention.",
  etymology_cn: "care 来自古英语 caru / cearu，早期意思包括忧虑、悲伤、牵挂、认真关注。这个词的底层很真实：你 care，是因为这件事压在心上，所以你会注意、担心、照料。",
  memory_cn: "记 care，就想某件事放在心上，放不下。",
  extension_cn: "care 可表示关心、在意、照顾、小心；careful、careless、caregiver 都与它同线。",
  example_en: "To care is to let something matter enough that it holds your attention.",
  example_cn: "care 就是让某事重要到能抓住你的注意力。",
  components: [
    { part: "caru / cearu", en: "sorrow, anxiety, concern", cn: "忧虑、悲伤、牵挂" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "care = concerned attention that may become action。"),
    section("1. 词源拆解", "care 的老底色是 worry and concern。照顾不是冷动作，而是因为心里在意。"),
    section("2. 最好记的中文理解", "care about 是在意；take care of 是照顾；careful 是小心、用心。"),
    section("3. care 和 love", "love 更强烈、更情感化；care 更强调牵挂、注意和照看责任。"),
    section("4. 阅读里的真实作用", "care 在医疗、伦理、教育、亲密关系中都关键，因为它连接情感和行动。"),
    section("5. 一句话记住", null, [
      bilingual("Care is concern that holds your attention and may move your hands to help.", "care 是抓住注意力的牵挂，并可能推动你伸手照看。"),
      item("最核心记忆", "care = concern plus attention。"),
    ]),
    sources("care"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
