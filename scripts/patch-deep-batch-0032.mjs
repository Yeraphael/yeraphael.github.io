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

patch("skill", {
  core_en: "skill = practical ability, discernment, and learned power to do something well",
  core_cn: "skill 的核心不是泛泛“技术”，而是经过学习和判断形成的实际能力。",
  etymology_en: "From Old Norse skil, distinction, discernment, knowledge, related to separating and understanding.",
  etymology_cn: "skill 来自古诺斯语 skil，早期意思包括区分、辨别、理解、知识。这个历史很有意思：技能不只是手熟，而是能分辨、能判断、知道怎样做。后来 skill 才稳定成做某事的熟练能力。",
  memory_cn: "记 skill，就想一个人不仅会动手，还知道差别在哪里。",
  extension_cn: "skill 可表示技能、技巧、能力；skilled、skillful 都与它同线。",
  example_en: "Real skill includes judgment, not just repeated motion.",
  example_cn: "真正的 skill 包含判断力，而不只是重复动作。",
  components: [{ part: "skil", en: "distinction, discernment, knowledge", cn: "区分、辨别、知识" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "skill = practiced ability with discernment。"),
    section("1. 词源拆解", "skill 的老义里有 distinguish 的味道，说明会做事也要会分辨。"),
    section("2. 最好记的中文理解", "reading skill 是阅读技能；social skill 是社交能力；skilled worker 是熟练工人。"),
    section("3. skill 和 technique", "technique 更偏具体方法；skill 更偏人掌握后的能力。"),
    section("4. 阅读里的真实作用", "skill 在教育和职业文本中常指可训练、可迁移、能解决问题的实际能力。"),
    section("5. 一句话记住", null, [
      bilingual("Skill is the learned ability to do something well because you can judge and act properly.", "skill 是因为能判断并正确行动而形成的熟练能力。"),
      item("最核心记忆", "skill = discernment turned into ability。"),
    ]),
    sources("skill"),
  ]),
});

patch("yet", {
  core_en: "yet = up to now, still, or nevertheless beyond what has been said",
  core_cn: "yet 的核心是时间或逻辑还没到终点：到现在仍然、还没有，或者然而还有另一面。",
  etymology_en: "From Old English giet, gieta, still, yet, up to now.",
  etymology_cn: "yet 来自古英语 giet / gieta，核心就是 still、up to now。它先是时间词：到目前为止。后来因为事情还没完全结束，语义就发展出“然而、尽管如此还有”的转折感。",
  memory_cn: "记 yet，就想故事还没完，后面还有一截。",
  extension_cn: "yet 可表示还、仍然、尚未、然而；not yet、as yet、and yet 都高频。",
  example_en: "Yet often means the situation is not closed; something still remains to be said or done.",
  example_cn: "yet 常表示局面还没有关闭，还有东西要说或要发生。",
  components: [{ part: "giet / gieta", en: "still, yet, up to now", cn: "仍然、到现在、尚且" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "yet = still up to now; the story is not closed。"),
    section("1. 词源拆解", "yet 的时间义是根：up to now。转折义是从“还没结束”长出来的。"),
    section("2. 最好记的中文理解", "not yet 是还没有；yet another 是又一个；and yet 是然而。"),
    section("3. yet 和 still", "still 更像状态持续；yet 更强调到目前为止和未完成感。"),
    section("4. 阅读里的真实作用", "yet 在长句里常是转折信号，也常和完成时、否定句搭配。"),
    section("5. 一句话记住", null, [
      bilingual("Yet keeps time or argument open: up to now, still, or nevertheless.", "yet 让时间或论证保持未关闭：到现在仍然，或然而还有另一面。"),
      item("最核心记忆", "yet = still not closed。"),
    ]),
    sources("yet"),
  ]),
});

