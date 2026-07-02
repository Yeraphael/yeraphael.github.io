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
const deep = (sections) => ({ sections });
const sources = (word) =>
  section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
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

patch("black", {
  core_en: "black = the dark color of soot, coal, burning, or absence of light",
  core_cn: "black 的核心是“黑”：像煤烟、炭、烧焦后的暗色，也可表示无光、沉重或负面。",
  etymology_en: "From Old English blaec, dark or black, reconstructed from Proto-Germanic *blakaz, burned, from a root connected with burning or shining.",
  etymology_cn: "black 来自古英语 blaec，表示黑暗、煤炭般的颜色。词源上常追到日耳曼语的 burned 线，也就是被烧过后的黑。它和 bleach/blank 那条 pale 线容易混，记忆时要把 black 稳定放在 soot/coal/burned dark 这一边。",
  memory_cn: "记 black，就想木头烧完后留下的黑炭和烟灰。",
  extension_cn: "black 可表示黑色、黑暗、阴沉、非法或严重；black market 是黑市，blackout 是停电或遮蔽。",
  example_en: "Black smoke makes the old burned-color image easy to remember.",
  example_cn: "black smoke 很适合帮你记住“烧后变黑”的画面。",
  components: [{ part: "blaec / *blakaz", en: "black, dark, burned", cn: "黑的、暗的、烧过的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "black = dark like soot, coal, or something burned。"),
    section("1. 词源拆解", "black 是古英语底层颜色词。最适合记的不是字母拆分，而是 burned -> dark：东西被烧过，表面发黑，留下煤烟和炭色。"),
    section("2. 最好记的中文理解", "black hair 是黑发；black coffee 是不加奶的咖啡；black market 是不在公开合法系统里的市场。"),
    section("3. black 和 dark", "dark 强调光少或不明亮；black 是具体颜色，也更容易发展出象征意义，比如非法、阴沉、严重。"),
    section("4. 阅读里的真实作用", "black 在阅读中不一定只是颜色，要看搭配：black economy、black humor、black box 都带不同抽象义。"),
    section("5. 一句话记住", null, [
      bilingual("Black is the soot-and-coal color, rooted in the image of something burned dark.", "black 是煤烟和炭的颜色，记成被烧后变暗。"),
      item("最核心记忆", "black = burned dark。"),
    ]),
    sources("black"),
  ]),
});

patch("traffic", {
  core_en: "traffic = movement and exchange along routes, first trade, later people and vehicles on roads",
  core_cn: "traffic 的核心是“路线上来来往往的流动”：先是贸易往来，后来是人、车、货的交通流。",
  etymology_en: "From French trafic and Italian traffico, trade or commerce; ultimate origin uncertain. The vehicle-flow sense is later.",
  etymology_cn: "traffic 早期不是先指堵车，而是贸易、商业往来。它经法语、意大利语进入英语，终极来源并不完全确定。因为贸易要沿路线运输货物和人员，traffic 后来很自然扩展成道路上的车辆和人流。",
  memory_cn: "记 traffic，就想货物、商人、车辆都在同一条路线上来回流动。",
  extension_cn: "traffic 可表示交通、车流、人流、货运量、网络流量，也可表示非法交易，如 drug trafficking。",
  example_en: "Modern road traffic grows from the older idea of goods and people moving for trade.",
  example_cn: "现代道路 traffic 可以从早期贸易运输的流动画面理解。",
  components: [{ part: "trafic / traffico", en: "trade, commerce, traffic", cn: "贸易、商业往来、交通流" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "traffic = movement or exchange along a route。"),
    section("1. 词源拆解", "traffic 的来源不适合硬拆词根。稳妥记法是 trade/commerce -> transport flow：货物交易需要运输，运输路线上的来往逐渐变成交通流。"),
    section("2. 最好记的中文理解", "heavy traffic 是交通繁忙；air traffic 是空中交通；internet traffic 是网络流量；drug traffic 是毒品交易。"),
    section("3. traffic 和 transport", "transport 强调运输动作或系统；traffic 强调在路线里实际来往的流量，有时也指交易活动。"),
    section("4. 阅读里的真实作用", "traffic 常和 congestion、volume、flow、network、illegal trade 搭配。它的中心不是车本身，而是流动量。"),
    section("5. 一句话记住", null, [
      bilingual("Traffic is the flow of people, vehicles, goods, or data along routes of exchange.", "traffic 是人、车、货或数据沿交换路线形成的流。"),
      item("最核心记忆", "traffic = trade flow -> road flow。"),
    ]),
    sources("traffic"),
  ]),
});

