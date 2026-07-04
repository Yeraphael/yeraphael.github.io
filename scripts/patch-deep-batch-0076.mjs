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
const sources = (word) => section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);

function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    ...c,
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
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${encodeURIComponent(word)}`, `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`] },
  };
}

patch("failure", {
  core_en: "failure = the state of not doing, reaching, or working as intended",
  core_cn: "failure 的核心是“该做到却没做到”：目标没达成、机器没运转、职责没履行。",
  etymology_en: "From fail + -ure; fail from Old French falir, to be lacking, miss, not succeed, from Latin fallere, deceive, disappoint.",
  etymology_cn: "failure 来自 fail + -ure。fail 的历史里有 lacking、miss、disappoint 的感觉：缺了一环、没对上目标，于是让期待落空。",
  memory_cn: "记 failure，就想桥中间缺了一块：原本应该连过去，但关键处断了，所以没完成。",
  extension_cn: "fail 是失败/未能做到；failing 是缺点；fallacy 也来自 fallere 的欺骗、误导意义场。",
  example_en: "Failure is the result when performance falls short of what was expected.",
  example_cn: "failure 是表现没有达到预期时产生的结果。",
  components: [{ part: "fail", en: "be lacking, miss, not succeed", cn: "缺失、错过、未成功" }, { part: "-ure", en: "state or result", cn: "状态或结果" }],
  core: "failure = falling short of expected success. 核心是“未达成”。",
  ety: "failure 的重点不是“我不好”，而是 expectation gap：有一个应达到的标准，实际没有达到。考试、计划、设备、制度都可能 failure。",
  mem: "heart failure 是心力衰竭；failure to act 是未能行动；learn from failure 是从失败中学习。",
  cmp: "failure 和 mistake：mistake 是错误动作或判断；failure 是结果层面的未成功。一个 mistake 可能导致 failure，但二者不等同。",
  read: "阅读里 failure 常用于制度、市场、技术和个人目标。看到 failure，要找预期标准和实际缺口。",
  one_en: "Failure is the state or result of falling short of an intended goal or function.",
  one_cn: "failure 是没有达到预期目标或功能的状态/结果。",
  hook: "failure = fail + ure = result of not reaching.",
});

patch("composition", {
  core_en: "composition = something put together from parts; also the act of composing",
  core_cn: "composition 的核心是“把部分放到一起形成整体”：构成、作文、乐曲、成分。",
  etymology_en: "From Latin compositionem, a putting together, from componere, from com- together + ponere put.",
  etymology_cn: "composition 来自 com- = together，ponere = put。原始画面是把不同部分放在一起，形成文章、音乐、材料或整体结构。",
  memory_cn: "记 composition，就想把积木一块块摆好，最后成一座完整建筑。",
  extension_cn: "compose 是组成/创作；component 是组成部分；position、deposit、opposite 都和 ponere/place 有关。",
  example_en: "A composition is an arranged whole made by putting parts together.",
  example_cn: "composition 是把部分安排在一起形成的整体。",
  components: [{ part: "com-", en: "together", cn: "共同、一起" }, { part: "ponere/posit", en: "put, place", cn: "放置、安排" }, { part: "-ion", en: "act or result", cn: "行为或结果" }],
  core: "composition = putting parts together. 核心是“组合成整体”。",
  ety: "composition 的 posit 就是 place。写作文是把词句和观点放在一起；音乐创作是把音符放在一起；化学组成是成分放在一起。",
  mem: "chemical composition 是化学成分；English composition 是英语作文；musical composition 是音乐作品。",
  cmp: "composition 和 structure：composition 强调由哪些部分组成；structure 强调这些部分怎样排列和相互支撑。",
  read: "阅读里 composition 常用于材料、人口、文章和艺术。看它问的是成分、作品，还是创作行为。",
  one_en: "Composition is the act or result of putting parts together into a whole.",
  one_cn: "composition 是把部分放在一起成为整体的行为或结果。",
  hook: "composition = com + posit = put together.",
});

patch("attend", {
  core_en: "attend = to stretch attention toward; to be present or take care of",
  core_cn: "attend 的核心是“把注意力伸向某处”：出席、关注、照看。",
  etymology_en: "From Old French atendre, from Latin attendere, to give heed to, from ad- to + tendere stretch.",
  etymology_cn: "attend 来自 ad- = to，tendere = stretch。注意力像一根线伸向目标；人到场听会、照看病人，都是把自己和注意力投向那里。",
  memory_cn: "记 attend，就想耳朵和眼睛被一根线拉向讲台或需要照看的人。",
  extension_cn: "attention 是注意力；tend 是趋向/照料；extend、intend、pretend 都和 tendere/stretch 有关。",
  example_en: "To attend is to direct presence or attention toward someone or something.",
  example_cn: "attend 是把到场或注意力指向某人某事。",
  components: [{ part: "ad-/at-", en: "to, toward", cn: "向、朝" }, { part: "tendere/tend", en: "stretch", cn: "伸展、拉向" }],
  core: "attend = stretch attention toward. 核心是“到场并关注”。",
  ety: "attend 的 tend 是 stretch。attend a meeting 是人和注意力都到场；attend to a patient 是把照料伸向病人；attend to details 是注意细节。",
  mem: "attend class 是上课；attend to business 是处理事务；attend a ceremony 是出席典礼。",
  cmp: "attend 和 participate：attend 强调到场或关注；participate 强调参与其中并发挥作用。",
  read: "阅读里 attend to 尤其重要，常表示关注/处理，而不是“参加到”。",
  one_en: "To attend is to stretch one's presence or attention toward a place, task, or person.",
  one_cn: "attend 是把到场、注意或照料伸向某处、某事或某人。",
  hook: "attend = ad + tendere = stretch toward.",
});

patch("critical", {
  core_en: "critical = judging carefully; also decisive or extremely important",
  core_cn: "critical 的核心是“分辨判断到关键处”：可批判，也可关键、危急。",
  etymology_en: "From Greek kritikos, able to judge, from krinein, to separate, decide, judge.",
  etymology_cn: "critical 来自 Greek krinein = separate/judge。先把事物分开辨别，再作判断；在关键节点上，这种判断决定结果，所以 critical 又是关键的、危急的。",
  memory_cn: "记 critical，就想医生在危急时刻判断病情：既要分辨，也决定生死走向。",
  extension_cn: "critic 是评论家；criterion 是标准；crisis 是危机，原义也有转折判断点。",
  example_en: "Critical means involving judgment, close evaluation, or a decisive point.",
  example_cn: "critical 表示涉及判断、细致评估或决定性节点。",
  components: [{ part: "krinein/crit-", en: "separate, judge, decide", cn: "分辨、判断、决定" }, { part: "-al", en: "related to", cn: "与……有关" }],
  core: "critical = judging/separating at a decisive point. 核心是“判断关键”。",
  ety: "critical 的 crit 不是单纯骂人，而是 judge。critical thinking 是会分辨判断；critical moment 是决定走向的时刻；critical condition 是病情危急。",
  mem: "critical review 是批判性评论；critical factor 是关键因素；critical condition 是危急状态。",
  cmp: "critical 和 important：important 是重要；critical 更强，表示决定结果、必须准确判断或接近危机。",
  read: "考研阅读里 critical 常有三种：批判性的、关键的、危急的。看搭配 thinking/factor/condition 判断。",
  one_en: "Critical means judging sharply or lying at a decisive point.",
  one_cn: "critical 表示尖锐判断，或处在决定性关键点。",
  hook: "critical = crit = judge/separate.",
});

patch("alone", {
  core_en: "alone = by oneself, without others; also only",
  core_cn: "alone 的核心是“只有一个在场”：独自，也可表示仅仅。",
  etymology_en: "From all + one, originally all one, wholly one, by oneself.",
  etymology_cn: "alone 来自 all one，意思是完全一个、只有一个。这个结构解释了为什么它既可表示独自，也可表示“单靠……就”。",
  memory_cn: "记 alone，就想房间里所有注意力只剩一个人：all one。",
  extension_cn: "lonely 是孤独的，强调感受；lone 是单独的；leave alone 是不打扰。",
  example_en: "Alone means all by one person or thing, without company or help.",
  example_cn: "alone 表示只有一个人或事物，没有陪伴或帮助。",
  components: [{ part: "all", en: "wholly, completely", cn: "完全" }, { part: "one", en: "one", cn: "一个" }],
  core: "alone = all one. 核心是“独一、单独”。",
  ety: "alone 的 all one 很好记：全部归于一个。live alone 是一个人住；money alone cannot solve it 是仅靠钱不能解决。",
  mem: "stand alone 是独立存在；alone in the room 是独自在房间；not alone 表示并不孤单/并非唯一。",
  cmp: "alone 和 lonely：alone 是客观一个人；lonely 是主观孤独感。一个人 alone 不一定 lonely。",
  read: "阅读里 alone 常作限定：technology alone, evidence alone，表示“单靠它本身”。",
  one_en: "Alone means all one: without others, or by one thing only.",
  one_cn: "alone 表示全然一个：没有他人，或仅凭一物。",
  hook: "alone = all + one.",
});

patch("meeting", {
  core_en: "meeting = an act or event of coming together",
  core_cn: "meeting 的核心是“来到一起”：人碰面、开会，或观点/路线交汇。",
  etymology_en: "From meet + -ing; meet from Old English metan, to come upon, encounter.",
  etymology_cn: "meeting 来自 meet + -ing。meet 的核心是相遇、碰上；meeting 就是相遇这件事，现代常指有目的的会议。",
  memory_cn: "记 meeting，就想几条线从不同方向走来，在同一点交汇。",
  extension_cn: "meet 是遇见/满足；meet a need 是满足需要；meeting point 是会合点。",
  example_en: "A meeting is a planned or actual coming together of people or lines of action.",
  example_cn: "meeting 是人或行动路线有计划或实际地来到一起。",
  components: [{ part: "meet", en: "come together, encounter", cn: "相遇、会合" }, { part: "-ing", en: "action or event", cn: "行为或事件" }],
  core: "meeting = coming together. 核心是“会合”。",
  ety: "meeting 不只是办公室会议。它的底层是 encounter：人见面、道路交汇、想法碰到一起。会议只是最常见的制度化 meeting。",
  mem: "hold a meeting 是开会；meeting room 是会议室；chance meeting 是偶遇。",
  cmp: "meeting 和 conference：meeting 范围更宽，可大可小；conference 更正式、更大，常有主题和多场讨论。",
  read: "阅读里 meeting 常是组织行为，也可能表示相遇。看动词 hold/attend/chance 判断。",
  one_en: "A meeting is a coming together, usually of people for a shared purpose.",
  one_cn: "meeting 是来到一起，通常指人们为共同目的会合。",
  hook: "meeting = meet + ing.",
});

patch("tax", {
  core_en: "tax = money officially assessed and taken by government; also to burden",
  core_cn: "tax 的核心是“被评定后征收的负担”：政府按标准征税，也可表示使人负担沉重。",
  etymology_en: "From Old French taxer, from Latin taxare, to evaluate, estimate, handle, censure.",
  etymology_cn: "tax 来自 Latin taxare，原义有评估、估价。政府先评定财产、收入或交易，再按标准征收，所以 tax 是税；使资源吃紧也像加税一样形成负担。",
  memory_cn: "记 tax，就想官员先给你的收入打上评估数字，再按这个数字收钱。",
  extension_cn: "taxation 是征税；taxpayer 是纳税人；taxing 是费力的、繁重的。",
  example_en: "A tax is an assessed charge imposed by authority, especially government.",
  example_cn: "tax 是权威机构尤其政府评定并征收的费用。",
  components: [{ part: "taxare/tax", en: "evaluate, assess, charge", cn: "评估、核定、征收" }],
  core: "tax = assessed charge/burden. 核心是“评定征收”。",
  ety: "tax 的词源解释了征税流程：不是随便拿钱，而是 assess 之后 impose。动词 tax one's patience 表示把耐心压到负担上限。",
  mem: "income tax 是所得税；tax burden 是税负；tax resources 是耗费资源。",
  cmp: "tax 和 fee：tax 是政府为公共财政强制征收；fee 通常是为某项服务支付的费用。",
  read: "阅读里 tax 常涉及政府、经济激励、公共服务和不平等。注意 tax 作动词时也可表示使……负担过重。",
  one_en: "Tax is an officially assessed charge, and by extension a heavy burden.",
  one_cn: "tax 是官方评定征收的费用，并可引申为沉重负担。",
  hook: "tax = assess then charge.",
});

patch("feature", {
  core_en: "feature = a formed characteristic, especially one that stands out",
  core_cn: "feature 的核心是“显出来的形貌特征”：脸部轮廓、事物特点，也可指重点呈现。",
  etymology_en: "From Old French faiture, form, fashion, from Latin factura, a making, from facere, to make.",
  etymology_cn: "feature 来自 facere = make/do 的 factura 线，原义偏“被做成的形态”。一个人的五官、产品特点，都是形成后可被看见的特征。",
  memory_cn: "记 feature，就想雕刻完成后脸上的轮廓：被做出来、显出来的特点。",
  extension_cn: "facial 和 face 意义接近但来源不同；manufacture、factor、effect 都和 facere 做/造有关。",
  example_en: "A feature is a noticeable formed part or characteristic of something.",
  example_cn: "feature 是某物明显成形的部分或特征。",
  components: [{ part: "facere/fact-", en: "make, do", cn: "做、制造" }, { part: "-ure", en: "result", cn: "结果" }],
  core: "feature = made/form characteristic. 核心是“成形特征”。",
  ety: "feature 的多义都可从“成形并突出”理解：facial features 是五官轮廓；a key feature 是关键特性；a magazine features an artist 是把艺术家作为突出内容呈现。",
  mem: "special feature 是特色；feature film 是正片；the article features interviews 是文章重点呈现采访。",
  cmp: "feature 和 characteristic：characteristic 更抽象，可正可负；feature 更常指可识别、可展示、较突出的特点。",
  read: "阅读里 feature 常用于产品、制度、文章内容。作动词时不是“特征”，而是“以……为特色/重点介绍”。",
  one_en: "A feature is a noticeable formed characteristic or a highlighted part.",
  one_cn: "feature 是明显成形的特征，或被重点呈现的部分。",
  hook: "feature = factura = made form.",
});

patch("express", {
  core_en: "express = to press meaning outward; also fast or explicit",
  core_cn: "express 的核心是“把里面的东西压出来”：表达思想，也可表示明确的、快速直达的。",
  etymology_en: "From Latin exprimere, to press out, represent, from ex- out + premere press.",
  etymology_cn: "express 来自 ex- = out，premere = press。原始画面是把汁液从里面压出来；表达就是把内心想法压到外部语言中。",
  memory_cn: "记 express，就想挤柠檬：里面的汁被压出来，像想法被说出来。",
  extension_cn: "expression 是表达/表情；pressure 是压力；impress 是压入、留下印象；depress 是压下。",
  example_en: "To express is to press inner meaning outward into words, signs, or action.",
  example_cn: "express 是把内在意义压到外部词语、符号或行动中。",
  components: [{ part: "ex-", en: "out", cn: "向外" }, { part: "premere/press", en: "press", cn: "压、挤" }],
  core: "express = press out. 核心是“压出表达”。",
  ety: "express 的 press 画面非常清楚：expression 是内在内容的外化。express train 则是快速直达、少停靠，好像被直接压出路线。",
  mem: "express feelings 是表达感情；express concern 是表达担忧；express delivery 是快递。",
  cmp: "express 和 communicate：communicate 强调信息传递和交流；express 强调把内在思想、情感或意义外显出来。",
  read: "阅读里 express 常接 views, feelings, concern。express 作形容词时可指明确的或快速的，要看名词搭配。",
  one_en: "To express is to press inner meaning outward into a visible or hearable form.",
  one_cn: "express 是把内在意义压到外部可见或可听的形式中。",
  hook: "express = ex + press = press out.",
});

patch("shift", {
  core_en: "shift = to move or change position, direction, or arrangement",
  core_cn: "shift 的核心是“位置或状态发生挪动”：转移、转换、轮班。",
  etymology_en: "From Old English sciftan, to arrange, divide, apportion, related to change and separation in Germanic usage.",
  etymology_cn: "shift 来自古英语 sciftan，早期有安排、分配、划分的意思。把东西重新分配或挪到另一边，就形成转移、改变。",
  memory_cn: "记 shift，就想桌上的卡片被推到另一个位置，整体格局随之改变。",
  extension_cn: "shift work 是轮班工作；gear shift 是换挡；make a shift 原有设法应付之义。",
  example_en: "A shift is a movement from one position, state, or arrangement to another.",
  example_cn: "shift 是从一个位置、状态或安排移动到另一个。",
  components: [{ part: "sciftan/shift", en: "arrange, divide, move, change", cn: "安排、划分、移动、改变" }],
  core: "shift = move into another arrangement. 核心是“挪动改变”。",
  ety: "shift 的老义里有 arrange/divide，所以它不只是物理移动，也可以是 focus shifts, policy shifts, shift in attitude：格局重新分配。",
  mem: "shift attention 是转移注意力；night shift 是夜班；shift gears 是换挡。",
  cmp: "shift 和 change：change 最泛；shift 强调方向、位置、重点或安排从一处挪到另一处。",
  read: "阅读里 shift 常标志趋势变化，如 a shift from A to B。看到它要找起点、终点和变化方向。",
  one_en: "A shift is a movement from one position or arrangement to another.",
  one_cn: "shift 是从一个位置或安排挪到另一个位置或安排。",
  hook: "shift = rearrange/move over.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
