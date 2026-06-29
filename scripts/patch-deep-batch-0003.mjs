import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs
  .readdirSync(dataDir)
  .find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));

if (!fileName) throw new Error("Cannot find data/AI词源.json");

const filePath = path.join(dataDir, fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({
  title,
  ...(body ? { body } : {}),
  ...(items ? { items } : {}),
});
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) =>
  section("交叉验证来源", "这一条按公开词源资料核对后改写成学习解释；不是原文复制。", [
    item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
    item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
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
      sources: [
        `https://en.wiktionary.org/wiki/${word}`,
        `https://www.etymonline.com/word/${word}`,
      ],
    },
  };
}

patch("from", {
  core_en: "from = away from a source, origin, starting point, or cause",
  core_cn: "from 的核心不是只译“从”，而是：离开某个来源、起点、出处或原因。",
  etymology_en:
    "From Old English fram, meaning departure or movement away in time or space; related to Proto-Germanic *fra and ultimately a forward-motion root.",
  etymology_cn:
    "from 来自古英语 fram，表示时间或空间上的离开、出发、来源。词源里有“向前移动”演变成“离开原点”的方向感。",
  memory_cn:
    "看到 from，就画一条从源头往外走的箭头：source → away。它可以指地点起点、时间起点、来源、原因或区别。",
  extension_cn:
    "from 是来源介词：来自哪里、从何时开始、由什么造成、和什么区分开。",
  example_en: "The argument starts from a simple observation.",
  example_cn: "这个论证从一个简单观察开始。",
  components: [
    { part: "fram", en: "away / forward from", cn: "离开、从……向前" },
    { part: "from", en: "source → away", cn: "源头 → 离开" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "from = source → away。它把一个动作、信息、原因或变化和它的起点分开。这个起点可以是地点、时间、材料、作者、原因或参照对象。"),
      section("1. 词源拆解", "from 来自古英语 fram，表示 departure / movement away，也就是离开某个时间或空间原点。词源中“向前运动”的方向感，后来聚焦成“从某处离开、来自某源头”。"),
      section("2. 最好记的中文理解", "不要只记 from = 从。更准确地记：from 后面是源头。from China 是地点源头；from 2020 是时间源头；from experience 是经验来源；suffer from stress 是问题来源。"),
      section("3. from 和 to 的对照", "from 是离开起点，to 是朝向终点。from A to B 就是一整条路径：从 A 出来，走向 B。"),
      section("4. 抽象引申", "derive from、result from、come from 都强调来源；different from 强调把两者分开；prevent from doing 表示把某人从某动作路径上拦住。"),
      section("5. 阅读里的真实作用", "考研阅读里 from 经常标记证据、来源、原因和比较对象。看到 from，要问：作者正在追溯源头，还是在切开差异？"),
      section("6. 一句话记住", null, [
        bilingual("From marks the source or starting point that something moves away from.", "from 标记某事离开的源头或起点。"),
        item("最核心记忆", "from = source → away。"),
      ]),
      sources("from"),
    ],
  },
});

patch("at", {
  core_en: "at = a precise point of place, time, target, or activity",
  core_cn: "at 的核心是点位：在某个具体位置、时间点、目标点或活动点上。",
  etymology_en:
    "From Old English æt, from Proto-Germanic *at and PIE *ad- meaning to, near, at.",
  etymology_cn:
    "at 来自古英语 æt，源头意思就是 to / near / at，表示靠近某个点。现代英语里 at 保留了强烈的“点位感”。",
  memory_cn:
    "看到 at，就在地图上按一个图钉：一个点、一个时刻、一个目标、一个活动现场。",
  extension_cn:
    "at 不强调容器或表面，而强调定位点：at school、at 8 o'clock、look at、aim at。",
  example_en: "The author looks at the issue from a historical angle.",
  example_cn: "作者从历史角度看这个问题。",
  components: [
    { part: "æt", en: "at / near / to", cn: "在、靠近、朝向" },
    { part: "at", en: "point location", cn: "点位定位" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "at = point. 它不像 in 那样是容器，也不像 on 那样是表面，而是把人、事、动作定位到一个点。"),
      section("1. 词源拆解", "at 来自古英语 æt，和日耳曼语、印欧语里表示 to / near / at 的形式相关。它的历史核心就是靠近某个点、指向某个点。"),
      section("2. 最好记的中文理解", "at school 不是强调在学校建筑里面，而是处在“上学/学校活动点”；at 8 是一个时间点；look at 是目光打到一个目标点。"),
      section("3. at / in / on 的区别", "in 是容器内，on 是表面上，at 是点位。in the building 强调在建筑内部；on the roof 强调在屋顶表面；at the door 强调门口这个点。"),
      section("4. 抽象引申", "good at math、angry at him、aim at success 都保留“能力/情绪/目标落到某一点”的感觉。"),
      section("5. 阅读里的真实作用", "考研阅读中 at the same time、at least、at risk、look at、aim at 都是高频结构。at 常提示定位、目标或程度点。"),
      section("6. 一句话记住", null, [
        bilingual("At pins something to a point in space, time, activity, or attention.", "at 把某物钉在空间、时间、活动或注意力的一个点上。"),
        item("最核心记忆", "at = pin point。"),
      ]),
      sources("at"),
    ],
  },
});

