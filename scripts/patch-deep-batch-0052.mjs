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

patch("several", {
  core_en: "several = more than two but considered separately or as distinct items",
  core_cn: "several 的核心是“几个，而且彼此可分开看”。",
  etymology_en: "From Anglo-French several, separate, from Medieval Latin separalis, from Latin separare, to separate.",
  etymology_cn: "several 来自 separate 的词族，早期强调“分开的、各自的”。后来表示几个，因为这几个东西可以一个一个分开数。",
  memory_cn: "记 several，就想桌上有几件物品，不是一团，而是可分开的几项。",
  extension_cn: "several 可作几个的、各自的；sever 是切断；separate 是分开。",
  example_en: "Several things are a few distinct things, not one mass.",
  example_cn: "several things 是几个可分开的东西，不是一整团。",
  components: [{ part: "separare/several", en: "separate, distinct", cn: "分开、各自的" }],
  core: "several = distinct few。核心是“分开的几个”。",
  ety: "several 的源头不是 seven。它和 separate 同源，强调各自分开；数量义从“分开的多个个体”发展来。",
  mem: "several times 是好几次；several students 是几个学生；several reasons 是几个不同理由。",
  cmp: "several 和 some：some 很泛；several 通常暗示三个以上、数量不大但可逐项区分。",
  read: "阅读里 several 常提示多因素、多例子。它不是 many，但也不是 one or two。",
  one_en: "Several means a few separate and distinct items.",
  one_cn: "several 表示几个彼此分开的项目。",
  hook: "several = separate few.",
});

patch("save", {
  core_en: "save = to keep safe, preserve, rescue, or store for later",
  core_cn: "save 的核心是“让某物安全保留下来”。",
  etymology_en: "From Old French sauver, from Latin salvare, to make safe, from salvus, safe.",
  etymology_cn: "save 来自 Latin salvare = make safe，使安全，源头 salvus = safe 安全的。所以 save 可表示救命、保存文件、节省钱，本质都是让价值不丢失。",
  memory_cn: "记 save，就想把快掉下去的东西接住，放到安全处。",
  extension_cn: "safe 是安全的；salvation 是拯救；savings 是储蓄；save time 是节省时间。",
  example_en: "To save is to keep something from loss, danger, or waste.",
  example_cn: "save 是让某物免于损失、危险或浪费。",
  components: [{ part: "salvus/salvare", en: "safe; make safe", cn: "安全；使安全" }],
  core: "save = make/keep safe。核心是“保住”。",
  ety: "salvus 的安全感贯穿所有义项：救人是保住生命，保存文件是保住数据，省钱是保住资源。",
  mem: "save a child 是救孩子；save a file 是保存文件；save money 是省钱/存钱。",
  cmp: "save 和 rescue：rescue 更强调从危险中救出；save 更广，可指保存、节省、拯救。",
  read: "save 常出现在环保、经济、技术中：save energy/time/data。重点是避免损失。",
  one_en: "Save means to keep something safe from loss, danger, or waste.",
  one_cn: "save 表示让某物免于损失、危险或浪费而保留下来。",
  hook: "save = salvus = safe.",
});

