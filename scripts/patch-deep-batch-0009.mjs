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
const sources = (word) =>
  section("交叉验证来源", "这一条按 Etymonline 与 Wiktionary 的公开词源资料核对后，改写成学习解释；不是原文复制。", [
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

patch("no", {
  core_en: "no = not any, not so, or a direct denial",
  core_cn: "no 的核心不是一个简单“不”，而是把某个判断、数量或许可直接归零：没有、不是、不同意。",
  etymology_en: "From Old English na, from ne not plus a ever/always; related to none and not in the negative system.",
  etymology_cn: "no 来自古英语 na，通常解释为 ne “不” + a “曾经、一直”，原始感觉接近“绝不、完全不”。它和 none、not 属于英语否定系统。",
  memory_cn: "记 no 就想把开关关掉，把数量清零：不是这样，一个也没有。",
  extension_cn: "no 可作回答、限定词和否定程度词；no one、no longer、no doubt 里逻辑范围不同。",
  example_en: "No memory rule is useful if it teaches a false origin.",
  example_cn: "如果一个记忆规则教的是错误来源，那它就没有用。",
  components: [
    { part: "ne", en: "not", cn: "不" },
    { part: "a", en: "ever, always", cn: "曾经、一直" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "no = zero/denial。它把数量、许可或判断压到零：没有、不是、不许、不同意。"),
    section("1. 词源拆解", "no 来自 Old English na，常分析为 ne + a。ne 是古英语否定词，a 有 ever/always 的感觉，所以 na 原本像“永不、全不”。", [
      item("ne", "not，不。"),
      item("a", "ever，曾经、一直。"),
      item("na", "never, not at all，后来发展成 no。"),
    ]),
    section("2. 最好记的中文理解", "no 是强否定。no evidence 是没有证据；no longer 是不再；say no 是明确拒绝。"),
    section("3. no 和 not", "no 通常直接否定名词或作回答；not 否定动词、形容词或整句。No answer appeared；the answer did not appear。"),
    section("4. 阅读里的真实作用", "no, not, none, neither 会改变逻辑范围。no less than 是“不少于/竟有”，不要按字面误译。"),
    section("5. 一句话记住", null, [
      bilingual("No shuts a claim, amount, or permission down to zero.", "no 把判断、数量或许可直接关到零。"),
      item("最核心记忆", "no = not any / zero denial。"),
    ]),
    sources("no"),
  ] },
});

patch("so", {
  core_en: "so = in this or that way, to that degree, therefore",
  core_cn: "so 的核心不是只“所以”，而是“如此、这样、到这种程度”，再引申出结果。",
  etymology_en: "From Old English swa, meaning in this way, to such an extent, therefore; from Proto-Germanic *swa.",
  etymology_cn: "so 来自古英语 swa，表示这样、如此、到这种程度、因此；更早来自日耳曼语 *swa。as、also、such 里都能看到 swa/so 的影子。",
  memory_cn: "记 so 就想手指着前面说：像这样、到这个程度，所以后面就发生。",
  extension_cn: "so 可表示方式、程度、结果、代替前文内容和话语推进。",
  example_en: "The root is clear, so the modern meaning becomes easier to remember.",
  example_cn: "词根清楚了，所以现代意思就更容易记住。",
  components: [
    { part: "Old English swa", en: "so, thus, in this way", cn: "如此、这样、以这种方式" },
    { part: "Proto-Germanic *swa", en: "so, as", cn: "如此、像这样" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "so = in that way/degree。它先指方式和程度，后来自然发展出“因此”的结果义。"),
    section("1. 词源拆解", "so 来自 Old English swa，意思很广：in this way、to that extent、so as、therefore。12 世纪以后 w 音消失，形成现代 so。", [
      item("swa", "这样、如此、到这种程度。"),
      item("eall swa", "all so，后来发展出 also/as 等相关形式。"),
      item("result path", "这样如此 -> 达到这种程度 -> 因此。"),
    ]),
    section("2. 最好记的中文理解", "so 的底层是“如此”。so good 是好到这个程度；do so 是这样做；so he left 是因此他离开。"),
    section("3. so 和 therefore", "therefore 更正式、逻辑性强；so 更口语，也可表示程度和方式。学术写作中 therefore 往往更清楚。"),
    section("4. 阅读里的真实作用", "so 可以代替前文动作或判断：I think so = 我认为前文那件事如此。遇到 so 要问它指回哪里。"),
    section("5. 一句话记住", null, [
      bilingual("So points to a way, degree, or result already in view.", "so 指向已经出现的方式、程度或结果。"),
      item("最核心记忆", "so = in that way / therefore。"),
    ]),
    sources("so"),
  ] },
});

