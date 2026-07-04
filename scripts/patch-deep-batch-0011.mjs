import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs.readdirSync(dataDir).find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find data/AI词源.json");
const filePath = path.join(dataDir, fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释；不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);
const deep = (sections) => ({ sections });

function patch(word, ai) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    ...ai,
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("think", {
  core_en: "think = to form, hold, or examine an idea in the mind",
  core_cn: "think 的核心不是只“认为”，而是在心里形成、衡量、推演一个想法。",
  etymology_en: "From Old English thencan/þencan, to conceive in the mind, consider, intend; related historically to thought and thank. A separate Old English þyncan meant to seem.",
  etymology_cn: "think 来自古英语 þencan = 在心里构想、思考、打算；和 thought、thank 同源线相关。另有古英语 þyncan = 显得、似乎，后来在 methinks 等遗留表达里可见。",
  memory_cn: "记 think 就想心里有一只手在翻动想法：拿起来、比较、判断、形成观点。",
  extension_cn: "think 可表示思考、认为、打算、想象、考虑，也可在 I think 中标记观点语气。",
  example_en: "To think about a word is to ask what image is working under its surface.",
  example_cn: "思考一个词，就是追问它表面下方有什么画面在起作用。",
  components: [{ part: "Old English þencan", en: "to think, consider, intend", cn: "思考、考虑、打算" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "think = mental forming and weighing。它是在脑中形成想法，再判断它是否成立。"),
    section("1. 词源拆解", "think 来自 Old English þencan，意思包括 conceive in the mind、consider、intend。另一个相近词 þyncan 表示 seem，后来与 think 系统发生交叉。", [
      item("þencan", "思考、构想、打算。"),
      item("thought", "think 的名词/过去分词相关形式。"),
      item("thank", "历史上与 thought/think 的“心中所想、感激之念”有关。"),
    ]),
    section("2. 最好记的中文理解", "think 不只是 think that 的“认为”。think about 是思考；think of 是想到；think through 是把问题想穿。"),
    section("3. think 和 believe", "think 更偏判断和想法；believe 更偏相信、信念。I think it is true 是我判断它真；I believe it is true 是我相信它真。"),
    section("4. 阅读里的真实作用", "I think / some think / researchers think 常标记观点来源。考研阅读要分清作者观点和被引用者观点。"),
    section("5. 一句话记住", null, [bilingual("To think is to shape and test an idea in the mind.", "think 是在心里塑造并检验一个想法。"), item("最核心记忆", "think = form an idea in mind。")]),
    sources("think"),
  ]),
});

patch("world", {
  core_en: "world = human life and existence as a whole, later the earth or a domain of experience",
  core_cn: "world 的核心不是一开始就“地球”，而是人的生活世界、人间存在，后来扩展为世界、领域。",
  etymology_en: "From Old English woruld/worold, human existence and this life, literally age of man, from wer man plus ald age.",
  etymology_cn: "world 来自古英语 woruld / worold，原义是人的世俗存在、此生、人类生活；字面常解释为 wer “人/男人” + ald “时代、年龄”，即“人的时代”。",
  memory_cn: "记 world 就想不是一颗星球模型，而是人活在其中的时代、社会、经验场。",
  extension_cn: "world 可指世界、地球、人世、领域、圈子、经验范围，如 academic world。",
  example_en: "A word has its own small world of history, use, and association.",
  example_cn: "一个词有自己的小世界：历史、用法和联想。",
  components: [
    { part: "wer", en: "man, human male/person", cn: "人、男人" },
    { part: "ald/eald", en: "age", cn: "时代、年龄" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "world = human age/existence。它先表示人所生活的这个世间，而不只是天文学意义的地球。"),
    section("1. 词源拆解", "world 来自 Old English woruld / worold。Etymonline 解释其字面感为 age of man：wer 表示人/男人，ald 表示年龄、时代。", [
      item("wer", "古英语中表示男性/人，保存在 werewolf。"),
      item("eald/ald", "old/age 线，表示年岁、时代。"),
      item("woruld", "人的生活时代、人世。"),
    ]),
    section("2. 最好记的中文理解", "world 是“人活着的场”。the modern world 是现代社会；the natural world 是自然界；the world of art 是艺术圈。"),
    section("3. world 和 earth", "earth 偏地球/土地；world 偏生活整体、社会整体或经验领域。the Earth revolves around the Sun；the world is changing。"),
    section("4. 背景：this world", "宗教和哲学里 this world 常指现世、人间生活，与来世或精神世界相对。world 的老义就在这里很清楚。"),
    section("5. 一句话记住", null, [bilingual("World is the human age or field of existence we live in.", "world 是人生活于其中的时代和存在场。"), item("最核心记忆", "world = age of man / human existence。")]),
    sources("world"),
  ]),
});