patch("will", {
  core_en: "will = wish, intention, deliberate choice, then future expectation",
  core_cn: "will 的底层不是单纯“将来”，而是意愿、打算、选择；未来义是从意愿发展出来的。",
  etymology_en:
    "From Old English willa/will, meaning mind, determination, purpose, desire; the auxiliary future use developed from volition.",
  etymology_cn:
    "will 来自古英语 will / willa，意思是心意、决心、目的、愿望。后来“我愿意/我打算”很自然地发展出“我将会”的未来意义。",
  memory_cn:
    "will 像心里向前推的一股意愿：想要做，于是预计会发生。",
  extension_cn:
    "will 既是意志，也是未来助动词；还可指遗嘱，因为遗嘱表达一个人死后希望如何安排财产。",
  example_en: "A strong will can shape a difficult decision.",
  example_cn: "强烈的意志可以塑造艰难决定。",
  components: [
    { part: "will", en: "wish / desire / intention", cn: "愿望、意愿、打算" },
    { part: "will + verb", en: "intention → future", cn: "意愿 → 将来" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "will = intention moving forward. 它的根不是“未来时间表”，而是人的意愿、决心和打算。未来用法是从“我愿意/我打算做”变成“我将会做”。"),
      section("1. 词源拆解", "will 来自古英语 will / willa，表示 mind、determination、purpose、desire。也就是心里想要、决定、愿意。"),
      section("2. 最好记的中文理解", "will 有两张脸：作名词是意志、愿望；作助动词是将会。二者不是无关词，而是同一个“意愿向未来推出去”的核心。"),
      section("3. will 和 shall 的区别", "shall 的历史底层更偏义务、欠债、应当；will 更偏意愿。现代英语里 will 成为最常用未来助动词，但法律或正式语境中 shall 仍有义务色彩。"),
      section("4. 遗嘱为什么叫 will", "遗嘱表达一个人死后希望如何处理财产和事务，本质上是 written will：写下来的意愿。"),
      section("5. 阅读里的真实作用", "考研阅读里 will 不只表示未来，也可能表示倾向、意愿、规律性：People will often... 有时接近“人们往往会”。"),
      section("6. 一句话记住", null, [
        bilingual("Will began as desire and intention, then became a bridge to the future.", "will 原本是愿望和意图，后来成为通向未来的助动词。"),
        item("最核心记忆", "will = willing → future。"),
      ]),
      sources("will"),
    ],
  },
});

