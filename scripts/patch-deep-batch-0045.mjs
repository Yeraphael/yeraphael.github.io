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

patch("strong", {
  core_en: "strong = having firm force, power, or intensity",
  core_cn: "strong 的核心是“结实有力、撑得住”，可指身体、影响、味道、证据、情感。",
  etymology_en: "From Old English strang, strong, severe, firm; from a Germanic root with the sense of tight, stiff, powerful.",
  etymology_cn: "strong 来自 Old English strang，表示强壮、严厉、结实。更早的日耳曼意义场有 tight/stiff 的感觉：绷得紧、结构硬、力量足，所以不容易被推倒。",
  memory_cn: "记 strong，就想一根绷紧结实的绳子或柱子：力量大，结构稳，影响也强。",
  extension_cn: "strength 是力量；strengthen 是加强；strongly 是强烈地；strong evidence 是有力证据。",
  example_en: "Strong means firm enough to resist, act, or affect powerfully.",
  example_cn: "strong 表示足够稳固有力，能抵抗、行动或产生强影响。",
  components: [{ part: "strang", en: "strong, firm, severe", cn: "强壮的、结实的、严厉的" }],
  deep_dive: deep("strong", [
    section("Core meaning / 核心义", "strong = firm force。核心是“稳而有力”。"),
    section("1. 词源拆解", "Old English strang 的画面不是软软的力量，而是紧、硬、结实，所以 strong 能从身体力量扩展到证据、气味、情绪、影响力。"),
    section("2. 最好记的中文理解", "strong body 是强壮身体；strong argument 是有力论证；strong tea 是浓茶；strong feeling 是强烈感情。"),
    section("3. strong 和 powerful", "powerful 更强调权力、能力或效果大；strong 更强调内在强度、结构稳定和抵抗力。"),
    section("4. 阅读里的真实作用", "strong 常给证据、关系、影响、趋势加权。strong evidence 意味着它足以支撑结论，不只是“很强壮”。"),
    section("5. 一句话记住", null, [
      bilingual("Strong means firm and forceful enough to hold, resist, or affect.", "strong 表示结实有力，足以支撑、抵抗或影响。"),
      item("最核心记忆", "strong = firm force."),
    ]),
  ]),
});

patch("fill", {
  core_en: "fill = to make a space or need full",
  core_cn: "fill 的核心是“让空处变满”，也可以填补需求、职位、时间。",
  etymology_en: "From Old English fyllan, to fill, make full, from full.",
  etymology_cn: "fill 来自 Old English fyllan，意思是 make full，使变满，直接来自 full。杯子从空到满是 fill，职位空缺被人补上也是 fill，时间被活动占满也是 fill。",
  memory_cn: "记 fill，就想水慢慢倒进杯子，空白被一点点补满。",
  extension_cn: "full 是满的；fulfill 是完成、满足；filling 是馅料、填充物；fill in 是填写或替代。",
  example_en: "To fill is to turn emptiness into fullness.",
  example_cn: "fill 就是把空变成满。",
  components: [{ part: "full/fyllan", en: "full; make full", cn: "满；使变满" }],
  deep_dive: deep("fill", [
    section("Core meaning / 核心义", "fill = make full。核心是“填满”。"),
    section("1. 词源拆解", "fill 来自 full 的古英语动词形式。它的词源非常直接：让某个空间、空缺、需求达到 full 状态。"),
    section("2. 最好记的中文理解", "fill a bottle 是装满瓶子；fill a form 是填写表格；fill a job 是填补职位；fill a need 是满足需求。"),
    section("3. fill 和 full", "full 是状态：满的；fill 是动作：使之变满。The room is full because people filled it."),
    section("4. 阅读里的真实作用", "fill 常把抽象缺口具体化：fill gaps, fill roles, fill demand。看到它要找原来的空缺是什么。"),
    section("5. 一句话记住", null, [
      bilingual("Fill means to make an empty space, role, or need full.", "fill 表示把空的空间、角色或需求填满。"),
      item("最核心记忆", "fill = make full."),
    ]),
  ]),
});

