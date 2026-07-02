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

patch("sound", {
  core_en: "sound = vibration heard by the ear; also, by another word, healthy and solid",
  core_cn: "sound 有两条主线：声音；另一个同形词是健全、可靠。",
  etymology_en: "Sound meaning noise comes from Latin sonus, sound. Sound meaning healthy comes from Old English gesund, whole, healthy.",
  etymology_cn: "sound 表示声音时来自 Latin sonus = sound；表示健全、可靠时来自古英语 gesund = whole/healthy。两者现代拼写相同，但词源不同，不要硬合并。",
  memory_cn: "记 sound 分两张图：耳朵听到振动；一座桥结构完整、很可靠。",
  extension_cn: "sonic、resonance 与 sonus 声音场有关；sound advice 是可靠建议；safe and sound 是安然无恙。",
  example_en: "Sound can be heard vibration or a state of being whole and reliable.",
  example_cn: "sound 可以是听到的振动，也可以是完整可靠的状态。",
  components: [{ part: "sonus", en: "sound, noise", cn: "声音" }, { part: "gesund", en: "whole, healthy", cn: "完整、健康" }],
  core: "sound = heard vibration; sound = whole/healthy。核心要分源。",
  ety: "声音义来自拉丁 sonus；可靠健康义来自古英语 gesund。safe and sound 的 sound 不是声音，而是完好。",
  mem: "hear a sound 是听到声音；sound argument 是可靠论证；sound health 是健康状况良好。",
  cmp: "sound 和 noise：sound 是声音总称；noise 常是噪声。sound 和 reliable 接近时是“可靠的”。",
  read: "阅读中 sound evidence/advice/method 常是可靠，不是声音。",
  one_en: "Sound is either heard vibration or wholeness you can trust.",
  one_cn: "sound 要么是可听振动，要么是值得信任的完整可靠。",
  hook: "sound has two doors: sonus and gesund.",
});

patch("love", {
  core_en: "love = deep affection, care, desire, or devoted attachment",
  core_cn: "love 的核心是“深切的喜爱、关怀和依恋”。",
  etymology_en: "From Old English lufu, love, affection, friendliness, from a Germanic root.",
  etymology_cn: "love 来自 Old English lufu，是古老基础情感词。它不适合硬拆；核心是人与人、人与事物之间强烈的亲近、珍视和投入。",
  memory_cn: "记 love，就想一个人把心长期放在某人某物那里：关心、想靠近、愿意付出。",
  extension_cn: "lovely 是可爱的；beloved 是被爱的；lover 是爱人或爱好者。",
  example_en: "Love is affection strong enough to value and care deeply.",
  example_cn: "love 是强到让人珍视并深切关怀的情感。",
  components: [{ part: "lufu", en: "love, affection", cn: "爱、喜爱、情感依恋" }],
  core: "love = deep attachment。核心是“深度情感连接”。",
  ety: "love 是基础词，跨越亲情、爱情、爱好和价值承诺。不要把它缩成单一中文“爱”。",
  mem: "love parents 是爱父母；love music 是热爱音乐；fall in love 是坠入爱河。",
  cmp: "love 和 like：like 是喜欢；love 更深、更持久、更有投入。",
  read: "love 在文学和社会议题中常涉及关系、价值和身份，不一定只是浪漫爱情。",
  one_en: "Love is deep attachment that values, cares, and desires closeness.",
  one_cn: "love 是珍视、关怀并渴望亲近的深层依恋。",
  hook: "love = heart placed deeply.",
});