patch("choice", {
  core_en: "choice = the act, power, or result of selecting among possibilities",
  core_cn: "choice 的核心不是抽象“选择”，而是在多个可能里分辨并挑出一个。",
  etymology_en: "From Old French chois/chois, from choisir, to choose, discern; probably from a Germanic source related to choose and taste/test.",
  etymology_cn: "choice 来自古法语 chois，关联 choisir = 选择、分辨、看清。更深来源多认为与日耳曼 choose 线有关，底层有分辨、试味、挑选的感觉。",
  memory_cn: "记 choice 就想把几样东西摆开，先看清差别，再挑一个。",
  extension_cn: "choice 可指选择行为、可选项、选择权，也可作形容词表示上等的、精选的。",
  example_en: "A good choice of explanation can turn a hard word into a memorable image.",
  example_cn: "好的解释选择能把难词变成好记的画面。",
  components: [{ part: "Old French choisir", en: "to choose, discern", cn: "选择、分辨" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "choice = discerning selection。先分辨差别，再从可能中选出一个。"),
    section("1. 词源拆解", "choice 来自 Old French chois，动词 choisir 表示 choose、discern、see distinctly。更深处可能来自 Frankish/Germanic，与 choose、taste/test 的古老“试一试再选”有关。"),
    section("2. 最好记的中文理解", "choice 既是选择动作，也是被选出的选项。make a choice 是做选择；a difficult choice 是难选项；choice fruit 是精选水果。"),
    section("3. choice 和 option", "option 强调可供选择的选项或权利；choice 更强调选择行为、结果和质量。You have three options, but you must make one choice。"),
    section("4. 阅读里的真实作用", "choice 常和 freedom、constraint、decision、preference 相关。看到 choice 要问：谁有选择权？选项是否真实存在？"),
    section("5. 一句话记住", null, [bilingual("A choice is a selection made after distinguishing possibilities.", "choice 是分辨可能性之后作出的选择。"), item("最核心记忆", "choice = discern and select。")]),
    sources("choice"),
  ]),
});

patch("change", {
  core_en: "change = to make or become different, often by exchange or substitution",
  core_cn: "change 的核心不是模糊“改变”，而是从一种状态换到另一种状态，或用一个替换另一个。",
  etymology_en: "From Old French changier, from Late Latin cambiare, to barter, exchange, from Latin cambire, to exchange; probably of Celtic/Gaulish origin.",
  etymology_cn: "change 来自古法语 changier，源头是晚期拉丁 cambiare = 交换、以物易物，来自 cambire；更深可能有高卢/凯尔特来源。核心先是交换，再到改变。",
  memory_cn: "记 change 就想交换：把旧的拿走，换进新的，于是状态不同了。",
  extension_cn: "change 可表示改变、变化、零钱、更换、换乘、转变。",
  example_en: "Meanings change when people use old words for new situations.",
  example_cn: "当人们用旧词指新情境时，意义就会变化。",
  components: [{ part: "Late Latin cambiare", en: "to exchange, barter", cn: "交换、以物易物" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "change = exchange into difference。把 A 换成 B，或状态从 A 转成 B。"),
    section("1. 词源拆解", "change 来自 Old French changier，源头 Late Latin cambiare / cambire，意思是 exchange、barter。早期交换义解释了为什么 change 既能表示改变，也能表示零钱。"),
    section("2. 最好记的中文理解", "change 是“换而不同”。change clothes 是换衣服；change your mind 是换想法；social change 是社会状态改变。"),
    section("3. change 和 alter", "change 范围大，可彻底也可局部；alter 更偏修改某些特征。change a plan 可换方案；alter a plan 可调整方案。"),
    section("4. 阅读里的真实作用", "change 常标记历史过程。考研阅读要看 change 的方向、原因、受影响对象和结果。"),
    section("5. 一句话记住", null, [bilingual("Change means exchange or movement into a different state.", "change 表示交换，或进入不同状态。"), item("最核心记忆", "change = exchange -> become different。")]),
    sources("change"),
  ]),
});