patch("patient", {
  core_en: "patient = able to endure; a patient is someone who suffers and receives care",
  core_cn: "patient 的核心是“承受”，所以既是有耐心的，也是承受疾病的人。",
  etymology_en: "From Latin patiens, enduring, suffering, present participle of pati, to suffer, endure.",
  etymology_cn: "patient 来自 Latin pati = suffer/endure 承受、忍受。形容词 patient 是能忍、能等；名词 patient 是承受疾病或治疗的人。两个意思不是巧合，底层都是“承受”。",
  memory_cn: "记 patient，就想一个人在痛苦、等待或治疗中没有立刻崩掉，而是在承受。",
  extension_cn: "patience 是耐心；impatient 是不耐烦的；passion 在远源上也和 suffering 的意义场有关。",
  example_en: "A patient person endures waiting; a medical patient endures illness and treatment.",
  example_cn: "patient 的人承受等待；病人承受疾病和治疗。",
  components: [{ part: "pati/patiens", en: "to suffer, endure", cn: "承受、忍受" }],
  deep_dive: deep("patient", [
    section("Core meaning / 核心义", "patient = enduring。核心是“能承受”。"),
    section("1. 词源拆解", "Latin patiens 是 pati 的现在分词，表示正在承受的人。耐心是承受时间和不确定性；病人是承受疾病和治疗。"),
    section("2. 最好记的中文理解", "be patient with children 是对孩子有耐心；a cancer patient 是癌症病人；patient care 是病人护理。"),
    section("3. patient 和 tolerant", "patient 强调能等、能承受过程；tolerant 强调能容忍差异或不喜欢的东西。"),
    section("4. 阅读里的真实作用", "patient 在医学文章中多是病人，在教育和心理语境中多是耐心的。判断词性很关键。"),
    section("5. 一句话记住", null, [
      bilingual("Patient means enduring: either enduring delay or enduring illness.", "patient 表示承受：可以是承受等待，也可以是承受疾病。"),
      item("最核心记忆", "patient = one who endures."),
    ]),
  ]),
});

patch("rule", {
  core_en: "rule = a straight standard used to guide, measure, or govern",
  core_cn: "rule 的核心是“拉直的标准”，所以是尺子、规则、统治。",
  etymology_en: "From Old French riule, from Latin regula, straight stick, bar, pattern, from regere, to guide, rule, make straight.",
  etymology_cn: "rule 来自 Latin regula = 直尺、标准，背后是 regere = 引导、拉直、治理。规则像尺子一样把行为校直；统治则是用标准和权力引导人群。",
  memory_cn: "记 rule，就想一把直尺放在弯曲线条旁边：它告诉你什么是直、什么合标准。",
  extension_cn: "regular 是规则的、定期的；regulate 是调节、管理；ruler 是尺子或统治者。",
  example_en: "A rule is a standard that straightens behavior or judgment.",
  example_cn: "rule 是把行为或判断校正的标准。",
  components: [
    { part: "regula", en: "straight stick, rule", cn: "直尺、规则" },
    { part: "regere", en: "to guide, rule, make straight", cn: "引导、治理、使变直" },
  ],
  deep_dive: deep("rule", [
    section("Core meaning / 核心义", "rule = straight standard。核心是“用标准校直”。"),
    section("1. 词源拆解", "Latin regula 是直尺。rule 的规则义和统治义都来自同一个画面：拿标准去引导、约束、校正。"),
    section("2. 最好记的中文理解", "school rules 是校规；as a rule 是通常来说；rule a country 是统治国家；ruler 是尺子也是统治者。"),
    section("3. rule 和 law", "law 更正式，具有法律权威；rule 范围更广，可以是游戏规则、学校规定、经验法则。"),
    section("4. 阅读里的真实作用", "rule 常连接制度、行为、方法和例外。看到 exception to the rule，要理解为“标准之外的情况”。"),
    section("5. 一句话记住", null, [
      bilingual("A rule is a straight standard that guides action or judgment.", "rule 是引导行为或判断的直标准。"),
      item("最核心记忆", "rule = ruler as standard."),
    ]),
  ]),
});

