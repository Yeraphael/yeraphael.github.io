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

patch("approach", {
  core_en: "approach = to come near; also a way of moving toward a problem",
  core_cn: "approach 的核心是“向某物靠近”，方法就是靠近问题的路径。",
  etymology_en: "From Old French aprochier, from Late Latin appropiare, draw near, from ad- to + prope near.",
  etymology_cn: "approach 来自 ad- + prope。prope 是 near 附近，ad- 表朝向。接近一个地方是 approach，处理问题的方法也是你接近问题的路线。",
  memory_cn: "记 approach，就想你一步步走近目标；方法则是你选择从哪条路走近。",
  extension_cn: "approximate 也和 prope 近有关；approachable 是可接近的。",
  example_en: "An approach is a way of coming near a place, person, or problem.",
  example_cn: "approach 是靠近地点、人或问题的一种方式。",
  components: [{ part: "ad-/ap-", en: "to", cn: "朝向" }, { part: "prope", en: "near", cn: "近" }],
  core: "approach = come near。核心是“靠近”。",
  ety: "ad + prope 的靠近画面统一动词和名词：接近目标，或用某种路径接近问题。",
  mem: "approach the door 是走近门；new approach 是新方法；approach a problem 是处理问题。",
  cmp: "approach 和 method：method 是方法体系；approach 更强调切入角度和靠近路径。",
  read: "approach 在阅读里常指研究方法、政策路径或态度方式。",
  one_en: "Approach means to move near, physically or intellectually.",
  one_cn: "approach 表示在身体或思维上向某物靠近。",
  hook: "approach = ad + prope = toward near.",
});

patch("correct", {
  core_en: "correct = set straight, or true according to the standard",
  core_cn: "correct 的核心是“拉直、纠正到标准线上”。",
  etymology_en: "From Latin corrigere, to make straight, correct, from com- together + regere guide, make straight.",
  etymology_cn: "correct 来自 Latin corrigere，意思是使变直、纠正。regere 有引导、拉直、治理之意。正确就是和标准线对齐；纠正就是把歪的拉回来。",
  memory_cn: "记 correct，就想老师用红笔把歪掉的答案拉回标准线。",
  extension_cn: "correction 是纠正；right/regulate/rule 都在 regere 的直线和规则意义场中。",
  example_en: "To correct is to bring something back to the right line.",
  example_cn: "correct 是把某物带回正确的线。",
  components: [{ part: "com-/cor-", en: "together, intensive", cn: "共同、加强" }, { part: "regere/rect", en: "to guide, make straight", cn: "引导、使变直" }],
  core: "correct = make straight/right。核心是“校正”。",
  ety: "rect 的直解释正确：错误是歪的，correct 是拉直。",
  mem: "correct answer 是正确答案；correct a mistake 是改正错误；politically correct 是政治正确。",
  cmp: "correct 和 accurate：correct 强调符合标准或无错；accurate 强调精确无偏差。",
  read: "correct 可作形容词也可作动词，常与标准、错误、答案相关。",
  one_en: "Correct means straightened to the right standard.",
  one_cn: "correct 表示被校正到正确标准上。",
  hook: "correct = rect = straight.",
});

patch("special", {
  core_en: "special = set apart as a particular kind or case",
  core_cn: "special 的核心是“从一般中分出来的特别一类”。",
  etymology_en: "From Latin specialis, individual, particular, from species, kind, appearance.",
  etymology_cn: "special 来自 species = kind/appearance 种类、样貌。special 是某一类、某一个体被特别区分出来，不和一般混在一起。",
  memory_cn: "记 special，就想一堆普通卡片里有一张被单独圈出。",
  extension_cn: "species 是物种；specific 是具体的；especially 是尤其。",
  example_en: "Special means particular enough to be set apart.",
  example_cn: "special 表示特别到需要单独分出来。",
  components: [{ part: "species/specialis", en: "kind, particular form", cn: "种类、特殊形式" }],
  core: "special = set-apart kind。核心是“特别分出”。",
  ety: "species 的种类感说明 special：它不是泛泛普通，而是以某种特征被识别出来。",
  mem: "special case 是特殊情况；special attention 是特别关注；special offer 是特价优惠。",
  cmp: "special 和 specific：special 强调特别；specific 强调具体明确。",
  read: "special 常标记例外或重点，注意作者是否把它和 general 对比。",
  one_en: "Special means particular and set apart from the general group.",
  one_cn: "special 表示具体特别，并从一般群体中分出来。",
  hook: "special = species-kind set apart.",
});

