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

patch("cut", {
  core_en: "cut = to divide, wound, reduce, or interrupt by a sharp action",
  core_cn: "cut 的核心是“用锋利动作把连续整体切开”。",
  etymology_en: "Probably from a Germanic source; Old English had cyttan in related senses, but the deeper origin is uncertain.",
  etymology_cn: "cut 是英语基础动词，深层来源不完全确定，不适合硬拆。最稳的画面是锋利边缘进入整体，让它分开、减少或中断。",
  memory_cn: "记 cut，就想刀刃划过一条线：物体切开，预算削减，电影剪辑，联系中断。",
  extension_cn: "cut 可指切、削减、剪辑、伤口；shortcut 是捷径；cutback 是削减。",
  example_en: "A cut breaks continuity with a sharp dividing action.",
  example_cn: "cut 用锋利的分割动作打断连续性。",
  components: [{ part: "cut", en: "sharp division; origin uncertain", cn: "锋利分割；深源不确定" }],
  core: "cut = sharp separation。核心是“锋利分开”。",
  ety: "cut 的来源没有一个可安全硬拆的拉丁词根。按画面记更准：刀刃、剪辑点、预算线，都是把整体切开。",
  mem: "cut paper 是剪纸；cut costs 是削减成本；cut class 是旷课；director's cut 是导演剪辑版。",
  cmp: "cut 和 divide：divide 是分成部分，可抽象中性；cut 更有锋利、突然或减少的动作感。",
  read: "阅读里 cut 常用于经济和政策：cut spending, tax cuts。它表示减少，不一定物理切割。",
  one_en: "Cut means to separate, reduce, or interrupt as if with a sharp edge.",
  one_cn: "cut 表示像用锋利边缘一样分开、削减或打断。",
  hook: "cut = sharp line through continuity.",
});

patch("adult", {
  core_en: "adult = a person or organism that has grown to full maturity",
  core_cn: "adult 的核心是“已经长成、成熟的个体”。",
  etymology_en: "From Latin adultus, grown up, past participle of adolescere, to grow up, from ad- to + alere nourish, grow.",
  etymology_cn: "adult 来自 Latin adultus = grown up，背后是 adolescere = grow up。ad- 表朝向，alere 表养育、生长。adult 是生长过程到达成熟阶段的结果。",
  memory_cn: "记 adult，就想树苗已经长成树：不再是 child，而是成熟个体。",
  extension_cn: "adolescent 是青少年；adulthood 是成年期；adult education 是成人教育。",
  example_en: "An adult is one who has grown into full maturity.",
  example_cn: "adult 是已经长到成熟阶段的人或生物。",
  components: [{ part: "ad-", en: "toward", cn: "朝向" }, { part: "alere/adolescere", en: "to nourish, grow up", cn: "养育、生长、长大" }],
  core: "adult = grown up。核心是“长成”。",
  ety: "adult 和 adolescent 是一组：adolescent 正在长，adult 已经长成。词源把年龄理解成生长阶段。",
  mem: "adult life 是成人生活；adult population 是成年人口；young adult 是青年成人。",
  cmp: "adult 和 mature：adult 是生物/法律上的成年；mature 更强调心理、能力或发展成熟。",
  read: "adult 常在教育、法律、人口统计中出现，要看它是年龄分类还是成熟状态。",
  one_en: "Adult means grown to the full stage of life or development.",
  one_cn: "adult 表示长到生命或发展中的成熟阶段。",
  hook: "adult = grown up from adolescence.",
});