patch("walk", {
  core_en: "walk = to move on foot, from an older image of moving around, rolling, or roaming",
  core_cn: "walk 的核心是“步行移动”：现代是用脚走，古老底层有移动、转动、四处走动的画面。",
  etymology_en: "From Middle English walken, merging Old English wealcan, to toss, roll, move round, and wealcian, to roll up or curl.",
  etymology_cn: "walk 的现代义是步行，但词源上和古英语 wealcan、wealcian 有关，原来有滚动、转动、移动、四处走的感觉。后来意义稳定成用脚沿路线移动。",
  memory_cn: "记 walk，就想身体不是静止，而是一步一步在路上移动。",
  extension_cn: "walk 可作动词和名词，表示走路、散步、行走距离，也可比喻陪伴某人经历某过程。",
  example_en: "To walk is to move through space step by step rather than by vehicle.",
  example_cn: "walk 是一步一步穿过空间，而不是坐车移动。",
  components: [{ part: "wealcan / wealcian", en: "move round, roll, roam", cn: "移动、滚动、四处走动" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "walk = move on foot, step by step。"),
    section("1. 词源拆解", "walk 的老画面不是简单 foot，而是 movement around。这个来源能帮你理解 walk 既可以是动作，也可以是一段路程或散步活动。"),
    section("2. 最好记的中文理解", "walk to school 是走路上学；take a walk 是散步；walk through a plan 是一步步讲解计划。"),
    section("3. walk 和 go", "go 只说移动或去；walk 明确说用脚走，速度通常比 run 慢，也更有过程感。"),
    section("4. 阅读里的真实作用", "walk 常用于日常移动，也常被抽象化：walk someone through something 是带某人一步步理解。"),
    section("5. 一句话记住", null, [
      bilingual("Walk means to move through a path on foot, one step after another.", "walk 是用脚沿路径一步一步移动。"),
      item("最核心记忆", "walk = step-by-step movement。"),
    ]),
    sources("walk"),
  ]),
});

patch("determine", {
  core_en: "determine = to set a boundary, settle an outcome, or decide what something will be",
  core_cn: "determine 的核心是“把边界定下来”：限定、判定、决定，让结果不再悬着。",
  etymology_en: "From Old French determiner and Latin determinare, to enclose, bound, set limits; de- off + terminare mark the boundary.",
  etymology_cn: "determine 来自拉丁 determinare：de- 有划开、分出的感觉，terminare 来自 terminus，表示边界、终点。决定一件事，就是把模糊范围画上边界，让结果定住。",
  memory_cn: "记 determine，就想在地图上画一条边界线：到这里为止，答案定了。",
  extension_cn: "determine 可表示决定、查明、测定、影响；determination 既是决定，也可表示决心。",
  example_en: "Evidence determines the conclusion by setting limits on what can be true.",
  example_cn: "证据 determine 结论，是因为它限制了哪些说法可能成立。",
  components: [
    { part: "de-", en: "off, down, completely", cn: "分出、向下、彻底" },
    { part: "terminus", en: "end, boundary", cn: "终点、边界" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "determine = set the boundary so the result is fixed。"),
    section("1. 词源拆解", "determine 的 terminus 很关键：边界、终点。原本模糊的事情被边界框住，就可以确定、判定或决定。"),
    section("2. 最好记的中文理解", "determine the cause 是查明原因；determine the result 是决定结果；be determined to do 是决心去做。"),
    section("3. determine 和 decide", "decide 是切掉其他选择；determine 是把边界和结果定下来，更常用于证据、因素、条件对结果的决定作用。"),
    section("4. 阅读里的真实作用", "determine 常是因果动词：factors determine outcomes，data determine policy。它让你找“谁定了谁”。"),
    section("5. 一句话记住", null, [
      bilingual("To determine is to fix a result by setting limits, boundaries, or deciding evidence.", "determine 是通过边界、限制或证据把结果固定下来。"),
      item("最核心记忆", "determine = de + terminus, set the boundary。"),
    ]),
    sources("determine"),
  ]),
});