patch("hope", {
  core_en: "hope = desire for a good future that still seems possible",
  core_cn: "hope 的核心是“相信好结果仍有可能的愿望”。",
  etymology_en: "From Old English hopa, hope, expectation of something desired.",
  etymology_cn: "hope 来自古英语基础情感词，表示对所渴望之事的期待。hope 不是确定，也不是空想，而是在不确定中仍看见可能的好结果。",
  memory_cn: "记 hope，就想黑暗里还有一盏小灯：不保证成功，但还值得向前。",
  extension_cn: "hopeful 是有希望的；hopeless 是无望的；hopefully 是有希望地/希望如此。",
  example_en: "Hope is desire held toward a possible good outcome.",
  example_cn: "hope 是朝向可能好结果的愿望。",
  components: [{ part: "hopa", en: "hope, expectation", cn: "希望、期待" }],
  core: "hope = desired possibility。核心是“愿望中的可能”。",
  ety: "hope 是基础词，可靠记忆应抓心理结构：want + possible future。",
  mem: "hope for peace 是希望和平；in the hope that 是怀着……希望；lose hope 是失去希望。",
  cmp: "hope 和 wish：hope 通常认为结果仍可能；wish 可用于不太可能或反事实愿望。",
  read: "hope 常在社会议题和个人叙事中表示未来可能性与态度。",
  one_en: "Hope is wanting a good result while believing it may still happen.",
  one_cn: "hope 是想要好结果，并相信它仍可能发生。",
  hook: "hope = possible good future.",
});

patch("someone", {
  core_en: "someone = some person whose exact identity is not specified",
  core_cn: "someone 的核心是“某个未具体说明的人”。",
  etymology_en: "From some + one.",
  etymology_cn: "someone 是 some + one 的透明组合。some 表不确定的一部分，one 表一个人或单位，所以 someone 就是“某一个人”。",
  memory_cn: "记 someone，就想人群中有一个人被模糊圈出，但还不知道是谁。",
  extension_cn: "somebody 同义更口语；anyone 是任何人；no one 是无人。",
  example_en: "Someone means one unspecified person.",
  example_cn: "someone 表示某个未指明的人。",
  components: [{ part: "some", en: "an unspecified one", cn: "某个、不确定的" }, { part: "one", en: "one person/unit", cn: "一个人/单位" }],
  core: "someone = some one person。核心是“某人”。",
  ety: "这个词不用复杂词源：some + one。它的重点是存在一个人，但身份未确定。",
  mem: "someone is calling 是有人在打电话；someone else 是别人；help someone 是帮助某人。",
  cmp: "someone 和 anyone：someone 暗示有某个人；anyone 强调任意一个人。",
  read: "someone 常用于泛指个体，避免具体身份。",
  one_en: "Someone means one person, but not a specified one.",
  one_cn: "someone 表示一个人，但不是具体指明的那个人。",
  hook: "someone = some + one.",
});

patch("speaker", {
  core_en: "speaker = one who speaks, or a device that sends out sound",
  core_cn: "speaker 的核心是“发出话语或声音者”。",
  etymology_en: "From speak + -er; speak comes from Old English specan/sprecan, to speak.",
  etymology_cn: "speaker 来自 speak + -er。人 speaker 是说话者；扬声器 speaker 是替声音“说出来”的装置，把电信号变成可听声音。",
  memory_cn: "记 speaker，就想声音从某个源头被说出来：可能是人，也可能是设备。",
  extension_cn: "speech 是讲话；spokesperson 是发言人；loudspeaker 是扬声器。",
  example_en: "A speaker is a source that produces speech or sound.",
  example_cn: "speaker 是产生话语或声音的来源。",
  components: [{ part: "speak", en: "to speak", cn: "说话" }, { part: "-er", en: "person or thing that does", cn: "执行者或器具" }],
  core: "speaker = one/thing that speaks。核心是“发声者”。",
  ety: "-er 可指人也可指工具，所以 speaker 既能是演讲者，也能是扬声器。",
  mem: "native speaker 是母语者；guest speaker 是嘉宾演讲者；Bluetooth speaker 是蓝牙音箱。",
  cmp: "speaker 和 lecturer：speaker 泛指发言者；lecturer 是讲课/讲座者。",
  read: "speaker 在文学题里可指诗歌说话者，不一定是作者本人。",
  one_en: "A speaker is a person or device that sends speech or sound outward.",
  one_cn: "speaker 是向外发出话语或声音的人或设备。",
  hook: "speaker = speak + er.",
});

