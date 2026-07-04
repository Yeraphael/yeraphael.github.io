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
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释；不是原文复制。", [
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
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("first", {
  core_en: "first = foremost, before all others in order, rank, or importance",
  core_cn: "first 的核心不是只“第一”，而是站在最前面：顺序最前、等级最高、最先发生。",
  etymology_en: "From Old English fyrst, superlative of fore, from Proto-Germanic *furista-, ultimately from PIE *per- meaning forward/in front.",
  etymology_cn: "first 来自古英语 fyrst，是 fore “在前面”的最高级；更早来自日耳曼语 *furista-，最终和印欧 *per- “向前、在前”有关。",
  memory_cn: "记 first 就想队伍最前面那个人：before all others。",
  extension_cn: "first 可表示顺序第一、最初、首要、首次，也可作副词表示首先。",
  example_en: "The first step is to find the core image, not to memorize a flat gloss.",
  example_cn: "第一步是找到核心画面，而不是死记平面释义。",
  components: [{ part: "fore", en: "before, in front", cn: "在前面" }, { part: "-st", en: "superlative ending", cn: "最高级后缀" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "first = foremost。它是“前”的最高级：最前、最先、最重要。"),
    section("1. 词源拆解", "first 来自 Old English fyrst，源于 fore 的最高级。fore 是“前方”，所以 first 的底层是“站在所有之前”。"),
    section("2. 最好记的中文理解", "first in line 是排最前；first time 是第一次；first principle 是最基本、最优先的原则。"),
    section("3. first 和 former", "former 是前者/以前的，first 是最先或第一。二者都和 fore 的“前”有关，但功能不同。"),
    section("4. 阅读里的真实作用", "first 常组织论证顺序，也可表示优先级。first of all 往往引出最先要处理的理由。"),
    section("5. 一句话记住", null, [bilingual("First is what stands before all the rest.", "first 是站在其余所有之前的那个。"), item("最核心记忆", "first = fore-most。")]),
    sources("first"),
  ]),
});

patch("help", {
  core_en: "help = to support, benefit, relieve, or make it easier for someone or something",
  core_cn: "help 的核心是支撑和减轻困难：让某人更容易做到、恢复或摆脱困境。",
  etymology_en: "From Old English helpan, to help, support, succor, benefit, cure, amend, from Proto-Germanic *helpanan.",
  etymology_cn: "help 来自古英语 helpan，表示帮助、支持、救助、有益、治疗、改善；更早来自日耳曼语 *helpanan。",
  memory_cn: "记 help 就想有人伸手托你一把：不是替你活，而是减轻阻力。",
  extension_cn: "help 可表示帮助、改善、有助于、避免不了、服务员帮助、救命。",
  example_en: "A clear story helps the word stay in memory.",
  example_cn: "清楚的故事有助于这个词留在记忆里。",
  components: [{ part: "Old English helpan", en: "support, succor, benefit", cn: "支持、救助、有益" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "help = support against difficulty。它把困难的一部分重量托起来。"),
    section("1. 词源拆解", "help 来自 Old English helpan，含义包括 help、support、succor、benefit、cure、amend。说明 help 原本就不只是递东西，也包括救助和改善。"),
    section("2. 最好记的中文理解", "help someone 是帮助某人；help solve a problem 是有助于解决；can't help doing 是忍不住，像无法阻止自己。"),
    section("3. help 和 assist", "assist 更正式，偏辅助；help 更日常，范围更广，也可表示改善和有益。"),
    section("4. 阅读里的真实作用", "help explain/understand/reduce 是学术文中高频，意思是“有助于解释/理解/减少”。"),
    section("5. 一句话记住", null, [bilingual("To help is to support and make difficulty lighter.", "help 是支撑别人，让困难变轻。"), item("最核心记忆", "help = support/benefit。")]),
    sources("help"),
  ]),
});