patch("gain", {
  core_en: "gain = to get, win, earn, or increase something, often through effort or movement",
  core_cn: "gain 的核心是“得到并增加”：通过努力、竞争、交换或过程获得更多。",
  etymology_en: "From Old French gaaignier/gagner, to earn, gain, win, trade, also cultivate land; ultimately from a Germanic hunting or foraging line.",
  etymology_cn: "gain 来自古法语 gagner/gaaignier，意思是赚得、赢得、获得，也可和耕作、经营有关。更深处可能连到日耳曼语的狩猎、觅食、追求一类画面，所以 gain 很适合记成“通过行动把东西弄到手”。",
  memory_cn: "记 gain，就想出去追、找、干活，最后手里多了一份收获。",
  extension_cn: "gain 可表示获得、增加、收益、好处；gain weight 是增重，gain experience 是获得经验。",
  example_en: "You gain knowledge by working through problems, not by merely wanting it.",
  example_cn: "gain knowledge 是通过解决问题获得知识，不只是想要。",
  components: [{ part: "gagner / gaaignier", en: "earn, win, gain", cn: "赚得、赢得、获得" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "gain = acquire more, often through effort, pursuit, or exchange。"),
    section("1. 词源拆解", "gain 的 Old French 线很实用：earn/win/get。它不是静态拥有，而是经过行动后增加到手里。"),
    section("2. 最好记的中文理解", "gain money 是赚钱；gain support 是获得支持；gain weight 是体重增加；gain access 是获得进入权。"),
    section("3. gain 和 get", "get 很宽泛，拿到就行；gain 更强调有过程、有增加、有收益，常带努力或变化结果。"),
    section("4. 阅读里的真实作用", "gain 常出现在增长、学习、经济和政治支持里。它后面的宾语通常就是增加出来的东西。"),
    section("5. 一句话记住", null, [
      bilingual("Gain means to acquire or increase something through effort, movement, or exchange.", "gain 是通过努力、行动或交换获得并增加某物。"),
      item("最核心记忆", "gain = win/earn/get more。"),
    ]),
    sources("gain"),
  ]),
});

patch("speech", {
  core_en: "speech = the act, power, or product of speaking, from sounds shaped into language",
  core_cn: "speech 的核心是“说出来的语言”：说话能力、言语行为，也可以是一篇正式演讲。",
  etymology_en: "From Old English spaec or spraec, act of speaking, language, discourse; from the same Germanic line as speak.",
  etymology_cn: "speech 来自古英语 spaec/spraec，和 speak 同源。它早期就可表示说话行为、发声能力、语言、叙述和正式话语。现代 speech 的演讲义，是从“说出来的一段话”发展出来的。",
  memory_cn: "记 speech，就想 speak 这个动作留下来的那段话。",
  extension_cn: "speech 可表示说话、言语、演讲、讲话稿、语言能力；free speech 是言论自由。",
  example_en: "A speech is spoken language shaped for listeners.",
  example_cn: "speech 是为听众组织出来的口头语言。",
  components: [
    { part: "speak", en: "utter words", cn: "说出话语" },
    { part: "-ch / noun form", en: "result or act", cn: "行为或结果名词" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "speech = speaking as ability, act, language, or formal address。"),
    section("1. 词源拆解", "speech 和 speak 是同族词。先有发声说话的动作，再有说话能力、说出的语言，最后有正式演讲。"),
    section("2. 最好记的中文理解", "make a speech 是发表演讲；speech sounds 是语音；freedom of speech 是言论自由。"),
    section("3. speech 和 language", "language 是语言系统；speech 更强调实际说出来的声音、话语或演讲行为。"),
    section("4. 阅读里的真实作用", "speech 在政治、教育、语言学文本里很常见。它可能是演讲，也可能是言语能力或言论权利。"),
    section("5. 一句话记住", null, [
      bilingual("Speech is language made audible by the act or power of speaking.", "speech 是通过说话行为或能力变成声音的语言。"),
      item("最核心记忆", "speech = speak made into words。"),
    ]),
    sources("speech"),
  ]),
});

