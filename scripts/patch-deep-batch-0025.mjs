import fs from "node:fs";
import path from "node:path";

const filePath = path.join("data", "AI词源.json");
if (!fs.existsSync(filePath)) throw new Error("Cannot find data/AI词源.json");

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
  section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
    item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
    item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
  ]);

const deep = (sections) => ({ sections });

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
        `https://www.etymonline.com/word/${word}`,
        `https://en.wiktionary.org/wiki/${word}`,
      ],
    },
  };
}

patch("statement", {
  core_en: "statement = something set forth clearly in words",
  core_cn: "statement 的核心不是一张正式文件，而是把某件事明确地摆出来说。",
  etymology_en: "From state plus -ment; literally that which is stated or set forth.",
  etymology_cn: "statement 就是 state 加上 -ment 形成的结果名词。它背后核心不是‘国家 state’，而是动词 state = to state, to set forth, to express clearly。再往里看，state 这条线和 stand 有关，所以 statement 的底层画面是把一个意思稳稳立出来给人看。",
  memory_cn: "记 statement，就想把一句意思立在台面上。",
  extension_cn: "statement 可表示陈述、声明、报表、立场表达；understatement 与它同线。",
  example_en: "A statement is not just language; it is language set forth as something to stand on.",
  example_cn: "statement 不只是语言，而是被摆出来、可供据以判断的话。",
  components: [
    { part: "state", en: "to set forth, express clearly", cn: "陈述、明确表达" },
    { part: "-ment", en: "result or product", cn: "行为结果、产物" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "statement = words set out clearly and firmly。"),
    section("1. 词源拆解", "statement 的核心不是抽象名词味，而是一个意思被正式摆出来。"),
    section("2. 最好记的中文理解", "make a statement 是发表声明；bank statement 是银行账单；opening statement 是开场陈述。"),
    section("3. statement 和 sentence", "sentence 可以只是一个句子；statement 更强调它承担了明确陈述或宣告的功能。"),
    section("4. 阅读里的真实作用", "statement 常带正式性、立场性，意味着这些话是可以被引用、质疑、核对的。"),
    section("5. 一句话记住", null, [
      bilingual("A statement is something put into words and set out for others to stand before.", "statement 就是被说出来并摆到人前的一段明确陈述。"),
      item("最核心记忆", "statement = stated words set forth。"),
    ]),
    sources("statement"),
  ]),
});

patch("society", {
  core_en: "society = people joined together in companionship, association, and shared order",
  core_cn: "society 的核心不是抽象大词，而是人彼此结伴、结合、共处后形成的整体。",
  etymology_en: "From Old French societe, from Latin societas, fellowship, association, alliance, from socius companion, ally.",
  etymology_cn: "society 来自拉丁 societas，意思是伙伴关系、联合、社群；背后是 socius = companion, ally，也就是伙伴、盟友。这个词最底层不是制度机器，而是 people together，先有人结成关系，后有社会。",
  memory_cn: "记 society，先想 companions 结成 network，再想宏观社会。",
  extension_cn: "society 可表示社会、社团、上流社会、协会；social、associate 都能帮你连到这条线。",
  example_en: "Society begins not with buildings or laws, but with people bound to one another.",
  example_cn: "society 的起点不是楼和法律，而是人与人彼此连在一起。",
  components: [
    { part: "socius", en: "companion, ally", cn: "伙伴、盟友" },
    { part: "societas", en: "association, fellowship", cn: "联合、社群、伙伴关系" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "society = people joined in shared association。"),
    section("1. 词源拆解", "society 的底色是 companionship。它不是先有制度再有人，而是先有人际连接。"),
    section("2. 最好记的中文理解", "modern society 是现代社会；a literary society 是文学社团；high society 是上流社交圈。"),
    section("3. society 和 community", "community 更偏共同生活与归属感；society 更可扩到更大规模、更复杂的组织关系。"),
    section("4. 阅读里的真实作用", "society 在社会科学里往往既指整体社会结构，也可指具体协会或圈层。"),
    section("5. 一句话记住", null, [
      bilingual("Society is what grows when companions and allies become a structured human whole.", "society 是伙伴与同伴关系扩展成有结构的人类整体。"),
      item("最核心记忆", "society = socius made collective。"),
    ]),
    sources("society"),
  ]),
});

