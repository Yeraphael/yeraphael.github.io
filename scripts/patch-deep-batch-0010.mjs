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

const deep = (sections) => ({ sections });

patch("find", {
  core_en: "find = to come upon, discover, or recognize something after search or encounter",
  core_cn: "find 的核心不是只“找到”，而是通过寻找、遭遇或判断，让某物从未知变成被发现。",
  etymology_en: "From Old English findan, to come upon, discover, obtain; from Proto-Germanic *finthan.",
  etymology_cn: "find 来自古英语 findan = 遇见、发现、取得；更早来自日耳曼语 *finthan。它既可以是主动寻找后的发现，也可以是偶然遇到。",
  memory_cn: "记 find 就想雾里摸索，突然东西显出来：找到了、发现了、判定为。",
  extension_cn: "find 可表示找到物品、发现事实、认为/判定、获得结果、法院裁定。",
  example_en: "You find the meaning when the old image and modern use meet.",
  example_cn: "当旧画面和现代用法相遇时，你就找到了意义。",
  components: [{ part: "Old English findan", en: "to find, discover, come upon", cn: "找到、发现、遇见" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "find = make the unknown known。它把原本藏着、丢了、未确定的东西带到意识里。"),
    section("1. 词源拆解", "find 来自 Old English findan，意思包括 come upon、discover、obtain。更早是 Proto-Germanic *finthan。", [
      item("findan", "遇到、发现、找到。"),
      item("discover path", "从偶遇或搜索到发现。"),
    ]),
    section("2. 最好记的中文理解", "find 不只是找钥匙。find evidence 是发现证据；find it difficult 是觉得/判定它困难；the court found him guilty 是法院裁定。"),
    section("3. find 和 look for", "look for 是寻找过程；find 是找到结果。You can look for something and fail to find it。"),
    section("4. 阅读里的真实作用", "researchers found that... 表示研究发现；I find it hard 表示主观判断。看清 find 后面是物、that 从句还是宾补结构。"),
    section("5. 一句话记住", null, [bilingual("To find is to bring something unknown into recognition.", "find 是让未知之物进入被识别状态。"), item("最核心记忆", "find = discover/recognize。")]),
    sources("find"),
  ]),
});

patch("way", {
  core_en: "way = a road, path, method, direction, or manner of proceeding",
  core_cn: "way 的核心不是只“方式”，而是路：身体走的路，事情推进的路，解决问题的方法路。",
  etymology_en: "From Old English weg, road, path, course, from Proto-Germanic *wegaz; related to movement and carrying.",
  etymology_cn: "way 来自古英语 weg = 路、道路、行程；更早来自日耳曼语 *wegaz。它和德语 Weg 同源，底层是可行走、可推进的路线。",
  memory_cn: "记 way 就想脚下有一条路：走路是 way，做事的方法也是 way。",
  extension_cn: "way 从道路扩展到方法、方向、风格、距离、状态和让路。",
  example_en: "A good way to learn a word is to follow its path through history.",
  example_cn: "学习一个词的好方法，是沿着它穿过历史的路径走。",
  components: [{ part: "Old English weg", en: "road, path, course", cn: "道路、路径、行程" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "way = path of movement or action。它可以是脚走的路，也可以是思维、方法、生活方式的路。"),
    section("1. 词源拆解", "way 来自 Old English weg，意思是 road、path、course、direction。更早是 Proto-Germanic *wegaz，和 German Weg、Dutch weg 同源。"),
    section("2. 最好记的中文理解", "way = 路线。the way home 是回家的路；a way to solve it 是解决它的路；in this way 是用这条方式路。"),
    section("3. way 和 method", "method 更正式，偏系统步骤；way 更宽，可指方法、风格、方向、距离。There are many ways, but not all are methods。"),
    section("4. 阅读里的真实作用", "way 常引出机制：the way people think, the way markets work。不要只翻成“方式”，要读成“事情运行的路径”。"),
    section("5. 一句话记住", null, [bilingual("A way is a path for moving, acting, thinking, or solving.", "way 是移动、行动、思考或解决问题的路径。"), item("最核心记忆", "way = path/method。")]),
    sources("way"),
  ]),
});

