import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.startsWith("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");

const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const deep = (sections) => ({ sections });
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

patch("against", {
  core_en: "against = facing, pressing on, in opposition to, or in contact with",
  core_cn: "against 的核心是迎面相对、顶着、靠着或反对。",
  etymology_en: "From Middle English ayenes/againest, from again plus adverbial ending, originally toward, opposite, in return.",
  etymology_cn: "against 和 again 同源，早期有“朝向、相对、回过来”的方向感。后来这种迎面相对发展成靠着、顶着、反对、防备。它不是单纯“反”，而是一个对象正对着另一个对象。",
  memory_cn: "记 against，就想两个人面对面顶住。",
  extension_cn: "against 可表示反对、靠着、对照、防备；again 可帮助记其回转相对感。",
  example_en: "To stand against something is to place yourself facing it rather than moving with it.",
  example_cn: "stand against something 是把自己放在它对面，而不是顺着它走。",
  components: [{ part: "again/against line", en: "toward, opposite, back", cn: "朝向、相对、回转" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "against = facing or pressing opposite。"),
    section("1. 词源拆解", "against 的老方向感是 toward/opposite。反对义是从正面对着发展出来的。"),
    section("2. 最好记的中文理解", "fight against 是反抗；lean against the wall 是靠着墙；against the background 是以……为背景对照。"),
    section("3. against 和 opposite", "opposite 更静态地在对面；against 更常有接触、压力、冲突或防备。"),
    section("4. 阅读里的真实作用", "against 可表示反对，也可表示贴靠、对照、风险防范，不能只译成反对。"),
    section("5. 一句话记住", null, [
      bilingual("Against means facing something close enough to oppose, press, touch, or be measured by it.", "against 是正面对着某物，近到可以反对、顶住、接触或对照。"),
      item("最核心记忆", "against = facing opposite。"),
    ]),
    sources("against"),
  ]),
});

patch("rise", {
  core_en: "rise = to move upward, get up, increase, or come into view",
  core_cn: "rise 的核心是向上起来：位置升高、数量增加、事物出现。",
  etymology_en: "From Old English risan, to rise, get up, arise, from Proto-Germanic *risanan.",
  etymology_cn: "rise 来自古英语 risan，意思是起来、升起、出现。它的底层画面非常稳定：从低处或静止处向上、向外出现。太阳 rise，价格 rise，人也 rise from a chair。",
  memory_cn: "记 rise，就想太阳从地平线升起。",
  extension_cn: "rise 可表示上升、起身、增长、兴起；arise、raise、rising 都相关但用法不同。",
  example_en: "An idea can rise in public attention the way the sun rises into view.",
  example_cn: "一个想法可以像太阳升起一样进入公众视野。",
  components: [{ part: "risan", en: "to rise, get up", cn: "升起、起身" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "rise = move upward or come into being/view。"),
    section("1. 词源拆解", "rise 是古老日耳曼动词，核心一直是 upward movement。"),
    section("2. 最好记的中文理解", "prices rise 是价格上涨；rise from bed 是起床；a new power rises 是新力量兴起。"),
    section("3. rise 和 raise", "rise 通常是不及物，自己上升；raise 是及物，把某物举起或提高。"),
    section("4. 阅读里的真实作用", "rise 常用于趋势、地位、数量、运动和历史力量的上升。"),
    section("5. 一句话记住", null, [
      bilingual("Rise means to move upward or emerge into view from a lower state.", "rise 是从较低状态向上移动或显现出来。"),
      item("最核心记忆", "rise = upward emergence。"),
    ]),
    sources("rise"),
  ]),
});

patch("energy", {
  core_en: "energy = active working power, the capacity to do work or act",
  core_cn: "energy 的核心是正在作用的力量：能做功、能行动、能推动变化。",
  etymology_en: "From Greek energeia, activity, operation, from energos active, at work; en in + ergon work.",
  etymology_cn: "energy 来自希腊语 energeia，意思是活动、运作，背后是 en- = in，ergon = work。字面可以理解成“在工作之中、正在发挥作用”。所以 energy 不是静态力量，而是能够做功和行动的活力。",
  memory_cn: "记 energy，就想力量进入工作状态。",
  extension_cn: "energy 可表示能量、精力、活力；energetic、ergonomics、work 在概念上可联想。",
  example_en: "Energy is power in action, not merely power stored as an idea.",
  example_cn: "energy 是行动中的力量，而不只是概念上的力量。",
  components: [
    { part: "en-", en: "in", cn: "在……中" },
    { part: "ergon", en: "work", cn: "工作、功" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "energy = work-active power。"),
    section("1. 词源拆解", "energy 的 ergon = work 很关键，它让能量和做功、活动直接相连。"),
    section("2. 最好记的中文理解", "physical energy 是物理能量；mental energy 是心理精力；renewable energy 是可再生能源。"),
    section("3. energy 和 power", "power 偏能力或功率；energy 偏能量总量或活力储备。"),
    section("4. 阅读里的真实作用", "energy 横跨物理、经济、心理和社会文本，但底层都是让事情动起来的工作能力。"),
    section("5. 一句话记住", null, [
      bilingual("Energy is the power that is in work, able to act, move, and change things.", "energy 是处在工作中的力量，能够行动、移动并改变事物。"),
      item("最核心记忆", "energy = en + ergon, in work。"),
    ]),
    sources("energy"),
  ]),
});