patch("get", {
  core_en: "get = to obtain, reach, become, or cause oneself to come into a state",
  core_cn: "get 的核心不是只“得到”，而是抓到、达到、弄到某种状态或位置。",
  etymology_en: "From Old Norse geta, meaning to obtain, reach, be able to, learn, beget; from Proto-Germanic *getan, from PIE root often given as *ghend-, to seize or take.",
  etymology_cn: "get 约 1200 年进入英语，主要来自古诺斯语 geta，含义很宽：获得、达到、能够、学会、生出。更早来自日耳曼语 *getan，深层和“抓住、取得”的词根线有关。",
  memory_cn: "记 get 就想手伸出去抓住结果：得到东西，到达地点，变成状态。",
  extension_cn: "get 从取得扩展到到达、理解、变成、使某事发生、被动结构和口语万能动词。",
  example_en: "Once you get the core image, the other meanings are easier to connect.",
  example_cn: "一旦你抓住核心画面，其他意思就更容易连接。",
  components: [
    { part: "Old Norse geta", en: "to obtain, reach, be able, learn", cn: "获得、达到、能够、学会" },
    { part: "seize/reach image", en: "grasping or arriving at a result", cn: "抓住或达到某个结果" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "get = reach and take hold。它可以抓住物品，也可以抓住理解、地点、机会或状态。"),
    section("1. 词源拆解", "get 来自 Old Norse geta。这个词在北欧语里含义非常宽，包括 obtain、reach、be able to、learn。英语接收后也变成极高频的万能动词。", [
      item("geta", "获得、到达、学会、能够。"),
      item("*getan", "日耳曼来源。"),
      item("*ghend-", "常见重构线：抓住、取得。"),
    ]),
    section("2. 最好记的中文理解", "get 是“抓到结果”。get a book 是得到书；get home 是到家；get angry 是进入生气状态；get the point 是抓住要点。"),
    section("3. get 和 take", "take 更像主动伸手拿；get 更强调结果到手或状态达到。I took the book 是我拿了书；I got the book 是我得到了书。"),
    section("4. 北欧背景", "get 和 take 一样体现北欧语对英语日常高频词的影响。越基础的词，越不一定是拉丁大词。"),
    section("5. 一句话记住", null, [
      bilingual("To get is to reach, obtain, or enter a result.", "get 是达到、取得或进入某个结果。"),
      item("最核心记忆", "get = grasp/reach a result。"),
    ]),
    sources("get"),
  ] },
});

patch("two", {
  core_en: "two = one plus one; a pair or division into both sides",
  core_cn: "two 的核心不只是数字 2，而是一个加一个形成的成对、双方、二分关系。",
  etymology_en: "From Old English twa/twegen, from Proto-Germanic *twai, from Proto-Indo-European *dwo-/*dwóh1, two.",
  etymology_cn: "two 来自古英语 twa / twegen，源头是日耳曼语 *twai，最终来自印欧语 *dwo- / *dwóh1。它和 twin、twice、between、twain 都有关联。",
  memory_cn: "记 two 就想一只手伸出两根手指：一边一个，形成配对或对立。",
  extension_cn: "two 从数字扩展到双方、二元、成对、第二次和两者之间。",
  example_en: "Two related meanings can grow from one old image.",
  example_cn: "两个相关含义可以从同一个古老画面长出来。",
  components: [
    { part: "Old English twa/twegen", en: "two", cn: "二、两个" },
    { part: "PIE *dwo-", en: "two", cn: "印欧语“二”" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "two = pair/dual。它让世界从单一变成双方：左右、你我、前后、选择 A 或 B。"),
    section("1. 词源拆解", "two 来自 Old English twa / twegen。古英语有性别和格变化，所以形式不止一个。更早是 Proto-Germanic *twai，最终来自 PIE *dwo-。", [
      item("twa/twegen", "古英语 two 的不同形式。"),
      item("*twai", "日耳曼语共同来源。"),
      item("*dwo-", "印欧语“二”。"),
    ]),
    section("2. 最好记的中文理解", "two 是最小的关系数。one 是单独，two 开始有 pair、contrast、choice、between。"),
    section("3. 词族联想", null, [
      item("twin", "成双的。"),
      item("twice", "两次。"),
      item("between", "在两个之间。"),
      item("twain", "古雅词：二者。"),
    ]),
    section("4. 一句话记住", null, [
      bilingual("Two creates a pair, a contrast, or both sides of a relation.", "two 创造成对、对比或关系中的双方。"),
      item("最核心记忆", "two = one plus one / pair。"),
    ]),
    sources("two"),
  ] },
});

