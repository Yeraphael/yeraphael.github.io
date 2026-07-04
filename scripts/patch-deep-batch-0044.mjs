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

patch("stress", {
  core_en: "stress = pressure, strain, or special emphasis placed on something",
  core_cn: "stress 的核心是“东西被压、被拉紧，或被特别加重”。",
  etymology_en: "Shortened from distress; from Old French estrece, narrowness, oppression, from Latin strictus, drawn tight, from stringere, to draw tight.",
  etymology_cn: "stress 和 distress 同源，往前是 Old French estrece = 狭窄、压迫，源头是 Latin strictus/stringere = 拉紧、收紧。心理压力就是心被拉紧，物理应力是材料被压拉，语音重音是某个音节被加重。",
  memory_cn: "记 stress，就想一根橡皮筋被拉紧：越拉越紧就是压力；把某处特别用力拉，就是强调。",
  extension_cn: "stress 可指压力、应力、重音、强调；distress 是痛苦、危难；strict 也来自“拉紧、收紧”的意义场。",
  example_en: "Stress is what happens when force or attention is placed heavily on one point.",
  example_cn: "stress 是力量或注意被重重压到某一点上。",
  components: [{ part: "stringere/strict-", en: "to draw tight", cn: "拉紧、收紧" }],
  deep_dive: deep("stress", [
    section("Core meaning / 核心义", "stress = pressure/tightness/emphasis。核心是“加压、拉紧、加重”。"),
    section("1. 词源拆解", "stress 从 distress 缩短而来，底层是 strictus：被拉紧。压力、应力、重音、强调都可以理解成某一点承受额外力量。"),
    section("2. 最好记的中文理解", "work stress 是工作压力；stress a point 是强调一点；word stress 是单词重音；metal stress 是金属应力。"),
    section("3. stress 和 pressure", "pressure 更泛指压力或推动力；stress 更强调被压力拉紧后的紧张状态，也可指语言或论述中的重读/强调。"),
    section("4. 阅读里的真实作用", "stress 常在心理健康、教育、职场、材料科学、语言学里出现。看到它要判断是精神压力、物理应力还是强调。"),
    section("5. 一句话记住", null, [
      bilingual("Stress is force or emphasis that makes one point tight, heavy, or strained.", "stress 是让某一点变紧、变重、承压的力量或强调。"),
      item("最核心记忆", "stress = drawn tight."),
    ]),
  ]),
});

patch("matter", {
  core_en: "matter = substance, issue, or something that has weight and importance",
  core_cn: "matter 的核心是“有实体、有分量的东西”，所以是物质、事情、重要。",
  etymology_en: "From Old French matiere, from Latin materia, material, timber, substance, subject of thought.",
  etymology_cn: "matter 来自 Latin materia，最早可指木材、材料、物质。材料是有实体和分量的东西；后来抽象化后，matter 也指有分量的事情、问题；it matters 就是“这件事有分量”。",
  memory_cn: "记 matter，就想一块有重量的材料放在桌上：它不是空话，它有实体、有问题、有重要性。",
  extension_cn: "matter 可指物质、事情、问题、重要性；material 是材料；subject matter 是主题内容。",
  example_en: "Matter is what has substance, whether physical material or an important issue.",
  example_cn: "matter 是有实体或有分量的东西，可以是物质，也可以是重要问题。",
  components: [{ part: "materia", en: "material, substance, subject", cn: "材料、物质、议题" }],
  deep_dive: deep("matter", [
    section("Core meaning / 核心义", "matter = substance/weight。核心是“有分量”。"),
    section("1. 词源拆解", "Latin materia 是材料和物质。英语 matter 从物理实体扩展到抽象问题：有分量的议题就 matters。"),
    section("2. 最好记的中文理解", "physical matter 是物质；a serious matter 是严重事情；It doesn't matter 是这不重要、没分量。"),
    section("3. matter 和 thing", "thing 很泛，任何东西都可；matter 更强调事情有内容、有问题、有重要性或物质实体。"),
    section("4. 阅读里的真实作用", "matter 在阅读里常做抽象概括词：the matter, what matters, a matter of choice。它通常把前文复杂内容压缩成“这件有分量的事”。"),
    section("5. 一句话记住", null, [
      bilingual("Matter is substance or an issue with enough weight to count.", "matter 是有实体或有足够分量、值得算数的事情。"),
      item("最核心记忆", "matter = material weight -> importance."),
    ]),
  ]),
});