patch("into", {
  core_en: "into = movement from outside to inside, or transition into a new state",
  core_cn: "into 的核心是进入：从外部到内部，或从一种状态转入另一种状态。",
  etymology_en: "From Old English into, from in plus to, literally in toward.",
  etymology_cn: "into 来自古英语 into，就是 in + to 的组合：向里面去。它保留了方向感，不只是位置。",
  memory_cn: "记 into 就想箭头穿过边界进入内部：进入房间、进入问题、变成新状态。",
  extension_cn: "into 可表示空间进入、时间进入、状态变化、兴趣投入、转化和除法。",
  example_en: "A concrete image can turn into an abstract meaning.",
  example_cn: "一个具体画面可以转变成抽象含义。",
  components: [{ part: "in + to", en: "toward the inside", cn: "朝内部去" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "into = motion inward。in 是在里面，to 是朝向；into 就是朝里面进入。"),
    section("1. 词源拆解", "into 是 Old English in + to 的透明组合。它不是神秘词根，而是两个高频方向词合成：inward direction。"),
    section("2. 最好记的中文理解", "into 有边界穿越感。go into the room 是进房间；look into the issue 是深入调查问题；turn into stone 是变成石头。"),
    section("3. into 和 in", "in 表示位置已经在里面；into 表示动作进入。She is in the room；she walked into the room。"),
    section("4. 阅读里的真实作用", "into 常标记变化和深入：translate into practice、develop into a theory、look into causes。"),
    section("5. 一句话记住", null, [bilingual("Into means moving toward and across an inside boundary.", "into 表示朝内部并穿过边界进入。"), item("最核心记忆", "into = in + to。")]),
    sources("into"),
  ]),
});

patch("because", {
  core_en: "because = by cause; for the reason that",
  core_cn: "because 的核心是给原因：沿着 cause 这条线说明前面或后面的事为什么成立。",
  etymology_en: "From Middle English bi cause, literally by cause, from by plus cause; cause is from Latin causa, reason, motive, legal case.",
  etymology_cn: "because 来自中古英语短语 bi cause，字面是 by cause = 由于原因。cause 来自古法语 cause，源头拉丁 causa = 原因、理由、法律案件。",
  memory_cn: "记 because 就看见 by + cause：沿着原因这条路解释结果。",
  extension_cn: "because 引导原因从句；because of 后接名词；现代口语还有 because + noun/adj 的幽默用法。",
  example_en: "The word is memorable because its old image is clear.",
  example_cn: "这个词好记，因为它的旧画面很清楚。",
  components: [
    { part: "by", en: "through, by means of", cn: "通过、凭借" },
    { part: "cause", en: "reason, motive", cn: "原因、理由" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "because = by reason of。它把一个事实接到另一个事实背后的原因上。"),
    section("1. 词源拆解", "because 源自 Middle English bi cause。bi/by 表示凭借、由于；cause 来自 Latin causa，表示 reason、motive、legal case。", [
      item("by", "沿着、凭借、由于。"),
      item("cause", "原因、理由、诉讼案件。"),
      item("because", "由于这个原因。"),
    ]),
    section("2. 最好记的中文理解", "because 是“原因桥”。He left because he was tired：离开这件事通过 tired 这个原因被解释。"),
    section("3. because 和 because of", "because 后面接句子；because of 后面接名词短语。because it rained；because of the rain。"),
    section("4. 阅读里的真实作用", "because 常给作者论证的理由。看到 because，要标出原因和结果，尤其注意长句里原因从句可能在前也可能在后。"),
    section("5. 一句话记住", null, [bilingual("Because means by the cause or for the reason that.", "because 表示由于这个原因、因为。"), item("最核心记忆", "because = by cause。")]),
    sources("because"),
  ]),
});