patch("until", {
  core_en: "until = up to the point in time when something changes or stops",
  core_cn: "until 的核心是“到某个时间边界为止”。",
  etymology_en: "From Middle English until, from Old Norse und, up to/as far as, + till, to.",
  etymology_cn: "until 来自北欧语影响的结构，Old Norse und 表示 up to/as far as，加 till = to。核心画面是沿着时间线一直走，到某个边界点为止。",
  memory_cn: "记 until，就想时间线上有一道门：在门之前状态持续，到门那里发生变化。",
  extension_cn: "until now 是直到现在；not until 是直到……才；until then 是到那时为止。",
  example_en: "Until marks the time boundary up to which a state continues.",
  example_cn: "until 标记某个状态持续到的时间边界。",
  components: [
    { part: "und", en: "up to, as far as", cn: "直到、到……为止" },
    { part: "till", en: "to", cn: "到" },
  ],
  deep_dive: deep("until", [
    section("Core meaning / 核心义", "until = up to a time boundary。核心是“到时间边界为止”。"),
    section("1. 词源拆解", "until 的历史结构里有 up to 和 to 的方向感。它不是一个动作，而是给动作或状态画出结束边界。"),
    section("2. 最好记的中文理解", "wait until Monday 是等到周一；not until 1990 是直到 1990 年才；until recently 是直到最近。"),
    section("3. until 和 by", "until 强调状态持续到某时：stay until 5。by 强调截止前完成：finish by 5。"),
    section("4. 阅读里的真实作用", "until 常决定时间逻辑，尤其 not until 会倒装中文直觉：not until X did Y = 直到 X 才 Y。"),
    section("5. 一句话记住", null, [
      bilingual("Until means a state continues up to a time boundary.", "until 表示某状态一直持续到一个时间边界。"),
      item("最核心记忆", "until = up to then."),
    ]),
  ]),
});

patch("continue", {
  core_en: "continue = to hold together without stopping or breaking",
  core_cn: "continue 的核心是“不断开地连下去”。",
  etymology_en: "From Latin continuare, to join together, make continuous, from continuus, uninterrupted, from com- together + tenere, to hold.",
  etymology_cn: "continue 来自 Latin continuare，使连续；背后是 continuus = 不间断的，和 tenere = hold 握住、保持有关。核心画面是把前后两段抓在一起，不让它断掉。",
  memory_cn: "记 continue，就想一条线没有被剪断，继续向前延伸。",
  extension_cn: "continuous 是连续不断的；continuity 是连续性；continual 是反复发生的。",
  example_en: "To continue is to keep something going without a break.",
  example_cn: "continue 是让某事不断开地继续进行。",
  components: [
    { part: "com-/con-", en: "together", cn: "一起、共同" },
    { part: "tenere/tinu", en: "to hold", cn: "握住、保持" },
  ],
  deep_dive: deep("continue", [
    section("Core meaning / 核心义", "continue = keep holding on。核心是“不断开地保持”。"),
    section("1. 词源拆解", "con- together + tenere hold，形成 continuus 的连续感。continue 就是让动作、状态、过程继续被握住。"),
    section("2. 最好记的中文理解", "continue working 是继续工作；continue to rise 是继续上升；continue the tradition 是延续传统。"),
    section("3. continue 和 last", "continue 强调主动或过程继续；last 强调持续多久。The meeting continued for two hours = 会议继续了两小时。"),
    section("4. 阅读里的真实作用", "continue 常用于趋势判断：prices continue to rise, debate continues。它提示变化还没有结束。"),
    section("5. 一句话记住", null, [
      bilingual("Continue means to keep a process held together without stopping.", "continue 表示让一个过程不断开地保持下去。"),
      item("最核心记忆", "continue = hold together over time."),
    ]),
  ]),
});