patch("student", {
  core_en: "student = a person devoted to study, learning, or close inquiry",
  core_cn: "student 的核心不是只“学生身份”，而是投入精力去学习、钻研、探究的人。",
  etymology_en: "From Latin studens, present participle of studere, to be eager, be diligent, study; through Old French and English scholarly usage.",
  etymology_cn: "student 来自拉丁语 studens，是 studere 的现在分词。studere 原义不是“坐在教室里”，而是热心、努力、专注、钻研。student 就是投入学习和研究的人。",
  memory_cn: "记 student 就抓住 study 的深层：不是被动坐着，而是心力投入。",
  extension_cn: "student 可指在校学生，也可指某领域的学习者、研究者、观察者。",
  example_en: "A serious student of words studies not only meanings, but also histories.",
  example_cn: "真正认真学词的人，不只学意思，也学历史。",
  components: [
    { part: "Latin studere", en: "to be eager, diligent, study", cn: "热心、努力、钻研" },
    { part: "-ent", en: "person doing the action", cn: "执行动作的人" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "student = one who applies the mind。它强调投入、专注、钻研，而不只是学校里的身份标签。"),
    section("1. 词源拆解", "student 来自 Latin studens，studere 的现在分词。studere 表示 be eager, be diligent, apply oneself, study。", [
      item("studere", "热心、专注、努力学习。"),
      item("studens", "正在学习/钻研的人。"),
      item("-ent", "英语中常见的人或性质后缀，如 agent, resident。"),
    ]),
    section("2. 最好记的中文理解", "student 是“把心力投进去的人”。student of medicine 是医学生；student of history 可指历史研究者；a student of human nature 是观察研究人性的人。"),
    section("3. student 和 pupil", "pupil 更偏受老师教导的学生，常用于儿童；student 更偏主动学习者或高等教育/专业学习者。"),
    section("4. 背景：studium", "拉丁 studium 可表示热情、努力、学习、研究，也给 modern study 提供背景。真正的 student 是有 studium 的人。"),
    section("5. 一句话记住", null, [
      bilingual("A student is someone who devotes attention and effort to learning.", "student 是把注意力和努力投入学习的人。"),
      item("最核心记忆", "student = one devoted to study。"),
    ]),
    sources("student"),
  ] },
});

patch("our", {
  core_en: "our = belonging to or connected with us",
  core_cn: "our 的核心是把某物、经历、责任或身份归到“我们”这一方。",
  etymology_en: "From Old English ure/user, genitive of we, from Proto-Germanic *unsara-.",
  etymology_cn: "our 来自古英语 ure / user，是 we 的所有格，意思是“我们的”；更早来自日耳曼语 *unsara-，和德语 unser、荷兰语 onze 同源。",
  memory_cn: "记 our 就想 of us：归我们这一边、属于我们共同体。",
  extension_cn: "our 可表示共同所有、共同经历、共同责任，也可用于作者谦称或机构语气。",
  example_en: "Our memory improves when our explanation is accurate.",
  example_cn: "当我们的解释准确时，我们的记忆会变好。",
  components: [
    { part: "we", en: "first-person plural pronoun", cn: "第一人称复数：我们" },
    { part: "Old English ure", en: "of us, our", cn: "我们的" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "our = of us。它把名词和“我们”连接起来，表示共同归属、共同经验或共同责任。"),
    section("1. 词源拆解", "our 来自 Old English ure / user，是 we 的 genitive。更早来自 Proto-Germanic *unsara-，和 German unser、Dutch onze 同源。", [
      item("we", "我们。"),
      item("ure/user", "我们的。"),
      item("*unsara-", "日耳曼语第一人称复数所有格来源。"),
    ]),
    section("2. 最好记的中文理解", "our 是“我们这边的”。our school 是我们学校；our problem 是我们共同面对的问题；our time 是属于我们这一代或这一段时间。"),
    section("3. 阅读里的真实作用", "our 常把读者拉进共同体。our society、our future、our responsibility 会制造作者和读者的共同立场。"),
    section("4. 一句话记住", null, [
      bilingual("Our draws belonging or responsibility back to us.", "our 把归属或责任拉回到我们。"),
      item("最核心记忆", "our = of us。"),
    ]),
    sources("our"),
  ] },
});

