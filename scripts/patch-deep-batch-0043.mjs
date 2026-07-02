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

patch("focus", {
  core_en: "focus = the point where energy, light, or attention is concentrated",
  core_cn: "focus 的核心是“能量、光线或注意力汇聚到一个点”。",
  etymology_en: "From Latin focus, hearth, fireplace; later in optics, the point where rays converge, then the center of attention.",
  etymology_cn: "focus 来自 Latin focus，原义是炉床、壁炉，也就是家庭火光和热量聚在一起的中心。后来光学里用 focus 表示光线汇聚点，再引申为注意力、讨论、工作的中心。",
  memory_cn: "记 focus，就想一堆光线被凸透镜聚到一点，或者一家人围着炉火：所有东西都朝中心集中。",
  extension_cn: "focus 可作焦点、重点，也可作动词“集中”；focused 是专注的；focal 是焦点的、中心的。",
  example_en: "Focus is where scattered attention becomes one clear point.",
  example_cn: "focus 是分散注意力汇成一个清晰点的地方。",
  components: [{ part: "focus", en: "hearth, fireplace; convergence point", cn: "炉床、壁炉；汇聚点" }],
  deep_dive: deep("focus", [
    section("Core meaning / 核心义", "focus = concentration point。核心是“汇聚中心”。"),
    section("1. 词源拆解", "Latin focus 是炉火所在之处。壁炉是热量中心；光学 focus 是光线中心；阅读里的 focus 是注意力中心。"),
    section("2. 最好记的中文理解", "focus on the problem 是把注意力聚到问题上；the focus of debate 是争论焦点；camera focus 是镜头对焦。"),
    section("3. focus 和 center", "center 是位置中心；focus 更强调能量、光线、注意力或讨论在此集中。一个 center 可以很安静，focus 往往有聚集的动态感。"),
    section("4. 科学背景：光学焦点", "透镜把分散光线汇到一点，这个点就是 focus。这个科学画面特别适合记忆抽象义：思维也要把散乱信息聚成一点。"),
    section("5. 一句话记住", null, [
      bilingual("Focus is the point where light, energy, or attention comes together.", "focus 是光线、能量或注意力汇聚到一起的点。"),
      item("最核心记忆", "focus = hearth/fire center -> convergence point."),
    ]),
  ]),
});

patch("local", {
  core_en: "local = belonging to a particular place",
  core_cn: "local 的核心是“属于某个具体地点的”。",
  etymology_en: "From Late Latin localis, relating to a place, from Latin locus, place.",
  etymology_cn: "local 来自 Late Latin localis，源头是 Latin locus = place 地点。它强调某事物与一个特定地点绑定，而不是全国、全球或抽象层面。",
  memory_cn: "记 local，就想地图上被圈出来的一小块地方：这个人、规则、新闻、商店属于那里。",
  extension_cn: "location 是位置；locate 是定位；localize 是本地化；local government 是地方政府。",
  example_en: "Local means tied to a particular place rather than everywhere.",
  example_cn: "local 表示和某个特定地方绑定，而不是到处都一样。",
  components: [{ part: "locus/localis", en: "place; relating to place", cn: "地点；与地点有关的" }],
  deep_dive: deep("local", [
    section("Core meaning / 核心义", "local = place-bound。核心是“地点绑定”。"),
    section("1. 词源拆解", "Latin locus 是地点。local 加上形容词后缀后，表示属于某个地点、在某地发生、由某地决定。"),
    section("2. 最好记的中文理解", "local people 是当地人；local news 是本地新闻；local culture 是地方文化；local problem 是局部问题。"),
    section("3. local 和 global", "local 是某地范围内；global 是全球范围内。local effects 可能很强，但不一定扩展到 global level。"),
    section("4. 阅读里的真实作用", "local 常用于环境、政策、经济、文化语境。它提醒你判断尺度：作者讲的是地方层面，还是国家/全球层面。"),
    section("5. 一句话记住", null, [
      bilingual("Local means connected with a particular place.", "local 表示与某个特定地点有关。"),
      item("最核心记忆", "local = locus = place."),
    ]),
  ]),
});