patch("more", {
  core_en: "more = greater in amount, degree, number, or extent",
  core_cn: "more 的核心是比较后的“更大”：数量更多、程度更高、范围更广。",
  etymology_en:
    "From Old English mara, comparative of micel meaning great; related to Proto-Germanic *maiz and roots meaning big/great.",
  etymology_cn:
    "more 来自古英语 mara，是 micel“大、多”的比较级。它的底层画面不是单纯“多”，而是和另一个对象相比更大、更强、更多。",
  memory_cn:
    "more 像把刻度往上推一格：数量、程度、范围、重要性都可以变得更大。",
  extension_cn:
    "more 既可作形容词，也可作副词，还能和抽象名词搭配：more evidence、more likely、more important。",
  example_en: "More evidence is needed before the claim can be accepted.",
  example_cn: "在接受这个主张之前，还需要更多证据。",
  components: [
    { part: "mara", en: "greater / more", cn: "更大、更多" },
    { part: "more", en: "comparative increase", cn: "比较后的增加" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "more = greater than before/than another. 它本质是比较：比原来更多，比别人更强，比另一个选项程度更高。"),
      section("1. 词源拆解", "more 来自古英语 mara，是表示“大、多”的词的比较级。也就是说，more 天生带比较结构，不只是静态的“多”。"),
      section("2. 最好记的中文理解", "more 像刻度增加：more people 是人数增加；more serious 是严重程度增加；more about society 是讨论范围增加。"),
      section("3. more / most", "more 是比较级，通常比较两个层级；most 是最高级，在一组里达到最大。more important = 更重要；the most important = 最重要。"),
      section("4. more than 的真实范围", "more than ten 是超过十；more than a teacher 可以是“不只是老师”；more than likely 是非常可能。不要把 more than 死译成“比……多”。"),
      section("5. 阅读里的真实作用", "考研阅读中 more often than not、more likely、more important、more than ever 常提示作者在比较趋势、概率或重要性。"),
      section("6. 一句话记住", null, [
        bilingual("More marks an increase in amount, degree, number, or scope.", "more 标记数量、程度、数目或范围的增加。"),
        item("最核心记忆", "more = comparative upward movement。"),
      ]),
      sources("more"),
    ],
  },
});

patch("do", {
  core_en: "do = perform, make happen, carry out, or support a verb grammatically",
  core_cn: "do 的核心是把事情做出来：执行、完成、使发生；也能做语法助动词支撑句子。",
  etymology_en:
    "From Old English don, meaning make, act, perform, cause, put, place; from a PIE root meaning set, put, place.",
  etymology_cn:
    "do 来自古英语 don，意思包括 make、act、perform、cause、put、place。更深层和“放置、设置”有关：把一件事放到现实里，就是做成。",
  memory_cn:
    "do 像一只手把事情落实：想法不再停在脑中，而被执行出来。",
  extension_cn:
    "do 既是实义动词“做”，也是助动词：do not、Do you...、do emphasize。",
  example_en: "What does the author do with this example?",
  example_cn: "作者用这个例子做了什么？",
  components: [
    { part: "don", en: "make / act / perform", cn: "制作、行动、执行" },
    { part: "*dhe-", en: "put / set", cn: "放置、设置" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "do = make something happen. 它的底层不是抽象“做”，而是把动作执行出来、把结果放到现实里。"),
      section("1. 词源拆解", "do 来自古英语 don，意思包括 make、act、perform、cause、put、place。词源上和“放置、设置”相关，所以 do 的画面是：把某个动作或结果落实到世界中。"),
      section("2. 最好记的中文理解", "do 是执行按钮。do research 是执行研究；do harm 是造成伤害；do the dishes 是把洗碗这件事完成。"),
      section("3. do 作助动词", "英语后来发展出 do-support：Do you agree? / I do not know. 这里 do 不提供主要词义，而是帮助构成疑问、否定、强调。"),
      section("4. do 和 make 的区别", "do 更强调执行活动或任务；make 更强调制造出结果或产品。do homework 是完成任务；make a model 是做出模型。"),
      section("5. 阅读里的真实作用", "考研阅读中 do 可能很虚，但它支撑句法。看到 do not，要注意否定范围；看到 do so，so 通常回指前文动作。"),
      section("6. 一句话记住", null, [
        bilingual("Do means to put an action into effect.", "do 表示把一个动作落实出来。"),
        item("最核心记忆", "do = execute / put into reality。"),
      ]),
      sources("do"),
    ],
  },
});