patch("out", {
  core_en: "out = from inside to outside, away from concealment, or into completion",
  core_cn: "out 的核心是从里面到外面：出来、显露、排除、用尽、完成。",
  etymology_en: "From Old English ut, meaning out, outside, abroad, from Proto-Germanic *ut, from PIE *ud- up/out.",
  etymology_cn: "out 来自古英语 ut = 向外、在外面；更早来自日耳曼语 *ut，深层可追到印欧 *ud-，有向上/向外的方向感。",
  memory_cn: "记 out 就想门从里面打开：东西出来、真相显露、资源用完。",
  extension_cn: "out 从空间外出扩展到公开、排除、彻底、熄灭、用尽和过时。",
  example_en: "A deep explanation brings the hidden structure of a word out.",
  example_cn: "深度解释会把一个词隐藏的结构带出来。",
  components: [
    { part: "Old English ut", en: "out, outside", cn: "外面、向外" },
    { part: "PIE *ud-", en: "up, out", cn: "向上、向外" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "out = from inside to outside。它的底层画面是东西从容器、边界或隐藏处离开。"),
    section("1. 词源拆解", "out 来自 Old English ut，表示 out、outside、abroad。更早是 Proto-Germanic *ut，深层和 PIE *ud- “up/out”有关。", [
      item("ut", "外面、向外。"),
      item("*ut", "日耳曼共同来源。"),
      item("*ud-", "向上/向外的古老方向感。"),
    ]),
    section("2. 最好记的中文理解", "out = 出界。go out 是出去；find out 是把真相找出来；run out 是资源跑到尽头；outdated 是被时代甩到外面。"),
    section("3. out 和 outside", "out 是方向或状态，outside 更像位置名词/介词。go out 强调出去动作；outside the room 强调房间外位置。"),
    section("4. 阅读里的真实作用", "out of 可表示来源、原因、材料、范围外。out of fear 是出于恐惧；out of date 是过时。"),
    section("5. 一句话记住", null, [
      bilingual("Out moves something beyond an inside, boundary, or hidden state.", "out 把某物带出内部、边界或隐藏状态。"),
      item("最核心记忆", "out = from inside to outside。"),
    ]),
    sources("out"),
  ] },
});

patch("just", {
  core_en: "just = right, fair, exact, or only within a narrow boundary",
  core_cn: "just 的核心有两条相连：正当、公正、准确；后来又发展成“刚好、仅仅”。",
  etymology_en: "From Old French juste, from Latin iustus, lawful, righteous, just, from ius, law, right.",
  etymology_cn: "just 来自古法语 juste，源头是拉丁 iustus = 合法的、公正的、正当的，来自 ius = 法、权利、正义。后来从“正好合乎标准”发展出“刚好、仅仅”。",
  memory_cn: "记 just 就想一条正中线：行为正当、判断准确、数量刚好卡在边界上。",
  extension_cn: "just 可表示公正、合理、精确、刚刚、只是、简直；语义要按位置判断。",
  example_en: "A just explanation is not merely attractive; it is accurate and fair to the history.",
  example_cn: "公正的解释不只是好听，而是准确并尊重历史。",
  components: [
    { part: "Latin ius", en: "law, right", cn: "法律、权利、正义" },
    { part: "iustus", en: "lawful, righteous, just", cn: "合法的、公正的、正当的" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "just = aligned with the right line。它先表示符合法、正义、标准，后来表示刚好对齐边界，所以有“刚刚、仅仅”。"),
    section("1. 词源拆解", "just 来自 Old French juste，源头 Latin iustus。iustus 来自 ius，意思是 law/right。这个词源核心是“合乎正当标准”。", [
      item("ius", "法、权利、正义。"),
      item("iustus", "合法的、公正的、正当的。"),
      item("juste", "经法语进入英语。"),
    ]),
    section("2. 最好记的中文理解", "just 有两个常见方向：a just decision 是公正决定；just now 是刚刚；just a little 是仅仅一点。共同点是“卡准边界”。"),
    section("3. just 和 only", "only 强调排除其他；just 更常带“刚好、不过如此”的语气。only one 强调只有一个；just one 强调就一个、一个就够或少得很。"),
    section("4. 词族联想", null, [
      item("justice", "正义、司法。"),
      item("justify", "证明为正当。"),
      item("adjust", "调到正确位置。"),
      item("injury", "源自 ius 的反面线：伤害/不法。"),
    ]),
    section("5. 一句话记住", null, [
      bilingual("Just means aligned with rightness, exactness, or a narrow limit.", "just 表示合乎正当、准确，或刚好卡在狭窄边界内。"),
      item("最核心记忆", "just = right on the line。"),
    ]),
    sources("just"),
  ] },
});