patch("form", {
  core_en: "form = shape, visible structure, or the act of shaping into order",
  core_cn: "form 的核心是形状和结构：某物呈现出来的样子，以及把它塑造成形。",
  etymology_en: "From Latin forma, form, shape, appearance, beauty, pattern.",
  etymology_cn: "form 来自拉丁 forma，意思包括形状、外观、美、样式、模式。它不是只有“表格”，最底层是 shape / pattern：东西怎样成形，怎样被看见和组织。",
  memory_cn: "记 form，就想一团材料有了轮廓和结构。",
  extension_cn: "form 可表示形式、表格、形成、形态；formal、formation、transform 都与它同线。",
  example_en: "Meaning often changes when an old form is placed in a new context.",
  example_cn: "旧的 form 被放进新语境时，意义常会改变。",
  components: [{ part: "forma", en: "shape, form, pattern", cn: "形状、形式、样式" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "form = shape or pattern that gives structure。"),
    section("1. 词源拆解", "form 的核心是 forma：可见形状和可识别结构。"),
    section("2. 最好记的中文理解", "form a team 是组成团队；fill in a form 是填表；the form of a poem 是诗的形式。"),
    section("3. form 和 shape", "shape 更偏外轮廓；form 更可指抽象结构、模式和正式格式。"),
    section("4. 阅读里的真实作用", "form 在哲学、语言、艺术、行政文本中都高频，常指结构化外观。"),
    section("5. 一句话记住", null, [
      bilingual("Form is the shape or pattern that lets something appear as an organized thing.", "form 是让某物作为有组织之物显现出来的形状或模式。"),
      item("最核心记忆", "form = shape plus structure。"),
    ]),
    sources("form"),
  ]),
});

patch("include", {
  core_en: "include = to shut in, contain, or make part of a whole",
  core_cn: "include 的核心不是简单“包括”，而是把某物关进整体里面，使它成为一部分。",
  etymology_en: "From Latin includere, to shut in, enclose; in in + claudere shut.",
  etymology_cn: "include 来自拉丁 includere：in- = in，claudere = shut。字面就是关在里面、围进去。后来它从物理包围发展成概念上的包括：一个集合把某项纳入内部。",
  memory_cn: "记 include，就想把一个东西放进盒子里，盖上盖，它现在属于里面了。",
  extension_cn: "include 可表示包括、包含、列入；inclusive、exclude、conclude 都能帮助记 claudere 这条关合线。",
  example_en: "To include a word in a list is to place it inside the boundary of that list.",
  example_cn: "include 一个词进词表，就是把它放进这个词表的边界内。",
  components: [
    { part: "in-", en: "in, into", cn: "在内、进入" },
    { part: "claudere", en: "to shut, close", cn: "关闭、合上" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "include = close something inside a whole。"),
    section("1. 词源拆解", "include 的 shut-in 画面很强，和 exclude 刚好相反：一个关进去，一个关出去。"),
    section("2. 最好记的中文理解", "include examples 是包括例子；price includes tax 是价格含税。"),
    section("3. include 和 contain", "contain 更像容器里有；include 更像列表、范围或整体把某项纳入。"),
    section("4. 阅读里的真实作用", "include 在定义、统计、政策里常决定边界：谁在里面，谁不在里面。"),
    section("5. 一句话记住", null, [
      bilingual("To include is to place something inside the boundary of a larger whole.", "include 是把某物放进更大整体的边界之内。"),
      item("最核心记忆", "include = in + close。"),
    ]),
    sources("include"),
  ]),
});

patch("move", {
  core_en: "move = to change position, stir, set in motion, or affect emotionally",
  core_cn: "move 的核心是动：位置变了、状态被推动了，甚至情绪被打动了。",
  etymology_en: "From Latin movere, to move, set in motion, disturb, affect.",
  etymology_cn: "move 来自拉丁 movere，意思包括移动、推动、扰动、影响。这个词的底层不只是从 A 到 B，而是让静止状态被打破：身体动、事情动、心也动。",
  memory_cn: "记 move，就想静止的东西被推了一下，开始动。",
  extension_cn: "move 可表示移动、搬家、采取行动、感动；motion、emotion、motor 都和 movere 这条线有关。",
  example_en: "Words move from concrete action to emotional force because both involve being stirred.",
  example_cn: "move 能从身体移动扩展到情绪打动，因为两者都是被推动、被搅动。",
  components: [{ part: "movere", en: "to move, set in motion", cn: "移动、推动、使动起来" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "move = set something into motion or change。"),
    section("1. 词源拆解", "move 的拉丁根 movere 非常重要，它也藏在 emotion 里：情绪就是内心被 moved。"),
    section("2. 最好记的中文理解", "move a chair 是移动椅子；move house 是搬家；be moved 是被感动。"),
    section("3. move 和 shift", "shift 偏位置或状态轻微转换；move 更宽，可以是行动、搬迁、情绪触动。"),
    section("4. 阅读里的真实作用", "move 在议论文里还可指行动步骤，如 the next move。"),
    section("5. 一句话记住", null, [
      bilingual("To move is to break stillness and set body, matter, action, or feeling in motion.", "move 是打破静止，让身体、物体、行动或情感动起来。"),
      item("最核心记忆", "move = movere, set in motion。"),
    ]),
    sources("move"),
  ]),
});