patch("international", {
  core_en: "international = existing or happening between nations",
  core_cn: "international 的核心是“国家与国家之间的”。",
  etymology_en: "From inter- between + national; nation comes from Latin natio, people, birth, from nasci, to be born.",
  etymology_cn: "international = inter- + national。inter- 是 between，在……之间；nation 来自 natio，与出生、民族、国家共同体有关。所以 international 是跨越多个国家共同体之间的关系。",
  memory_cn: "记 international，就想两面或多面国旗之间有一条连接线。",
  extension_cn: "international trade 是国际贸易；internationalize 是国际化；nation、national 同属国家/民族词族。",
  example_en: "International issues cross the boundaries between nations.",
  example_cn: "international issues 跨越国家之间的边界。",
  components: [{ part: "inter-", en: "between", cn: "在……之间" }, { part: "nation", en: "people/country", cn: "民族、国家" }],
  core: "international = between nations。核心是“国与国之间”。",
  ety: "inter- 表关系空间，national 表国家共同体。合起来就是不同国家之间的互动、协议、贸易或冲突。",
  mem: "international students 是国际学生；international law 是国际法；international community 是国际社会。",
  cmp: "international 和 global：international 强调国家之间；global 强调整个地球系统。",
  read: "阅读里 international 常涉及贸易、法律、教育、政治。注意它通常仍以国家为单位。",
  one_en: "International means crossing or connecting nations.",
  one_cn: "international 表示跨越或连接不同国家。",
  hook: "international = inter + nation.",
});

patch("training", {
  core_en: "training = practice that draws skill or behavior into shape",
  core_cn: "training 的核心是“通过反复练习把能力拉成形”。",
  etymology_en: "From train + -ing; train comes through Old French trainer, to drag, draw, trail, from Latin trahere, to pull.",
  etymology_cn: "training 来自 train，而 train 的深层与 Latin trahere = pull 拉有关。训练就像把能力沿着一条轨道反复拉、带、塑形，直到形成稳定技能。",
  memory_cn: "记 training，就想教练把你从原始状态一点点拉到标准动作上。",
  extension_cn: "train 可指训练、列车、一串；trainer 是教练；trainee 是受训者。",
  example_en: "Training pulls repeated practice into stable ability.",
  example_cn: "training 把反复练习拉成稳定能力。",
  components: [{ part: "trahere/train", en: "to pull, draw", cn: "拉、牵引" }, { part: "-ing", en: "process", cn: "过程" }],
  core: "training = skill-shaping practice。核心是“练成”。",
  ety: "train 的拉拽画面说明训练不是一次知道，而是被反复牵引到正确路径。列车 train 也是一串被牵引的车厢。",
  mem: "job training 是岗位培训；training program 是训练项目；training data 是训练数据。",
  cmp: "training 和 education：education 更宽，强调知识和发展；training 更强调技能、动作、任务表现。",
  read: "training 常在职业、AI、体育、教育中出现。看到它要问训练对象、方法和目标能力。",
  one_en: "Training is repeated practice that pulls ability into shape.",
  one_cn: "training 是通过反复练习把能力拉成形。",
  hook: "training = drawn along a track.",
});

patch("general", {
  core_en: "general = belonging to the whole kind or group, not one special case",
  core_cn: "general 的核心是“属于整个类别或总体的”。",
  etymology_en: "From Latin generalis, of a kind or class, from genus, kind, race, birth.",
  etymology_cn: "general 来自 Latin generalis，源头 genus = kind/class 种类、类别。general 表示覆盖整个类别的、总体的。将军 general 则是统领全军的人，不管某个局部。",
  memory_cn: "记 general，就想从一棵树的所有枝叶退后看整棵树：看总体，不看特例。",
  extension_cn: "generate、generation、genus 都与生出、种类有关；generally 是通常、总体上。",
  example_en: "General means applying to the whole class rather than a special part.",
  example_cn: "general 表示适用于整个类别，而不是某个特殊部分。",
  components: [{ part: "genus/gener-", en: "kind, class, birth", cn: "种类、类别、出生" }],
  core: "general = whole-class。核心是“总体类别”。",
  ety: "genus 是种类。general 的一般义来自整体类别；军事的 general 是统管全局的人。",
  mem: "general idea 是大意；in general 是总体来说；general manager 是总经理；general public 是公众整体。",
  cmp: "general 和 specific：general 看整体类别；specific 指明确、具体、特定的一项。",
  read: "general 常用于概括和范围判断。作者说 in general 时，通常留有例外空间。",
  one_en: "General means of the whole kind, class, or overall situation.",
  one_cn: "general 表示关于整个种类、类别或总体情况。",
  hook: "general = genus-level, not special case.",
});

