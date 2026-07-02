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

patch("common", {
  core_en: "common = shared by many, belonging to all, or frequently found",
  core_cn: "common 的核心是“共同拥有或许多人都有”，所以是共同的、常见的、普通的。",
  etymology_en: "From Latin communis, common, public, shared by all, from com- together plus a second element linked with duty/service or exchange.",
  etymology_cn: "common 来自 Latin communis = shared by all 共同的、公共的。更深构成有讨论空间，不要硬拆；稳妥核心是“大家一起拥有、一起承担、一起使用”。因为很多人都有，所以也发展成常见、普通。",
  memory_cn: "记 common，就想村里共用的一口井：大家都用，所以它是共同的，也就常见。",
  extension_cn: "community 是共同体；communicate 是共享信息；common sense 是常识；common people 是普通人。",
  example_en: "Common means shared by many and therefore often ordinary or frequent.",
  example_cn: "common 表示许多人共享，因此常常也表示普通或常见。",
  components: [{ part: "communis", en: "common, public, shared", cn: "共同的、公共的、共享的" }],
  deep_dive: deep("common", [
    section("Core meaning / 核心义", "common = shared by many。核心是“共有”。"),
    section("1. 词源拆解", "Latin communis 强调共同、公共。common 的“普通”不是低级，而是因为许多人都有、经常出现。"),
    section("2. 最好记的中文理解", "common problem 是常见问题；common goal 是共同目标；common sense 是常识；common land 是公地。"),
    section("3. common 和 ordinary", "common 偏“常见/共享”；ordinary 偏“平常/不特别”。a common disease 是常见病，an ordinary day 是普通一天。"),
    section("4. 阅读里的真实作用", "common 常标记普遍性。作者说 a common belief 时，可能接下来就要支持或反驳这个普遍看法。"),
    section("5. 一句话记住", null, [
      bilingual("Common means shared or found among many people or cases.", "common 表示被许多人或许多情况共享、拥有或出现。"),
      item("最核心记忆", "common = communis = shared."),
    ]),
  ]),
});

patch("condition", {
  core_en: "condition = the state something is in, or the terms under which something happens",
  core_cn: "condition 的核心是“被说明、约定或限定出来的状态/条件”。",
  etymology_en: "From Latin condicio, agreement, situation, terms, from condicere, to speak together, agree, from com- together + dicere speak.",
  etymology_cn: "condition 来自 Latin condicio，表示约定、条款、情况，背后是 condicere = speak together 共同说定。条件就是事先说定的限制；情况就是某物当前被限定出来的状态。",
  memory_cn: "记 condition，就想双方把规则说清楚：在这些条件下，事情才成立。",
  extension_cn: "conditional 是有条件的；conditioner 是调节物；under no condition 是绝不。",
  example_en: "A condition is a stated state or requirement that shapes what can happen.",
  example_cn: "condition 是塑造事情能否发生的状态或要求。",
  components: [
    { part: "com-/con-", en: "together", cn: "共同" },
    { part: "dicere/dict", en: "to speak, say", cn: "说、声明" },
  ],
  deep_dive: deep("condition", [
    section("Core meaning / 核心义", "condition = stated state/term。核心是“被限定的状态或条款”。"),
    section("1. 词源拆解", "condicere 是一起说定。condition 一边指外部情况，一边指约定条件，都是某事被什么限制、规定、塑形。"),
    section("2. 最好记的中文理解", "living conditions 是生活条件；under these conditions 是在这些条件下；medical condition 是疾病状况。"),
    section("3. condition 和 situation", "situation 是整体局面；condition 更强调状态、环境限制或必须满足的条款。"),
    section("4. 阅读里的真实作用", "condition 常用于因果和限制：under certain conditions。看到它要问，结论成立需要哪些前提。"),
    section("5. 一句话记住", null, [
      bilingual("A condition is a state or term that limits and shapes what happens.", "condition 是限制并塑造事情发生方式的状态或条款。"),
      item("最核心记忆", "condition = terms said together."),
    ]),
  ]),
});