patch("essay", {
  core_en: "essay = an attempt to test or present an idea in writing",
  core_cn: "essay 的核心不是“论文”这么死，而是“尝试性地展开一个观点”。",
  etymology_en: "From French essai, trial, attempt, from essayer, to try, from Late Latin exagium, weighing, testing.",
  etymology_cn: "essay 来自 French essai = trial/attempt 尝试，深处有 weighing/testing 称量、测试的感觉。写 essay 就是在纸上试着权衡一个问题、展开一个观点。",
  memory_cn: "记 essay，就想作者把一个想法放到天平上试一试：这样论证是否站得住？",
  extension_cn: "essay 可指短文、论说文；assay 是化验、测定，与测试意义相近；essayist 是散文家。",
  example_en: "An essay is a written attempt to explore and test an idea.",
  example_cn: "essay 是用文字尝试探索和检验一个观点。",
  components: [{ part: "essai/essayer", en: "trial, attempt, to try", cn: "尝试、试验" }],
  core: "essay = written attempt。核心是“尝试性论述”。",
  ety: "essay 的 attempt 原义很重要。它不是一定长篇学术论文，而是对问题的一次尝试性展开。",
  mem: "write an essay 是写作文/论文；essay question 是论述题；personal essay 是个人随笔。",
  cmp: "essay 和 paper：paper 可指论文、试卷、文件；essay 更强调一篇围绕观点展开的短文或论说文。",
  read: "考研写作里的 essay 本质是有结构地尝试回答问题：立场、理由、例子、结论。",
  one_en: "An essay is a written attempt to weigh and develop an idea.",
  one_cn: "essay 是用文字尝试权衡并展开一个观点。",
  hook: "essay = try an idea on paper.",
});

patch("game", {
  core_en: "game = a structured form of play, contest, or strategy",
  core_cn: "game 的核心是“有规则的玩、竞争或策略活动”。",
  etymology_en: "From Old English gamen, joy, fun, amusement, sport.",
  etymology_cn: "game 来自 Old English gamen，原义是快乐、娱乐、游戏。后来加上规则和竞争，发展成比赛、游戏、策略局面。",
  memory_cn: "记 game，就想人在规则中玩：开心、竞争、赢输、策略都在里面。",
  extension_cn: "game 可指游戏、比赛、猎物、策略；gaming 是游戏活动；game theory 是博弈论。",
  example_en: "A game is play shaped by rules or competition.",
  example_cn: "game 是被规则或竞争塑形的玩。",
  components: [{ part: "gamen", en: "joy, amusement, sport", cn: "快乐、娱乐、游戏" }],
  core: "game = rule-shaped play。核心是“规则化的玩”。",
  ety: "gamen 的快乐感是根；现代 game 增加了规则、对抗和策略，所以可从儿童游戏一路到政治博弈。",
  mem: "play a game 是玩游戏；Olympic Games 是奥运会；game plan 是策略计划。",
  cmp: "game 和 play：play 是玩或演；game 是较明确的游戏/比赛结构。",
  read: "game 在经济学和政治中可表示博弈局面，不一定是娱乐。",
  one_en: "A game is play organized by rules, goals, or competition.",
  one_cn: "game 是由规则、目标或竞争组织起来的玩。",
  hook: "game = joy shaped into rules.",
});

patch("graduate", {
  core_en: "graduate = to move by degrees to a completed level of study or rank",
  core_cn: "graduate 的核心是“一级一级走到完成的等级”。",
  etymology_en: "From Medieval Latin graduatus, one who has taken a degree, from Latin gradus, step, degree.",
  etymology_cn: "graduate 来自 Latin gradus = step/degree 台阶、等级。毕业不是突然发生，而是一级级课程和要求走完，到达某个学位等级。",
  memory_cn: "记 graduate，就想爬楼梯：每一级是课程和考试，爬到平台就毕业。",
  extension_cn: "grade 是等级；gradual 是逐步的；undergraduate 是本科生；postgraduate 是研究生。",
  example_en: "To graduate is to complete the steps of a degree or level.",
  example_cn: "graduate 是完成某个学位或等级的一系列台阶。",
  components: [{ part: "gradus/grade", en: "step, degree", cn: "台阶、等级、学位" }],
  core: "graduate = take a degree/step。核心是“完成等级台阶”。",
  ety: "gradus 的台阶画面解释了 grade、gradual、graduate：都是一级一级。",
  mem: "graduate from university 是大学毕业；graduate student 是研究生；graduate program 是研究生项目。",
  cmp: "graduate 和 finish：finish 只是完成；graduate 特指完成教育阶段并取得等级/资格。",
  read: "graduate 在教育和就业文章中常关联学历层级、劳动力市场和社会流动。",
  one_en: "Graduate means to complete the steps required for a degree or level.",
  one_cn: "graduate 表示完成某个学位或等级要求的台阶。",
  hook: "graduate = gradus = step/degree.",
});