patch("award", {
  core_en: "award = a decision or prize given after careful judgment or recognition",
  core_cn: "award 的核心是“看过、判过之后给出”：裁定、授予、奖励都带评判和认可。",
  etymology_en: "From Anglo-French awarder, from Old North French eswarder, decide or judge after careful observation; es- out + warder watch.",
  etymology_cn: "award 来自古北法语 eswarder，意思是经过观察后决定、判断、发表意见。warder 和 watch/guard 的“看守、留意”有关。所以 award 的底层不是随手给奖，而是看过之后作出裁定或给予认可。",
  memory_cn: "记 award，就想评委先 watch，再 decide，最后把奖给出去。",
  extension_cn: "award 可作动词和名词，表示授予、判给、奖项；reward 更偏回报补偿，award 更偏正式评定后授予。",
  example_en: "An award is given after someone's work has been noticed and judged.",
  example_cn: "award 是某人的成果被看见并评判后授予的东西。",
  components: [
    { part: "es-", en: "out", cn: "向外、作出" },
    { part: "warder", en: "watch, guard, heed", cn: "看守、留意、观察" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "award = decide or give after careful observation。"),
    section("1. 词源拆解", "award 的 ward 线很有用：先看、留意、评判，再作出决定。奖项只是这个“判给”动作在荣誉场景里的结果。"),
    section("2. 最好记的中文理解", "award a prize 是颁奖；award damages 是判给赔偿；win an award 是获奖。"),
    section("3. award 和 reward", "award 更正式，强调评审、裁定、授予；reward 更强调因为行为得到回报、报酬或奖赏。"),
    section("4. 阅读里的真实作用", "award 在法律、教育、艺术、商业文本里都可能出现。遇到 award 要看是 prize 还是 legal decision。"),
    section("5. 一句话记住", null, [
      bilingual("An award is what is decided or given after someone's case or work is watched and judged.", "award 是某个情况或作品被观察评判后决定或授予的东西。"),
      item("最核心记忆", "award = watch -> judge -> give。"),
    ]),
    sources("award"),
  ]),
});

patch("prepare", {
  core_en: "prepare = to make ready beforehand for a future action, need, or situation",
  core_cn: "prepare 的核心是“提前弄好”：在事情发生之前把人、物、材料或心理状态准备到位。",
  etymology_en: "From Old French preparer and Latin praeparare; prae- before + parare make ready, arrange, provide.",
  etymology_cn: "prepare 来自拉丁 praeparare：prae- = before，parare = make ready、准备、安排、提供。词源画面很清楚，就是未来还没来，先把需要的东西摆好、备好。",
  memory_cn: "记 prepare，就想考试前把书、笔、心态都提前放到位。",
  extension_cn: "prepare 可表示准备、预备、调制、使心理上有准备；preparation 是准备或制剂。",
  example_en: "To prepare is to make something ready before the moment of use.",
  example_cn: "prepare 是在使用时刻到来前把东西弄好。",
  components: [
    { part: "pre- / prae-", en: "before", cn: "在前、提前" },
    { part: "parare", en: "make ready, arrange, provide", cn: "准备、安排、提供" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "prepare = make ready before it is needed。"),
    section("1. 词源拆解", "prepare 的 pre- 很透明，但 parare 更重要：make ready。合起来就是 beforehand + ready，把未来需要的条件提前做出来。"),
    section("2. 最好记的中文理解", "prepare for an exam 是备考；prepare a meal 是备餐；prepare someone for bad news 是让某人心理上有准备。"),
    section("3. prepare 和 arrange", "arrange 强调排列、安排；prepare 强调为了未来用途而让事物进入可用状态。"),
    section("4. 阅读里的真实作用", "prepare 常和 future action 相关。看到 prepare，要找它服务的后续事件：for what? to do what?"),
    section("5. 一句话记住", null, [
      bilingual("Prepare means to make people, things, or minds ready before the need arrives.", "prepare 是在需要到来前，让人、物或心理状态准备好。"),
      item("最核心记忆", "prepare = pre + parare, ready before。"),
    ]),
    sources("prepare"),
  ]),
});