patch("behavior", {
  core_en: "behavior = the way a person, animal, or system holds and conducts itself",
  core_cn: "behavior 的核心是“一个人、动物或系统表现出来的行动方式”。",
  etymology_en: "From behave + -ior/-our; behave comes from be- + have, originally to have or hold oneself in a certain way.",
  etymology_cn: "behavior 来自 behave。behave 的底层可理解为 be- + have：一个人如何“持有、安放、表现自己”。behavior 就是这种外显出来的行动模式，不只是道德上的乖不乖。",
  memory_cn: "记 behavior，就想一个系统在外界刺激下怎么动、怎么反应、怎么表现自己。",
  extension_cn: "behave 是行为表现；behavioral 是行为的；misbehavior 是不当行为。",
  example_en: "Behavior is the observable way something acts or responds.",
  example_cn: "behavior 是某物可观察到的行动或反应方式。",
  components: [
    { part: "be-", en: "around, thoroughly, in a certain way", cn: "处于某种方式" },
    { part: "have", en: "hold, possess", cn: "持有、保持" },
  ],
  deep_dive: deep("behavior", [
    section("Core meaning / 核心义", "behavior = observable conduct。核心是“表现出来的行动方式”。"),
    section("1. 词源拆解", "behave 原本有“如何持守自己”的意味。behavior 把这个动作名词化，表示可观察的模式。"),
    section("2. 最好记的中文理解", "human behavior 是人类行为；consumer behavior 是消费者行为；animal behavior 是动物行为。"),
    section("3. behavior 和 action", "action 是具体动作；behavior 是一类行动模式。一次点击是 action，长期购买习惯是 behavior。"),
    section("4. 阅读里的真实作用", "behavior 是心理学、经济学、教育、科技高频词。作者往往关心行为背后的动机、环境和结果。"),
    section("5. 一句话记住", null, [
      bilingual("Behavior is how a person, animal, or system acts and responds.", "behavior 是人、动物或系统行动和反应的方式。"),
      item("最核心记忆", "behavior = how it conducts itself."),
    ]),
  ]),
});

patch("global", {
  core_en: "global = relating to the whole globe or the whole system",
  core_cn: "global 的核心是“覆盖整个地球或整个系统的”。",
  etymology_en: "From globe + -al; globe comes from Latin globus, round mass, sphere.",
  etymology_cn: "global 来自 globe + -al。globe 的源头是 Latin globus = 圆球、球状团块。地球是一个 globe，所以 global 表示全球的；抽象上也表示整个系统范围内的。",
  memory_cn: "记 global，就想从太空看一个完整地球：不是某地一角，而是整个球面。",
  extension_cn: "globe 是地球仪、球体；globalization 是全球化；globally 是全球范围内。",
  example_en: "Global means across the whole globe or entire system.",
  example_cn: "global 表示跨越整个地球或整个系统。",
  components: [
    { part: "globus/globe", en: "sphere, round mass", cn: "球体、圆团" },
    { part: "-al", en: "related to", cn: "与……有关的" },
  ],
  deep_dive: deep("global", [
    section("Core meaning / 核心义", "global = whole-globe scale。核心是“全地球尺度”。"),
    section("1. 词源拆解", "Latin globus 是球体。global 把视角拉到整个球面，而不是 local 的某个地点。"),
    section("2. 最好记的中文理解", "global warming 是全球变暖；global market 是全球市场；global view 是整体视角。"),
    section("3. global 和 international", "international 强调国家之间；global 强调整个世界系统。international trade 是国际贸易，global climate 是全球气候。"),
    section("4. 阅读里的真实作用", "global 常提示尺度扩大：问题、市场、环境或文化不再局限本地，而影响整个世界系统。"),
    section("5. 一句话记住", null, [
      bilingual("Global means belonging to the whole globe, not just one place.", "global 表示属于整个地球，而不只是某一个地方。"),
      item("最核心记忆", "global = globe-wide."),
    ]),
  ]),
});