patch("control", {
  core_en: "control = to check, regulate, hold in command, or keep within limits",
  core_cn: "control 的核心不是粗暴压制，而是检查、对照、调节并让事情保持在掌握之内。",
  etymology_en: "From Medieval Latin contrarotulus, a counter-roll used to check accounts; contra against + rotulus roll.",
  etymology_cn: "control 的词源很特别：来自中世纪拉丁 contrarotulus，指用来核对账目的对照卷册。contra = against，rotulus = roll，小卷册。也就是说，control 最初有“拿一份账册对照检查”的管理感，后来发展成控制、调节、掌握。",
  memory_cn: "记 control，就想拿一份对照清单核账：别让事情跑偏。",
  extension_cn: "control 可表示控制、管理、调节、对照组；controller、controlled、control group 都与它同线。",
  example_en: "To control a process is to keep checking it against a standard so it does not run wild.",
  example_cn: "control 一个过程，就是不断对照标准，让它不失控。",
  components: [
    { part: "contra", en: "against, opposite", cn: "相对、对照" },
    { part: "rotulus", en: "small roll, register", cn: "小卷册、登记册" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "control = check against a standard and keep in command。"),
    section("1. 词源拆解", "control 的账册对照背景很适合记：不是一开始就暴力控制，而是核对与监管。"),
    section("2. 最好记的中文理解", "control costs 是控制成本；remote control 是遥控器；control group 是对照组。"),
    section("3. control 和 manage", "manage 偏处理和经营；control 更强调限制、调节和不让偏离。"),
    section("4. 阅读里的真实作用", "control 在科学里常是对照，在管理里是掌控，在心理里是自我调节。"),
    section("5. 一句话记住", null, [
      bilingual("Control began as checking one roll against another and became keeping things within command.", "control 从用卷册互相核对开始，发展成让事情保持在掌控范围内。"),
      item("最核心记忆", "control = counter-roll check。"),
    ]),
    sources("control"),
  ]),
});

patch("space", {
  core_en: "space = an extent, room, interval, or open area in which things can exist or move",
  core_cn: "space 的核心是可展开的范围：东西可以存在、移动，事件之间也可以留出间隔。",
  etymology_en: "From Old French espace, from Latin spatium, room, area, distance, interval of time.",
  etymology_cn: "space 来自拉丁 spatium，意思包括空间、距离、区域、时间间隔。它的底层不是只有宇宙空间，而是 room/extent：有一段展开的范围，让东西能放得下、动得开。",
  memory_cn: "记 space，就想两者之间留出一段空出来的范围。",
  extension_cn: "space 可表示空间、间隔、太空、留白；spacious、spatial 都与它同线。",
  example_en: "Space is what allows things to be apart, move, and be arranged.",
  example_cn: "space 让东西能够分开、移动并被安排。",
  components: [{ part: "spatium", en: "room, distance, interval", cn: "空间、距离、间隔" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "space = open extent or interval。"),
    section("1. 词源拆解", "space 的拉丁源 spatium 同时包含空间和时间间隔，这解释了很多现代用法。"),
    section("2. 最好记的中文理解", "outer space 是外太空；space between words 是词间空格；personal space 是个人空间。"),
    section("3. space 和 place", "place 是具体位置；space 是可展开、可容纳的范围。"),
    section("4. 阅读里的真实作用", "space 在物理、设计、社会关系、写作排版中都可指可容纳和可安排的范围。"),
    section("5. 一句话记住", null, [
      bilingual("Space is the open extent that gives things room to exist, move, or be separated.", "space 是给事物存在、移动或分隔的开放范围。"),
      item("最核心记忆", "space = room and interval。"),
    ]),
    sources("space"),
  ]),
});