patch("intelligence", {
  core_en: "intelligence = the ability to understand, choose, learn, and gather information",
  core_cn: "intelligence 的核心是“在信息中理解、选择和判断的能力”。",
  etymology_en: "From Latin intelligentia, understanding, from intelligere, to understand, from inter- between + legere choose, gather, read.",
  etymology_cn: "intelligence 来自 Latin intelligere：inter- = between 在……之间，legere = choose/gather/read 选择、收集、读。智力就是能在信息之间辨别、选择、理解。",
  memory_cn: "记 intelligence，就想大脑在许多线索之间挑出关键关系。",
  extension_cn: "intelligent 是聪明的；intellect 是理智；intelligence 也可指情报。",
  example_en: "Intelligence is the power to read between things and choose meaning.",
  example_cn: "intelligence 是在事物之间读出关系并选择意义的能力。",
  components: [{ part: "inter-", en: "between", cn: "在……之间" }, { part: "legere/lect", en: "choose, gather, read", cn: "选择、收集、读" }],
  core: "intelligence = choosing/reading between。核心是“辨读选择”。",
  ety: "inter + legere 的结构特别好：聪明不是装很多信息，而是在信息之间看出关系。",
  mem: "artificial intelligence 是人工智能；intelligence test 是智力测试；military intelligence 是军事情报。",
  cmp: "intelligence 和 knowledge：knowledge 是已知内容；intelligence 是处理、理解和判断的能力。",
  read: "intelligence 可指智力，也可指情报。看是否和 agency/military/data 连用。",
  one_en: "Intelligence is the ability to gather, read, and choose meaning among things.",
  one_cn: "intelligence 是在事物之间收集、辨读并选择意义的能力。",
  hook: "intelligence = inter + legere = choose between.",
});

patch("picture", {
  core_en: "picture = an image made by painting, drawing, or mental representation",
  core_cn: "picture 的核心是“被画出或想象出的图像”。",
  etymology_en: "From Latin pictura, painting, from pingere, to paint.",
  etymology_cn: "picture 来自 Latin pictura = painting 绘画，源头 pingere = paint 画。后来 picture 不只实物图片，也可指脑中的画面、整体情况。",
  memory_cn: "记 picture，就想画笔把场景固定成一幅图。",
  extension_cn: "pictorial 是图画的；depict 是描绘；picturesque 是如画的。",
  example_en: "A picture is a visual representation, on a surface or in the mind.",
  example_cn: "picture 是表面上或头脑中的视觉呈现。",
  components: [{ part: "pingere/pict", en: "to paint", cn: "绘画、描绘" }],
  core: "picture = painted image。核心是“图像”。",
  ety: "pict 的 paint 解释 picture 和 depict：用图像把事物呈现出来。",
  mem: "take a picture 是拍照；big picture 是全局；picture the scene 是想象场景。",
  cmp: "picture 和 image：image 更广，可数字、心理、形象；picture 更日常，常指照片或图画。",
  read: "big picture 表示整体局面，不是大照片。",
  one_en: "A picture is a painted, drawn, photographed, or imagined image.",
  one_cn: "picture 是画出、拍出或想象出的图像。",
  hook: "picture = pictura = painting.",
});

