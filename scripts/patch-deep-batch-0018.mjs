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

patch("single", {
  core_en: "single = one alone, not divided or paired",
  core_cn: "single 的核心是单独一个：没有分裂、没有配对、没有重复。",
  etymology_en: "From Old French sengle, from Latin singulus, one each, one by one.",
  etymology_cn: "single 来自古法语 sengle，源头是拉丁 singulus = 一个一个的、各自单独的。",
  memory_cn: "记 single 就想一排东西里只拎出一个，没有同伴，没有拆分。",
  extension_cn: "single 可表示单一、单身、单程、单打、单张；也可作动词表示挑出一个。",
  example_en: "A single clear image can hold together many later meanings.",
  example_cn: "一个清楚的画面就能把后来的多个含义拢在一起。",
  components: [{ part: "singulus", en: "one each, single", cn: "各自单独、一个一个" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "single = one alone。它强调未成对、未拆成多份、未与别人并列。"),
    section("1. 词源拆解", "single 来自 Latin singulus，经法语进入英语。singulus 不是 one 的简单重复，而是“每次单独一个”。"),
    section("2. 最好记的中文理解", "single room 是单人间；single ticket 是单程票；single word 是单个词。"),
    section("3. single 和 sole", "single 偏数量上的一个；sole 更容易带唯一、唯一拥有者的意味。"),
    section("4. 阅读里的真实作用", "single out 表示单独挑出；every single 强调一个不漏。"),
    section("5. 一句话记住", null, [bilingual("Single means one standing alone, unpaired and undivided.", "single 表示单独站着的一个，没有成对也没有拆分。"), item("最核心记忆", "single = one alone。")]),
    sources("single"),
  ]),
});

patch("own", {
  core_en: "own = belonging to oneself, proper to oneself, or held as possession",
  core_cn: "own 的核心不是泛泛“拥有”，而是归到自己名下、属于自己这一边、本来就是自己的。",
  etymology_en: "From Old English agen, own, possessed, proper, peculiar, from Proto-Germanic *aiganaz, related to have/possess.",
  etymology_cn: "own 来自古英语 āgen = 自己的、专属的、拥有的；更早来自日耳曼语 *aiganaz。它先是“属于自己的”，再发展出动词“拥有”。",
  memory_cn: "记 own 就想把名字写到东西上：这是我自己的。",
  extension_cn: "own 可作形容词“自己的”，作动词“拥有”，也可作强调结构 on one's own。",
  example_en: "You need your own explanation, not just someone else's gloss.",
  example_cn: "你需要的是你自己的解释，而不只是别人的释义。",
  components: [{ part: "Old English āgen", en: "owned, one's own, proper", cn: "拥有的、自己的、专属的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "own = proper to oneself。它把某物拉回到主体名下。"),
    section("1. 词源拆解", "own 来自 Old English āgen，和德语 eigen 同源。eigen/own 这条线一直有“自己的、特有的”感觉。"),
    section("2. 最好记的中文理解", "my own room 是我自己的房间；own a house 是拥有一栋房子；on your own 是靠你自己。"),
    section("3. own 和 have", "have 更宽泛，可暂时持有；own 更强调法律或明确归属。"),
    section("4. 阅读里的真实作用", "one's own view、its own logic、own up to 都有不同功能，尤其 own up to 是承认。"),
    section("5. 一句话记住", null, [bilingual("Own means belonging properly and personally to oneself.", "own 表示正正当当地、明确地属于自己。"), item("最核心记忆", "own = proper to oneself。")]),
    sources("own"),
  ]),
});

patch("feel", {
  core_en: "feel = to touch, sense, or experience inwardly",
  core_cn: "feel 的核心不是只“感觉情绪”，而是通过接触或内在感知，摸到某种状态。",
  etymology_en: "From Old English felan, to touch, perceive, experience, from Proto-Germanic *folijan.",
  etymology_cn: "feel 来自古英语 fēlan = 触摸、感知、体验；更早来自日耳曼语 *folijan。它从手的触感自然走到心的感受。",
  memory_cn: "记 feel 就想先用手摸，再用心摸：外在接触和内在感受是一条线。",
  extension_cn: "feel 可表示触摸、感觉、觉得、体验、摸索；feeling 是感觉或情感。",
  example_en: "You can feel when an explanation is smooth but not really true.",
  example_cn: "当一种解释顺得过头却不太真实时，你是能感觉出来的。",
  components: [{ part: "Old English fēlan", en: "touch, perceive, experience", cn: "触摸、感知、体验" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "feel = sense by touch or inward perception。"),
    section("1. 词源拆解", "feel 来自 Old English fēlan。它先是触摸感知，后来扩展到情绪、判断和氛围感。"),
    section("2. 最好记的中文理解", "feel the cloth 是摸布料；feel sad 是感到难过；feel that... 是觉得……。"),
    section("3. feel 和 think", "feel 更偏直接体验和内在反应；think 更偏分析和判断。"),
    section("4. 阅读里的真实作用", "feel like、feel for、feel out 都是扩展义。feel out 是试探摸清。"),
    section("5. 一句话记住", null, [bilingual("To feel is to sense by touch, inward response, or direct experience.", "feel 是通过触摸、内在反应或直接体验来感知。"), item("最核心记忆", "feel = touch -> inner sense。")]),
    sources("feel"),
  ]),
});

