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

function make(word, cfg) {
  patch(word, {
    core_en: cfg.core_en,
    core_cn: cfg.core_cn,
    etymology_en: cfg.etymology_en,
    etymology_cn: cfg.etymology_cn,
    memory_cn: cfg.memory_cn,
    extension_cn: cfg.extension_cn,
    example_en: cfg.example_en,
    example_cn: cfg.example_cn,
    components: cfg.components,
    deep_dive: deep(word, [
      section("Core meaning / 核心义", cfg.core_section),
      section("1. 词源拆解", cfg.etymology_section),
      section("2. 最好记的中文理解", cfg.memory_section),
      section("3. 词义辨析", cfg.compare_section),
      section("4. 阅读里的真实作用", cfg.reading_section),
      section("5. 一句话记住", null, [
        bilingual(cfg.one_en, cfg.one_cn),
        item("最核心记忆", cfg.hook),
      ]),
    ]),
  });
}

make("concern", {
  core_en: "concern = something that touches, involves, or matters to someone",
  core_cn: "concern 的核心是“和某人贴近相关，因此让人在意”。",
  etymology_en: "From Latin concernere, to mix, sift, distinguish, concern, from com- together + cernere separate, sift, decide.",
  etymology_cn: "concern 来自 Latin concernere：con- = together，cernere = sift/separate/decide 筛分、辨别。原始画面是把东西一起筛、一起分辨；后来变成“牵涉到、关系到”，再到“关心、担忧”。",
  memory_cn: "记 concern，就想一个问题被筛到你这一边，和你有关了，所以你不得不在意。",
  extension_cn: "concern 可指关心、担忧、涉及；concerned 是担心的或有关的；concerning 可作介词“关于”。",
  example_en: "A concern is something that reaches into your interests or responsibilities.",
  example_cn: "concern 是伸进你的利益或责任范围、让你在意的事。",
  components: [
    { part: "con-", en: "together", cn: "一起、共同" },
    { part: "cernere", en: "to sift, separate, decide", cn: "筛分、辨别、决定" },
  ],
  core_section: "concern = involved importance。核心不是简单“担心”，而是某事与你有牵连、有分量。",
  etymology_section: "cernere 的画面是筛分和辨别；concern 把多个因素放在一起分辨，于是发展出“关系到、涉及”。牵涉越近，心理上越关心或担忧。",
  memory_section: "environmental concerns 是环境方面让人担心/在意的问题；as far as I am concerned 是就我而言；This concerns everyone 是这关系到每个人。",
  compare_section: "concern 和 worry：worry 更偏心理焦虑；concern 既可指担忧，也可指客观关联和重要事项。",
  reading_section: "阅读里 concern 常接 public、health、safety、policy。看到它要判断是“担忧”，还是“涉及/关于”。",
  one_en: "Concern is what involves you enough to matter or worry you.",
  one_cn: "concern 是因牵涉到你而变得重要或让你担忧的事。",
  hook: "concern = sifted together with you -> it matters.",
});

make("task", {
  core_en: "task = a piece of work imposed or assigned to be done",
  core_cn: "task 的核心是“被分派、压到你手上的一件工作”。",
  etymology_en: "From Old North French tasque, duty or tax, from Medieval Latin tasca/taxa, a tax or assessment.",
  etymology_cn: "task 来自古法语 tasque，早期与 duty/tax 有关，源头和“评定、征收、分派负担”的词族相连。任务就像被评定后交给你的那份责任。",
  memory_cn: "记 task，就想老师或上级把一张任务单放到你桌上：这部分该你完成。",
  extension_cn: "task 可指任务、工作；task force 是特遣队；multitask 是同时处理多任务。",
  example_en: "A task is a defined piece of work that someone is expected to complete.",
  example_cn: "task 是某人被要求完成的一项明确工作。",
  components: [{ part: "tasque/taxa", en: "duty, tax, assessed burden", cn: "职责、税负、被评定的负担" }],
  core_section: "task = assigned work。核心是“被指定要完成的一件事”。",
  etymology_section: "task 的税负背景很适合记：tax 是被评定的负担，task 是被分派的工作负担。两者都带“外部要求你承担”的感觉。",
  memory_section: "daily task 是日常任务；difficult task 是困难任务；perform a task 是执行任务。重点在“可完成的一项工作”。",
  compare_section: "task 和 job：job 可指职业或工作整体；task 更像一个明确的工作单元。",
  reading_section: "task 常在教育、认知、管理语境出现，说明作者在谈一个可分解、可完成、可评价的工作目标。",
  one_en: "A task is a defined piece of work assigned to someone.",
  one_cn: "task 是分派给某人、需要完成的一项明确工作。",
  hook: "task = assessed duty placed on you.",
});