patch("decade", {
  core_en: "decade = a group or period of ten years",
  core_cn: "decade 的核心是“十个组成的一组”，现代最常指十年。",
  etymology_en: "From Greek dekas, group of ten, from deka, ten.",
  etymology_cn: "decade 来自 Greek deka = ten 十，dekas = 十个一组。现代英语里 decade 最常表示 ten years 十年。",
  memory_cn: "记 decade，就想日历上十年被捆成一束：1990s 是一个 decade。",
  extension_cn: "decimal 是十进制的；decathlon 是十项全能；December 原本与 ten 的古罗马月份编号有关。",
  example_en: "A decade is ten years treated as one block of time.",
  example_cn: "decade 是被看作一个时间块的十年。",
  components: [{ part: "deka/dec-", en: "ten", cn: "十" }],
  core: "decade = group of ten。核心是“十个一组”。",
  ety: "deka 是十。decade 把 ten 的概念放进时间，成为十年一段。",
  mem: "over the past decade 是过去十年；for decades 是几十年来；the next decade 是下一个十年。",
  cmp: "decade 和 century：decade 是十年，century 是一百年。",
  read: "decade 常用于趋势变化。看到它要把变化放在十年尺度上，而不是一年或一世纪。",
  one_en: "A decade is a ten-year block of time.",
  one_cn: "decade 是一个十年的时间块。",
  hook: "decade = deka = ten.",
});

patch("medical", {
  core_en: "medical = related to healing, medicine, doctors, or treatment",
  core_cn: "medical 的核心是“与治疗、医学和医生有关”。",
  etymology_en: "From Latin medicalis, of healing, from medicus, physician, from mederi, to heal.",
  etymology_cn: "medical 来自 Latin medicus = physician 医生，动词 mederi = heal 治疗。medical 指围绕疾病诊断、治疗、护理和医学知识的一切。",
  memory_cn: "记 medical，就想一个治疗场景：医生、病人、诊断、药物、护理。",
  extension_cn: "medicine 是医学、药；medication 是药物治疗；medic 是医务人员。",
  example_en: "Medical means connected with healing and the practice of medicine.",
  example_cn: "medical 表示与治疗和医学实践有关。",
  components: [{ part: "mederi/medicus", en: "to heal; physician", cn: "治疗；医生" }],
  core: "medical = healing-related。核心是“治疗相关”。",
  ety: "mederi 是治愈，medicus 是从事治愈的人。medical 把这个领域形容词化。",
  mem: "medical care 是医疗护理；medical research 是医学研究；medical record 是病历。",
  cmp: "medical 和 medicinal：medical 泛指医学/医疗；medicinal 多指有药用性质。",
  read: "medical 常和 health、patient、treatment、technology 连用，判断是在讲疾病、制度还是研究。",
  one_en: "Medical means related to healing, medicine, and patient care.",
  one_cn: "medical 表示与治疗、医学和病人护理有关。",
  hook: "medical = mederi = heal.",
});

patch("miss", {
  core_en: "miss = to fail to hit, catch, meet, notice, or keep near",
  core_cn: "miss 的核心是“没有碰上/没有抓住”，所以错过，也会想念。",
  etymology_en: "From Old English missan, to fail to hit, fail, escape one's notice.",
  etymology_cn: "miss 来自 Old English missan，表示没打中、没达到、没注意到。想念某人也是因为对方不在身边，你和他没有相遇。",
  memory_cn: "记 miss，就想箭射出去没中靶：目标没碰上。错过车、漏掉信息、想念人都可从这个画面出发。",
  extension_cn: "missing 是失踪的、缺失的；missile 与 send 的词源另有路径，不要混；Miss 作称呼是另一用法。",
  example_en: "To miss is for contact or presence not to happen.",
  example_cn: "miss 是接触或在场没有发生。",
  components: [{ part: "missan", en: "fail to hit, fail to notice", cn: "未击中、未注意到" }],
  core: "miss = fail to connect。核心是“没对上”。",
  ety: "missan 的没打中很关键：目标在那里，但你的动作、注意或时间没有对上。",
  mem: "miss the bus 是错过公交；miss a point 是漏掉一点；miss my family 是想念家人。",
  cmp: "miss 和 lose：miss 是没碰上或不在；lose 是曾有而失去。",
  read: "miss 在阅读里可能是错过机会、漏看信息，也可能是情感上的想念，要看宾语。",
  one_en: "Miss means to fail to connect with a target, moment, person, or point.",
  one_cn: "miss 表示没能和目标、时机、人或要点接上。",
  hook: "miss = arrow not hitting target.",
});