patch("receive", {
  core_en: "receive = to take in what comes to you",
  core_cn: "receive 的核心是“把来到你这里的东西接进来”。",
  etymology_en: "From Old French recevoir, from Latin recipere, to take back, take in, from re- back + capere, to take.",
  etymology_cn: "receive 来自 Latin recipere：re- = back，capere = take 拿、取。核心不是主动去抢，而是东西来到你这里，你把它接收进来：信、钱、教育、治疗、欢迎都可以 receive。",
  memory_cn: "记 receive，就想双手伸出来接住递过来的东西。",
  extension_cn: "receipt 是收据；receiver 是接收者；reception 是接待、接收；recipient 是接受者。",
  example_en: "To receive is to take in something that is given, sent, or experienced.",
  example_cn: "receive 是接收被给出、寄来或经历到的东西。",
  components: [
    { part: "re-", en: "back", cn: "回、向回" },
    { part: "capere/ceive", en: "to take", cn: "拿、接收" },
  ],
  deep_dive: deep("receive", [
    section("Core meaning / 核心义", "receive = take in。核心是“接进来”。"),
    section("1. 词源拆解", "capere 是拿，re- 给出向回接受的方向。receive 强调接收端：信息、物品、服务、待遇来到你这里。"),
    section("2. 最好记的中文理解", "receive a letter 是收到信；receive education 是接受教育；receive treatment 是接受治疗；receive guests 是接待客人。"),
    section("3. receive 和 accept", "receive 是收到或接到；accept 是主观上接受、同意。You may receive an offer but not accept it."),
    section("4. 阅读里的真实作用", "receive 常用于教育、医疗、社会福利和传播语境。它把焦点放在接受者获得了什么。"),
    section("5. 一句话记住", null, [
      bilingual("Receive means to take in what is sent, given, or directed to you.", "receive 表示接收寄来、给出或指向你的东西。"),
      item("最核心记忆", "receive = re + capere = take in/back."),
    ]),
  ]),
});

patch("already", {
  core_en: "already = by this time; sooner than expected or before now",
  core_cn: "already 的核心是“到现在为止已经完成/发生”。",
  etymology_en: "From all + ready; originally meaning fully ready, later by this time.",
  etymology_cn: "already 来自 all + ready，早期字面像“完全准备好了”。后来发展成时间副词：到说话这个时间点，事情已经处于完成或发生状态。",
  memory_cn: "记 already，就想你刚要提醒，对方说：不用，已经好了。",
  extension_cn: "already 常与完成时连用；not yet 与它相对；already 也可表达比预期更早。",
  example_en: "Already means the event is complete by now or earlier than expected.",
  example_cn: "already 表示事情到现在已经完成，或比预期更早发生。",
  components: [
    { part: "all", en: "completely", cn: "完全" },
    { part: "ready", en: "prepared", cn: "准备好的" },
  ],
  deep_dive: deep("already", [
    section("Core meaning / 核心义", "already = by now。核心是“到现在已经”。"),
    section("1. 词源拆解", "all ready 原来是完全准备好。合成 already 后，重点转向时间：在当前参照点之前，事情已经就位。"),
    section("2. 最好记的中文理解", "I have already finished 是我已经完成；already known 是已经知道；already too late 是已经太晚。"),
    section("3. already 和 yet", "already 用于已经发生；yet 常用于尚未或是否已经。already gives completion, yet asks or denies completion."),
    section("4. 阅读里的真实作用", "already 常标记作者认为某趋势或事实不再是未来可能，而是已经发生。它改变时间判断。"),
    section("5. 一句话记住", null, [
      bilingual("Already means something is in place by now, often earlier than expected.", "already 表示某事到现在已经就位，常带比预期更早的感觉。"),
      item("最核心记忆", "already = all ready by now."),
    ]),
  ]),
});