make("scientific", {
  core_en: "scientific = based on systematic knowledge, observation, and testable method",
  core_cn: "scientific 的核心是“基于可观察、可验证、成体系知识的方法”。",
  etymology_en: "From science + -ific; science comes from Latin scientia, knowledge, from scire, to know.",
  etymology_cn: "scientific 来自 science。science 的源头是 Latin scientia = knowledge，动词 scire = to know。scientific 不是“看起来高级”，而是按获得可靠知识的方法来做：观察、假设、证据、检验。",
  memory_cn: "记 scientific，就想一个问题不能只凭感觉，要拿证据和方法一步步验证。",
  extension_cn: "science 是科学；scientist 是科学家；scientifically 是科学地；conscience 与 scire 的“知道”词根场也有远亲关系。",
  example_en: "A scientific claim must be tied to evidence and method.",
  example_cn: "scientific claim 必须和证据及方法相连。",
  components: [
    { part: "scire/scientia", en: "to know; knowledge", cn: "知道；知识" },
    { part: "-ific", en: "making, producing, related to", cn: "产生……的、与……有关的" },
  ],
  core_section: "scientific = knowledge by method。核心是“用方法获得可靠知识”。",
  etymology_section: "scire 是知道，scientia 是知识。scientific 把普通知道提升为有方法、有证据、可检验的知道。",
  memory_section: "scientific research 是科学研究；scientific evidence 是科学证据；scientific attitude 是严谨求证的态度。",
  compare_section: "scientific 和 technical：scientific 偏知识和验证方法；technical 偏技术细节和操作技能。",
  reading_section: "阅读里 scientific 常给论证加可信度，但也可能被作者质疑：是否真的有证据，还是披着科学外衣？",
  one_en: "Scientific means organized around evidence-based knowing.",
  one_cn: "scientific 表示围绕证据和方法组织起来的求知。",
  hook: "scientific = scire = know, but tested.",
});

make("effort", {
  core_en: "effort = force put out toward doing something difficult",
  core_cn: "effort 的核心是“把力量向外使出来”。",
  etymology_en: "From Old French effort, from esforcier, to force, exert, from ex- out + fortis strong.",
  etymology_cn: "effort 来自 Old French esforcier，背后有 ex- = out 向外，fortis = strong 强。字面画面是把内在力量向外推出来，所以 effort 是努力、费力、用劲。",
  memory_cn: "记 effort，就想把身体里的力往外顶，去推动一个难题。",
  extension_cn: "effortless 是不费力的；make an effort 是努力；fort、force、comfort 等与 fortis 的强力意义场有关。",
  example_en: "Effort is strength pushed outward toward a goal.",
  example_cn: "effort 是朝目标向外推出去的力量。",
  components: [
    { part: "ex-/ef-", en: "out", cn: "向外" },
    { part: "fortis/fort", en: "strong", cn: "强、有力" },
  ],
  core_section: "effort = exerted force。核心是“发力”。",
  etymology_section: "effort 的 fort 是强，ef-/ex- 是向外。努力不是空想，而是力量从身体或意志里被挤出来。",
  memory_section: "great effort 是巨大努力；joint effort 是共同努力；without effort 是毫不费力。",
  compare_section: "effort 和 attempt：attempt 强调尝试；effort 强调用力和投入。一次 attempt 可能没有多少 effort。",
  reading_section: "effort 常和 education、policy、research、work 连用，表示资源、意志、行动被投入。",
  one_en: "Effort is strength exerted outward to achieve something.",
  one_cn: "effort 是为了达成某事而向外使出的力量。",
  hook: "effort = ex + fort = force out.",
});