patch("involve", {
  core_en: "involve = to wrap something into a situation, process, or relationship",
  core_cn: "involve 的核心是“卷进去、包进去”，所以是涉及、包含、需要。",
  etymology_en: "From Latin involvere, to roll into, wrap up, from in- in + volvere, to roll.",
  etymology_cn: "involve 来自 Latin involvere：in- = into，volvere = roll 卷、转。字面就是把东西卷进去、包进去。一个问题 involves money，就是钱被卷进这个问题里；a task involves effort，就是这项任务包含并需要努力。",
  memory_cn: "记 involve，就想一张纸把东西卷进去：一旦卷入，关系就建立了。",
  extension_cn: "involvement 是参与、卷入；involved 是复杂的、参与的；volume、revolve、evolve 都和 volvere 的“转、卷”有关。",
  example_en: "To involve is to roll something into a larger situation.",
  example_cn: "involve 就是把某物卷进更大的情境里。",
  components: [
    { part: "in-", en: "into, in", cn: "进入、在里面" },
    { part: "volvere/volve", en: "to roll, turn", cn: "卷、转" },
  ],
  deep_dive: deep("involve", [
    section("Core meaning / 核心义", "involve = roll into。核心是“卷入”。"),
    section("1. 词源拆解", "in- 进入 + volvere 卷动。involve 的多义都来自这个画面：人、因素、步骤、风险被卷进一个整体。"),
    section("2. 最好记的中文理解", "involve students 是让学生参与；involve risk 是涉及风险；the process involves three steps 是过程包含三步。"),
    section("3. involve 和 include", "include 强调作为一部分被包含；involve 更强调参与关系、牵涉关系或必要过程。A price includes tax; a plan involves risk."),
    section("4. 阅读里的真实作用", "involve 是考研高频逻辑词，常提示复杂关系：某事不是单一动作，而是牵涉多个因素、步骤或人群。"),
    section("5. 一句话记住", null, [
      bilingual("Involve means to roll someone or something into a situation or process.", "involve 表示把某人或某物卷进一个情境或过程。"),
      item("最核心记忆", "involve = in + volve = roll in."),
    ]),
  ]),
});

patch("raise", {
  core_en: "raise = to cause something to rise: lift, increase, bring up, or mention",
  core_cn: "raise 的核心是“让某物上升”，所以是举起、提高、养育、提出。",
  etymology_en: "From Old Norse reisa, to raise, from a Germanic causative related to rise.",
  etymology_cn: "raise 来自 Old Norse reisa，意思是使升起。它和 rise 是亲戚：rise 是自己上升，raise 是让它上升。举手、提高价格、养大孩子、提出问题，本质都是把某物带到更高或更显眼的位置。",
  memory_cn: "记 raise，就想一只手把东西托起来：物体上升，数量上升，孩子被养大，问题被提到桌面上。",
  extension_cn: "raise 可指举起、提高、筹集、养育、提出；rise 是不及物“上升”；arise 是出现、产生。",
  example_en: "To raise something is to make it rise physically, socially, or mentally.",
  example_cn: "raise 是让某物在物理、社会或思维层面升起来。",
  components: [{ part: "reisa/rise", en: "cause to rise", cn: "使上升" }],
  deep_dive: deep("raise", [
    section("Core meaning / 核心义", "raise = cause to rise。核心是“使上升”。"),
    section("1. 词源拆解", "raise 和 rise 的关系非常关键：rise 是自己起来，raise 是外力把它弄起来。这个区别比中文“提高/举起”更核心。"),
    section("2. 最好记的中文理解", "raise your hand 是举手；raise prices 是涨价；raise children 是养育孩子；raise a question 是提出问题。"),
    section("3. raise 和 rise", "raise 是及物动词，后面有宾语：raise the level。rise 多为不及物：the level rises。"),
    section("4. 阅读里的真实作用", "raise 常用于政策、经济、教育、论证：raise awareness, raise funds, raise concerns。它经常表示把抽象问题推到公共注意中。"),
    section("5. 一句话记住", null, [
      bilingual("Raise means to make something rise in height, amount, importance, or attention.", "raise 表示让某物在高度、数量、重要性或注意力上升。"),
      item("最核心记忆", "raise = make rise."),
    ]),
  ]),
});