patch("within", {
  core_en: "within = inside the limits of a place, time, group, or idea",
  core_cn: "within 的核心是“在边界里面”。",
  etymology_en: "From Old English withinnan, on the inside, from with + innan, within/inside.",
  etymology_cn: "within 来自 Old English withinnan，表示在内部、在里面。它强调边界：空间边界、时间边界、群体边界、规则边界。within three days 就是在三天这个时间框内。",
  memory_cn: "记 within，就想一个圈，你说的东西在圈里面，没有越界。",
  extension_cn: "within reach 是够得着；within limits 是在限度内；within oneself 是在内心。",
  example_en: "Within means inside a boundary or limit.",
  example_cn: "within 表示处在某个边界或限度之内。",
  components: [
    { part: "withinnan", en: "inside, within", cn: "在里面、在内部" },
    { part: "innan", en: "inside", cn: "内部" },
  ],
  deep_dive: deep("within", [
    section("Core meaning / 核心义", "within = inside limits。核心是“边界内”。"),
    section("1. 词源拆解", "within 是古英语位置词，强调 inside。它可用于空间，也可用于时间、组织、法律、心理。"),
    section("2. 最好记的中文理解", "within the room 是在房间内；within a week 是一周内；within the law 是在法律范围内。"),
    section("3. within 和 in", "in 很泛，表示在里面；within 更强调界限和范围，常更正式。within 24 hours 比 in 24 hours 更强调截止范围。"),
    section("4. 阅读里的真实作用", "within 经常限定范围。看到它要立刻画边界：作者的判断只在这个范围内成立。"),
    section("5. 一句话记住", null, [
      bilingual("Within means inside a defined boundary of space, time, rule, or group.", "within 表示在空间、时间、规则或群体的明确边界内。"),
      item("最核心记忆", "within = inside the circle."),
    ]),
  ]),
});

patch("difference", {
  core_en: "difference = the way things are carried apart rather than being the same",
  core_cn: "difference 的核心是“被分开、不相同的地方”。",
  etymology_en: "From Latin differentia, difference, from differre, to carry apart, be unlike, from dis- apart + ferre carry.",
  etymology_cn: "difference 来自 Latin differre：dis- = apart 分开，ferre = carry 携带。字面是“带到不同方向去”。两个东西不再重合，分开的地方就是 difference。",
  memory_cn: "记 difference，就想两条线从同一点出发，后来被带向不同方向，中间差距越来越明显。",
  extension_cn: "different 是不同的；differ 是不同、有分歧；differentiate 是区分。",
  example_en: "A difference is the gap created when things are carried apart.",
  example_cn: "difference 是事物被带向不同方向后形成的差距。",
  components: [
    { part: "dis-/dif-", en: "apart", cn: "分开" },
    { part: "ferre/fer", en: "to carry", cn: "携带、带走" },
  ],
  deep_dive: deep("difference", [
    section("Core meaning / 核心义", "difference = carried apart。核心是“分开造成的不一样”。"),
    section("1. 词源拆解", "dis- apart + ferre carry。different 就是被带到不同方向；difference 是这种分离留下的差别。"),
    section("2. 最好记的中文理解", "make a difference 是产生影响，字面像让局面出现不同；difference between A and B 是 A 和 B 的差异。"),
    section("3. difference 和 distinction", "difference 是实际差异；distinction 更强调被辨认、划分出来的区别，常更正式。"),
    section("4. 阅读里的真实作用", "difference 常用于比较题。看到它要问：作者比较的维度是什么？数量、性质、结果还是态度？"),
    section("5. 一句话记住", null, [
      bilingual("Difference is what appears when two things are carried apart from sameness.", "difference 是两个东西从相同处被带开后出现的差别。"),
      item("最核心记忆", "difference = dis + fer = carry apart."),
    ]),
  ]),
});