patch("family", {
  core_en: "family = a household group bound by living together, kinship, or shared belonging",
  core_cn: "family 的核心不只等于现代“小家庭”，而是一个 household：住在一起、彼此归属的一整组人。",
  etymology_en: "From Latin familia, originally household servants collectively, later the household including relatives and servants, from famulus servant.",
  etymology_cn: "family 来自拉丁 familia。Etymonline 明确指出其早期义首先是 household servants，也就是一户人家的仆役整体，后来扩展为整个 household，包括亲属和仆人。更深处和 famulus = 仆人有关。",
  memory_cn: "记 family 最关键的是 household，不是现代广告里的温馨小核家庭。它先是一个家户共同体。",
  extension_cn: "family 可指家庭、家族、语系、生物科、产品系列；familiar 与它同根相关。",
  example_en: "A word family is not a random list, but a household of related forms.",
  example_cn: "一个词族不是随便列出来的清单，而是相关形式组成的一个“家户”。",
  components: [
    { part: "familia", en: "household, especially servants, then household as a whole", cn: "家户，先特指仆役整体，后指整个家户" },
    { part: "famulus", en: "servant", cn: "仆人" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "family = household belonging。先是家户共同体，后来才更常指父母与孩子。"),
    section("1. 词源拆解", "family 来自 Latin familia，经法语进入英语。Etymonline 说明 familia 先指 servants/domestics collectively，后来才包括整个 household。"),
    section("2. 最好记的中文理解", "family 先记成“一个家里所有属于这个 household 的人”。现代英语里才更常窄化成 parents and children。"),
    section("3. 为什么这点重要", "这能帮你理解 family 在 biology、language、product 等抽象义里为什么表示“同属一个家系/系统”。"),
    section("4. 文化提醒", "现代情感意义很强，但历史上这个词也带着财产、家户组织、支配关系的影子。"),
    section("5. 一句话记住", null, [bilingual("Family began as the whole household, not just the modern small family unit.", "family 最早是整个家户，不只是现代小家庭单位。"), item("最核心记忆", "family = household first。")]),
    sources("family"),
  ]),
});

patch("often", {
  core_en: "often = many times, frequently, repeatedly",
  core_cn: "often 的核心是反复出现：不是一次两次，而是经常、多次。",
  etymology_en: "From Old English oft, often, frequent, from Proto-Germanic *ufta, often, repeatedly.",
  etymology_cn: "often 来自古英语 oft，后来加上副词/形容词后缀形成 often。更早来自日耳曼语 *ufta，表示频繁、反复。",
  memory_cn: "记 often 就想同一件事一再回来。",
  extension_cn: "often 表示经常、往往、频繁；how often 问频率。",
  example_en: "False shortcuts often feel easy at first and costly later.",
  example_cn: "错误捷径起初常常显得轻松，后来却代价很大。",
  components: [{ part: "Old English oft", en: "often, frequent", cn: "经常、频繁" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "often = repeated many times。它强调频率，不强调数量大小。"),
    section("1. 词源拆解", "often 基于 Old English oft，-en 是后来的形式发展。底层一直是“反复出现”。"),
    section("2. 最好记的中文理解", "often is about how many times, not how much. often read, often fail, often return。"),
    section("3. often 和 frequently", "frequently 更正式；often 更日常。"),
    section("4. 阅读里的真实作用", "often softens generalization: X often happens 不等于 always。"),
    section("5. 一句话记住", null, [bilingual("Often means something comes back again and again.", "often 表示某事一再回来。"), item("最核心记忆", "often = repeated frequency。")]),
    sources("often"),
  ]),
});