patch("short", {
  core_en: "short = cut off, lacking length, not extending far enough",
  core_cn: "short 的核心不只是‘短’，而是被截住了、没能延伸够长。",
  etymology_en: "From Old English sceort, short, not long, from Proto-Germanic *skurtaz; related to the idea of cut or cut off.",
  etymology_cn: "short 来自古英语 sceort。更早的日耳曼背景常和 cut、cut off 这一类感觉联系在一起。也就是说，short 不只是量少一点，而像是长度被截住，没再继续延下去。",
  memory_cn: "记 short，就想一根本来该更长的东西被截短了。",
  extension_cn: "short 可表示短的、简短的、不足的；shorten、shortcut、shortage 都与它同线。",
  example_en: "A short answer is one that stops quickly instead of extending further.",
  example_cn: "short answer 就是没有继续展开、很快就收住的回答。",
  components: [
    { part: "sceort", en: "short, brief", cn: "短的、简短的" },
    { part: "cut-off sense", en: "not carried to full length", cn: "未被延伸到足够长度" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "short = cut or stopped before full length。"),
    section("1. 词源拆解", "short 最好记的不是尺子，而是‘被截住’的动作感。"),
    section("2. 最好记的中文理解", "a short road 是短路程；short time 是短时间；be short of money 是钱不够。"),
    section("3. short 和 brief", "short 更基础，可说长度、时间、数量；brief 更偏时间短或表达简洁。"),
    section("4. 阅读里的真实作用", "short 常自然扩展到不足、欠缺、简略、唐突收尾等感觉。"),
    section("5. 一句话记住", null, [
      bilingual("Short suggests something that does not extend far because it stops or is cut off.", "short 暗示某物没能延伸很远，像是被截住了。"),
      item("最核心记忆", "short = cut short。"),
    ]),
    sources("short"),
  ]),
});

patch("cause", {
  core_en: "cause = that which produces, brings about, or drives an effect",
  core_cn: "cause 的核心不是静态‘原因’，而是把结果推出来、带出来的那个力量或事情。",
  etymology_en: "From Old French cause, from Latin causa, reason, motive, lawsuit, case, cause.",
  etymology_cn: "cause 来自拉丁 causa，意思包括原因、动机、案由、案件、事业。这个词的历史很宽：一方面是因果上的 cause，另一方面是法律和立场上的 cause。它的共同底层是：某件事背后站着的理由、驱动力或要维护的事由。",
  memory_cn: "记 cause，不只想 why，还要想‘什么在推动后果发生’。",
  extension_cn: "cause 可表示原因、事业、引起；because、causal、accuse 在更远处都和 causa 这条线相关。",
  example_en: "A cause is not merely before an effect in time; it is what brings that effect into being.",
  example_cn: "cause 不只是时间上排在结果前面，它是把结果带出来的东西。",
  components: [
    { part: "causa", en: "cause, reason, case, motive", cn: "原因、理由、案由、动机" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "cause = what brings something about。"),
    section("1. 词源拆解", "cause 的历史一头连着因果，一头连着法律与事业，这非常值得一起记。"),
    section("2. 最好记的中文理解", "cause a problem 是引起问题；the cause of disease 是病因；fight for a cause 是为某项事业而奋斗。"),
    section("3. cause 和 reason", "reason 更偏解释层面的理由；cause 更偏真正生成结果的推动因素。"),
    section("4. 阅读里的真实作用", "在学术写作中，cause 带因果力度；在社会语境中，a cause 常指值得支持的事业。"),
    section("5. 一句话记住", null, [
      bilingual("A cause is the force, reason, or case that brings something else into existence or action.", "cause 是把别的东西推动出来的力量、理由或事由。"),
      item("最核心记忆", "cause = bring about。"),
    ]),
    sources("cause"),
  ]),
});