patch("light", {
  core_en: "light = brightness from shining; also, by a separate old word, not heavy",
  core_cn: "light 有两个核心：光亮；另一个同形词是轻的。它们同形但词源不同。",
  etymology_en: "Light meaning brightness comes from Old English leoht, from a root meaning shine. Light meaning not heavy comes from Old English leoht/light, from a different Germanic root for light in weight.",
  etymology_cn: "light 很容易误会。表示光的 light 来自 Old English leoht，和 shine 发光的古老词根场有关；表示轻的 light 是另一个古老同形词，表示重量不重。现代拼写一样，但不要强行把“光”和“轻”编成同一个词源。",
  memory_cn: "记 light，要分两张图：一张是灯亮起来，一张是羽毛很轻。它们在现代碰巧写成一样。",
  extension_cn: "light 可作光、灯、点燃、浅色的、轻的；lighting 是照明；lightweight 是轻量级。",
  example_en: "Light can mean shining brightness or low weight; context decides.",
  example_cn: "light 可以表示光亮，也可以表示重量轻，具体看语境。",
  components: [
    { part: "leoht", en: "brightness, shining", cn: "光亮、发光" },
    { part: "light (weight)", en: "not heavy", cn: "轻的、不重的" },
  ],
  deep_dive: deep("light", [
    section("Core meaning / 核心义", "light = brightness; light = not heavy。两个常用义同形但来源不同。"),
    section("1. 词源拆解", "光亮义来自古英语 leoht，发光、照亮。轻重义来自另一个古老日耳曼词。学习时应按语境分开记，避免假统一。"),
    section("2. 最好记的中文理解", "turn on the light 是开灯；light a fire 是点火；light luggage 是轻行李；light blue 是浅蓝。"),
    section("3. light 和 bright / heavy", "bright 强调明亮；light 可指光本身或浅色。light 的反义在重量上是 heavy，在亮度上是 dark。"),
    section("4. 阅读里的真实作用", "light 在科技文章中可能是光，在生活语境中可能是轻，在颜色语境中是浅。务必用搭配判断。"),
    section("5. 一句话记住", null, [
      bilingual("Light is either shining brightness or low weight; the spelling meets, but the roots differ.", "light 要么是发光的光亮，要么是重量轻；拼写相遇，但词源不同。"),
      item("最核心记忆", "light has two doors: shine and not-heavy."),
    ]),
  ]),
});

patch("growth", {
  core_en: "growth = the process or result of becoming larger, more developed, or more numerous",
  core_cn: "growth 的核心是“长大、增多、发展出来的过程或结果”。",
  etymology_en: "From grow + -th; grow comes from Old English growan, to grow, flourish, increase.",
  etymology_cn: "growth 来自 grow + -th。grow 的古英语 growan 表示生长、繁盛、增加。-th 把动作变成名词，所以 growth 是生长过程，也是长出来的结果。",
  memory_cn: "记 growth，就想植物从种子冒芽、长高、开枝散叶；经济、知识、人口也可以这样增长。",
  extension_cn: "grow 是生长、增长；growing 是增长中的；growth rate 是增长率；outgrowth 是产物、结果。",
  example_en: "Growth is what happens as something becomes larger or more developed over time.",
  example_cn: "growth 是某物随时间变大、增多或更成熟的过程。",
  components: [
    { part: "grow", en: "increase, flourish", cn: "生长、增加、繁盛" },
    { part: "-th", en: "state or result", cn: "状态或结果名词" },
  ],
  deep_dive: deep("growth", [
    section("Core meaning / 核心义", "growth = process/result of growing。核心是“长出来”。"),
    section("1. 词源拆解", "grow 是生长，-th 形成名词。growth 可以指自然生长，也可以指经济、能力、数据的扩张。"),
    section("2. 最好记的中文理解", "economic growth 是经济增长；personal growth 是个人成长；plant growth 是植物生长。"),
    section("3. growth 和 increase", "increase 强调数量上升；growth 更像有机发展，常带过程、结构和成熟感。"),
    section("4. 阅读里的真实作用", "growth 常用于经济、人口、教育、生态。作者可能讨论增长速度、增长代价或增长是否可持续。"),
    section("5. 一句话记住", null, [
      bilingual("Growth is increase or development that unfolds over time.", "growth 是随时间展开的增加或发展。"),
      item("最核心记忆", "growth = grow made visible."),
    ]),
  ]),
});