patch("four", {
  core_en: "four = the number after three; two pairs or a complete small set",
  core_cn: "four 的核心是数字四，也常形成稳定小整体：四方、四季、四角。",
  etymology_en: "From Old English feower, from Proto-Germanic *fedwores, from PIE *kwetwer- meaning four.",
  etymology_cn: "four 来自古英语 feower，源于日耳曼语 *fedwores，最终来自印欧语 *kwetwer- “四”。日耳曼语形式的音变较复杂，不宜按现代拼写硬拆。",
  memory_cn: "记 four 就想四个角把一个平面撑起来：稳定、完整、成组。",
  extension_cn: "four 可指数字、四人/四物一组，也出现在 fourfold、fourth、four-square 等词中。",
  example_en: "Four examples can make an abstract pattern visible.",
  example_cn: "四个例子可以让抽象模式变得可见。",
  components: [{ part: "Old English feower", en: "four", cn: "四" }, { part: "PIE *kwetwer-", en: "four", cn: "印欧语四" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "four = 1 more than three, twice two。它是古老的基础数字，常给人稳定方形结构感。"),
    section("1. 词源拆解", "four 来自 Old English feower，更早是 Proto-Germanic *fedwores，最终到 PIE *kwetwer-。Etymonline 也提示日耳曼形式的音变并非完全直观。"),
    section("2. 最好记的中文理解", "four 不只是数数。four corners、four seasons、four directions 都把世界分成稳定框架。"),
    section("3. 词族联想", null, [item("fourth", "第四。"), item("fourfold", "四倍、四重。"), item("four-square", "四方端正，后引申坚定。")]),
    section("4. 一句话记住", null, [bilingual("Four is a basic number that often forms a stable square-like set.", "four 是基础数字，也常形成四方稳定结构。"), item("最核心记忆", "four = two pairs / four sides。")]),
    sources("four"),
  ]),
});

patch("job", {
  core_en: "job = a piece of work, task, position, or duty to be dealt with",
  core_cn: "job 的核心不是只“职业”，而是一件要处理的活、任务，后来才强烈发展为工作岗位。",
  etymology_en: "Of uncertain origin; recorded from the 1550s as a piece of work or a task. It may be related to jobbe/gobbe meaning a lump or piece, but this is not secure.",
  etymology_cn: "job 来源不确定。16 世纪起可见，早期表示一件活、一个零工、任务。有人把它和 jobbe/gobbe “一块、一团”联系起来，即一块要处理的活，但这不是绝对确定词源。",
  memory_cn: "记 job 就想桌上放着一块活：这件事要处理；固定下来就是岗位。",
  extension_cn: "job 可指任务、零工、职业岗位、职责，也可口语表示困难的事。",
  example_en: "The job of an etymology note is to make the word memorable and accurate.",
  example_cn: "词源说明的任务，是让这个词既好记又准确。",
  components: [{ part: "uncertain origin", en: "possibly a piece/lump of work", cn: "来源不确定，可能与“一块活”有关" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "job = a task or piece of work。它先像“一件活”，再扩展成固定工作岗位。"),
    section("1. 词源拆解", "job 的深源不确定。Etymonline 记录其 16 世纪作为 piece of work / task 出现；可能与 jobbe/gobbe “一块、一团”有关，但必须保留不确定性。"),
    section("2. 最好记的中文理解", "job 先记成“要处理的一件活”。do a job 是干活；get a job 是得到岗位；It's a hard job 是这活难。"),
    section("3. job 和 work", "work 是劳动、工作、作品、运转的大词；job 更像具体任务或职位。I have work to do；I have a job at a school。"),
    section("4. 阅读里的真实作用", "job market、job security、job satisfaction 都是社会经济高频搭配，指岗位与就业而不是单件任务。"),
    section("5. 一句话记住", null, [bilingual("A job is a piece of work or a position that has to be handled.", "job 是一件要处理的活，或由此固定成的岗位。"), item("最核心记忆", "job = task/piece of work。")]),
    sources("job"),
  ]),
});

patch("learn", {
  core_en: "learn = to gain knowledge, skill, or understanding through experience, study, or teaching",
  core_cn: "learn 的核心是获得知识或能力：通过学习、经验或被教导，把未知变成会。",
  etymology_en: "From Old English leornian, to get knowledge, be cultivated, study, read, think about; from Proto-Germanic *liznojan.",
  etymology_cn: "learn 来自古英语 leornian，表示获得知识、学习、阅读、思考；更早来自日耳曼语 *liznojan。它强调学习结果进入自己。",
  memory_cn: "记 learn 就想知识从外面进入你，最后变成你会的东西。",
  extension_cn: "learn 可表示学习、得知、学会、吸取教训；learned 表示有学问的。",
  example_en: "You learn a word deeply when you can explain its history in your own words.",
  example_cn: "当你能用自己的话解释一个词的历史时，你才深度学会了它。",
  components: [{ part: "Old English leornian", en: "to learn, study, read, think", cn: "学习、阅读、思考" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "learn = acquire understanding。它强调知识或技能被你吸收，成为你自己的能力。"),
    section("1. 词源拆解", "learn 来自 Old English leornian，意思包括 get knowledge、study、read、think about。它是日耳曼本族学习词。"),
    section("2. 最好记的中文理解", "study 是投入学习过程；learn 是获得结果。You study a word to learn it。"),
    section("3. learn 和 teach", "teach 是把知识给出去；learn 是把知识收进来。中文“教/学”有时混用，英语要分清方向。"),
    section("4. 阅读里的真实作用", "learn that 常表示得知事实；learn from 表示从经验中吸取；learn to do 表示学会做。"),
    section("5. 一句话记住", null, [bilingual("To learn is to take knowledge or skill into yourself.", "learn 是把知识或技能吸收到自己身上。"), item("最核心记忆", "learn = acquire knowledge/skill。")]),
    sources("learn"),
  ]),
});