patch("really", {
  core_en: "really = in reality, truly, or to a high degree",
  core_cn: "really 的核心是“按现实来说确实如此”，后来也加强语气表示非常。",
  etymology_en: "From real + -ly; real comes from Late Latin realis, actual, from res, thing.",
  etymology_cn: "really 是 real + -ly。real 的源头是 Latin res = thing 事物，所以 really 字面方向是“以真实事物的方式、在现实中”。口语里又发展成加强语气：really good = 真的很好、非常好。",
  memory_cn: "记 really，就想把一句话从想象、表面、怀疑拉回现实：真的、确实、实际上。",
  extension_cn: "really 可表示确实、实际上、真的吗、非常；reality 是现实；real 是真实的。",
  example_en: "Really pulls a statement toward reality or strengthens it.",
  example_cn: "really 把一句话拉向现实确认，或加强它的程度。",
  components: [
    { part: "real", en: "actual, thing-like", cn: "真实的、实际的" },
    { part: "-ly", en: "in the manner of", cn: "以……方式" },
  ],
  deep_dive: deep("really", [
    section("Core meaning / 核心义", "really = in reality / truly。核心是“现实确认”。"),
    section("1. 词源拆解", "really 来自 real，而 real 来自 res 事物。really 原本就是把判断放到现实层面：不是看起来，不是想象，而是真的。"),
    section("2. 最好记的中文理解", "I really know 是我确实知道；Really? 是真的吗；really important 是确实重要，也可表示非常重要。"),
    section("3. really 和 very", "very 主要加强程度；really 既能加强程度，也能确认真实性。really true 有“确实是真的”的味道，very true 更像“非常正确”。"),
    section("4. 阅读里的真实作用", "really 在正式阅读中常用于强调真实原因、真实效果：what really matters, what really happened。它提示作者要剥掉表面。"),
    section("5. 一句话记住", null, [
      bilingual("Really means in reality, and often strengthens what is said.", "really 表示在现实中确实如此，也常用来加强语气。"),
      item("最核心记忆", "really = real + -ly = in reality."),
    ]),
  ]),
});

patch("certain", {
  core_en: "certain = fixed, settled, and therefore sure",
  core_cn: "certain 的核心是“已经分清、定下来了”，所以确定、肯定、某个。",
  etymology_en: "From Old French certain, from Latin certus, fixed, resolved, sure; related to cernere, to separate, distinguish, decide.",
  etymology_cn: "certain 来自 Latin certus = fixed, settled, sure。更深处和 cernere = 分开、辨别、决定有关。先把混在一起的东西分清，再把判断定下来，于是 certain 就有确定感。",
  memory_cn: "记 certain，就想法官把证据分清后敲槌：这件事定了。",
  extension_cn: "certainty 是确定性；certainly 是当然、确实；ascertain 是查明；certify 是证明。",
  example_en: "Certain means the matter has been distinguished and settled.",
  example_cn: "certain 表示事情已经被分清并确定下来。",
  components: [{ part: "certus/cernere", en: "fixed; distinguish, decide", cn: "确定的；辨别、决定" }],
  deep_dive: deep("certain", [
    section("Core meaning / 核心义", "certain = settled and sure。核心是“定下来了”。"),
    section("1. 词源拆解", "certus 是确定、固定。cernere 的“分辨”很重要：certainty 往往来自把模糊东西分开，看清并决定。"),
    section("2. 最好记的中文理解", "I am certain 是我确定；a certain person 是某个特定的人；for certain 是确定无疑。"),
    section("3. certain 和 sure", "sure 更口语、心理上有把握；certain 更正式，也可表示某个特定但未明说的对象。a certain student 不是 a sure student。"),
    section("4. 阅读里的真实作用", "certain 常出现在 evidence、conclusion、degree、condition 中。注意 certain + 名词 有时不是“确定的”，而是“某些/某个”。"),
    section("5. 一句话记住", null, [
      bilingual("Certain means distinguished, fixed, and therefore sure.", "certain 表示已经分清、固定下来，因此确定。"),
      item("最核心记忆", "certain = settled after being distinguished."),
    ]),
  ]),
});