patch("sheet", {
  core_en: "sheet = a broad flat piece of cloth, paper, metal, water, or other material",
  core_cn: "sheet 的核心不是只“床单/纸张”，而是一大片薄而平的材料。",
  etymology_en: "From Old English sciete/scete, length of cloth, covering, napkin, towel, shroud; deeper Germanic origin is debated and semantically uncertain.",
  etymology_cn: "sheet 来自古英语 sciete / scete，指一段布、覆盖物、毛巾、裹尸布等。更深来源可能和衣角/突出的布料有关，但语义发展不很确定。",
  memory_cn: "记 sheet 就想一大片薄平面：床上是布，桌上是纸，冰面是一片，金属也可以是一片。",
  extension_cn: "sheet 从布片扩展到纸张、表格、薄板、大片水/火/冰和电子表格。",
  example_en: "A vocabulary sheet is useful only when each word has a living explanation.",
  example_cn: "词汇表只有在每个词都有活的解释时才有用。",
  components: [{ part: "Old English sciete", en: "length of cloth, covering", cn: "一段布、覆盖物" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "sheet = broad thin flat piece。它的关键不是材质，而是形状：大、薄、平。"),
    section("1. 词源拆解", "sheet 来自 Old English sciete/scete，意思是 length of cloth、covering、napkin、towel、shroud。Etymonline 提醒更深语义发展较抽象且不确定，所以不要硬编词根。"),
    section("2. 最好记的中文理解", "sheet 是“一片薄平的东西”。bed sheet 是床单；sheet of paper 是一张纸；sheet metal 是金属薄板；ice sheet 是冰盖。"),
    section("3. sheet 和 piece", "piece 是泛泛一块；sheet 强调薄平大片。a piece of paper 可以是纸片，a sheet of paper 是完整一张纸。"),
    section("4. 现代背景：spreadsheet", "spreadsheet 原本像摊开的表格纸，现在变成电子表格。sheet 的“薄平页面/表面”仍在。"),
    section("5. 一句话记住", null, [bilingual("A sheet is a broad, thin, flat piece of material.", "sheet 是一大片薄而平的材料。"), item("最核心记忆", "sheet = thin flat layer。")]),
    sources("sheet"),
  ]),
});

patch("man", {
  core_en: "man = a human being, later especially an adult male human",
  core_cn: "man 的核心历史上先是“人类/人”，后来更常专指成年男性。",
  etymology_en: "From Old English mann, human being, person, man; from Proto-Germanic *mann-, human being.",
  etymology_cn: "man 来自古英语 mann，原义广泛，是人、人类、某个人，并不一开始只指男性。后来在现代英语中更常专指成年男人。",
  memory_cn: "记 man 要知道历史层次：古义是 human being，现代常义是 adult male。",
  extension_cn: "man 可指男人、人类、人员、士兵、操控岗位，也可作动词表示配备人员。",
  example_en: "The history of man shows how a general word can become more specific.",
  example_cn: "man 的历史显示，一个泛指词如何变得更具体。",
  components: [{ part: "Old English mann", en: "human being, person", cn: "人、人类、某个人" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "man = human/person historically, adult male in modern common use。它是一个语义范围收窄的典型例子。"),
    section("1. 词源拆解", "man 来自 Old English mann，指 human being、person、mankind。更早为 Proto-Germanic *mann-。古英语若强调男性可用 wer，女性可用 wif。"),
    section("2. 最好记的中文理解", "读旧文献时 man 可能是“人类”；读现代普通英语时 man 多是“成年男性”。语境决定翻译。"),
    section("3. man 和 human", "human 是现代更中性的“人类”；man 在泛指人类时有传统用法，但现代写作常避免以免性别含混。"),
    section("4. 词族联想", null, [item("mankind", "人类，传统表达。"), item("woman", "wifman，女性人。"), item("werewolf", "wer + wolf，男人/人狼，保留 old wer。")]),
    section("5. 一句话记住", null, [bilingual("Man once meant a human being broadly, and later narrowed toward adult male.", "man 曾广泛表示人，后来常收窄为成年男性。"), item("最核心记忆", "man = human -> male human。")]),
    sources("man"),
  ]),
});