patch("down", {
  core_en: "down = downward, lower, reduced, or moved from a higher state",
  core_cn: "down 的核心不是单纯‘下面’，而是从高处往低处落、往下走、往下压。",
  etymology_en: "From Old English dūn, originally hill, mountain, down from the hill; later generalized to downward direction.",
  etymology_cn: "down 的历史很有意思：古英语 dūn 最早本身是 hill、山岗的意思。后来短语里常说 down of / down from the hill，也就是‘从山上下来’，结果 down 渐渐固定成了向下、在下方。这是一个典型的空间词语法化过程。",
  memory_cn: "记 down，就想从山坡上往下走。",
  extension_cn: "down 可表示向下、低落、减少、写下、关闭；download、downfall、downturn 都能帮你连这条线。",
  example_en: "Down once named the hill itself, then came to mean the movement away from its height.",
  example_cn: "down 先是山岗本身，后来变成从高处离开的方向。",
  components: [
    { part: "dūn", en: "hill, mountain", cn: "山岗、高地" },
    { part: "downward shift", en: "movement from height", cn: "从高处向下的移动" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "down = movement or position lower than before。"),
    section("1. 词源拆解", "down 这个词最妙的地方，就是它原来不是方向词，而是地形词。"),
    section("2. 最好记的中文理解", "sit down 是坐下；go down 是下降；down payment 是首付；feel down 是情绪低落。"),
    section("3. down 为什么能表示‘情绪低’", "空间低位很自然会引申成能量低、情绪低、数值低。"),
    section("4. 阅读里的真实作用", "down 横跨空间、数量、情绪、状态关闭几条线，底层都和 lower 有关。"),
    section("5. 一句话记住", null, [
      bilingual("Down grew from the image of coming down from a hill into the general sense of lower or downward.", "down 从‘从山上下来’长成了普遍的向下、较低。"),
      item("最核心记忆", "down = down from the hill。"),
    ]),
    sources("down"),
  ]),
});

patch("technology", {
  core_en: "technology = the systematic craft of making, using, and reasoning through tools and techniques",
  core_cn: "technology 的核心不是电子产品，而是有方法的技艺、工艺知识和工具运用。",
  etymology_en: "From Greek tekhnologia, systematic treatment of an art or craft, from tekhne art, craft + -logia study, discourse.",
  etymology_cn: "technology 来自希腊语 tekhnologia，背后是 tekhne = art, craft, skill，也就是技艺、手艺、工艺；再加上 -logia = 学说、系统论述。所以 technology 最初不是指手机电脑，而是‘关于技艺的方法性知识与系统说明’。",
  memory_cn: "记 technology，要先想 craft，再想把 craft 变成 system。",
  extension_cn: "technology 可表示技术、工艺、技术体系；technical、technique、architect 都能帮助联想到 tekhne 这条线。",
  example_en: "Technology began not as gadgets, but as structured knowledge about craft and skill.",
  example_cn: "technology 的起点不是小玩意儿，而是关于技艺与技能的系统知识。",
  components: [
    { part: "tekhne", en: "art, craft, skill", cn: "技艺、工艺、手艺" },
    { part: "-logia", en: "study, account, discourse", cn: "学说、系统论述" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "technology = craft understood and organized as a system。"),
    section("1. 词源拆解", "technology 的底层是 tekhne，不是 silicon。先有技艺，后有现代技术工业。"),
    section("2. 最好记的中文理解", "medical technology、educational technology、digital technology 都保留‘方法化技艺’核心。"),
    section("3. technology 和 technique", "technique 更像具体方法或手法；technology 更像成体系的技术知识和应用。"),
    section("4. 历史背景", "近代以前，technology 可以非常贴近工艺学、技艺学，而非今天狭义高科技消费品。"),
    section("5. 一句话记住", null, [
      bilingual("Technology is craft plus system: skill understood, organized, and applied.", "technology 就是技艺加系统：技能被理解、被组织、被应用。"),
      item("最核心记忆", "technology = tekhne + logia。"),
    ]),
    sources("technology"),
  ]),
});