patch("direction", {
  core_en: "direction = the line along which something moves, points, guides, or is instructed",
  core_cn: "direction 的核心是指向：一条被导向的线，也可以是指导、命令和发展方向。",
  etymology_en: "From Latin directionem, a setting straight, from dirigere, to set straight, guide, direct, from dis- apart plus regere, to rule or guide straight.",
  etymology_cn: "direction 来自拉丁 directionem，源自动词 dirigere = 使成直线、引导、指挥。dirigere 可分为 dis- “分开/充分” + regere “使直、统治、引导”。",
  memory_cn: "记 direction 就想把弯乱的东西拉成一条指向线：往哪走、谁来指挥、说明怎么做。",
  extension_cn: "direction 可指方向、趋势、指导、说明、命令和管理。",
  example_en: "Etymology gives memory a direction instead of a pile of isolated meanings.",
  example_cn: "词源给记忆一个方向，而不是一堆孤立意思。",
  components: [
    { part: "dirigere", en: "to set straight, guide", cn: "使成直线、引导" },
    { part: "regere", en: "to rule, guide, keep straight", cn: "统治、引导、保持笔直" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "direction = guided line。它既是空间上的朝向，也是行动上的指导线。"),
    section("1. 词源拆解", "direction 来自 Latin directionem，源自 dirigere。dirigere = dis- + regere，regere 是 rule/guide/keep straight 的古老词根。", [
      item("direct", "直指、指导。"),
      item("direction", "被指向的线或指导。"),
      item("correct/regular/rule", "都和 regere 的“直、规则、统治”语义线有关。"),
    ]),
    section("2. 最好记的中文理解", "direction 是“被导向的直线”。the direction of travel 是行进方向；directions on a bottle 是使用说明；under his direction 是在他的指导下。"),
    section("3. direction 和 instruction", "direction 可指总体方向或具体说明；instruction 更偏一步步教你做什么。"),
    section("4. 阅读里的真实作用", "direction 常表示趋势：the direction of policy/change/research。要判断是物理方向、发展方向，还是指导命令。"),
    section("5. 一句话记住", null, [bilingual("Direction is the line something is guided to follow.", "direction 是事物被引导去遵循的那条线。"), item("最核心记忆", "direction = guided straight line。")]),
    sources("direction"),
  ]),
});

patch("much", {
  core_en: "much = a large amount or high degree, especially of something not counted one by one",
  core_cn: "much 的核心是大量或高程度，尤其用于不可数的量，而不是一个个数的个体。",
  etymology_en: "From Middle English muche/michel, from Old English micel, great in size or amount, from Proto-Germanic *mikilaz.",
  etymology_cn: "much 来自中古英语 muche / michel，源头古英语 micel = 大的、数量多的；更早来自日耳曼语 *mikilaz。它和 mickle、more、most 的“大/多”语义线相关。",
  memory_cn: "记 much 就想一大片不可数的量：水、时间、证据、影响、程度。",
  extension_cn: "much 表示很多、大量、非常、程度高；常和不可数名词或比较结构连用。",
  example_en: "Much of the meaning comes from the old image, not from the Chinese gloss.",
  example_cn: "很大一部分意义来自旧画面，而不是中文释义。",
  components: [{ part: "Old English micel", en: "great, large, much", cn: "大的、多的、大量的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "much = great amount/degree。它强调量大或程度高，尤其是不逐个数的量。"),
    section("1. 词源拆解", "much 来自 Old English micel，经 Middle English muche。micel 表示 great、large、much。更早是 Proto-Germanic *mikilaz。"),
    section("2. 最好记的中文理解", "much water、much time、much evidence 都是一团量；many questions 则是一个个可数对象。"),
    section("3. much 和 many", "much 管不可数和程度；many 管可数复数。much better 中 much 表示程度大大增加。"),
    section("4. 阅读里的真实作用", "much of 表示整体中很大一部分；not much 表示量少；as much as 可表示多达或让步。"),
    section("5. 一句话记住", null, [bilingual("Much means a great amount or degree, often not counted one by one.", "much 表示大量或高程度，通常不是一个个数。"), item("最核心记忆", "much = great amount/degree。")]),
    sources("much"),
  ]),
});