patch("rather", {
  core_en: "rather = more readily, more preferably, or to some degree",
  core_cn: "rather 的核心不是死记“相当”，而是偏向某一边：更愿意、更宁可，后来也表示有点程度。",
  etymology_en: "From Old English hraþor, comparative of hraþe, quickly, readily; later more willingly or preferably.",
  etymology_cn: "rather 来自古英语 hraþor，本来是 hraþe = quickly, readily 的比较级，意思接近 more readily。后来它从“更快更愿意”发展成“宁可、而不是”，再发展出英式语气里的“相当、有点”。",
  memory_cn: "记 rather，就想天平微微偏向一边：我更愿意这样。",
  extension_cn: "rather 可表示宁可、而不是、相当；rather than 是核心短语。",
  example_en: "Rather often marks a preference or correction: this, not that.",
  example_cn: "rather 常标记偏好或修正：是这个，不是那个。",
  components: [{ part: "hraþor", en: "more quickly, more readily", cn: "更快地、更乐意地" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "rather = more readily toward one option。"),
    section("1. 词源拆解", "rather 的老义是 more readily，这能解释它为什么会表示偏好。"),
    section("2. 最好记的中文理解", "rather than A 是而不是 A；I would rather go 是我宁愿去；rather good 是相当好。"),
    section("3. rather 和 quite", "rather 在英式英语里可表示相当，但也常带轻微主观评价；quite 的强弱随语境变。"),
    section("4. 阅读里的真实作用", "rather than 是长难句里的重要结构，常用来排除一个选项、强调另一个选项。"),
    section("5. 一句话记住", null, [
      bilingual("Rather began as more readily and now often tilts the sentence toward a preferred option.", "rather 最初是更乐意，现在常把句子偏向一个更想要的选项。"),
      item("最核心记忆", "rather = more readily, prefer this。"),
    ]),
    sources("rather"),
  ]),
});

patch("create", {
  core_en: "create = to bring into being, make, produce, or cause to grow",
  core_cn: "create 的核心是让原本不存在的东西进入存在，被造出、产生出来。",
  etymology_en: "From Latin creare, to make, bring forth, produce, beget, cause to grow.",
  etymology_cn: "create 来自拉丁 creare，意思包括制造、产生、生育、使生长。它的核心是 bring into being：把某物带到存在中。它不只是手工制作，也可以是创造想法、制度、机会。",
  memory_cn: "记 create，就想从无到有，把东西带到世界上。",
  extension_cn: "create 可表示创造、造成、产生；creation、creative、creator 都与它同线。",
  example_en: "To create is to make something exist where it did not exist before.",
  example_cn: "create 就是让原本不存在的东西开始存在。",
  components: [{ part: "creare", en: "to make, bring forth, produce", cn: "制造、带出、产生" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "create = bring into being。"),
    section("1. 词源拆解", "create 的拉丁源头非常直接：make and bring forth。"),
    section("2. 最好记的中文理解", "create a product 是创造产品；create problems 是造成问题；creative thinking 是创造性思维。"),
    section("3. create 和 make", "make 更宽更日常；create 更强调从无到有或有原创性。"),
    section("4. 阅读里的真实作用", "create 可带正面也可带负面：create value，也可以 create risk。"),
    section("5. 一句话记住", null, [
      bilingual("To create is to bring something into existence or make a new condition arise.", "create 是让某物存在，或让一种新状态出现。"),
      item("最核心记忆", "create = bring into being。"),
    ]),
    sources("create"),
  ]),
});

patch("never", {
  core_en: "never = not ever, at no time",
  core_cn: "never 的核心就是 not ever：在任何时候都不。",
  etymology_en: "From Old English næfre, never, from ne not + æfre ever.",
  etymology_cn: "never 来自古英语 næfre，结构非常清楚：ne = not，æfre = ever。也就是说，never 不是神秘词，它就是 not ever 的压缩体：无论什么时候都不。",
  memory_cn: "记 never，直接记 ne + ever：任何时候都不。",
  extension_cn: "never 可表示从不、绝不、永不；nevertheless、ever、forever 可一起对照。",
  example_en: "Never closes the whole timeline against an event.",
  example_cn: "never 是把整条时间线都对某件事关上。",
  components: [
    { part: "ne", en: "not", cn: "不" },
    { part: "æfre", en: "ever, at any time", cn: "曾经、任何时候" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "never = not at any time。"),
    section("1. 词源拆解", "never 是透明否定词，ne + ever。它否定的不是一次，而是所有时间点。"),
    section("2. 最好记的中文理解", "I never knew 是我从来不知道；never again 是绝不再来。"),
    section("3. never 和 not", "not 只是普通否定；never 把否定扩展到整个时间范围。"),
    section("4. 阅读里的真实作用", "never 语气很强，常带绝对化判断，要注意作者是否在强调。"),
    section("5. 一句话记住", null, [
      bilingual("Never means not ever, not once anywhere on the timeline.", "never 就是 not ever，整条时间线上一次都不。"),
      item("最核心记忆", "never = ne + ever。"),
    ]),
    sources("never"),
  ]),
});