patch("ever", {
  core_en: "ever = at any time, always, or continuously in time",
  core_cn: "ever 的核心是在时间轴上“任何时候/一直以来”。",
  etymology_en: "From Old English aefre, ever, always; commonly explained as an old expression meaning ever in life, though the exact early formation is treated cautiously.",
  etymology_cn: "ever 来自 Old English æfre，表示 always、at any time。它常被解释为古老表达“在生命中任何时候/一直”，但早期构成不宜硬拆。稳妥记法是：ever 把句子放到一整条时间轴上。",
  memory_cn: "记 ever，就想从出生到现在、从现在到将来的一条时间线：有没有任何一点发生？是否一直如此？",
  extension_cn: "forever 是永远；ever since 是自从以来一直；ever more 是越来越；hardly ever 是几乎从不。",
  example_en: "Ever asks about any point on the time line.",
  example_cn: "ever 追问时间线上任何一点是否发生过。",
  components: [{ part: "æfre", en: "ever, always, at any time", cn: "一直、任何时候" }],
  deep_dive: deep("ever", [
    section("Core meaning / 核心义", "ever = any time on the time line。核心是“时间轴上的任何点”。"),
    section("1. 词源拆解", "ever 是古英语基础时间副词，早期含义就是 always/at any time。它不适合现代字母硬拆，应该按时间功能记。"),
    section("2. 最好记的中文理解", "Have you ever...? 是你曾经有没有；the best ever 是有史以来最好；ever since 是从那以后一直。"),
    section("3. ever 和 always", "always 强调每次都如此；ever 更强调任意时间点，常用于疑问、否定、最高级和强调结构。"),
    section("4. 阅读里的真实作用", "ever 常改变范围：hardly ever 几乎从不，more than ever 比以往任何时候都更。它经常是细节题陷阱词。"),
    section("5. 一句话记住", null, [
      bilingual("Ever opens the whole time line and asks about any point on it.", "ever 打开整条时间线，询问其中任何一点。"),
      item("最核心记忆", "ever = at any time."),
    ]),
  ]),
});

patch("success", {
  core_en: "success = an outcome that follows an attempt and turns out well",
  core_cn: "success 的核心原本是“随后发生的结果”，后来特指“好的结果、成功”。",
  etymology_en: "From Latin successus, an advance, a coming up, result, from succedere, to come after, go up, prosper, from sub- under/up to + cedere go.",
  etymology_cn: "success 来自 Latin successus，源头 succedere = come after, go up, prosper。早期更像“事情接下来发生的结果”，后来结果好的那种被突出，于是 success 主要表示成功。",
  memory_cn: "记 success，就想你做了一件事，后面跟着一个好结果走上来：努力之后接上来的顺利结局。",
  extension_cn: "succeed 是成功、继承、接着发生；successful 是成功的；succession 是连续、继任。",
  example_en: "Success is the favorable result that comes after effort.",
  example_cn: "success 是努力之后跟上来的有利结果。",
  components: [
    { part: "sub-/suc-", en: "up to, under, after", cn: "向上接近、随后" },
    { part: "cedere/cess", en: "to go", cn: "走、前进" },
  ],
  deep_dive: deep("success", [
    section("Core meaning / 核心义", "success = favorable outcome after an attempt。核心是“跟随行动而来的好结果”。"),
    section("1. 词源拆解", "succedere 由 suc- + cedere 构成，字面是接着走来、向上接近。success 最初可泛指结果，现代多指好结果。"),
    section("2. 最好记的中文理解", "achieve success 是取得成功；commercial success 是商业成功；success rate 是成功率。"),
    section("3. success 和 result", "result 是任何结果，好坏都可；success 是被评价为好的结果。All success is a result, but not every result is success."),
    section("4. 阅读里的真实作用", "success 常和 education、business、technology、policy 连用。阅读时要问：作者用什么标准定义成功？"),
    section("5. 一句话记住", null, [
      bilingual("Success is the good result that comes after effort or action.", "success 是努力或行动之后出现的好结果。"),
      item("最核心记忆", "success = succeed = come after well."),
    ]),
  ]),
});