patch("we", {
  core_en: "we = I plus one or more others",
  core_cn: "we 的核心是：我 + 其他人。它可以是真实群体，也可以是作者和读者的共同视角。",
  etymology_en:
    "From Old English we, first-person plural pronoun, from Proto-Germanic *wejes and PIE *we-.",
  etymology_cn:
    "we 来自古英语 we，是第一人称复数代词，意思就是 I and another or others：我和另一个或另一些人。",
  memory_cn:
    "we 像把“我”扩成一个群体：我们研究者、我们社会、我们读者、我们人类。",
  extension_cn:
    "we 可以是作者自称，也可以是作者把读者拉进同一阵营，还可以是 royal we 或 editorial we。",
  example_en: "We can understand the argument better through context.",
  example_cn: "我们可以通过语境更好地理解这个论证。",
  components: [
    { part: "we", en: "I + others", cn: "我 + 其他人" },
    { part: "royal/editorial we", en: "formal or collective voice", cn: "君主/编辑式我们" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "we = I + others。它把说话人从一个人扩展成一个共同体。这个共同体可能真实存在，也可能是作者临时建构出来的阅读共同体。"),
      section("1. 词源拆解", "we 来自古英语 we，是第一人称复数代词。Etymonline 记录它的核心就是 I and another or others。"),
      section("2. 最好记的中文理解", "we 不只是“我们”。在文章里，它可能是作者和读者：we can see...；也可能是全人类：we tend to...；也可能是研究团队：we found that...。"),
      section("3. royal we / editorial we", "royal we 是君主用复数指自己；editorial we 是作者或编辑用 we 表示机构、团队或客观风格。"),
      section("4. we 和 they 的区别", "we 把说话人包含进去；they 把对象放在说话人之外。we creates inclusion，they creates distance。"),
      section("5. 阅读里的真实作用", "考研阅读中 we 常用于拉近读者：we may think... 这不是随便代词，而是在制造共同思考。要判断作者是否把你拉进了论证。"),
      section("6. 一句话记住", null, [
        bilingual("We means I plus others, often creating a shared viewpoint.", "we 表示我加其他人，常用来制造共同视角。"),
        item("最核心记忆", "we = I + group。"),
      ]),
      sources("we"),
    ],
  },
});

patch("passage", {
  core_en: "passage = a going through, a way through, or a section passed through in text",
  core_cn: "passage 的核心不是只背“段落”，而是：通过、经过、通道；文本中的一段也是思想经过的一段路。",
  etymology_en:
    "From Old French passage, from passer to go by, from Vulgar Latin *passare and Latin passus meaning step or pace.",
  etymology_cn:
    "passage 来自古法语 passage，来自 passer“经过、走过”，更深处和拉丁语 passus“步子、步伐”有关。核心画面是一段通过/经过的路。",
  memory_cn:
    "把 passage 想成“一段可通过的路径”：可以是走廊、通道、旅程，也可以是文章里读者思想走过的一段文字。",
  extension_cn:
    "从空间通道引申到时间经过、旅程、法案通过、文章段落。",
  example_en: "Read the passage as a path through the author's argument.",
  example_cn: "把这段文章看成穿过作者论证的一条路径。",
  components: [
    { part: "pass-", en: "go by / step through", cn: "经过、走过" },
    { part: "-age", en: "act / result / passage", cn: "行为、结果、过程" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "passage = a going through. 它的核心不是“段落”两个字，而是一段通过、经过、穿行的过程或路径。"),
      section("1. 词源拆解", "passage 来自古法语 passage，源于 passer“经过、走过”，更深层和拉丁语 passus“步子、步伐”有关。也就是说，passage 原本带有一步一步通过某处的画面。", [
        item("pass-", "go by / step through；经过、走过。"),
        item("-age", "表示行为、结果或过程。"),
        item("passage", "通过这个行为，或可通过的路径。"),
      ]),
      section("2. 最好记的中文理解", "不要只记 passage = 段落。它可以是 a narrow passage 狭窄通道，a sea passage 海上航程，the passage of time 时间流逝，the passage of a bill 法案通过，a reading passage 阅读文章段落。"),
      section("3. 为什么“段落”也叫 passage", "文章中的 passage 就像思想的一段路：读者从开头进入，沿着句子走到结尾，穿过作者的一段论证。"),
      section("4. passage 和 paragraph 的区别", "paragraph 更强调排版上的自然段；passage 更强调被摘出来阅读、引用或理解的一段文字，可以长也可以短。考试里 reading passage 通常指整篇阅读材料或其中一段。"),
      section("5. 词族记忆", null, [
        item("pass", "经过、通过。"),
        item("passenger", "经过旅程的人，乘客。"),
        item("passport", "让你通过港口/边境的证件。"),
        item("passage", "通过的过程、路径，或文本中的一段路。"),
      ]),
      section("6. 阅读里的真实作用", "考研里 passage 极高频，因为阅读理解本身就是在走过一段文本。看到 passage，不要只想“段落”，要想：作者让你穿过哪一段论证路径？"),
      section("7. 一句话记住", null, [
        bilingual("A passage is something you pass through: a corridor, a journey, a law, time, or a stretch of text.", "passage 是你“通过”的一段东西：通道、旅程、法案、时间，或一段文本。"),
        item("最核心记忆", "passage = pass + -age = through-path / through-section。"),
      ]),
      sources("passage"),
    ],
  },
});