make("plant", {
  core_en: "plant = a growing living organism rooted in soil; also a factory fixed in place",
  core_cn: "plant 的核心是“被栽下、固定在某处生长或运作的东西”。",
  etymology_en: "From Latin planta, sprout, shoot, cutting; plantare meant to plant or fix in place.",
  etymology_cn: "plant 来自 Latin planta，指嫩枝、幼苗；plantare 是栽种、固定在地里。植物是被栽下生长的生命；工厂 plant 是固定在一处、进行生产的设施。",
  memory_cn: "记 plant，就想把一棵幼苗插进土里：扎根、固定、长起来；工厂也像扎在一个地点的生产系统。",
  extension_cn: "plant 可指植物、工厂、种植、安放；plantation 是种植园；implant 是植入。",
  example_en: "A plant is something planted in place, whether a living organism or an industrial facility.",
  example_cn: "plant 是被固定在某处的东西，可以是植物，也可以是工业设施。",
  components: [{ part: "planta/plantare", en: "sprout; to plant, fix in place", cn: "幼芽；栽种、固定" }],
  core_section: "plant = fixed growing/working thing。核心是“栽下并固定”。",
  etymology_section: "Latin planta 给出幼苗画面。plant 的工厂义不是乱来：大型生产设施也被安放在某地，像系统一样扎根运转。",
  memory_section: "plant a tree 是种树；a power plant 是发电厂；plant evidence 是栽赃，像把证据故意放进现场。",
  compare_section: "plant 和 factory：factory 专指制造场所；plant 更偏大型工业设施，尤其能源、化工、生产系统。",
  reading_section: "阅读里 plant 可能是生物，也可能是工业设施。看搭配：plant species 是植物，manufacturing plant 是工厂。",
  one_en: "Plant means something set into place to grow, produce, or operate.",
  one_cn: "plant 表示被安放在某处以生长、生产或运作的东西。",
  hook: "plant = planted/fixed in place.",
});

make("encourage", {
  core_en: "encourage = to put courage into someone",
  core_cn: "encourage 的核心是“把勇气放进别人心里”。",
  etymology_en: "From Old French encoragier, from en- make/put in + corage, courage, heart, from Latin cor, heart.",
  etymology_cn: "encourage 来自 en- + courage。courage 的源头是 Latin cor = heart 心。字面就是把 heart/courage 放进某人里面，使他更敢做、更愿意做。",
  memory_cn: "记 encourage，就想你给别人心里点一把火：他原本犹豫，现在有勇气往前。",
  extension_cn: "courage 是勇气；discourage 是使泄气；encouragement 是鼓励；heart 和 courage 在古义里紧密相连。",
  example_en: "To encourage is to give someone heart to act.",
  example_cn: "encourage 是给某人心力和勇气去行动。",
  components: [
    { part: "en-", en: "put into, make", cn: "放入、使成为" },
    { part: "cor/courage", en: "heart, courage", cn: "心、勇气" },
  ],
  core_section: "encourage = put courage in。核心是“注入勇气”。",
  etymology_section: "courage 原本和 heart 有关。encourage 不是简单说好话，而是让对方心里更有力量。",
  memory_section: "encourage students 是鼓励学生；encourage growth 是促进增长；encourage someone to try 是鼓励某人尝试。",
  compare_section: "encourage 和 inspire：encourage 更像给勇气和支持；inspire 更像激发灵感、热情或使命感。",
  reading_section: "encourage 在政策和教育语境里也可表示“促进”：政策鼓励某行为，就是降低阻力、增加动力。",
  one_en: "Encourage means to put courage, heart, or support into someone or something.",
  one_cn: "encourage 表示把勇气、心力或支持注入某人某事。",
  hook: "encourage = en + courage = put heart in.",
});