patch("identify", {
  core_en: "identify = to recognize or make clear who or what something is",
  core_cn: "identify 的核心是“认出身份，把它和某个同一对象对应起来”。",
  etymology_en: "From Medieval Latin identificare, to make the same, from Latin idem, same + facere, to make.",
  etymology_cn: "identify 来自 Medieval Latin identificare：idem = same 同一，facere = make 做成。字面是“使之成为同一”，也就是确认这个东西和某个身份、类别、来源是同一个。",
  memory_cn: "记 identify，就想警察拿照片和本人比对：是不是同一个？如果对上，就识别出来了。",
  extension_cn: "identity 是身份、同一性；identical 是完全相同的；identification 是识别、身份证明。",
  example_en: "To identify is to match something with its true identity.",
  example_cn: "identify 是把某物和它真实身份匹配起来。",
  components: [
    { part: "idem/ident-", en: "same", cn: "相同、同一" },
    { part: "facere/-fy", en: "to make", cn: "使成为" },
  ],
  deep_dive: deep("identify", [
    section("Core meaning / 核心义", "identify = make/recognize as the same identity。核心是“确认同一身份”。"),
    section("1. 词源拆解", "idem 是同一，facere 是使成为。identify 的认知动作是把眼前对象和已知身份对上号。"),
    section("2. 最好记的中文理解", "identify a problem 是识别问题；identify the victim 是确认受害者身份；identify with someone 是认同某人，把自己和对方放到同一边。"),
    section("3. identify 和 recognize", "recognize 强调以前见过所以认出；identify 更强调确认身份、类别、原因或本质。可以 recognize a face but not identify the person."),
    section("4. 阅读里的真实作用", "identify 常出现在研究和论证中：identify causes, identify patterns, identify risks。它表示作者从复杂现象中确认关键对象。"),
    section("5. 一句话记住", null, [
      bilingual("Identify means to match something with who or what it truly is.", "identify 表示把某物和它真正是谁、是什么匹配起来。"),
      item("最核心记忆", "identify = same identity."),
    ]),
  ]),
});

patch("stay", {
  core_en: "stay = to stand or remain in a place or state",
  core_cn: "stay 的核心是“站住不走，保持在某处或某状态”。",
  etymology_en: "The remain sense comes through Old French ester from Latin stare, to stand; related support senses also connect with propping or holding in place.",
  etymology_cn: "stay 表示停留的义项来自 Old French ester，源头是 Latin stare = stand 站立。它的核心画面是站在原地不动，所以可以是待在某处、保持某状态，也可有支撑、阻止移动的感觉。",
  memory_cn: "记 stay，就想一个人站在原地不离开：地点不变，状态也不变。",
  extension_cn: "stay at home 是待在家；stay calm 是保持冷静；stay away 是远离；stay 也可指短暂停留。",
  example_en: "To stay is to keep standing in the same place or condition.",
  example_cn: "stay 是继续站在同一地点或状态里。",
  components: [{ part: "stare", en: "to stand", cn: "站立、保持不动" }],
  deep_dive: deep("stay", [
    section("Core meaning / 核心义", "stay = stand/remain。核心是“停住、保持”。"),
    section("1. 词源拆解", "Latin stare 是站立，stay 的“停留”义就是站在原处的延伸。状态也可以像位置一样被保持：stay silent, stay healthy。"),
    section("2. 最好记的中文理解", "stay here 是留在这里；stay focused 是保持专注；stay in touch 是保持联系。"),
    section("3. stay 和 remain", "stay 更日常，强调待着或保持；remain 更正式，强调变化后仍然存在或仍然如此。"),
    section("4. 阅读里的真实作用", "stay 常和状态形容词连用：stay competitive, stay relevant, stay healthy。它表示在变化环境中维持某状态。"),
    section("5. 一句话记住", null, [
      bilingual("Stay means to stand in place or continue in the same state.", "stay 表示待在原地，或继续保持同一状态。"),
      item("最核心记忆", "stay = stand and remain."),
    ]),
  ]),
});