patch("nature", {
  core_en: "nature = birth-given character and the world that grows by itself",
  core_cn: "nature 的核心是“出生带来的本性，以及自然生长的世界”。",
  etymology_en: "From Latin natura, birth, character, nature, from nasci, to be born.",
  etymology_cn: "nature 来自 Latin natura，源头 nasci = to be born 出生。一个东西出生就带有的性质是 nature；不靠人造、自己生长的世界也是 nature。",
  memory_cn: "记 nature，就想两层：一是事物天生是什么样，二是万物自然生长的世界。",
  extension_cn: "natural 是自然的；native 是出生于本地的；nation 也在出生词根场中。",
  example_en: "Nature is what is born in a thing and what grows without human making.",
  example_cn: "nature 是事物天生具有的东西，也是非人造而生长的世界。",
  components: [{ part: "nasci/natura", en: "to be born; birth, character", cn: "出生；本性、自然" }],
  core: "nature = born character。核心是“生来如此”。",
  ety: "natura 原本是出生和出生带来的性质。自然界是不断出生、生长、变化的整体。",
  mem: "human nature 是人性；nature reserve 是自然保护区；the nature of the problem 是问题的性质。",
  cmp: "nature 和 character：character 偏个体特征或品格；nature 更根本，可指本性或自然界。",
  read: "nature 在阅读里可能是自然环境，也可能是性质本质。看搭配：nature of X 通常是“本质”。",
  one_en: "Nature is what is born into something, or the world that grows by itself.",
  one_cn: "nature 是某物天生的性质，或自行生长的自然世界。",
  hook: "nature = nasci = born.",
});

patch("type", {
  core_en: "type = a marked form, model, or category made by an impression",
  core_cn: "type 的核心是“被压印出来的形态”，再到类型、字体、打字。",
  etymology_en: "From Greek typos, blow, mark, impression, figure, model.",
  etymology_cn: "type 来自 Greek typos，原义是打击留下的印记、形状、模型。印章压出的形状可以复制，于是 type 发展出类型、范例、铅字、打字等义。",
  memory_cn: "记 type，就想印章啪地按下去，留下一个固定形状：同形的一类都属于这个 type。",
  extension_cn: "typical 是典型的；typography 是排印；prototype 是原型；typewriter 是打字机。",
  example_en: "A type is a form or category recognized by its marked pattern.",
  example_cn: "type 是通过固定形态或模式识别出来的类型。",
  components: [{ part: "typos", en: "blow, mark, impression, model", cn: "打击、印记、模型" }],
  core: "type = impressed pattern。核心是“印出来的形”。",
  ety: "typos 的印记画面解释了所有义项：类型是共同印记，铅字是印刷字模，打字是敲出字形。",
  mem: "blood type 是血型；type a letter 是打一封信；this type of problem 是这类问题。",
  cmp: "type 和 kind：kind 更日常，强调种类；type 更有分类、模型、技术或模式感。",
  read: "type 常是分类信号。作者用 type of 时，说明要把复杂对象按特征分组。",
  one_en: "Type is a marked pattern that defines a form, model, or category.",
  one_cn: "type 是定义形态、模型或类别的固定印记模式。",
  hook: "type = typos = stamped mark.",
});

patch("doctor", {
  core_en: "doctor = originally a teacher or learned person; later a medical professional",
  core_cn: "doctor 的核心原义是“教导者、有学问的人”，后来特指医生。",
  etymology_en: "From Latin doctor, teacher, from docere, to teach.",
  etymology_cn: "doctor 来自 Latin doctor = teacher，源头 docere = to teach。博士 doctor 是有资格教授知识的人；医生 doctor 是受过高级专业训练、能诊断和指导治疗的人。",
  memory_cn: "记 doctor，不要只想医生。先想一个能 teach 的专业知识者：博士和医生都从“受过高等训练的人”发展出来。",
  extension_cn: "doctrine 是教义；document 原义与教导/证明相关；doctoral 是博士的。",
  example_en: "A doctor was first a teacher, then a learned professional, especially in medicine.",
  example_cn: "doctor 最初是教师，后来指有专业学问的人，尤其是医生。",
  components: [{ part: "docere", en: "to teach", cn: "教导" }],
  core: "doctor = learned teacher/professional。核心是“有资格教导或诊治的人”。",
  ety: "docere 是教。中世纪大学授予 doctor，表示此人有资格教授某学科。医学 doctor 是专业知识在医疗领域的体现。",
  mem: "medical doctor 是医生；Doctor of Philosophy 是博士；see a doctor 是看医生。",
  cmp: "doctor 和 physician：doctor 更广，可指医生或博士；physician 更正式，专指内科医生或医生。",
  read: "doctor 在阅读里需看语境：医学文章多是医生，教育文章可能是博士学位。",
  one_en: "Doctor means a learned professional, originally one who teaches.",
  one_cn: "doctor 表示有学问的专业人士，原本是能教导的人。",
  hook: "doctor = docere = teach.",
});