patch("account", {
  core_en: "account = a counting, explanation, record, or responsibility report",
  core_cn: "account 的核心是“算清楚并说明清楚”。",
  etymology_en: "From Old French aconter, to count, reckon, tell, from Latin computare, to calculate.",
  etymology_cn: "account 来自 count/compute 的词族，核心是计算、核算、讲清。账户是钱的计算记录；叙述是对事情的说明；account for 是解释原因，把账算明白。",
  memory_cn: "记 account，就想一本账本：数字要算清，事情也要说清。",
  extension_cn: "accountant 是会计；accountable 是负责的；take into account 是考虑进去。",
  example_en: "An account counts or explains what happened and what is owed.",
  example_cn: "account 计算或说明发生了什么、欠了什么。",
  components: [{ part: "count/compute", en: "to count, calculate, reckon", cn: "计算、核算" }],
  core: "account = count + explain。核心是“核算说明”。",
  ety: "account 把 count 扩展成账务和叙述。算钱是 accounting，讲事件也是 giving an account。",
  mem: "bank account 是银行账户；account of events 是事件叙述；account for differences 是解释差异。",
  cmp: "account 和 report：report 是报告；account 更强调叙述责任、解释或账目。",
  read: "account for 在阅读中高频，通常等于 explain，是解释原因而不是账户。",
  one_en: "Account means to reckon, record, or explain something clearly.",
  one_cn: "account 表示把事情计算、记录或解释清楚。",
  hook: "account = a count that explains.",
});

patch("return", {
  core_en: "return = to turn back to a previous place, state, owner, or direction",
  core_cn: "return 的核心是“转回去”。",
  etymology_en: "From Old French retourner, from re- back + tourner, to turn.",
  etymology_cn: "return 来自 re- + turn。re- 是 back 回，turn 是转。回家、归还、回报、收益，都可以理解成某物转回原处或转回给某人。",
  memory_cn: "记 return，就想箭头转弯回到出发点。",
  extension_cn: "return ticket 是返程票；return on investment 是投资回报；in return 是作为回报。",
  example_en: "Return means to turn back or send something back.",
  example_cn: "return 表示转回去或把某物送回去。",
  components: [{ part: "re-", en: "back", cn: "回" }, { part: "turn", en: "turn", cn: "转" }],
  core: "return = turn back。核心是“回转”。",
  ety: "这个词非常透明：re + turn。把这个画面放到物、钱、情感、数据上，就是各种 return。",
  mem: "return home 是回家；return a book 是还书；return a favor 是回报人情。",
  cmp: "return 和 go back：go back 更口语地回去；return 更正式，也可指归还和回报。",
  read: "return 在经济中常是回报率，在叙事中是返回，在制度中可能是归还。",
  one_en: "Return means to turn back to where something came from or belongs.",
  one_cn: "return 表示转回某物来的地方或归属处。",
  hook: "return = re + turn.",
});

patch("affect", {
  core_en: "affect = to act upon something and change it",
  core_cn: "affect 的核心是“作用到某物上，使它发生变化”。",
  etymology_en: "From Latin afficere, to do to, act on, influence, from ad- to + facere do, make.",
  etymology_cn: "affect 来自 Latin afficere：ad- = to 朝向，facere = do/make 做。字面是“对某物做点什么”，所以它会影响状态、情绪、结果。",
  memory_cn: "记 affect，就想一只手伸向系统，施加动作，系统因此变了。",
  extension_cn: "effect 是结果；affection 是情感；effective 是有效的，来自同一 facere 做/造成意义场。",
  example_en: "To affect is to act on something so that it changes.",
  example_cn: "affect 是作用于某物并使其改变。",
  components: [{ part: "ad-/af-", en: "to, toward", cn: "朝向" }, { part: "facere/fect", en: "to do, make", cn: "做、造成" }],
  core: "affect = act upon。核心是“作用于”。",
  ety: "facere 是做，af- 是朝向。affect 不是结果本身，而是造成变化的作用过程。",
  mem: "affect health 是影响健康；affect mood 是影响情绪；be affected by 是受……影响。",
  cmp: "affect 和 effect：affect 多作动词“影响”；effect 多作名词“效果、结果”。",
  read: "affect 是因果词。看到它要找影响源、影响对象和变化方向。",
  one_en: "Affect means to act on something and produce change.",
  one_cn: "affect 表示作用于某物并产生变化。",
  hook: "affect = ad + facere = do to.",
});