patch("except", {
  core_en: "except = to take something out of a set, leaving it excluded from the general statement",
  core_cn: "except 的核心是“从集合里拿出去”：除了某项之外，其余都在规则里。",
  etymology_en: "From Old French excepter and Latin exceptus/excipere, take out, withdraw; ex- out + capere take.",
  etymology_cn: "except 来自拉丁 excipere：ex- = out，capere = take。字面就是把某个东西拿出来。作为介词或连词时，它表示这项被拿出一般规则之外。",
  memory_cn: "记 except，就想从一堆东西里把一个拿出去：它不算在里面。",
  extension_cn: "except 可作动词、介词、连词；exception 是例外，except for 常用于整体评价后排除小部分。",
  example_en: "Everyone except Tom means Tom is taken out of the group everyone.",
  example_cn: "Everyone except Tom 就是把 Tom 从 everyone 这个集合里拿出去。",
  components: [
    { part: "ex-", en: "out", cn: "向外、拿出" },
    { part: "capere", en: "to take", cn: "拿、抓取" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "except = take out from the general set。"),
    section("1. 词源拆解", "except 的 cept 和 accept、receive、capture 那类 take 线相关。ex- + capere 的画面就是 take out：把某项拿出去。"),
    section("2. 最好记的中文理解", "except Sunday 是周日除外；except for one detail 是除了一个细节；make an exception 是开例外。"),
    section("3. except 和 besides", "except 是排除：不包括它；besides 常是添加：除此之外还有。两者方向相反，考研阅读里很容易影响逻辑。"),
    section("4. 阅读里的真实作用", "except 常用于限定范围。看到 except，要立刻把后面的对象从前面的总体判断里拿出去。"),
    section("5. 一句话记住", null, [
      bilingual("Except means one item is taken out of the general rule or group.", "except 表示某一项被从一般规则或群体中拿出去。"),
      item("最核心记忆", "except = ex + capere, take out。"),
    ]),
    sources("except"),
  ]),
});

patch("publish", {
  core_en: "publish = to make information, writing, or a work public and available to people",
  core_cn: "publish 的核心是“让公众看见”：公布消息，或把作品出版发行给公众。",
  etymology_en: "From Old French publier and Latin publicare, make public, from publicus, of the people or state.",
  etymology_cn: "publish 来自拉丁 publicare，意思是使公开、归于公众，背后是 publicus，属于人民、国家或公众的。出版书只是其中一种：把原本私下的文本拿到公共空间里。",
  memory_cn: "记 publish，就想把藏在抽屉里的稿子放到公众面前。",
  extension_cn: "publish 可表示出版、发表、公布；publisher 是出版者，publication 是出版物或发表。",
  example_en: "To publish a study is to make it available for public reading and judgment.",
  example_cn: "publish a study 是把研究公开给公众阅读和评判。",
  components: [
    { part: "publicus", en: "of the people, public", cn: "公众的、人民的" },
    { part: "-ish", en: "verb-forming ending in English", cn: "英语动词化后缀" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "publish = make public or issue to the public。"),
    section("1. 词源拆解", "publish 的 public 线很透明：从 private 走到 public。写作、消息、法律、研究一旦 publish，就进入公众可见、可传播、可评价的空间。"),
    section("2. 最好记的中文理解", "publish a book 是出版书；publish results 是公布结果；publish an article 是发表文章。"),
    section("3. publish 和 announce", "announce 偏宣布消息；publish 更强调把文本、作品、结果正式公开或发行。"),
    section("4. 阅读里的真实作用", "publish 在学术和媒体文本里很高频。它通常提示信息从私人或机构内部进入公共传播渠道。"),
    section("5. 一句话记住", null, [
      bilingual("To publish is to move words, results, or works into public view.", "publish 是把文字、结果或作品移到公众视野里。"),
      item("最核心记忆", "publish = make public。"),
    ]),
    sources("publish"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