make("career", {
  core_en: "career = the course or road of one's working life",
  core_cn: "career 的核心是“人生或职业奔跑的道路轨迹”。",
  etymology_en: "From French carriere, road, racecourse, career, from Latin carraria, road for vehicles, from carrus, wagon.",
  etymology_cn: "career 来自 French carrière，原义是道路、赛道；源头 Latin carraria 是车道，来自 carrus = 车。职业生涯像一条车道或赛道，人沿着它向前跑。",
  memory_cn: "记 career，就想一辆车在自己的车道上跑很久：方向、速度、转弯、阶段加起来就是职业轨迹。",
  extension_cn: "career 可指职业生涯，也可作动词“快速移动”；carrier 是携带者，不要混同。",
  example_en: "A career is the road your work takes through life.",
  example_cn: "career 是你的工作在人生中走出的道路。",
  components: [
    { part: "carrus", en: "wagon, vehicle", cn: "车" },
    { part: "carraria/carriere", en: "road, racecourse", cn: "车道、赛道" },
  ],
  core_section: "career = life/work road。核心是“职业道路”。",
  etymology_section: "career 的车道词源特别好记：不是一个 job，而是一段长期行进路线。你换工作、升职、转向，都是 career road 上的变化。",
  memory_section: "career choice 是职业选择；career development 是职业发展；academic career 是学术生涯。",
  compare_section: "career 和 job：job 是某份工作；career 是一连串工作和发展形成的长期道路。",
  reading_section: "career 常与 education、skills、mobility、identity 相关。阅读里它经常连接个人选择和社会结构。",
  one_en: "A career is the road or course of a person's working life.",
  one_cn: "career 是一个人工作人生的道路和轨迹。",
  hook: "career = carriage road -> work path.",
});

make("fail", {
  core_en: "fail = to fall short, be lacking, or not succeed",
  core_cn: "fail 的核心是“没达到、差一截、撑不住”。",
  etymology_en: "From Old French falir, to be lacking, miss, not succeed, from Latin fallere, to deceive, disappoint, fail.",
  etymology_cn: "fail 来自 Old French falir，表示缺少、错过、不成功；源头 Latin fallere 有欺骗、使失望、落空的意思。fail 的底层是预期没有被满足：考试没过、计划落空、机器失灵。",
  memory_cn: "记 fail，就想目标线在前面，但你没够到，预期落空了。",
  extension_cn: "failure 是失败、故障；failing 是缺点；fail to do 是未能做成；fallible 是会犯错的。",
  example_en: "To fail is to fall short of what was expected or required.",
  example_cn: "fail 是没有达到预期或要求。",
  components: [{ part: "fallere/falir", en: "to disappoint, be lacking, not succeed", cn: "使落空、缺少、不成功" }],
  core_section: "fail = fall short。核心是“没有够到”。",
  etymology_section: "fallere 的失望和落空感很重要：fail 不是单纯结果不好，而是本该达成的标准没有达成。",
  memory_section: "fail an exam 是考试不及格；fail to respond 是未能回应；engine failure 是发动机故障。",
  compare_section: "fail 和 lose：lose 是输掉或失去；fail 是没达到目标、标准或功能要求。",
  reading_section: "fail 常用于制度、技术、政策、个人行动：fail to address the problem 表示没有解决关键问题。",
  one_en: "Fail means to fall short of success, duty, standard, or function.",
  one_cn: "fail 表示在成功、职责、标准或功能上没有达到。",
  hook: "fail = expected result falls away.",
});