patch("life", {
  core_en: "life = the state, course, energy, or experience of being alive",
  core_cn: "life 的核心不是只“生命”，而是活着的状态、过程、活力和人生经历。",
  etymology_en: "From Old English lif, living, lifetime, animate existence, from Proto-Germanic *libam; related to live.",
  etymology_cn: "life 来自古英语 lif = 生命、生活、寿命、活着的存在；更早来自日耳曼语 *libam，和 live 同源。",
  memory_cn: "记 life 就想一条活着的线：出生、成长、经历、活力、生活方式。",
  extension_cn: "life 可指生命、人生、生活、寿命、活力、生物、传记和现实。",
  example_en: "The life of a word is the history of how people kept using it.",
  example_cn: "一个词的生命，就是人们持续使用它的历史。",
  components: [{ part: "Old English lif", en: "life, living, lifetime", cn: "生命、生活、寿命" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "life = being alive across time。它既是生物状态，也是活过的一段经历。"),
    section("1. 词源拆解", "life 来自 Old English lif，表示 living、lifetime、animate existence。它和 live 是同族词，来自日耳曼语生命/居住/存活语义线。"),
    section("2. 最好记的中文理解", "life 可是生命本身，也可是生活方式。save a life 是救命；daily life 是日常生活；bring to life 是让东西活起来。"),
    section("3. life 和 living", "life 是名词；living 可作形容词或名词，强调活着或谋生。make a living 是谋生，不是制造生命。"),
    section("4. 阅读里的真实作用", "life 常和 quality、expectancy、cycle、style 连用。life cycle 是生命周期，life expectancy 是预期寿命。"),
    section("5. 一句话记住", null, [bilingual("Life is the state and story of being alive.", "life 是活着的状态和故事。"), item("最核心记忆", "life = living existence。")]),
    sources("life"),
  ]),
});

patch("long", {
  core_en: "long = extended in space, time, or desire",
  core_cn: "long 的核心是延伸：空间拉长、时间拉久，也可引申为心愿拉向远处。",
  etymology_en: "From Old English lang/long, extended, tall, lasting; from Proto-Germanic *langaz. The verb long meaning desire is related but developed through a sense of reaching/yearning.",
  etymology_cn: "long 来自古英语 lang / long = 长的、高的、持续久的；更早来自日耳曼语 *langaz。动词 long for 表示渴望，可理解为心向远处拉伸。",
  memory_cn: "记 long 就想橡皮筋被拉开：距离长、时间久、愿望伸向远方。",
  extension_cn: "long 可表示长度、时间、久远、冗长、渴望和金融多头。",
  example_en: "A long history often explains why one short word has many meanings.",
  example_cn: "漫长历史常能解释为什么一个短词有许多意思。",
  components: [{ part: "Old English lang/long", en: "long, extended, lasting", cn: "长的、延展的、持续的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "long = extended。它可以沿空间延伸，也可以沿时间延伸，还可以在心理上伸向想要的东西。"),
    section("1. 词源拆解", "long 来自 Old English lang / long，意思是 long、tall、lasting。更早是 Proto-Germanic *langaz。"),
    section("2. 最好记的中文理解", "long road 是空间长；long time 是时间久；long for home 是心被故乡拉着。"),
    section("3. long 和 tall", "tall 只说垂直高度；long 更说从一端到另一端的延伸。a tall building，a long bridge。"),
    section("4. 阅读里的真实作用", "long-term、no longer、as long as 都是高频。as long as 可表示只要，也可表示和……一样长。"),
    section("5. 一句话记住", null, [bilingual("Long means stretched across space, time, or desire.", "long 表示在空间、时间或愿望上被拉长。"), item("最核心记忆", "long = extended。")]),
    sources("long"),
  ]),
});