patch("mother", {
  core_en: "mother = the female parent, source, or nurturing origin",
  core_cn: "mother 的核心是“母亲、孕育者、来源”。",
  etymology_en: "From Old English modor, from a very ancient Indo-European nursery word for mother.",
  etymology_cn: "mother 来自 Old English modor，是极古老的亲属基础词，和许多印欧语言中的母亲词相似。它来自人类最早的亲子称呼层，不需要也不适合硬拆。",
  memory_cn: "记 mother，就想生命来源、照料和归属感；引申里 mother country 是祖国，mother tongue 是母语。",
  extension_cn: "motherhood 是母亲身份；motherly 是母亲般的；mother tongue 是母语。",
  example_en: "Mother names the female parent and often the nurturing source of something.",
  example_cn: "mother 指女性亲代，也常指孕育某物的来源。",
  components: [{ part: "modor/mater", en: "mother; ancient kinship word", cn: "母亲；古老亲属词" }],
  core: "mother = nurturing source。核心是“母亲/来源”。",
  ety: "mother 是人类语言最底层的亲属词之一，跨语言相似度很高，来自儿童早期发音和古老亲属称谓传统。",
  mem: "mother and child 是母亲与孩子；mother tongue 是母语；Mother Nature 是大自然母亲。",
  cmp: "mother 和 parent：parent 是父母任一方，法律/生物范围更广；mother 特指母亲，也更常带孕育和照料意象。",
  read: "mother 的引申常表示来源和养育系统，不一定是具体女性。",
  one_en: "Mother is the female parent and the source that gives life or nurture.",
  one_cn: "mother 是女性亲代，也是给予生命或养育的来源。",
  hook: "mother = ancient word for nurturing origin.",
});

patch("situation", {
  core_en: "situation = the position or set of circumstances in which something is placed",
  core_cn: "situation 的核心是“某物被放置其中的位置和局面”。",
  etymology_en: "From Medieval Latin situationem, a position, from situare, to place, from Latin situs, position, site.",
  etymology_cn: "situation 来自 Latin situs = position/site 位置、地点，situare = place 放置。一个人或事件被放在各种条件中，就形成 situation。",
  memory_cn: "记 situation，就想你站在一个具体场景里：周围的人、时间、条件、压力共同构成局面。",
  extension_cn: "situate 是使位于；site 是地点；situated 是位于……的、处于……境地的。",
  example_en: "A situation is the circumstances in which someone or something is placed.",
  example_cn: "situation 是某人某物所处的一组环境和局面。",
  components: [{ part: "situs/situare", en: "position, site; to place", cn: "位置、地点；放置" }],
  core: "situation = placed circumstances。核心是“所处局面”。",
  ety: "situs 是位置。situation 把空间位置扩展为社会、心理、经济等环境位置：你处在哪个局面里。",
  mem: "current situation 是当前情况；difficult situation 是困境；situational factors 是情境因素。",
  cmp: "situation 和 condition：situation 是整体局面；condition 是状态或限制条件。",
  read: "situation 常是概括词，指前文描述的复杂环境。看到它要回到上下文找构成局面的因素。",
  one_en: "A situation is the set of circumstances in which something is placed.",
  one_cn: "situation 是某物被放置其中的一整套环境。",
  hook: "situation = situs = placed position.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0051: cut, adult, international, training, general, nature, type, doctor, mother, situation");