patch("translate", {
  core_en: "translate = to carry meaning across languages, forms, or contexts",
  core_cn: "translate 的核心是“把意义跨界搬过去”。",
  etymology_en: "From Latin translatus, carried across, past participle of transferre, from trans- across + ferre carry.",
  etymology_cn: "translate 来自 Latin translatus = carried across。trans- 是跨过，ferre 是携带。翻译是把意义从一种语言搬到另一种语言；转化是把思想搬到实践或另一种形式。",
  memory_cn: "记 translate，就想把一箱意义从一岸搬到另一岸。",
  extension_cn: "translation 是翻译；translator 是译者；transfer、transport 同有跨越搬运感。",
  example_en: "To translate is to carry meaning across a boundary.",
  example_cn: "translate 是把意义搬过边界。",
  components: [{ part: "trans-", en: "across", cn: "跨过" }, { part: "ferre/lat", en: "to carry", cn: "携带、搬运" }],
  core: "translate = carry across。核心是“跨界搬运”。",
  ety: "trans + lat/ferre 的结构很清楚。边界可以是语言，也可以是文化、媒介、理论和实践。",
  mem: "translate Chinese into English 是汉译英；translate theory into practice 是把理论转化为实践。",
  cmp: "translate 和 explain：translate 是跨语言/形式搬运意义；explain 是把意义展开讲清楚。",
  read: "translate 在阅读里可指翻译，也常指转化应用，如 research translates into policy。",
  one_en: "Translate means to carry meaning from one side, language, or form to another.",
  one_cn: "translate 表示把意义从一边、一种语言或形式搬到另一边。",
  hook: "translate = trans + lat = carry across.",
});

patch("sure", {
  core_en: "sure = secure, firm, and free from doubt",
  core_cn: "sure 的核心是“稳固安全，因此没有疑问”。",
  etymology_en: "From Old French seur, from Latin securus, free from care, safe, secure.",
  etymology_cn: "sure 来自 Latin securus，se- 表 free from，cura 是 care/anxiety 担忧。原义是没有担忧、安全稳固；心理上就发展成确定、有把握。",
  memory_cn: "记 sure，就想脚下地面很稳，所以你心里不慌。",
  extension_cn: "secure 是安全的；ensure 是确保；surely 是确实地。",
  example_en: "Sure means firm enough that doubt or anxiety is removed.",
  example_cn: "sure 表示稳到足以去掉疑问或担忧。",
  components: [{ part: "securus", en: "safe, free from care", cn: "安全、无忧" }],
  core: "sure = secure certainty。核心是“稳而确定”。",
  ety: "securus 的无忧感很重要：当事实或计划足够稳，你就 sure。",
  mem: "I am sure 是我确定；make sure 是确保；sure sign 是明确迹象。",
  cmp: "sure 和 certain：sure 更口语，强调心理有把握；certain 更正式，强调事实或判断已确定。",
  read: "sure 常出现在态度和保证中。make sure 后面通常是要确保的条件。",
  one_en: "Sure means secure enough to remove doubt.",
  one_cn: "sure 表示稳固到可以消除疑问。",
  hook: "sure = secure = free from worry.",
});