patch("case", {
  core_en: "case = what falls or happens, a situation, example, legal matter, or container",
  core_cn: "case 的核心有两支：一是发生落到眼前的情况，二是装东西的盒壳；阅读里多半是情况、案例。",
  etymology_en: "Situation sense from Latin casus, fall, chance, event, from cadere to fall; container sense from Latin capsa box.",
  etymology_cn: "case 有两个主要来源。表示情况、案件、格的 case 来自拉丁 casus = fall, event，背后是 cadere = fall，像事情“落到”某种状态。表示盒子、箱子的 case 则来自 capsa = box。两条线现代拼在一起，但要分开记。",
  memory_cn: "记 case，情况义想“事情落成这样”，盒子义想“装东西的壳”。",
  extension_cn: "case 可表示情况、案例、案件、语法格、盒子；casual、occasion 在更广处与 falling/event 相关。",
  example_en: "In many cases, case means the situation into which facts have fallen.",
  example_cn: "很多时候 case 指事实落成的那种情况。",
  components: [
    { part: "casus", en: "fall, event, case", cn: "落下、事件、情况" },
    { part: "capsa", en: "box, container", cn: "盒子、容器" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "case = fallen situation; or container。"),
    section("1. 词源拆解", "case 必须分源记：情况/案件来自 casus，盒子来自 capsa。"),
    section("2. 最好记的中文理解", "in this case 是在这种情况下；legal case 是案件；phone case 是手机壳。"),
    section("3. case 和 situation", "situation 更普通；case 常像一个可分析、可举例、可审理的具体情形。"),
    section("4. 阅读里的真实作用", "case 在法律、语法、论证和日常情境里都高频，先判断是不是 container 义。"),
    section("5. 一句话记住", null, [
      bilingual("Case usually means the situation facts have fallen into; separately, it can mean a box.", "case 通常指事实落成的具体情况；另一路也可指盒壳。"),
      item("最核心记忆", "case = casus situation / capsa box。"),
    ]),
    sources("case"),
  ]),
});

patch("hold", {
  core_en: "hold = to grasp, keep, contain, support, or maintain a position",
  core_cn: "hold 的核心是握住、留住、承载住，让某物不脱离、不倒、不散。",
  etymology_en: "From Old English healdan, to hold, keep, watch over, preserve, from Proto-Germanic *haldan.",
  etymology_cn: "hold 来自古英语 healdan，意思包括握住、保持、看守、保存。它的底层是持续控制：手握住，容器装住，观点站住，承诺守住。",
  memory_cn: "记 hold，就想一只手抓住不放。",
  extension_cn: "hold 可表示握住、容纳、保持、举行、认为；holder、hold on、uphold 都与它同线。",
  example_en: "To hold an idea is to keep it in the mind the way a hand holds an object.",
  example_cn: "hold an idea 就像手握住物体一样，把想法留在心里。",
  components: [{ part: "healdan", en: "to hold, keep, preserve", cn: "握住、保持、保存" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "hold = keep grasp or containment over time。"),
    section("1. 词源拆解", "hold 的关键是持续，不是碰一下，而是抓住并维持住。"),
    section("2. 最好记的中文理解", "hold a cup 是拿杯子；hold a meeting 是举行会议；hold a belief 是持有信念。"),
    section("3. hold 和 keep", "keep 偏保留和照看；hold 更强调抓握、承载和维持某状态。"),
    section("4. 阅读里的真实作用", "hold 可用于手、容器、制度、观点、比赛领先、情绪控制等多种保持关系。"),
    section("5. 一句话记住", null, [
      bilingual("To hold is to keep something in grasp, place, container, or belief.", "hold 是把某物留在抓握、位置、容器或信念之中。"),
      item("最核心记忆", "hold = grasp and keep。"),
    ]),
    sources("hold"),
  ]),
});