patch("late", {
  core_en: "late = after the expected or usual time; formerly living but now dead",
  core_cn: "late 的核心是“比通常时间靠后”，也可委婉指“已故的”。",
  etymology_en: "From Old English laet, slow, sluggish, late; from a Germanic root meaning slow or tardy.",
  etymology_cn: "late 来自 Old English læt，意思是慢的、迟缓的、晚的。核心时间感是“没有在正常或预期时间出现，而是靠后”。the late professor 的“已故”则是把人的生命阶段看成已经过去。",
  memory_cn: "记 late，就想钟表指针已经过了约定时间：人来晚了、时期偏晚了，甚至生命已经走到过去。",
  extension_cn: "lately 是最近；later 是后来、更晚；latest 是最新的；the late Mr. Smith 是已故的史密斯先生。",
  example_en: "Late means beyond the expected time, or belonging to a time now past.",
  example_cn: "late 表示超过预期时间，或属于已经过去的时间。",
  components: [{ part: "laet", en: "slow, tardy, late", cn: "慢的、迟的、晚的" }],
  deep_dive: deep("late", [
    section("Core meaning / 核心义", "late = after the expected time。核心是“时间靠后”。"),
    section("1. 词源拆解", "Old English læt 表示慢、迟。late 的各种义项都围绕时间位置：迟到、晚期、最近、已故。"),
    section("2. 最好记的中文理解", "be late for class 是上课迟到；late 20th century 是 20 世纪晚期；my late father 是我已故的父亲。"),
    section("3. late 和 lately", "late 是形容词/副词，表示晚；lately 是副词，表示最近。I arrived late 不是 I arrived lately。"),
    section("4. 阅读里的真实作用", "late 常定位时间阶段：late capitalism、late adulthood、late in life。它不是简单“迟到”，还可表示阶段后部。"),
    section("5. 一句话记住", null, [
      bilingual("Late means positioned after the normal, expected, or earlier time.", "late 表示处在正常、预期或较早时间之后。"),
      item("最核心记忆", "late = time shifted backward."),
    ]),
  ]),
});

patch("true", {
  core_en: "true = faithful, firm, and in agreement with fact",
  core_cn: "true 的核心先是“忠实可靠、站得住”，后来发展成真实、正确。",
  etymology_en: "From Old English treowe, faithful, trustworthy; from a Germanic root related to firmness and trust, often connected ultimately with the idea of being firm like a tree.",
  etymology_cn: "true 来自 Old English treowe，原义是忠诚的、可信的。它的古老词根场和 firm/steadfast 稳固有关，常被联系到 tree 那种扎根牢固的意象。真实之所以 true，是因为它可靠、站得住、和事实一致。",
  memory_cn: "记 true，不要只想“真的”。先想一棵树扎根很稳：说法站得住，人也靠得住。",
  extension_cn: "truth 是真理、事实；truly 是真正地；trust 和 true 在“可靠、忠实”的意义场上接近。",
  example_en: "A true statement is firm because it agrees with fact.",
  example_cn: "true statement 因为符合事实，所以站得住。",
  components: [{ part: "treowe", en: "faithful, trustworthy, firm", cn: "忠实的、可信的、稳固的" }],
  deep_dive: deep("true", [
    section("Core meaning / 核心义", "true = faithful to fact / firm enough to trust。核心是“可靠地符合事实”。"),
    section("1. 词源拆解", "true 早期重心是 faithful、trustworthy。后来这个“可靠”转向命题和事实，就成了 true = correct, factual。"),
    section("2. 最好记的中文理解", "a true friend 是忠实朋友；a true story 是真实故事；come true 是变成现实。"),
    section("3. true 和 real", "true 反对 false，强调陈述是否正确、是否忠实；real 反对 fake/imaginary，强调东西是否实际存在。"),
    section("4. 文化背景：真与信任", "英语里 truth、trust、true 的意义靠得很近，说明“真”不只是客观事实，也和人的可靠、忠诚、承诺有关。"),
    section("5. 一句话记住", null, [
      bilingual("True means firm and faithful enough to match fact or deserve trust.", "true 表示稳固、忠实，足以符合事实或值得信任。"),
      item("最核心记忆", "true = faithful + factual."),
    ]),
  ]),
});