patch("describe", {
  core_en: "describe = to write or tell the shape and features of something",
  core_cn: "describe 的核心是“把某物的样子用语言画出来”。",
  etymology_en: "From Latin describere, to write down, copy, sketch, from de- down + scribere write.",
  etymology_cn: "describe 来自 Latin describere：de- = down，scribere = write 写。原始画面是写下来、描摹下来。描述就是用语言把特征勾勒出来。",
  memory_cn: "记 describe，就想用文字当铅笔，把一个东西的轮廓和特点画出来。",
  extension_cn: "description 是描述；scribe/script 都和 scribere 写有关；descriptive 是描述性的。",
  example_en: "To describe is to write or say what something is like.",
  example_cn: "describe 是写出或说出某物是什么样。",
  components: [{ part: "de-", en: "down", cn: "向下、写下" }, { part: "scribere/script", en: "to write", cn: "写" }],
  core: "describe = write down features。核心是“写出特征”。",
  ety: "scribere 是写。describe 从写下轮廓发展为口头或书面描写事物特征。",
  mem: "describe a scene 是描述场景；describe someone as brave 是把某人描述为勇敢。",
  cmp: "describe 和 explain：describe 说是什么样；explain 说为什么、怎么回事。",
  read: "describe 常用于题干：作者描述了什么现象？要找特征而不是原因。",
  one_en: "Describe means to put the features of something into words.",
  one_cn: "describe 表示把某物特征放进语言里。",
  hook: "describe = de + scribere = write down.",
});

patch("purpose", {
  core_en: "purpose = the aim or intention placed forward before action",
  core_cn: "purpose 的核心是“放在行动前方的目标和意图”。",
  etymology_en: "From Old French porpos/propos, intention, plan, from proposer, to put forward, from pro- forward + poser place.",
  etymology_cn: "purpose 来自 propose 的词族，核心是 pro- = forward 向前，pose/place = 放置。目的就是你在行动前方放好的目标。",
  memory_cn: "记 purpose，就想在路的前方插一面旗：你走路是朝它去的。",
  extension_cn: "propose 是提出；proposal 是提议；purposeful 是有目的的。",
  example_en: "Purpose is the intention set before an action.",
  example_cn: "purpose 是行动之前设定的意图。",
  components: [{ part: "pro-", en: "forward", cn: "向前" }, { part: "pose", en: "place, put", cn: "放置" }],
  core: "purpose = forward-placed aim。核心是“前置目标”。",
  ety: "purpose 的 pose 画面很适合记：把目标放在前方，行动才有方向。",
  mem: "main purpose 是主要目的；on purpose 是故意地；serve a purpose 是有作用。",
  cmp: "purpose 和 goal：goal 更像终点；purpose 更强调意图和意义。",
  read: "purpose 是阅读题高频：author's purpose 要找作者写这段的意图。",
  one_en: "Purpose is the aim or meaning placed before action.",
  one_cn: "purpose 是行动之前放好的目标或意义。",
  hook: "purpose = put forward an aim.",
});

patch("full", {
  core_en: "full = filled up, complete, or containing as much as possible",
  core_cn: "full 的核心是“装满、完整、达到容量”。",
  etymology_en: "From Old English full, full, complete, from a Germanic root meaning full.",
  etymology_cn: "full 来自 Old English full，是基础词，表示满、完整。它可以指杯子满，也可以指计划完整、人生充实、注意力全给。",
  memory_cn: "记 full，就想容器被装到边缘，再也没有空缺。",
  extension_cn: "fill 是填满；fulfill 是实现、满足；fullness 是充满。",
  example_en: "Full means no empty space or missing part remains.",
  example_cn: "full 表示没有空处或缺失部分留下。",
  components: [{ part: "full", en: "filled, complete", cn: "满的、完整的" }],
  core: "full = filled/complete。核心是“满”。",
  ety: "full 是古老基础词，不用硬拆。动作 fill 就是让某物变 full。",
  mem: "full cup 是满杯；full explanation 是完整解释；full of energy 是精力充沛。",
  cmp: "full 和 complete：full 强调容量被填满；complete 强调部分齐全、过程完成。",
  read: "full 可指数量满、程度强、信息完整。full account 是完整说明，不是满账户。",
  one_en: "Full means filled up or complete, with no empty space left.",
  one_cn: "full 表示被填满或完整，没有空缺。",
  hook: "full = no gap left.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0055: sound, love, account, return, affect, translate, sure, describe, purpose, full");