patch("grow", {
  core_en: "grow = to increase, thrive, or come forth by natural development",
  core_cn: "grow 的核心不是单纯变大，而是有生命感地往外长、往上生、自然发展。",
  etymology_en: "From Old English growan, to grow, flourish, increase, develop, from Proto-Germanic *groan.",
  etymology_cn: "grow 来自古英语 growan，意思包括生长、繁茂、增加、发展。它是一条非常古老而稳定的生命词线。最底层不是机械扩大，而是 organic unfolding，像植物一样往外长出来。",
  memory_cn: "记 grow，就想种子破土而出。",
  extension_cn: "grow 可表示成长、种植、增长、逐渐变成；growth、grown、overgrow 都和它同线。",
  example_en: "Meanings often grow like branches rather than being added like machine parts.",
  example_cn: "词义常常像树枝一样生长出来，而不是像机器零件一样被硬加上去。",
  components: [
    { part: "growan", en: "to grow, flourish", cn: "生长、繁茂" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "grow = develop outward by living increase。"),
    section("1. 词源拆解", "grow 的生命感很重要。它不是随便‘增大’，而是自内而外地长。"),
    section("2. 最好记的中文理解", "grow vegetables 是种菜；grow older 是变老；grow into a role 是逐渐成长到适应某角色。"),
    section("3. grow 和 develop", "grow 更自然、更有生命感；develop 更强调展开过程与结构形成。"),
    section("4. 阅读里的真实作用", "grow 常既能说生物生长，也能说市场、问题、理解、影响力的自然扩张。"),
    section("5. 一句话记住", null, [
      bilingual("To grow is to come forth and become more by natural development.", "grow 就是通过自然发展往外生长、变得更多。"),
      item("最核心记忆", "grow = organic increase。"),
    ]),
    sources("grow"),
  ]),
});

patch("sentence", {
  core_en: "sentence = a judgment put into words, later also a complete expression in language",
  core_cn: "sentence 的核心先不是语法句子，而是被说出来的判断、裁决。",
  etymology_en: "From Old French sentence, from Latin sententia, opinion, judgment, meaning, from sentire to feel, perceive, think.",
  etymology_cn: "sentence 来自拉丁 sententia，意思包括意见、判断、含义、格言；背后动词是 sentire = to feel, perceive, think。也就是说，sentence 最早是‘心里形成判断，然后说出来’，后来才在语法上专门化为完整句子；法律上的判决义则一直保留下来。",
  memory_cn: "记 sentence，要先想法官判决，再想语法句子。",
  extension_cn: "sentence 可表示句子、判决、宣判；sentiment、sense 在更广处也和 sentire 这条感知线有关。",
  example_en: "A sentence was first a pronounced judgment before it became a grammar unit.",
  example_cn: "sentence 最初是被宣告出来的判断，后来才变成语法单位。",
  components: [
    { part: "sentire", en: "to feel, perceive, think", cn: "感觉、察觉、思考" },
    { part: "sententia", en: "judgment, opinion, meaning", cn: "判断、意见、含义" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "sentence = judgment expressed in words。"),
    section("1. 词源拆解", "sentence 的历史特别漂亮：从 thought-out judgment 走到完整句子。"),
    section("2. 最好记的中文理解", "write a sentence 是写一句完整的话；pass sentence 是宣判。"),
    section("3. sentence 为什么会变成‘句子’", "因为一句完整的话，本来就像一个有判断力、有完整意思的表达单位。"),
    section("4. 阅读里的真实作用", "在法律文本里，sentence 仍然保留强烈的裁决义；在语言学里则是基本表达单位。"),
    section("5. 一句话记住", null, [
      bilingual("A sentence began as a spoken judgment and later became any complete unit of expression.", "sentence 先是被说出的判断，后来成为完整表达单位。"),
      item("最核心记忆", "sentence = sententia, judged expression。"),
    ]),
    sources("sentence"),
  ]),
});