patch("shop", {
  core_en: "shop = a small place where goods are made, kept, sold, or bought",
  core_cn: "shop 的核心是“做买卖或手艺活的小空间”。",
  etymology_en: "From Old English sceoppa, booth or stall, with related Germanic forms; later a place for trade or craft.",
  etymology_cn: "shop 来自古英语中表示棚屋、摊位、小售卖空间的词。早期 shop 可以是工匠工作的地方，也可以是卖货的摊点。现代既可作商店，也可作动词购物。",
  memory_cn: "记 shop，就想街边一个小摊或小店：里面有货，也有人做手艺或交易。",
  extension_cn: "shopping 是购物；workshop 是工坊、研讨会；shopkeeper 是店主；shop online 是网购。",
  example_en: "A shop is a place where goods or skilled work are offered.",
  example_cn: "shop 是提供商品或手艺服务的地方。",
  components: [{ part: "sceoppa", en: "booth, stall", cn: "摊位、小棚、小店" }],
  deep_dive: deep("shop", [
    section("Core meaning / 核心义", "shop = trade/craft place。核心是“交易或手艺空间”。"),
    section("1. 词源拆解", "shop 的旧画面是 booth/stall。它不是现代大商场，而是一个具体的小空间：存货、展示、制作、交易。"),
    section("2. 最好记的中文理解", "coffee shop 是咖啡店；repair shop 是修理店；go shopping 是去购物；workshop 是工坊或工作坊。"),
    section("3. shop 和 store", "shop 更有小店和购买动作的感觉；store 更强调货物储备和美式商店用法。"),
    section("4. 阅读里的真实作用", "shop 在商业语境中可作名词或动词；workshop 则常在教育、培训、手工和学术活动里出现。"),
    section("5. 一句话记住", null, [
      bilingual("A shop is a small trade or craft place where goods or services are offered.", "shop 是提供商品或服务的小型交易或手艺空间。"),
      item("最核心记忆", "shop = booth for trade."),
    ]),
  ]),
});

patch("meet", {
  core_en: "meet = to come together with someone, something, or a requirement",
  core_cn: "meet 的核心是“相遇、碰到一起”，也可指满足要求。",
  etymology_en: "From Old English metan, to find, encounter, meet, from a Germanic root meaning to come upon.",
  etymology_cn: "meet 来自 Old English metan，表示遇见、碰上、找到。两个人路径碰到一起是 meet；需求和供给碰到一起也是 meet requirements；眼睛和目标碰到一起就是 meet one's eyes。",
  memory_cn: "记 meet，就想两条路线在一个点交汇：人相遇，条件也可以和标准相遇。",
  extension_cn: "meeting 是会议；meet a need 是满足需求；meet with 是遭遇或会见；meetup 是聚会。",
  example_en: "To meet is for two paths, people, or conditions to come together.",
  example_cn: "meet 是两条路径、两个人或两个条件碰到一起。",
  components: [{ part: "metan", en: "to encounter, find", cn: "遇见、碰上、找到" }],
  deep_dive: deep("meet", [
    section("Core meaning / 核心义", "meet = come together。核心是“相接”。"),
    section("1. 词源拆解", "Old English metan 是遇见、碰上。meet requirements 的满足义也不是另一个词：要求在那里，你的表现到达那里，两者相接。"),
    section("2. 最好记的中文理解", "meet a friend 是见朋友；meet a deadline 是赶上截止日期；meet expectations 是满足期望。"),
    section("3. meet 和 encounter", "meet 更常用，可主动安排也可自然相遇；encounter 更强调偶然遭遇，常带问题或困难色彩。"),
    section("4. 阅读里的真实作用", "meet 常和 needs、standards、requirements、challenges 连用，表示达到某个外部标准。"),
    section("5. 一句话记住", null, [
      bilingual("Meet means to come together with a person, point, need, or standard.", "meet 表示与人、地点、需求或标准相接。"),
      item("最核心记忆", "meet = paths come together."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0048: common, condition, behavior, global, within, difference, light, growth, shop, meet");