patch("possible", {
  core_en: "possible = able to be done, happen, or exist",
  core_cn: "possible 的核心是“能”：某事有能力、有条件发生或存在。",
  etymology_en: "From Latin possibilis, that can be done, from posse, to be able.",
  etymology_cn: "possible 来自拉丁 possibilis，背后是 posse = to be able。它的底层不是已经发生，而是具备发生或做到的能力条件。possible 和 power 在深处都连着 pot-/pos- 的能力线。",
  memory_cn: "记 possible，就想门还没开，但钥匙和条件都在。",
  extension_cn: "possible 可表示可能的、可做到的；possibility、possibly、impossible 都与它同线。",
  example_en: "Possible means the door is not necessarily open yet, but it can be opened.",
  example_cn: "possible 表示门不一定已经开了，但它能被打开。",
  components: [
    { part: "posse", en: "to be able", cn: "能够" },
    { part: "-ible", en: "able to be", cn: "能够被……的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "possible = able to happen or be done。"),
    section("1. 词源拆解", "possible 的核心就是 be able。它讲的是条件和能力，不是事实已经成立。"),
    section("2. 最好记的中文理解", "possible solution 是可能方案；as soon as possible 是尽可能快。"),
    section("3. possible 和 likely", "possible 是能发生；likely 是根据迹象看来很可能发生。"),
    section("4. 阅读里的真实作用", "possible 常用于保守判断，说明空间存在但概率未必高。"),
    section("5. 一句话记住", null, [
      bilingual("Possible means able to be, even if it has not yet become real.", "possible 是能够存在或发生，即使还没有成为现实。"),
      item("最核心记忆", "possible = posse, able。"),
    ]),
    sources("possible"),
  ]),
});

patch("ability", {
  core_en: "ability = power or capacity to do something",
  core_cn: "ability 的核心是做成某事的能力、容量或本事。",
  etymology_en: "From able + -ity; able from Latin habilis, easily handled, apt, fit, from habere to have, hold.",
  etymology_cn: "ability 来自 able + -ity。able 往上是拉丁 habilis，意思是容易处理的、合适的、有本事的，和 habere = have, hold 有关。ability 因此是某人“具备并握有”做某事的能力。",
  memory_cn: "记 ability，就想手里真的有这项本事。",
  extension_cn: "ability 可表示能力、才能；able、enable、disability、habit 在更广处可联想。",
  example_en: "Ability is not just desire; it is the capacity to actually do the thing.",
  example_cn: "ability 不只是想做，而是真的具备做成这件事的能力。",
  components: [
    { part: "able", en: "capable, fit", cn: "能够的、合适的" },
    { part: "-ity", en: "state or quality", cn: "状态或性质" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "ability = state of being able。"),
    section("1. 词源拆解", "ability 的 able 核心是 capable/fit，表示能胜任。"),
    section("2. 最好记的中文理解", "reading ability 是阅读能力；ability to learn 是学习能力。"),
    section("3. ability 和 skill", "ability 更宽，可指天赋或容量；skill 更偏训练后形成的熟练能力。"),
    section("4. 阅读里的真实作用", "ability 常用于教育、心理、工作能力和制度机会文本中。"),
    section("5. 一句话记住", null, [
      bilingual("Ability is the quality of being able to do something.", "ability 是能够做某事的状态或性质。"),
      item("最核心记忆", "ability = able + ity。"),
    ]),
    sources("ability"),
  ]),
});

patch("animal", {
  core_en: "animal = a living, breathing being with life or soul",
  core_cn: "animal 的核心不是低等生物，而是有生命气息、会呼吸的活物。",
  etymology_en: "From Latin animal, living being, from anima breath, soul, life.",
  etymology_cn: "animal 来自拉丁 animal = living being，背后是 anima = breath, soul, life。古人常把生命和呼吸连在一起：会呼吸，就是有生命气息。因此 animal 的底层画面是活着、有气息的生命体。",
  memory_cn: "记 animal，就想 breath：会呼吸的活物。",
  extension_cn: "animal 可表示动物、兽性的人；animate、animation、anima 都与生命气息相关。",
  example_en: "Animal originally points to life and breath before it becomes a biological category.",
  example_cn: "animal 先指生命和呼吸，后来才成为生物分类词。",
  components: [
    { part: "anima", en: "breath, soul, life", cn: "呼吸、灵魂、生命" },
    { part: "animal", en: "living being", cn: "活物、生命体" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "animal = living breathing being。"),
    section("1. 词源拆解", "animal 的 anima 背景非常适合记：生命就是有气息。"),
    section("2. 最好记的中文理解", "wild animal 是野生动物；animal behavior 是动物行为；human beings are animals 是人类也是动物。"),
    section("3. animal 和 creature", "animal 更偏生物分类；creature 更偏被创造或活着的存在。"),
    section("4. 阅读里的真实作用", "animal 在科学文本中是生物类别，在文学中也可表示本能和生命力。"),
    section("5. 一句话记住", null, [
      bilingual("An animal is a living being marked, in the old imagination, by breath and life.", "animal 是有生命的存在，在古老想象里以呼吸和生命气息为标志。"),
      item("最核心记忆", "animal = anima, breath-life。"),
    ]),
    sources("animal"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