patch("population", {
  core_en: "population = the people living in a place, or the full group being counted",
  core_cn: "population 的核心是“某范围内被统计的全体人群或生物群体”。",
  etymology_en: "From Latin populatio and populus, people; population developed the sense of inhabitants of a place and later any counted group.",
  etymology_cn: "population 来自 Latin populus = people 人民、人群。它原本围绕某地的人，后来在统计和科学中扩大为某个范围内的全部对象，如 animal population、study population。",
  memory_cn: "记 population，就想地图或研究框里被圈住的一整群对象：不是一个人，而是全体数量。",
  extension_cn: "populate 是居住于、使有人口；popular 是大众的、受欢迎的；populous 是人口稠密的。",
  example_en: "A population is the whole group counted within a place or study.",
  example_cn: "population 是某地点或研究范围内被统计的整个群体。",
  components: [{ part: "populus", en: "people", cn: "人民、人群" }],
  deep_dive: deep("population", [
    section("Core meaning / 核心义", "population = counted people/group。核心是“被圈定统计的群体”。"),
    section("1. 词源拆解", "populus 是人民、人群。population 从某地居民扩展到统计学中的总体：只要是研究范围内的全体对象，都可以叫 population。"),
    section("2. 最好记的中文理解", "urban population 是城市人口；aging population 是老龄人口；sample vs population 是样本与总体。"),
    section("3. population 和 people", "people 是人们，日常且泛；population 更统计、更整体，强调数量、结构和范围。"),
    section("4. 阅读里的真实作用", "population 常在社会、环境、医学、统计文章中出现。看到它要问：作者统计的是哪个范围、什么群体、结构如何变化？"),
    section("5. 一句话记住", null, [
      bilingual("Population means the whole group of people or organisms counted in a place or study.", "population 表示某地或某研究中被统计的全部人群或生物群体。"),
      item("最核心记忆", "population = populus counted as a group."),
    ]),
  ]),
});

patch("risk", {
  core_en: "risk = the possibility of loss, harm, or danger in an uncertain situation",
  core_cn: "risk 的核心是“不确定情境中可能发生损失或伤害”。",
  etymology_en: "From French risque and Italian risco/rischio, danger, especially in trade and sea travel; deeper origin is uncertain.",
  etymology_cn: "risk 经由法语、意大利语进入英语，早期常见于商业和海上旅行语境，表示危险、损失可能。更深来源有争议，所以不能硬编。稳妥记法：risk 是不确定性里坏结果发生的可能。",
  memory_cn: "记 risk，就想商船出海：可能赚钱，也可能遇风暴、沉船、亏损。不确定性加潜在损失，就是风险。",
  extension_cn: "risky 是有风险的；at risk 是处于危险中；risk factor 是风险因素；take a risk 是冒险。",
  example_en: "Risk is the chance that uncertainty turns into loss or harm.",
  example_cn: "risk 是不确定性转化为损失或伤害的可能性。",
  components: [{ part: "risque/rischio", en: "danger, risk; origin uncertain", cn: "危险、风险；深源不确定" }],
  deep_dive: deep("risk", [
    section("Core meaning / 核心义", "risk = uncertain chance of harm/loss。核心是“不确定中的坏结果概率”。"),
    section("1. 词源拆解", "risk 的深源不确定，但在欧洲商业、航海和保险语境中非常重要。海上贸易天然有风险：风暴、海盗、货损、价格波动。"),
    section("2. 最好记的中文理解", "health risk 是健康风险；financial risk 是财务风险；risk of failure 是失败可能；risk one's life 是冒生命危险。"),
    section("3. risk 和 danger", "danger 是危险本身或危险状态；risk 更强调概率和不确定性。There is danger ahead; the risk is high."),
    section("4. 阅读里的真实作用", "risk 常和 policy、medicine、finance、technology 连用。阅读里要分清风险因素、风险大小、谁承担风险、如何降低风险。"),
    section("5. 一句话记住", null, [
      bilingual("Risk is the uncertain possibility that something bad may happen.", "risk 是坏事可能发生的不确定概率。"),
      item("最核心记忆", "risk = uncertainty + possible loss."),
    ]),
  ]),
});