patch("like", {
  core_en: "like = similar in form, pleasing to one's taste, or in the manner of",
  core_cn: "like 的核心是相似/合意：像某物，或觉得某物合自己的心意。",
  etymology_en: "From Old English gelic, like, similar, from ge- plus lic body/form; the verb like comes from Old English lician, to please.",
  etymology_cn: "like 的形容词/介词来自古英语 gelic = 相似的，lic 原义有身体、形体，和 -ly 同源；动词 like 来自 lician = 使人愉快、合意。",
  memory_cn: "记 like 放两幅图：形状像，所以 like；心里觉得合意，所以 like。",
  extension_cn: "like 可表示像、比如、以……方式、喜欢；词源上“像”和“喜欢”虽相关但路径不同。",
  example_en: "A word like sculpture is easier to remember when you see its carved shape.",
  example_cn: "像 sculpture 这样的词，当你看见它“雕刻成形”的画面时更容易记。",
  components: [
    { part: "lic", en: "body, form", cn: "身体、形体" },
    { part: "lician", en: "to please", cn: "使愉快、合意" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "like 有两条核心：similarity 和 pleasure。一个是“形体相似”，一个是“合心意”。"),
    section("1. 词源拆解", "形容词/介词 like 来自 Old English gelic：ge- + lic。lic 表示 body/form，所以 like 原本有“形体相同/相似”的感觉。动词 like 来自 lician，意思是 please。"),
    section("2. 最好记的中文理解", "be like 是像；I like it 是它让我觉得合意；like this 是像这样；people like us 是像我们这样的人。"),
    section("3. like 和 as", "like 偏相似；as 偏身份或方式角色。He works like a teacher 是像老师那样工作；he works as a teacher 是他作为老师工作。"),
    section("4. 阅读里的真实作用", "like 可能是介词、动词、举例词或口语填充。看它后面接名词还是句子结构，决定含义。"),
    section("5. 一句话记住", null, [bilingual("Like means similar in form or pleasing to the mind.", "like 表示形体相似，或让心里觉得合意。"), item("最核心记忆", "like = alike / pleasing。")]),
    sources("like"),
  ]),
});

patch("through", {
  core_en: "through = entering, passing across the inside of something, and coming out the other side",
  core_cn: "through 的核心是穿过：进入内部，经过过程，从另一端出来。",
  etymology_en: "From Old English thurh, through, by means of, from Proto-Germanic *thurkh.",
  etymology_cn: "through 来自古英语 thurh，表示穿过、通过、凭借；更早来自日耳曼语 *thurkh。它保留了从一边进、穿内部、到另一边出的过程感。",
  memory_cn: "记 through 就想一支箭穿过隧道：进去、经过、出来。",
  extension_cn: "through 从空间穿过扩展到时间持续、过程完成、手段凭借和关系连接。",
  example_en: "The meaning becomes clear through history, examples, and comparison.",
  example_cn: "意义通过历史、例句和比较变得清楚。",
  components: [{ part: "Old English thurh", en: "through, by means of", cn: "穿过、凭借" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "through = across the inside to the other side。它不是表面经过，而是穿过内部或完整过程。"),
    section("1. 词源拆解", "through 来自 Old English þurh / thurh，表示 through、by means of。更早是 Proto-Germanic *thurkh。"),
    section("2. 最好记的中文理解", "through the forest 是穿过森林内部；through the years 是穿过多年时间；through effort 是凭借努力。"),
    section("3. through 和 across", "across 强调横跨表面或从一边到另一边；through 强调经过内部。walk across the field；walk through the tunnel。"),
    section("4. 阅读里的真实作用", "through 常表示手段：learn through practice = 通过实践学习。也表示完成：read through the report = 通读报告。"),
    section("5. 一句话记住", null, [bilingual("Through means passing inside a space, time, process, or means to the other side.", "through 表示穿过空间、时间、过程或手段到达另一端。"), item("最核心记忆", "through = in and out the other side。")]),
    sources("through"),
  ]),
});