patch("high", {
  core_en: "high = raised far above a base; great in height, degree, rank, or intensity",
  core_cn: "high 的核心是高出基准：位置高，程度高，等级高，强度高。",
  etymology_en: "From Old English heah, high, tall, lofty, from Proto-Germanic *hauhaz, from PIE *koukos/*keuk- high.",
  etymology_cn: "high 来自古英语 heah = 高的、高耸的；更早来自日耳曼语 *hauhaz，深层和表示高处/隆起的印欧词根线有关。",
  memory_cn: "记 high 就想离地面很远：山高、分数高、地位高、风险高。",
  extension_cn: "high 可表示高度、程度、价格、地位、音调、兴奋状态和高峰。",
  example_en: "High-frequency words often have deep histories hidden under simple forms.",
  example_cn: "高频词常在简单形式下面藏着很深的历史。",
  components: [{ part: "Old English heah", en: "high, tall, lofty", cn: "高的、高耸的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "high = above the base。它从空间高度扩展到程度、等级、价格、音调和强度。"),
    section("1. 词源拆解", "high 来自 Old English heah，表示 high、tall、lofty。更早是 Proto-Germanic *hauhaz。"),
    section("2. 最好记的中文理解", "high mountain 是山高；high price 是价格高；high status 是地位高；high risk 是风险程度高。"),
    section("3. high 和 tall", "tall 通常描述人或竖直物体高度；high 描述位置、程度、等级更广。a tall man，a high wall/high level。"),
    section("4. 阅读里的真实作用", "highly 不一定是 physically high，而是程度高。highly likely = 很可能。"),
    section("5. 一句话记住", null, [bilingual("High means far above a base in space, degree, or rank.", "high 表示在空间、程度或等级上高出基准。"), item("最核心记忆", "high = raised above。")]),
    sources("high"),
  ]),
});

patch("now", {
  core_en: "now = at the present time, the point where speaking and time meet",
  core_cn: "now 的核心是现在这一点：说话发生的当下，过去和未来在这里交界。",
  etymology_en: "From Old English nu, now, at present, from Proto-Germanic *nu, from PIE *nu- now.",
  etymology_cn: "now 来自古英语 nu = 现在、此刻；更早来自日耳曼语 *nu，最终来自印欧语 *nu- “现在”。这是非常古老稳定的时间词。",
  memory_cn: "记 now 就想时间线上的红点：此刻、眼下、从现在起。",
  extension_cn: "now 可表示现在、既然、如今、话题转折和强调。",
  example_en: "Now the word is no longer just a translation; it has a story.",
  example_cn: "现在这个词不再只是一个翻译，它有了故事。",
  components: [{ part: "Old English nu", en: "now", cn: "现在" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "now = present point。它是说话人站立的时间点。"),
    section("1. 词源拆解", "now 来自 Old English nu，更早是 Proto-Germanic *nu，最终 PIE *nu-。许多印欧语都有相近形式，说明它非常古老。"),
    section("2. 最好记的中文理解", "now 可是此刻，也可指如今这个时代。Now, let's begin 中 now 还是话语推进标记。"),
    section("3. now 和 then", "now 是当前点；then 是那时/然后。now and then = 时不时，在现在和那时之间反复。"),
    section("4. 阅读里的真实作用", "now that 表示既然，因为当前情况已经成立。不要只按“现在那个”理解。"),
    section("5. 一句话记住", null, [bilingual("Now is the present point where speech touches time.", "now 是话语碰到时间线的当前点。"), item("最核心记忆", "now = present point。")]),
    sources("now"),
  ]),
});