patch("record", {
  core_en: "record = to bring something back to memory by writing, storing, or preserving it",
  core_cn: "record 的核心是“把事情保存下来，让它能被重新记起”。",
  etymology_en: "From Old French record, from Latin recordari, to remember, call to mind, from re- again + cor, cordis, heart.",
  etymology_cn: "record 来自 Latin recordari：re- = again，再次；cor/cordis = heart 心。古人常把心看成记忆和思想所在，所以 record 的底层是“把东西带回心里”。写下来、录下来、存档，都是为了让记忆可返回。",
  memory_cn: "记 record，就想把声音、事实或成绩存进一颗“记忆的心”里，之后还能取出来。",
  extension_cn: "record 可作记录、唱片、成绩，也可作动词记录；recording 是录音录像；according to records 是据记录。",
  example_en: "A record preserves something so it can be remembered again.",
  example_cn: "record 保存某事，使它以后能被重新记起。",
  components: [
    { part: "re-", en: "again, back", cn: "再次、回到" },
    { part: "cor/cord", en: "heart", cn: "心；古人认为的记忆处" },
  ],
  deep_dive: deep("record", [
    section("Core meaning / 核心义", "record = preserved memory。核心是“保存成可回忆的东西”。"),
    section("1. 词源拆解", "recordari 字面是 bring back to heart。后来 record 从心理记忆变成外部存储：文字档案、声音录制、体育成绩。"),
    section("2. 最好记的中文理解", "keep a record 是保存记录；record a song 是录歌；world record 是世界纪录；medical records 是病历档案。"),
    section("3. record 和 document", "record 强调保存事实以备查询；document 更强调正式文件或证明材料。record 可以是数据、声音、成绩，不一定是一份文件。"),
    section("4. 文化背景：从心记到档案", "在无录音设备的时代，记忆靠心和文字。现代 record 把人的记忆外包给纸、硬盘、数据库和媒体。"),
    section("5. 一句话记住", null, [
      bilingual("A record is memory preserved so it can be brought back.", "record 是被保存下来的记忆，之后可以被重新取回。"),
      item("最核心记忆", "record = re + cord = bring back to heart."),
    ]),
  ]),
});

patch("employee", {
  core_en: "employee = a person whose work is used by an employer for pay",
  core_cn: "employee 的核心是“被雇主投入使用其劳动力的人”，也就是雇员。",
  etymology_en: "From French employe, past participle of employer, to employ; employ comes from Old French empleier, ultimately from Latin implicare, to involve, enfold, from in- + plicare fold.",
  etymology_cn: "employee 来自 employ + -ee。employ 的深处和 Latin implicare 有关：in- = into，plicare = fold 折叠、卷入。雇佣就是把一个人的劳动“卷入、投入”某项工作或组织中；employee 是被投入使用的人。",
  memory_cn: "记 employee，就想一个人被公司纳入工作流程，劳动力被用于组织目标，同时获得工资。",
  extension_cn: "employ 是雇用、使用；employer 是雇主；employment 是就业；unemployed 是失业的。",
  example_en: "An employee is someone employed by an organization to do paid work.",
  example_cn: "employee 是被组织雇来做有偿工作的人。",
  components: [
    { part: "employ", en: "use, put to work", cn: "使用、雇用、投入工作" },
    { part: "-ee", en: "person receiving an action", cn: "动作承受者" },
  ],
  deep_dive: deep("employee", [
    section("Core meaning / 核心义", "employee = person employed。核心是“被雇用、被投入工作的人”。"),
    section("1. 词源拆解", "employ 有“使用、投入工作”的意义，-ee 常表示动作承受者。employee 就是被 employer 雇用并安排劳动的人。"),
    section("2. 最好记的中文理解", "company employee 是公司员工；employee benefits 是员工福利；employee rights 是雇员权利。"),
    section("3. employee 和 worker / employer", "worker 强调劳动者；employee 强调雇佣关系；employer 是雇主，提供岗位并支付工资。"),
    section("4. 现代背景：雇佣关系", "劳动法、公司制度、福利、税收都围绕 employee 身份展开。它不是泛泛的“干活的人”，而是处在正式雇佣关系中的人。"),
    section("5. 一句话记住", null, [
      bilingual("An employee is a person employed and paid to work within an organization.", "employee 是被组织雇用并支付工资来工作的人。"),
      item("最核心记忆", "employee = employ + -ee = one employed."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0045: strong, fill, patient, rule, until, continue, receive, already, record, employee");