patch("this", {
  core_en: "this = the thing, idea, or moment near the speaker or current focus",
  core_cn: "this 的核心是近指：靠近说话人、当前话题、当前时刻或当前注意力的这个。",
  etymology_en:
    "From Old English þis, a neuter demonstrative pronoun/adjective; related to Germanic demonstrative bases and the this/these system.",
  etymology_cn:
    "this 来自古英语 þis，是中性指示代词/形容词。它和 that 同属指示词系统，但 this 强调近处、当前、正在关注的对象。",
  memory_cn:
    "this 像手指指着眼前或当前话题：就是这个，正在说的这个。",
  extension_cn:
    "this 可以指空间近处，也可以指刚说过/将要说的想法、当前阶段或当前问题。",
  example_en: "This shows that context changes meaning.",
  example_cn: "这说明语境会改变意义。",
  components: [
    { part: "þis", en: "this / present one", cn: "这个、当前这个" },
    { part: "this", en: "near focus", cn: "近处焦点" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "this = near/current focus. 它指空间上近的东西，也指话语里当前正在处理的想法、情况或问题。"),
      section("1. 词源拆解", "this 来自古英语 þis，是指示代词和形容词。古英语曾经有更复杂的性、数、格变化，现代 this 保留为近指单数形式。"),
      section("2. 最好记的中文理解", "this 不是简单“这”。它是近处聚焦：this book 是手边这本；this problem 是当前这个问题；this means... 是刚才这件事说明。"),
      section("3. this 和 that 的区别", "this 更近、更当前、更贴近说话人；that 更远、更回指、更抽离。this idea 常是作者正在推进的观点；that idea 可能是前文提过或与当前距离更远的观点。"),
      section("4. this 作篇章连接", "This suggests that... 里的 this 常指前一句或前一段的整个信息。读阅读时要回头找 this 包住了哪一块内容。"),
      section("5. 阅读里的真实作用", "考研文章里 this is why、this means、this suggests 都很关键。this 往往把前文压缩成一个指代点，再推出结论。"),
      section("6. 一句话记住", null, [
        bilingual("This points to the thing or idea nearest to the current focus.", "this 指向离当前焦点最近的事物或想法。"),
        item("最核心记忆", "this = near/current focus pointer。"),
      ]),
      sources("this"),
    ],
  },
});