patch("train", {
  core_en: "train = a drawn line or series; later a vehicle series and a process of training",
  core_cn: "train 的核心是“被拉出来的一串/一路”，所以是列车，也可训练。",
  etymology_en: "From Old French trainer, to draw, drag, trail, from Latin trahere, to pull, draw.",
  etymology_cn: "train 来自 Latin trahere = pull/draw 拉。原义是拖出的尾迹、队列。一串车厢被牵引就是 train；训练则是把人沿着某路径牵引塑形。",
  memory_cn: "记 train，就想一串东西被向前拉：车厢一节节跟着走，能力也被教练一点点拉出来。",
  extension_cn: "training 是训练；trainer 是教练；trail、tractor、traction 都在“拉”的意义场附近。",
  example_en: "A train is something drawn along in a line, physically or educationally.",
  example_cn: "train 是被拉成一线向前的东西，可物理也可教育。",
  components: [{ part: "trahere/train", en: "to pull, draw", cn: "拉、牵引" }],
  core: "train = drawn series/path。核心是“牵引成线”。",
  ety: "trahere 的拉解释两大义：列车被机车拉成一串，训练把人拉到规定路径上。",
  mem: "take a train 是坐火车；train workers 是培训工人；a train of thought 是一连串思路。",
  cmp: "train 和 teach：teach 强调教知识；train 强调通过练习塑造技能和反应。",
  read: "train 既可能是交通，也可能是培养。train of thought 则是思路链条。",
  one_en: "Train means a drawn series or a guided process that pulls ability into shape.",
  one_cn: "train 表示被牵引的一串，或把能力拉成形的过程。",
  hook: "train = trahere = pull.",
});

patch("third", {
  core_en: "third = number three in order, or one of three equal parts",
  core_cn: "third 的核心是“顺序第三，或三等分之一”。",
  etymology_en: "From Old English thridda, third, from three.",
  etymology_cn: "third 来自 Old English thridda，直接来自 three。它把数字 three 放到顺序或分数里：第三个，或三份中的一份。",
  memory_cn: "记 third，就想三个台阶中的第 3 级，或披萨切三块后的其中一块。",
  extension_cn: "thirdly 是第三；one-third 是三分之一；third party 是第三方。",
  example_en: "Third means the position after first and second, or one part of three.",
  example_cn: "third 表示第一、第二之后的位置，或三份中的一份。",
  components: [{ part: "three/third", en: "three in order or fraction", cn: "三的顺序或分数形式" }],
  core: "third = three in order。核心是“三的位置”。",
  ety: "third 是 three 的序数形式。序数表示排位，分数表示均分份额。",
  mem: "the third question 是第三题；one third of students 是三分之一学生；third world 是第三世界。",
  cmp: "third 和 three：three 是数量；third 是顺序或份额。",
  read: "third 常用于列举、统计和分层概念，看到 one third 要立刻转成 1/3。",
  one_en: "Third means the three-position in order or one share out of three.",
  one_cn: "third 表示顺序上的第三，或三份中的一份。",
  hook: "third = three made ordinal/fractional.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0052: several, save, essay, game, graduate, decade, medical, miss, train, third");