make("influence", {
  core_en: "influence = power that flows into someone or something and changes it",
  core_cn: "influence 的核心是“流进去并改变某物的力量”。",
  etymology_en: "From Medieval Latin influentia, a flowing in, from influere, to flow into, from in- into + fluere flow; once used of astrological forces flowing from the stars.",
  etymology_cn: "influence 来自 Latin influere：in- = into，fluere = flow 流。中世纪曾用它指星体力量流入人间影响命运。现代不信占星，也保留了“无形力量流入并改变”的核心。",
  memory_cn: "记 influence，就想一股看不见的水流流进人的想法、行为或社会系统，慢慢改变方向。",
  extension_cn: "influential 是有影响力的；influenza 原来也和星体影响的旧观念有关；fluid、fluent 与 fluere 流动同源。",
  example_en: "Influence is an unseen flow of power that changes decisions or behavior.",
  example_cn: "influence 是改变决定或行为的无形力量流。",
  components: [
    { part: "in-", en: "into", cn: "进入" },
    { part: "fluere/flu", en: "to flow", cn: "流动" },
  ],
  core_section: "influence = flowing-in power。核心是“流入的影响力”。",
  etymology_section: "influence 的占星背景很好记：古人想象星星的力量流到人身上。现在我们说 media influence，也是信息流入心智。",
  memory_section: "influence policy 是影响政策；parental influence 是父母影响；under the influence 是受影响，尤其可指酒精药物影响。",
  compare_section: "influence 和 affect：affect 是广义影响；influence 更强调一种持续、间接、可塑造选择的力量。",
  reading_section: "阅读里 influence 常在因果链中出现。要判断谁影响谁、通过什么渠道、影响是直接还是间接。",
  one_en: "Influence is power flowing into something and shaping what it becomes.",
  one_cn: "influence 是流入某物并塑造其变化的力量。",
  hook: "influence = in + fluere = flow in.",
});

make("avoid", {
  core_en: "avoid = to keep away from something or make it empty of contact",
  core_cn: "avoid 的核心是“避开，让自己和某事不接触”。",
  etymology_en: "From Old French esvuidier, to empty out, clear away, from es- out + vuidier, empty, related to void.",
  etymology_cn: "avoid 和 void 有亲缘关系，来自古法语表示 empty out 清空、离开。avoid 的画面是把接触清掉，让危险、问题或责任和你之间保持空隙。",
  memory_cn: "记 avoid，就想你绕开一个坑，让自己和坑之间保持空白距离。",
  extension_cn: "avoidance 是避免；unavoidable 是不可避免的；void 是空的、无效的。",
  example_en: "To avoid is to keep a clear space between yourself and a danger or problem.",
  example_cn: "avoid 是让自己和危险或问题之间保持空白距离。",
  components: [
    { part: "void/vuidier", en: "empty, clear out", cn: "空、清空" },
    { part: "es-/a-", en: "out, away", cn: "向外、离开" },
  ],
  core_section: "avoid = keep away / make void of contact。核心是“避开接触”。",
  etymology_section: "avoid 的 void 画面很强：把路清空，把自己从危险区域移开。避免不是解决对象，而是不让接触发生。",
  memory_section: "avoid mistakes 是避免错误；avoid eye contact 是避免眼神接触；avoid doing something 是避免做某事。",
  compare_section: "avoid 和 prevent：avoid 是自己避开；prevent 是阻止某事发生。You avoid danger; rules prevent accidents.",
  reading_section: "avoid 常在建议、政策、风险管理中出现。它提示作者关注的是减少接触、降低风险，而不一定消灭问题源头。",
  one_en: "Avoid means to keep away from contact with something unwanted.",
  one_cn: "avoid 表示避开不想要的事物，不让接触发生。",
  hook: "avoid = keep a void between you and it.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0049: concern, task, scientific, effort, plant, encourage, career, fail, influence, avoid");