patch("old", {
  core_en: "old = long existing, aged, from an earlier time, or familiar through long use",
  core_cn: "old 的核心不只是年龄大，而是存在得久、来自较早时期、因时间而熟悉。",
  etymology_en: "From Old English eald, old, ancient, experienced, from Proto-Germanic *althaz.",
  etymology_cn: "old 来自古英语 eald = 老的、古老的、有经验的；更早来自日耳曼语 *althaz。它和 elder、eldest 同根。",
  memory_cn: "记 old 就想时间在东西上留下层层痕迹。",
  extension_cn: "old 可表示年老、旧的、古老的、以前的、老朋友、熟悉的。",
  example_en: "An old meaning can survive quietly inside a modern word.",
  example_cn: "一个旧义可以悄悄存活在现代单词内部。",
  components: [{ part: "Old English eald", en: "old, ancient, experienced", cn: "老的、古老的、有经验的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "old = marked by time。它可以是年老、古旧，也可以是因时间而熟悉。"),
    section("1. 词源拆解", "old 来自 Old English eald。elder、eldest 都是这条时间资历线的比较级/最高级遗留。"),
    section("2. 最好记的中文理解", "old house 是旧房子；old friend 是老朋友；the old meaning 是旧义。"),
    section("3. old 和 ancient", "old 较宽泛；ancient 更强调非常久远。"),
    section("4. 阅读里的真实作用", "old may imply former, familiar, or obsolete depending on context。"),
    section("5. 一句话记住", null, [bilingual("Old means shaped and marked by a long passage of time.", "old 表示被漫长时间塑形并留下痕迹。"), item("最核心记忆", "old = time-marked。")]),
    sources("old"),
  ]),
});

patch("parent", {
  core_en: "parent = one who brings forth, gives rise to, or stands as source",
  core_cn: "parent 的核心不只是身份称呼，而是“生出、带来、成为来源者”的人或事。",
  etymology_en: "From Latin parentem/parens, father or mother, noun use of the present participle of parere, to bring forth, give birth, produce.",
  etymology_cn: "parent 来自拉丁 parentem / parens，本质上是 parere “生出、带来、产生”的现在分词名词化。也就是：那个把生命带出来的人。",
  memory_cn: "记 parent 就抓“bring forth”：把生命带出来的人。",
  extension_cn: "parent 可指父母，也可指来源者、母公司、上层对象。",
  example_en: "A parent word can give rise to many later forms.",
  example_cn: "一个母词可以生出许多后来的形式。",
  components: [
    { part: "parere", en: "to bring forth, give birth, produce", cn: "生出、带来、产生" },
    { part: "parens/parent-", en: "the one bringing forth", cn: "那个生出者、来源者" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "parent = source by bringing forth。它最初不是抽象标签，而是生产、孕育、带出。"),
    section("1. 词源拆解", "parent 来自 Latin parens/parentem，是 parere 的名词化形式。Etymonline 和 Wiktionary 都明确把它连到“give birth/produce”。"),
    section("2. 最好记的中文理解", "生物学上是父母；商业上是 parent company；词源学里也可说某个 form is parent to later forms。"),
    section("3. parent 和 father/mother", "father/mother 更具体；parent 更中性，强调来源角色。"),
    section("4. 阅读里的真实作用", "parent can mean source/origin, not only a family role。"),
    section("5. 一句话记住", null, [bilingual("A parent is the one who brings something forth into existence.", "parent 是把某物带入存在的人或来源。"), item("最核心记忆", "parent = bring-forth source。")]),
    sources("parent"),
  ]),
});

patch("increase", {
  core_en: "increase = to grow greater, enlarge, or make more",
  core_cn: "increase 的核心是向上增长：数量、体积、程度或强度变得更大。",
  etymology_en: "From Old French encreistre, from Latin increscere, to grow upon, increase, from in plus crescere to grow.",
  etymology_cn: "increase 来自古法语 encreistre，源头是拉丁 increscere = 向上生长、增长，in = 向内/向上加上，crescere = 生长。",
  memory_cn: "记 increase 就想植物往上长：不是突然换掉，而是从原有基础上长多。",
  extension_cn: "increase 可作动词和名词，表示增长、增加、增幅。",
  example_en: "Context can increase memory when it connects form with meaning.",
  example_cn: "当语境把形式和意义连接起来时，它能增强记忆。",
  components: [
    { part: "in-", en: "into, upon", cn: "向内、加到……上" },
    { part: "crescere", en: "to grow", cn: "生长" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "increase = grow more。它强调从已有基础继续往上长。"),
    section("1. 词源拆解", "increase 来自 Latin increscere，经法语进入英语。crescere 是英语里非常重要的“长”词根线。"),
    section("2. 最好记的中文理解", "increase price 是价格上涨；increase knowledge 是知识增长；increase by 10% 是增加 10%。"),
    section("3. increase 和 raise", "increase 更像自然或结果上的增长；raise 更像主动把某物抬高。"),
    section("4. 词族联想", null, [item("crescent", "新月，渐长形。"), item("create", "虽然词源线不同，但易误联；不要混。"), item("decrease", "向下减。")]),
    section("5. 一句话记住", null, [bilingual("Increase means to grow more on top of what already exists.", "increase 表示在原有基础上继续长多。"), item("最核心记忆", "increase = grow more。")]),
    sources("increase"),
  ]),
});