patch("study", {
  core_en: "study = to apply the mind carefully to learning, inquiry, or observation",
  core_cn: "study 的核心不是只“学习”，而是把心力集中投入到学习、研究或观察中。",
  etymology_en: "From Old French estudier, from Latin studiare, from studium, eagerness, zeal, pursuit, study, from studere, to be eager or diligent.",
  etymology_cn: "study 来自古法语 estudier，源头拉丁 studiare / studium。studium 表示热情、努力、追求、学习；studere 是热心、勤勉、专注。",
  memory_cn: "记 study 就想不是被动看书，而是带着热心和注意力钻进去。",
  extension_cn: "study 可表示学习、研究、书房、研究报告、仔细观察对象。",
  example_en: "To study vocabulary deeply is to connect sound, meaning, history, and use.",
  example_cn: "深度学习词汇，就是连接声音、意义、历史和用法。",
  components: [{ part: "Latin studium", en: "zeal, pursuit, study", cn: "热情、追求、学习研究" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "study = devoted attention。它强调专注投入，而不只是完成作业。"),
    section("1. 词源拆解", "study 来自 Latin studium，经 Old French estudier。studium 的核心是 zeal/eagerness/pursuit，说明学习首先是一种心力投入。"),
    section("2. 最好记的中文理解", "study a language 是学习语言；study a problem 是研究问题；a study of children 是一项研究；a study 是书房。"),
    section("3. study 和 learn", "study 强调过程和投入；learn 强调获得知识或技能的结果。You can study hard but learn little if the method is wrong。"),
    section("4. 阅读里的真实作用", "a study shows... 常指研究报告，不是“学习显示”。study design、case study、field study 都是研究语境。"),
    section("5. 一句话记住", null, [bilingual("To study is to apply attention and effort to know something better.", "study 是投入注意力和努力去更好地认识某物。"), item("最核心记忆", "study = devoted inquiry。")]),
    sources("study"),
  ]),
});

patch("need", {
  core_en: "need = lack plus necessity; something required because it is missing or necessary",
  core_cn: "need 的核心是缺口和必要性：因为缺少或不可少，所以需要。",
  etymology_en: "From Old English nied/nyd, necessity, compulsion, distress, from Proto-Germanic *naudiz.",
  etymology_cn: "need 来自古英语 nied / nyd，表示必要、强迫、困境、贫乏；更早来自日耳曼语 *naudiz。它的底层不是想要，而是处境逼出需求。",
  memory_cn: "记 need 就想一个缺口：没有它事情无法继续，压力就出现了。",
  extension_cn: "need 可作名词表示需求/必要，可作动词表示需要，也可作情态动词用于否定疑问。",
  example_en: "You need accurate roots because false roots create false memory.",
  example_cn: "你需要准确词根，因为错误词根会制造错误记忆。",
  components: [{ part: "Old English nied/nyd", en: "necessity, compulsion, distress", cn: "必要、强迫、困境" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "need = necessary lack。它既有缺少，也有必须补上的压力。"),
    section("1. 词源拆解", "need 来自 Old English nied / nyd，意思包括 necessity、compulsion、distress、hardship。更早是 Proto-Germanic *naudiz。"),
    section("2. 最好记的中文理解", "need 比 want 更硬。want 是想要，need 是没有它不行。I want coffee 是想喝咖啡；I need water 是身体必须要水。"),
    section("3. need 和 necessary", "need 更日常，可作动词；necessary 更书面，强调条件上不可缺少。"),
    section("4. 阅读里的真实作用", "need often signals requirement: need for reform、basic needs、no need to。注意 need not 表示不必。"),
    section("5. 一句话记住", null, [bilingual("Need is a lack that creates necessity.", "need 是制造必要性的缺口。"), item("最核心记忆", "need = lack + necessity。")]),
    sources("need"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0011: think, world, choice, change, direction, much, life, long, study, need");