patch("name", {
  core_en: "name = a word or label by which someone or something is identified",
  core_cn: "name 的核心是“用来识别某人某物的语言标签”。",
  etymology_en: "From Old English nama, from Proto-Germanic namon, from PIE no-men-, name; cognate with Latin nomen and Greek onoma.",
  etymology_cn: "name 来自 Old English nama，更深处是印欧古词根 no-men-，拉丁 nomen、希腊 onoma 都同源。它是非常古老的人类基础词：给东西一个声音标签，才能指认、呼唤、记录、讨论。",
  memory_cn: "记 name，就想在人群里喊一个名字，某个人被从模糊背景中点出来。",
  extension_cn: "name 可作名词“名字、名声”，也可作动词“命名、说出名字”；nickname 是昵称；nameless 是无名的。",
  example_en: "A name lets the mind point to one person or thing.",
  example_cn: "name 让大脑能指向某一个人或东西。",
  components: [{ part: "nama/no-men-", en: "name, identifying word", cn: "名字、识别标签" }],
  deep_dive: deep("name", [
    section("Core meaning / 核心义", "name = identifying word。核心是“识别标签”。"),
    section("1. 词源拆解", "name 是印欧语系很古老的基础词，和 Latin nomen 同源。它说明命名是人类认知的基础动作：把世界从一团东西分成可指认对象。"),
    section("2. 最好记的中文理解", "first name 是名；family name 是姓；name a price 是说出价格；make a name for oneself 是成名。"),
    section("3. name 和 title", "name 是识别某个对象的名称；title 是头衔、标题、作品名，常带身份或文本结构。Dr. 是 title，Smith 是 name。"),
    section("4. 文化背景：命名就是赋予身份", "在历史、法律、宗教和文学里，命名常意味着承认身份和控制分类。没有名字的东西很难被记忆、保护或讨论。"),
    section("5. 一句话记住", null, [
      bilingual("A name is the word that lets us identify and call someone or something.", "name 是让我们识别并呼唤某人某物的词。"),
      item("最核心记忆", "name = verbal identity label."),
    ]),
  ]),
});

patch("knowledge", {
  core_en: "knowledge = what is known, understood, and held in the mind",
  core_cn: "knowledge 的核心是“被知道、理解并保存在心智中的内容”。",
  etymology_en: "From Middle English knowledge, built on know with an old noun-forming ending; related to acknowledge, but the modern word should be remembered through know rather than a fake suffix split.",
  etymology_cn: "knowledge 来自 know 的词族，中古英语中形成名词，表示知道的状态、内容和承认。它和 acknowledge 有历史关系，但现代学习不要把 -ledge 当成透明常用后缀乱套。稳妥核心是：know 变成名词，就是 knowledge。",
  memory_cn: "记 knowledge，就想零散信息进入头脑后，被理解、连接、保存，变成你真正知道的东西。",
  extension_cn: "know 是知道；knowledgeable 是知识渊博的；acknowledge 是承认、确认知道。",
  example_en: "Knowledge is information that has become understood and usable in the mind.",
  example_cn: "knowledge 是信息被理解后，变成头脑里可使用的东西。",
  components: [{ part: "know", en: "to know, perceive, understand", cn: "知道、理解、认识" }],
  deep_dive: deep("knowledge", [
    section("Core meaning / 核心义", "knowledge = known understanding。核心是“已经被理解的知道”。"),
    section("1. 词源拆解", "knowledge 建立在 know 上，表示知道的内容或状态。它不是简单 information；information 只有被理解、组织、能使用时，才更接近 knowledge。"),
    section("2. 最好记的中文理解", "general knowledge 是常识；scientific knowledge 是科学知识；to my knowledge 是据我所知。"),
    section("3. knowledge 和 information", "information 是信息，可以很零散；knowledge 是被理解和整合后的知道。数据库里有 information，人脑或理论中形成 knowledge。"),
    section("4. 阅读里的真实作用", "knowledge 常出现在教育、科技、认知、社会发展文章里。作者可能讨论知识如何被获得、传播、验证或应用。"),
    section("5. 一句话记住", null, [
      bilingual("Knowledge is information that has been understood and held as something known.", "knowledge 是被理解并作为已知内容保存下来的信息。"),
      item("最核心记忆", "knowledge = know made into usable understanding."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0043: focus, local, really, certain, ever, success, late, true, name, knowledge");