patch("good", {
  core_en: "good = suitable, beneficial, valuable, morally right, or of high quality",
  core_cn: "good 的核心不是单一“好”，而是合适、有益、有价值、质量高或道德正当。",
  etymology_en: "From Old English god, good, virtuous, desirable, valid, from Proto-Germanic *goda-; deeper origin uncertain, often linked with fitting or suitable.",
  etymology_cn: "good 来自古英语 god = 好的、有德的、合意的、有效的；更早来自日耳曼语 *goda-。深层来源不完全确定，常与“合适、适合”这类感觉联系。",
  memory_cn: "记 good 就想它“对上了”：质量对、用途对、道德对、结果对。",
  extension_cn: "good 可表示质量好、道德好、有益、有效、充足；goods 表示货物。",
  example_en: "A good explanation fits the word, the history, and the learner's memory.",
  example_cn: "好的解释要适合这个词、历史和学习者的记忆。",
  components: [{ part: "Old English god", en: "good, virtuous, desirable, valid", cn: "好的、有德的、合意的、有效的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "good = fitting and beneficial。它表示某物符合目的、标准、道德或需要。"),
    section("1. 词源拆解", "good 来自 Old English god。更早是 Proto-Germanic *goda-。深层来源不完全确定，所以不要硬编成某个清晰拉丁根。"),
    section("2. 最好记的中文理解", "good food 是质量/味道好；good for health 是有益；a good person 是道德好；good evidence 是有效证据。"),
    section("3. good 和 well", "good 多形容名词质量；well 多修饰动作或表示身体状态。good writer，write well。"),
    section("4. goods 为什么是货物", "goods 是“有价值的东西”，所以发展成商品、货物。这里 good 的价值义很清楚。"),
    section("5. 一句话记住", null, [bilingual("Good means fitting, valuable, beneficial, or right.", "good 表示合适、有价值、有益或正当。"), item("最核心记忆", "good = fitting/value-positive。")]),
    sources("good"),
  ]),
});

patch("over", {
  core_en: "over = above, across, beyond, covering, or finished",
  core_cn: "over 的核心是在上方并越过：从上面覆盖、跨过边界，最后引申为结束。",
  etymology_en: "From Old English ofer, above, beyond, across, from Proto-Germanic *uberi, from PIE *uper over.",
  etymology_cn: "over 来自古英语 ofer = 在上方、超过、越过；更早来自日耳曼语 *uberi，最终来自印欧语 *uper “在上、越过”。",
  memory_cn: "记 over 就想一条弧线从上方跨过去：盖住、超过、越界、完成。",
  extension_cn: "over 可表示在上方、超过、遍布、关于、结束、反复和转交。",
  example_en: "Over time, a concrete meaning can become abstract.",
  example_cn: "随着时间推移，具体意义可以变成抽象意义。",
  components: [{ part: "Old English ofer", en: "over, above, beyond", cn: "在上方、越过、超过" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "over = above and across。它的基本路线是从上方跨过某物。"),
    section("1. 词源拆解", "over 来自 Old English ofer，更早 Proto-Germanic *uberi，最终 PIE *uper。super、hyper 也在同一个“上方/超过”大语义场附近。"),
    section("2. 最好记的中文理解", "over the wall 是越过墙；all over the world 是遍布世界；game over 是过程跨到终点，结束了。"),
    section("3. over 和 above", "above 偏静态在上方；over 可静态也可动态，常有覆盖或跨越。a lamp above the table；a bridge over the river。"),
    section("4. 阅读里的真实作用", "over time 表示随着时间；over whether 表示围绕某争议；over 50 表示超过 50。"),
    section("5. 一句话记住", null, [bilingual("Over moves or rests above something and often beyond it.", "over 在某物上方，并常越过它。"), item("最核心记忆", "over = above/across/beyond。")]),
    sources("over"),
  ]),
});

patch("then", {
  core_en: "then = at that time, next in order, or as a consequence",
  core_cn: "then 的核心是那个时间点或下一步：那时、然后、于是。",
  etymology_en: "From Old English thanne/thonne, at that time, then, when; historically related to than before spelling and function separated.",
  etymology_cn: "then 来自古英语 þanne / þonne，表示那时、然后、当……时；它和 than 历史同源，后来 then 专管时间/顺序，than 专管比较。",
  memory_cn: "记 then 就想时间线上指向“那个点”，再往下一格走。",
  extension_cn: "then 可表示当时、然后、既然如此、那么、此外，也可作形容词表示当时的。",
  example_en: "First find the image; then connect it to the modern meanings.",
  example_cn: "先找到画面，然后把它连接到现代含义。",
  components: [{ part: "Old English þanne", en: "then, at that time", cn: "那时、然后" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "then = that time/next step。它指向过去或叙述中的某个时间点，也推动顺序往后走。"),
    section("1. 词源拆解", "then 来自 Old English þanne / þonne。它和 than 同源；现代拼写区分稳定后，then 用于时间和逻辑顺序。"),
    section("2. 最好记的中文理解", "then 可以是那时：I was young then；也可以是然后：then he left；还可以是那么：If so, then...。"),
    section("3. then 和 than", "then 管时间/顺序；than 管比较。first A, then B；better than B。"),
    section("4. 阅读里的真实作用", "then 常是论证步骤或结果信号。if... then... 是条件推理结构。"),
    section("5. 一句话记住", null, [bilingual("Then points to that time, the next step, or the resulting step.", "then 指向那时、下一步或由此推出的一步。"), item("最核心记忆", "then = that time / next。")]),
    sources("then"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0012: first, help, four, job, learn, high, now, good, over, then");