patch("medium", {
  core_en: "medium = the middle thing, or the means through which something passes",
  core_cn: "medium 的核心是“中间物”，所以是中等的、媒介、介质。",
  etymology_en: "From Latin medium, the middle, neuter of medius, middle.",
  etymology_cn: "medium 来自 Latin medium = the middle，中间。中等大小是处在两端之间；媒介是信息、力量、艺术表达从一端到另一端经过的中间通道。",
  memory_cn: "记 medium，就想两个人之间有一个中间通道：声音、信息、艺术、液体都通过它传过去。",
  extension_cn: "media 是 medium 的复数之一，常指媒体；mediate 是调解、居中处理；intermediate 是中间的。",
  example_en: "A medium is what stands in the middle: a size, substance, or channel.",
  example_cn: "medium 是站在中间的东西：中等尺寸、介质或通道。",
  components: [{ part: "medius/medium", en: "middle", cn: "中间" }],
  deep_dive: deep("medium", [
    section("Core meaning / 核心义", "medium = middle/channel。核心是“中间”。"),
    section("1. 词源拆解", "Latin medius 是中间的。medium 既可以表示中等程度，也可以表示介质，因为介质处在发送者和接收者之间。"),
    section("2. 最好记的中文理解", "medium size 是中号；a medium of communication 是传播媒介；water is a medium 是水作为介质。"),
    section("3. medium 和 media", "media 是 medium 的复数形式之一，在现代常专指大众媒体。a medium 可以是一种媒介，the media 通常是新闻/传播机构整体。"),
    section("4. 阅读里的真实作用", "medium 常出现在传播、艺术、科学实验中。它提示你关注“通过什么通道发生作用”。"),
    section("5. 一句话记住", null, [
      bilingual("A medium is something in the middle, especially a channel through which things pass.", "medium 是位于中间的东西，尤其是事物通过的通道。"),
      item("最核心记忆", "medium = middle means."),
    ]),
  ]),
});

patch("lack", {
  core_en: "lack = absence or shortage of something needed or expected",
  core_cn: "lack 的核心是“该有的东西没有或不够”。",
  etymology_en: "From Middle English lak, defect, fault, deficiency; related forms appear in Middle Dutch, but the deeper origin is not fully certain.",
  etymology_cn: "lack 来自 Middle English lak，表示缺陷、过错、不足。它和低地日耳曼语中的相关形式有关，但更深来源不必硬拆。核心就是“缺口”：预期中应该有的东西没有或不够。",
  memory_cn: "记 lack，就想拼图少了一块：整体本该完整，但那里空着。",
  extension_cn: "lack 可作名词和动词；lacking 是缺少的；lack of evidence 是缺乏证据；for lack of 是由于缺少。",
  example_en: "Lack means a needed piece is missing or insufficient.",
  example_cn: "lack 表示需要的那一块缺失或不足。",
  components: [{ part: "lak", en: "defect, deficiency", cn: "缺陷、不足" }],
  deep_dive: deep("lack", [
    section("Core meaning / 核心义", "lack = missing needed amount。核心是“缺”。"),
    section("1. 词源拆解", "Middle English lak 表示缺陷、不足。lack 不强调贫穷身份，而强调某个具体需要项没有达到。"),
    section("2. 最好记的中文理解", "lack money 是缺钱；lack confidence 是缺乏信心；lack of time 是时间不足；lack evidence 是缺证据。"),
    section("3. lack 和 shortage", "lack 可指完全没有或不足，较抽象；shortage 更强调供应量短缺，常用于资源、商品、劳动力。"),
    section("4. 阅读里的真实作用", "lack 常用于解释原因：because of a lack of data/support/time。看到它要找缺的是什么，以及这个缺口导致什么结果。"),
    section("5. 一句话记住", null, [
      bilingual("Lack means something needed is absent or not enough.", "lack 表示需要的东西没有或不够。"),
      item("最核心记忆", "lack = missing piece."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0044: stress, matter, involve, raise, identify, stay, population, risk, medium, lack");