patch("woman", {
  core_en: "woman = an adult female human being",
  core_cn: "woman 的核心是成年女性；历史上它来自“female person”这个组合。",
  etymology_en: "From Old English wifman, literally woman-person, from wif meaning woman/female plus man meaning human being/person.",
  etymology_cn: "woman 来自古英语 wifman，字面是 wif + man。wif 当时表示女人/女性，不只现代 wife；man 当时广义是人。所以 wifman = 女性的人。",
  memory_cn: "记 woman 就抓住旧英语：wif 是女性，man 是人，不是现代“妻子+男人”。",
  extension_cn: "woman 可指成年女性，也可作修饰语表示女性相关；women 是不规则复数，发音也变化。",
  example_en: "The word woman shows how old meanings can hide under modern spelling.",
  example_cn: "woman 这个词显示旧义如何藏在现代拼写下面。",
  components: [
    { part: "Old English wif", en: "woman, female", cn: "女人、女性" },
    { part: "Old English man", en: "human being, person", cn: "人、某个人" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "woman = adult female human。历史结构是 female person，而不是现代意义的 wife + man。"),
    section("1. 词源拆解", "woman 来自 Old English wifman。wif 在古英语里泛指 woman/female，后来 wife 才收窄为“妻子”。man 当时可泛指 human being/person。", [
      item("wif", "女人、女性；后来的 wife 收窄为妻子。"),
      item("man", "人、某个人；后来常收窄为男人。"),
      item("wifman", "female person，女性的人。"),
    ]),
    section("2. 最好记的中文理解", "woman 是成年女性。关键是不要按现代 wife/man 误解成“妻子男人”，而要回到古英语的 female + person。"),
    section("3. woman 和 female", "woman 是人类成年女性名词；female 可作形容词或名词，更生物学、更正式。female student 可以，woman student 较少见，常说 female student。"),
    section("4. 复数 women", "women 拼写保留 o，但发音变成 /ˈwɪmɪn/。这是历史音变留下的结果，背诵时单独记。"),
    section("5. 一句话记住", null, [bilingual("Woman originally means a female person: wif plus man in Old English.", "woman 原本是古英语 wif 加 man：女性的人。"), item("最核心记忆", "woman = female human。")]),
    sources("woman"),
  ]),
});

patch("school", {
  core_en: "school = a place or group devoted to learning, discipline, or a shared way of thought",
  core_cn: "school 的核心不是只“学校建筑”，而是围绕学习、训练、学派或共同方法组织起来的场域。",
  etymology_en: "From Greek skhole, spare time, leisure, discussion, lecture, school, through Latin schola and Old English/Old French forms.",
  etymology_cn: "school 源头是希腊 skhole，原义有闲暇、空余时间，后来指在闲暇中进行的讨论、讲座、学习场所；经拉丁 schola 进入欧洲语言。",
  memory_cn: "记 school 最有意思：最早不是“被迫上课”，而是有闲暇去讨论和学习。",
  extension_cn: "school 可指学校、上学、训练、学派、鱼群；鱼群 school 可能是另一条日耳曼来源。",
  example_en: "A school of thought is a shared way of asking and answering questions.",
  example_cn: "一个思想学派，是一套共同提问和回答问题的方式。",
  components: [
    { part: "Greek skhole", en: "leisure, discussion, lecture", cn: "闲暇、讨论、讲座" },
    { part: "Latin schola", en: "school, learned discussion", cn: "学校、学术讨论" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "school = organized learning。它可以是地点、制度，也可以是一群共享方法和观点的人。"),
    section("1. 词源拆解", "school 来自 Latin schola，源头 Greek skhole。skhole 最早有 leisure 的意思，因为自由时间可以用于哲学讨论和学习，后来指 lecture、discussion、school。"),
    section("2. 最好记的中文理解", "school 不只是楼。go to school 是上学；medical school 是医学院；a school of thought 是学派；school someone 是训练某人。"),
    section("3. 文化背景：闲暇与学习", "古希腊的 skhole 提醒我们：学习最初和有时间思考、讨论有关。school 的深层不是刷题场所，而是把注意力从生计中抽出来学习。"),
    section("4. 注意鱼群 school", "a school of fish 的 school 词源通常另归一条日耳曼线，表示群体，不要和希腊 skhole 的学校义混为一谈。"),
    section("5. 一句话记住", null, [bilingual("A school is a place, group, or tradition organized around learning.", "school 是围绕学习组织起来的地点、群体或传统。"), item("最核心记忆", "school = organized learning from leisure discussion。")]),
    sources("school"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0010: find, way, into, because, sheet, man, like, through, woman, school");