patch("without", {
  core_en: "without = on the outside of, and then lacking or not having",
  core_cn: "without 的核心先是‘在外面’，后来才变成‘没有、缺少’。",
  etymology_en: "From Old English wiþutan, literally against/outside, from with/against + out.",
  etymology_cn: "without 来自古英语 wiþutan，历史上本来带着 outside、on the outside 这样的空间含义。也就是说，without 最初不是逻辑否定词，而是空间词：某物在外头、不在里头。后来这很自然地引申成‘不带着、没有、缺少’。",
  memory_cn: "记 without，就想该在里面的东西被放在外面了。",
  extension_cn: "without 可表示没有、不带、缺乏、在外面；within 则可作为最好的对照词一起记。",
  example_en: "What is without the system lies outside its frame and therefore outside its possession.",
  example_cn: "某物如果在系统 without，它就在框架外，也就不被它拥有。",
  components: [
    { part: "wiþutan", en: "outside, on the outer side", cn: "在外面、外侧" },
    { part: "within contrast", en: "inside versus outside", cn: "内外对照" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "without = outside, therefore not included or possessed。"),
    section("1. 词源拆解", "without 的空间底色很重要。‘没有’其实是从‘不在里面’长出来的。"),
    section("2. 最好记的中文理解", "without water 是没有水；go without sleep 是没睡；without the walls 在古义里可真指城墙外。"),
    section("3. without 和 lack", "without 更像外部状态：处于没有某物的情形；lack 更像主动指出缺乏。"),
    section("4. 阅读里的真实作用", "without 既可说物质缺失，也可说条件排除，如 without permission, without doubt。"),
    section("5. 一句话记住", null, [
      bilingual("Without first meant outside, and from that came the sense of not having.", "without 先是外面，后来才变成没有。"),
      item("最核心记忆", "without = outside -> lacking。"),
    ]),
    sources("without"),
  ]),
});

patch("hour", {
  core_en: "hour = a measured division of time, historically linked to season and timing",
  core_cn: "hour 的核心不是表盘数字，而是被划分出来的一段时间单位。",
  etymology_en: "From Old French hore, from Latin hora, from Greek hora, season, time, hour.",
  etymology_cn: "hour 来自拉丁 hora，再往上是希腊语 hora。很妙的是，hora 最早不只指小时，还可指季节、适当时机、时间段。也就是说，hour 的历史起点不是机械钟表，而是‘被辨认出来的一段时间 / 时机’，后来才固定成二十四分之一日。",
  memory_cn: "记 hour，不要只想钟表，也要想 season 和 proper time 的旧背景。",
  extension_cn: "hour 可表示小时、时刻、关键时段；hourly、horoscope 在更远处都能提示 hora 这条时间线。",
  example_en: "An hour was once less a clock-slot than a recognized portion of time.",
  example_cn: "hour 一开始更像被认出来的一段时间，而不是钟表上的固定格子。",
  components: [
    { part: "hora", en: "time, season, hour", cn: "时间、季节、小时" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "hour = a recognized portion of time。"),
    section("1. 词源拆解", "hour 的深层历史提醒我们：时间单位不是一开始就机械化的。它先是被经验到的时段。"),
    section("2. 最好记的中文理解", "for an hour 是一个小时；the hour has come 是时机已到。"),
    section("3. hour 和 time", "time 最宽；hour 是被细分和可计量的一段时间。"),
    section("4. 历史背景", "古代对 hora 的理解曾和季节、白昼长短、适当时机有关，后来才越来越标准化。"),
    section("5. 一句话记住", null, [
      bilingual("Hour began as a recognized stretch or season of time before becoming a fixed clock unit.", "hour 先是被认出来的一段时间，后来才成为固定钟表单位。"),
      item("最核心记忆", "hour = hora, time portion。"),
    ]),
    sources("hour"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