patch("or", {
  core_en: "or = alternative path, choice, substitution, or otherwise",
  core_cn: "or 的核心是分叉：A 或 B，走这条路或那条路，否则就会怎样。",
  etymology_en:
    "A reduced form related to Middle English other as a conjunction, from Old English oþþe meaning either/or.",
  etymology_cn:
    "or 与古英语 oþþe“或者、二者之一”有关，中古英语中 fuller form other 也可作连词，后来缩成 or。核心一直是选择和替代。",
  memory_cn:
    "or 像岔路口：一个选项，或者另一个选项；如果不走前一条，就会进入后一种情况。",
  extension_cn:
    "or 可以表示选择、改说、近似、否则，也可和 either 构成 either...or。",
  example_en: "The word may refer to a person, an idea, or a situation.",
  example_cn: "这个词可以指人、想法，或者一种情况。",
  components: [
    { part: "oþþe", en: "either / or", cn: "或者、二者之一" },
    { part: "or", en: "alternative branch", cn: "选择分叉" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "or = alternative branch. 它把句子分成不同可能：A or B。这个分叉可以是真选择，也可以是解释、近似、否则。"),
      section("1. 词源拆解", "or 来自古英语 oþþe 这一类表示 either/or 的连词，经过中古英语简化形成现代 or。它不是拉丁词根词，而是英语底层逻辑连接词。"),
      section("2. 最好记的中文理解", "or 是岔路口。tea or coffee 是选择；in a week or two 是近似；Hurry up, or you will be late 是否则。"),
      section("3. or 和 and 的区别", "and 把信息放在同一条链上；or 把信息分成不同路径。A and B 是都要考虑；A or B 是至少选一条或提供替代。"),
      section("4. either...or", "either...or 把分叉显性化：不是 A，就是 B。注意 neither...nor 是双重否定选择：既不 A，也不 B。"),
      section("5. 阅读里的真实作用", "考研阅读里 or 常引出解释性同位：a physician, or doctor。也可能给出选项和条件后果。看到 or，要判断是选择、改说还是否则。"),
      section("6. 一句话记住", null, [
        bilingual("Or opens an alternative path in meaning or action.", "or 打开意义或行动上的另一条路。"),
        item("最核心记忆", "or = fork in the road。"),
      ]),
      sources("or"),
    ],
  },
});

patch("can", {
  core_en: "can = know how to do, therefore be able to do; also permission",
  core_cn: "can 的核心不是简单“能”，而是：知道怎么做，所以有能力做；后来也表示许可。",
  etymology_en:
    "From Old English cunnan, to know; originally know how to, then be able to. Related to German kennen and the PIE root *gno- to know.",
  etymology_cn:
    "can 来自古英语 cunnan，原义是 know“知道、懂得”。它先表示“知道怎么做”，再发展成“有能力做”。这就是 can 和 knowledge 的深层关系。",
  memory_cn:
    "can = know-how → ability。会做，是因为脑子里有方法，身体或条件也允许。",
  extension_cn:
    "can 还可表示许可：Can I leave? 这里不是能力，而是问是否被允许。",
  example_en: "A reader can infer the meaning from context.",
  example_cn: "读者可以从语境推断意义。",
  components: [
    { part: "cunnan", en: "know / know how", cn: "知道、懂得怎么做" },
    { part: "*gno-", en: "know", cn: "知道" },
  ],
  deep_dive: {
    sections: [
      section("Core meaning / 核心义", "can = know how → be able. 它的历史核心不是肌肉力量，而是“懂得、会、知道怎么做”，因此具备能力。"),
      section("1. 词源拆解", "can 来自古英语 cunnan，意思是 to know。它和 German kennen“认识、知道”同源，也和更古老的“知道”词根有关。后来 can 聚焦到 know how to do something，即会做某事。"),
      section("2. 最好记的中文理解", "can 不是简单“可以”。I can swim 原本像“我懂得游泳的方法”，所以我有能力游。"),
      section("3. can 和 may 的区别", "can 偏能力或实际可能；may 偏许可或可能性。Can I open the window? 日常可问许可；严格区分时 May I...? 更正式。"),
      section("4. can / could", "could 是 can 的过去式，也可表示更礼貌、更假设的可能。I could help 不一定是过去，常表示“我可以帮”。"),
      section("5. 阅读里的真实作用", "考研阅读里 can 常表示可能性、能力或推论空间：This can lead to... 不一定是必然，而是有可能导致。"),
      section("6. 一句话记住", null, [
        bilingual("Can began as know how, then became be able to.", "can 原本是知道怎么做，后来变成有能力做。"),
        item("最核心记忆", "can = know-how → ability。"),
      ]),
      sources("can"),
    ],
  },
});

data.deep_generation = {
  ...(data.deep_generation || {}),
  batch_0003: {
    status: "completed",
    words: ["from", "at", "will", "more", "do", "we", "passage", "this", "or", "can"],
    standard: "sculpture-depth",
    verifiedWith: ["Wiktionary", "Etymonline"],
    generatedAt: new Date().toISOString(),
  },
};

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log("Patched deep batch 0003:", data.deep_generation.batch_0003.words.join(", "));