patch("survey", {
  core_en: "survey = to look over from above or examine broadly; also a questionnaire study",
  core_cn: "survey 的核心是“从上方/整体看过去”。",
  etymology_en: "From Anglo-French surveier, to oversee, from sur- over + veier, to see, from Latin videre.",
  etymology_cn: "survey 来自 sur- = over 在上方，vey/voir/videre = see 看。原义是俯瞰、监督、测量土地；调查问卷则是从整体上查看人群意见。",
  memory_cn: "记 survey，就想站在高处俯视整片土地，再一块块测量。",
  extension_cn: "surveillance 是监视；overview 是概览；visual/vision 同看有关。",
  example_en: "To survey is to look over a whole area or group systematically.",
  example_cn: "survey 是系统地查看整个区域或群体。",
  components: [{ part: "sur-", en: "over", cn: "在上方、整体覆盖" }, { part: "videre/vey", en: "to see", cn: "看" }],
  core: "survey = see over。核心是“俯看/总览”。",
  ety: "sur + view 的结构很清楚：不是盯一点，而是看全局。",
  mem: "conduct a survey 是开展调查；land survey 是土地测量；survey the scene 是观察现场。",
  cmp: "survey 和 investigate：survey 偏广泛查看和收集概况；investigate 偏深入调查原因和细节。",
  read: "survey 常是研究方法，注意样本、问题设计和结果代表性。",
  one_en: "Survey means to look over a whole field, area, or population.",
  one_cn: "survey 表示总览一整片领域、区域或人群。",
  hook: "survey = sur + see = see over.",
});

patch("everyone", {
  core_en: "everyone = every person in a group",
  core_cn: "everyone 的核心是“每一个人都包括”。",
  etymology_en: "From every + one.",
  etymology_cn: "everyone 是 every + one 的透明组合。every 强调逐一覆盖，one 是每个个体，所以 everyone 是群体中每一个人，无一遗漏。",
  memory_cn: "记 everyone，就想点名册上每一个名字都被点到。",
  extension_cn: "everybody 同义偏口语；everyone's 是每个人的；every one 分开写时更强调每一个单项。",
  example_en: "Everyone means each person without exception.",
  example_cn: "everyone 表示每个人都包括，没有例外。",
  components: [{ part: "every", en: "each, all individually", cn: "每一个" }, { part: "one", en: "one person", cn: "一个人" }],
  core: "everyone = every one person。核心是“人人”。",
  ety: "这个词无需深拆：every + one。重点是 all 和 each 的结合，既全体又逐个。",
  mem: "everyone knows 是人人都知道；for everyone 是给每个人；almost everyone 是几乎每个人。",
  cmp: "everyone 和 all：all 可指人或物整体；everyone 只指每个人。",
  read: "everyone 是强范围词，almost everyone 不能等于 everyone。",
  one_en: "Everyone means every single person in the group.",
  one_cn: "everyone 表示群体中的每一个人。",
  hook: "everyone = every + one.",
});

patch("apply", {
  core_en: "apply = to put something to use, attach it to a case, or ask formally",
  core_cn: "apply 的核心是“把某物贴上去/用到某处”。",
  etymology_en: "From Latin applicare, to attach to, join, from ad- to + plicare fold.",
  etymology_cn: "apply 来自 Latin applicare：ad- 朝向，plicare = fold 折叠。原始画面是把东西折贴到另一个东西上。应用规则是把规则贴到案例上；申请是把自己正式递到机会面前。",
  memory_cn: "记 apply，就想贴膏药：把一个东西贴到具体位置，让它发挥作用。",
  extension_cn: "application 是应用、申请；applicable 是适用的；ply/complicate 与 plicare 折叠意义场相关。",
  example_en: "To apply is to put something onto a case, surface, use, or request.",
  example_cn: "apply 是把某物放到案例、表面、用途或申请中。",
  components: [{ part: "ad-/ap-", en: "to", cn: "朝向" }, { part: "plicare/ply", en: "to fold", cn: "折叠、贴合" }],
  core: "apply = attach to use。核心是“贴用”。",
  ety: "plicare 的折贴画面统一多义：apply cream 是涂上，apply a rule 是套用，apply for a job 是把申请递上去。",
  mem: "apply theory to practice 是把理论应用到实践；apply for a visa 是申请签证；apply pressure 是施加压力。",
  cmp: "apply 和 use：use 是使用；apply 更强调把某物放到具体对象或场景上。",
  read: "apply to 可表示适用于；apply for 是申请。介词决定方向。",
  one_en: "Apply means to attach something to a situation so it can work there.",
  one_cn: "apply 表示把某物贴到具体情境中，使其发挥作用。",
  hook: "apply = ad + plicare = fold/attach to.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0065: approach, correct, special, hope, someone, speaker, intelligence, picture, survey, everyone, apply");