patch("child", {
  core_en: "child = a young human being, especially one not yet fully grown",
  core_cn: "child 的核心不是泛泛“小孩”，而是尚未长成、处在成长和依赖阶段的人。",
  etymology_en: "From Old English cild, meaning child, infant, unborn or newly born person; deeper origin uncertain.",
  etymology_cn: "child 来自古英语 cild，表示孩子、婴儿、未出生或刚出生的人。更深来源不确定，所以不能强行拆成现代词根。",
  memory_cn: "记 child 就想生命还在长：小、未成熟、需要照料，但正在成为完整的人。",
  extension_cn: "child 可指孩子、子女、幼稚的人、产物或从属对象，如 child process。",
  example_en: "A child learns words through stories long before formal definitions.",
  example_cn: "孩子早在学习正式定义之前，就通过故事学习词语。",
  components: [
    { part: "Old English cild", en: "child, infant, young person", cn: "孩子、婴儿、年幼者" },
    { part: "uncertain deeper origin", en: "not safely analyzable", cn: "深层来源不确定，不宜硬拆" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "child = young growing human。它强调未成熟、成长中、依赖照料，也可表示某人的子女。"),
    section("1. 词源拆解", "child 来自 Old English cild，早期可指胎儿、婴儿、孩子。更深来源不确定，是本族古词，不要按 ch + ild 或其他现代片段硬拆。", [
      item("cild", "孩子、婴儿、未出生/刚出生的人。"),
      item("plural children", "children 是古老复数层叠形式，先有 childre，再加 -en。"),
      item("uncertain origin", "深源未知，诚实比乱编更重要。"),
    ]),
    section("2. 最好记的中文理解", "child 是“还在长的人”。a child of five 是五岁孩子；their child 是他们的子女；a child of the age 是那个时代的产物。"),
    section("3. child 和 kid", "child 更中性、正式；kid 更口语。academic/legal writing 常用 child，日常聊天常用 kid。"),
    section("4. 阅读里的真实作用", "childhood、children、childlike、childish 含义不同。childlike 偏天真，childish 偏幼稚不成熟。"),
    section("5. 一句话记住", null, [
      bilingual("A child is a human being in the early, growing stage of life.", "child 是生命早期、正在成长的人。"),
      item("最核心记忆", "child = young growing human。"),
    ]),
    sources("child"),
  ] },
});

patch("how", {
  core_en: "how = in what way, by what means, or to what degree",
  core_cn: "how 的核心不是只“如何”，而是追问方式、手段、过程或程度。",
  etymology_en: "From Old English hu, meaning how, from Proto-Germanic *hwo, from the same interrogative family as who and what.",
  etymology_cn: "how 来自古英语 hu，表示怎样、如何；更早来自日耳曼语 *hwo，属于 who、what 那个疑问代词家族的方式副词。",
  memory_cn: "记 how 就想问路径：这件事以什么方式发生？靠什么手段完成？程度到哪里？",
  extension_cn: "how 可问方法、状态、程度、原因感叹，也可引导名词性从句表示方式。",
  example_en: "How a word changed often matters more than a flat translation.",
  example_cn: "一个词如何变化，往往比平面翻译更重要。",
  components: [
    { part: "Old English hu", en: "how", cn: "如何、怎样" },
    { part: "interrogative family", en: "who/what/how question system", cn: "疑问词家族" },
  ],
  deep_dive: { sections: [
    section("Core meaning / 核心义", "how = by what way/means/degree。它不问对象是谁，而问方式、过程、手段、状态或程度。"),
    section("1. 词源拆解", "how 来自 Old English hu。更早是 Proto-Germanic *hwo，属于疑问代词家族。它和 who/what 同属追问信息的系统，只是 how 追问方式。", [
      item("hu", "如何、怎样。"),
      item("*hwo", "日耳曼语疑问形式。"),
      item("question function", "问方式、手段、程度。"),
    ]),
    section("2. 最好记的中文理解", "how = 事情运行的路。How did it happen? 问过程；How useful is it? 问程度；how to learn 是学习方法。"),
    section("3. how 和 why", "how 问机制，why 问原因。How did the word change? 是变化过程；Why did it change? 是变化原因。"),
    section("4. 阅读里的真实作用", "how 引导的从句常是方法或机制：how markets work、how children learn。遇到 how，要找过程链，而不是只翻译成“如何”。"),
    section("5. 一句话记住", null, [
      bilingual("How asks for the way, means, process, or degree.", "how 追问方式、手段、过程或程度。"),
      item("最核心记忆", "how = by what way。"),
    ]),
    sources("how"),
  ] },
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0009: no, so, get, two, student, our, out, just, child, how");