patch("paragraph", {
  core_en: "paragraph = a marked section written beside or alongside to show a textual turn",
  core_cn: "paragraph 的核心不只是“段落”，而是文本里被标出来的一段转折或分节。",
  etymology_en: "From Medieval Latin paraffus/paragraphus and Greek paragraphos, a mark in the margin indicating a break, from para beside plus graphein to write.",
  etymology_cn: "paragraph 来自中世纪拉丁和希腊语 paragraphos，最早不是“段落本身”，而是页边用来标记分段的记号。para = 旁边，graphein = 书写。",
  memory_cn: "记 paragraph 就想页边有个符号，提醒你这里该换一段、换个转向。",
  extension_cn: "paragraph 后来从“段落标记”转成“被标出来的那一段文字本身”。",
  example_en: "A new paragraph often marks a shift in focus, voice, or evidence.",
  example_cn: "新段落常常标志着焦点、声音或证据的转换。",
  components: [
    { part: "para-", en: "beside", cn: "旁边" },
    { part: "graphein", en: "to write", cn: "书写" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "paragraph = marked textual turn。它先是标记，再变成被标记的那段。"),
    section("1. 词源拆解", "paragraph 最初指页边或文中表示分节的符号。后来意义从 mark 转移到 text block itself。"),
    section("2. 最好记的中文理解", "段落不是随便换行，而是一次内容组织上的转向。"),
    section("3. 历史小故事", "早期印刷和手抄材料里，paragraph mark 比今天更可见。现在我们多用缩进或空行替代。"),
    section("4. 阅读里的真实作用", "段落边界常是出题点，因为它标记论证结构变化。"),
    section("5. 一句话记住", null, [bilingual("A paragraph began as a sign beside writing and became the written section it marked.", "paragraph 最初是写在旁边的分段记号，后来变成那段文字本身。"), item("最核心记忆", "paragraph = beside-writing mark -> section。")]),
    sources("paragraph"),
  ]),
});

patch("provide", {
  core_en: "provide = to see ahead and prepare, then supply what is needed",
  core_cn: "provide 的核心不只是“提供”，而是先向前看、预备好，然后把需要的东西给出来。",
  etymology_en: "From Latin providere, to look ahead, prepare, supply, act with foresight, from pro ahead plus videre to see.",
  etymology_cn: "provide 来自拉丁 providere = 向前看、预备、供应、有远见地安排；pro = 向前，videre = 看。",
  memory_cn: "记 provide 最好抓“提前看见”：先预想到需要，再准备并供给。",
  extension_cn: "provide 可表示提供、规定、准备、预防；provision、providence 与它同根。",
  example_en: "Examples provide the concrete support that definitions alone often cannot.",
  example_cn: "例子能提供单靠定义常常给不出的具体支撑。",
  components: [
    { part: "pro-", en: "ahead, forward", cn: "向前" },
    { part: "videre", en: "to see", cn: "看" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "provide = see ahead and make ready。给东西只是结果，前面的 foresight 才是核心。"),
    section("1. 词源拆解", "provide 来自 Latin providere。Etymonline 明确给出 look ahead、prepare、supply、act with foresight。"),
    section("2. 最好记的中文理解", "provide food 是供给食物；provide for children 是为孩子预备生活所需；contract provides that... 是合同规定。"),
    section("3. provide 和 give", "give 更直接给出；provide 更带准备、供应系统和预见。"),
    section("4. 词族联想", null, [item("provision", "预备好的供给。"), item("providence", "天意/远见安排。"), item("improvise", "不是同根，别误连到 provide。")]),
    section("5. 一句话记住", null, [bilingual("To provide is to foresee a need and make supply ready for it.", "provide 是先预见需要，再把供给准备好。"), item("最核心记忆", "provide = pro + vide = see ahead and supply。")]),
    sources("provide"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0018: single, own, feel, family, often, old, parent, increase, paragraph, provide");