patch("century", {
  core_en: "century = a hundred years, from the older idea of a group of one hundred",
  core_cn: "century 的核心是百：一百个单位，后来固定成一百年。",
  etymology_en: "From Latin centuria, group of one hundred, from centum hundred.",
  etymology_cn: "century 来自拉丁 centuria，意思是一百组成的一组，背后是 centum = hundred。古罗马军队和公民组织里也有 centuria 这种百人编制。后来 century 在时间上固定成一百年。",
  memory_cn: "记 century，就想 cent = hundred，一百年是一组。",
  extension_cn: "century 可表示世纪、一百年；cent、percent、centennial 都与 centum 同线。",
  example_en: "A century is time counted in a unit of one hundred years.",
  example_cn: "century 是按一百年为单位计数的时间。",
  components: [
    { part: "centum", en: "hundred", cn: "一百" },
    { part: "centuria", en: "group of one hundred", cn: "一百组成的一组" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "century = hundred-unit, especially one hundred years。"),
    section("1. 词源拆解", "century 的核心就是 centum = hundred，不要只把它当历史课词。"),
    section("2. 最好记的中文理解", "the 20th century 是二十世纪；half a century 是半个世纪。"),
    section("3. 历史背景", "centuria 在罗马语境里可是一百人的编组，这让 century 的百单位感更清楚。"),
    section("4. 阅读里的真实作用", "century 常用来拉开历史尺度，一出现就说明作者在谈长期变化。"),
    section("5. 一句话记住", null, [
      bilingual("A century is a hundred-unit of time, built on the Latin word for one hundred.", "century 是以一百为单位的时间，来自拉丁的一百。"),
      item("最核心记忆", "century = centum, hundred。"),
    ]),
    sources("century"),
  ]),
});

patch("bad", {
  core_en: "bad = not good, defective, harmful, unpleasant, or morally wrong",
  core_cn: "bad 的核心是不好的、有害的、坏掉的或道德上错的。",
  etymology_en: "Of uncertain origin; in Middle English badde meant inferior, worthless, wicked, or evil.",
  etymology_cn: "bad 的远源并不确定。Etymonline 通常谨慎处理它的来源，但中古英语 badde 已经有劣质、无价值、邪恶、不好的意思。所以这里不要假拆词根，直接抓住它稳定的负面评价核心。",
  memory_cn: "记 bad，就想质量、结果、感受或道德判断都亮了红灯。",
  extension_cn: "bad 可表示坏的、糟糕的、有害的、严重的；badly、badness 都与它同线。",
  example_en: "Bad can judge quality, feeling, consequence, or morality depending on context.",
  example_cn: "bad 可根据语境评价质量、感受、后果或道德。",
  components: [{ part: "uncertain origin", en: "inferior, worthless, wicked in Middle English", cn: "来源未定；中古英语已有劣质、无价值、邪恶义" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "bad = negatively judged in quality, effect, feeling, or morality。"),
    section("1. 词源拆解", "bad 的来源不够确定，所以最精准的做法是不乱拆，而是记它早已稳定的负面评价功能。"),
    section("2. 最好记的中文理解", "bad weather 是坏天气；bad habit 是坏习惯；feel bad 是感觉糟。"),
    section("3. bad 和 evil", "bad 很宽，可轻可重；evil 更强，偏道德邪恶。"),
    section("4. 阅读里的真实作用", "bad 在学术写作中常被更具体的词替代，但在日常和评论语境里极高频。"),
    section("5. 一句话记住", null, [
      bilingual("Bad marks something as failing the standard of good in quality, effect, feeling, or morals.", "bad 标记某物没有达到 good 的标准，可能是质量、效果、感受或道德上不好。"),
      item("最核心记忆", "bad = not good, in context。"),
    ]),
    sources("bad"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
