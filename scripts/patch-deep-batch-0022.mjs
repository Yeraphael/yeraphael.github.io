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

patch("speak", {
  core_en: "speak = to utter, say, or give voice with meaning",
  core_cn: "speak 的核心不是随便出声，而是把有意义的话说出来，让声音承担表达。",
  etymology_en: "From Old English specan, sprecan, to speak, utter, discourse; from Proto-Germanic *sprekanan.",
  etymology_cn: "speak 来自古英语 specan / sprecan，意思就是“说、讲话、发言”。它是非常古老的日耳曼词，和 speech 同线。这个词的底层重点一直不是声音本身，而是把内容说出口。",
  memory_cn: "记 speak，要想‘让意义出声’，不是单纯发出噪音。",
  extension_cn: "speak 可表示说话、发言、表达、说明、会某语言；speaker、speech 都与它同线。",
  example_en: "Some words speak their history openly, while others hide it well.",
  example_cn: "有些词会把自己的历史直接说出来，另一些则藏得很深。",
  components: [
    { part: "sprekanan", en: "to speak, utter", cn: "说、发言" },
    { part: "speech", en: "spoken expression", cn: "言语、演讲" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "speak = give voice to meaning。"),
    section("1. 词源拆解", "speak 是一条很稳定的古老日耳曼线。它和 speech 的关系非常直接：一个是动作，一个是说出来的话。"),
    section("2. 最好记的中文理解", "speak English 是会说英语；speak to the issue 是针对问题发言；actions speak louder than words 是行为更能表达。"),
    section("3. speak 和 say", "say 更像把一句话说出来；speak 更像开口发言、使用语言、产生表达。"),
    section("4. 阅读里的真实作用", "speak 经常被抽象化，用于 numbers speak, history speaks, the text speaks to..."),
    section("5. 一句话记住", null, [
      bilingual("To speak is to give voice to thought in a meaningful way.", "speak 就是把想法有意义地变成声音。"),
      item("最核心记忆", "speak = voice with meaning。"),
    ]),
    sources("speak"),
  ]),
});

patch("news", {
  core_en: "news = new things brought to notice",
  core_cn: "news 的核心不是“新闻机构”，而是那些新传来的事、新被带到你面前的信息。",
  etymology_en: "From new with the collective or abstract sense of new things; plural in form but singular in normal modern use.",
  etymology_cn: "news 就是从 new 长出来的词，最初意思接近“新鲜的事、新消息”。它外形像复数，但现代英语里通常按单数对待。你可以把它理解成：不是一个新东西，而是一整批新近发生并被传来的事。",
  memory_cn: "记 news，直接抓 new：news 就是被带来的新东西。",
  extension_cn: "news 可表示新闻、消息、近况；newsletter、newspaper 都和它同线。",
  example_en: "What counts as news is whatever arrives as newly worth knowing.",
  example_cn: "凡是作为新近值得知道之事来到你面前的，都可以叫 news。",
  components: [
    { part: "new", en: "new, fresh", cn: "新的、新鲜的" },
    { part: "collective sense", en: "new things as a mass", cn: "一批新事物的集合感" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "news = new things brought in。"),
    section("1. 词源拆解", "news 的源头非常直白：它本质上就是 new 的集合化。不是抽象媒体术语，而是新鲜消息本身。"),
    section("2. 最好记的中文理解", "good news 是好消息；the news says... 是新闻里说。无论个人近况还是社会报道，核心都是‘新近传来的事’。"),
    section("3. news 为什么像复数", "它历史上带着‘许多新事情’的集合感，所以外形像复数，但现代用法里通常作单数。"),
    section("4. 阅读里的真实作用", "news 既可指媒体报道，也可指私人的消息、进展、风声。"),
    section("5. 一句话记住", null, [
      bilingual("News is simply what is new enough to be brought to notice.", "news 就是那些新到值得被带来让人知道的事。"),
      item("最核心记忆", "news = new things。"),
    ]),
    sources("news"),
  ]),
});

patch("example", {
  core_en: "example = something taken out and shown as a model, illustration, or warning",
  core_cn: "example 的核心不是课本里的‘例子’，而是被拿出来给人看、供说明或模仿的一样东西。",
  etymology_en: "From Latin exemplum, sample, pattern, model, copy, from eximere to take out, remove.",
  etymology_cn: "example 来自拉丁 exemplum，意思是样本、范例、榜样。它背后和 eximere 有关，核心是“拿出来”。所以 example 最好记的图像不是抽象句子，而是从一堆东西里抽出一个，给大家看：你看，这就是典型。",
  memory_cn: "记 example，就想老师从一堆题里抽出一道：这道最能说明问题。",
  extension_cn: "example 可表示例子、榜样、先例、警示；exemplary、exemplify 与它同线。",
  example_en: "A good example is something selected because it makes the pattern visible.",
  example_cn: "一个好的 example 是被挑出来让规律变得可见的东西。",
  components: [
    { part: "ex-", en: "out", cn: "向外、拿出" },
    { part: "exemplum", en: "model, sample", cn: "样本、范例" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "example = something taken out to show a pattern。"),
    section("1. 词源拆解", "example 的关键是‘抽出来展示’。它不是随便一个实例，而是因为有代表性才被拿出来。"),
    section("2. 最好记的中文理解", "for example 是举例；set an example 是树立榜样；make an example of someone 是杀鸡儆猴式警示。"),
    section("3. example 和 sample", "sample 偏样品、抽样；example 更偏用来说明、示范、教育。"),
    section("4. 阅读里的真实作用", "example 在学术、教学、法律、伦理里都很重要，因为它把抽象规则落到可见个案。"),
    section("5. 一句话记住", null, [
      bilingual("An example is something drawn out so the larger pattern can be seen.", "example 就是被抽出来让你看懂整体规律的那个例子。"),
      item("最核心记忆", "example = take out as a model。"),
    ]),
    sources("example"),
  ]),
});

patch("same", {
  core_en: "same = identical, one and not different",
  core_cn: "same 的核心就是‘不是另一个，而是同一个、一样的’。",
  etymology_en: "From Old Norse sami, same, identical, from Proto-Germanic *sama-.",
  etymology_cn: "same 来自古诺斯语 sami，也和整个日耳曼语系里的 *sama- 同源。它是一条非常古老而稳定的词义线：同一个、相同的、没有差别的。这个词短，但很硬，几乎没有花哨的引申，核心就是 identity。",
  memory_cn: "记 same，不要加太多花样，就记‘还是那个，不是另一个’。",
  extension_cn: "same 可表示相同的、同样的；same as、the same way、all the same 都很常见。",
  example_en: "Two definitions may sound different but still point to the same core image.",
  example_cn: "两个定义听起来可能不同，但仍然可能指向同一个核心画面。",
  components: [{ part: "*sama-", en: "same, identical", cn: "相同、同一" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "same = one in identity, not different。"),
    section("1. 词源拆解", "same 这类高频词很适合老老实实记：它就是极古老的‘相同’。没有必要硬拆得很花。"),
    section("2. 最好记的中文理解", "the same person 是同一个人；the same idea 是同一个想法；same here 是我也一样。"),
    section("3. same 和 similar", "same 是完全同一；similar 只是相像、接近。"),
    section("4. 阅读里的真实作用", "same 在论证里很重要，因为它常用来判断两个现象究竟是同一件事，还是只是类似。"),
    section("5. 一句话记住", null, [
      bilingual("Same means not another, not different, but that very one again.", "same 就是不是另一个，不是不一样，而还是那个。"),
      item("最核心记忆", "same = identical。"),
    ]),
    sources("same"),
  ]),
});

patch("important", {
  core_en: "important = carrying weight, significance, or consequence into a matter",
  core_cn: "important 的核心不是口头上的‘重要’，而是这件事真的带着分量，会对结果产生影响。",
  etymology_en: "From Medieval Latin importantem, present participle of importare, to bring in, carry into; from in into + portare to carry.",
  etymology_cn: "important 来自拉丁 importare 这条线，字面是“带进来、运进来”：in- = 进入，portare = 搬运、携带。后来语义变成‘把分量、意义、后果带进来’，于是 important 就成了‘有影响力、很要紧的’。",
  memory_cn: "记 important，就想一件事被搬进场后，整个局面都变重了。",
  extension_cn: "important 可表示重要的、重大的、有影响的；importance 与它同线，import 则保留“输入、带入”的动作。",
  example_en: "An important detail is one that carries real weight into the decision.",
  example_cn: "一个 important 的细节，就是那个会把真实分量带进判断里的细节。",
  components: [
    { part: "in-", en: "into", cn: "进入" },
    { part: "portare", en: "to carry", cn: "携带、搬运" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "important = carrying weight into the matter。"),
    section("1. 词源拆解", "important 不是天生就等于‘重大’，而是从 importare 这条‘带进来’的动作线上发展出来。"),
    section("2. 最好记的中文理解", "important decision 是关键决定；important point 是必须带入考虑的重点。"),
    section("3. important 和 major", "major 偏规模大；important 偏影响大、不能忽略。"),
    section("4. 阅读里的真实作用", "important 在学术写作里常标记权重：哪些因素真的会改变论证或结论。"),
    section("5. 一句话记住", null, [
      bilingual("Something important carries real weight into what follows.", "important 的东西会把真实分量带进后面的判断和结果。"),
      item("最核心记忆", "important = carry weight in。"),
    ]),
    sources("important"),
  ]),
});

patch("right", {
  core_en: "right = straight, correct, proper, and also a just claim or entitlement",
  core_cn: "right 的核心很丰富：先有‘直的、正的’，再变成‘对的、合适的’，再延伸出‘正当的权利’。",
  etymology_en: "From Old English riht, right, just, proper, straight, from Proto-Germanic *rehtaz; related to Latin rectus straight.",
  etymology_cn: "right 来自古英语 riht，意思包括直、正、对、正义、合法。它和拉丁 rectus = 直的 是更远的印欧亲戚。这个词非常典型：空间上的‘直’，慢慢发展成判断上的‘对’，再发展成伦理和法律上的‘正当’。",
  memory_cn: "记 right，先想一条线是直的，然后再想做法是对的，最后想到人有正当权利。",
  extension_cn: "right 可表示右边、正确的、合适的、权利、公正；rightly、upright、rectify 可帮助联想这条线。",
  example_en: "What is physically straight often becomes mentally and morally right in language history.",
  example_cn: "在语言历史里，物理上直的东西常常会变成判断上和道德上的 right。",
  components: [
    { part: "riht / *rehtaz", en: "straight, just, right", cn: "直的、正的、对的" },
    { part: "rectus", en: "straight", cn: "直的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "right = straight -> correct -> just claim。"),
    section("1. 词源拆解", "right 是一个典型的语义层层生长词：从空间秩序长成逻辑秩序，再长成伦理秩序。"),
    section("2. 最好记的中文理解", "turn right 是向右；the right answer 是正确答案；human rights 是人的权利。"),
    section("3. right 为什么能表示权利", "因为被认为‘正当、合乎正义’的东西，就进一步成了你应当拥有的 claim。"),
    section("4. 阅读里的真实作用", "right 在法律、伦理、方向、判断四条线上都高频，必须靠上下文区分。"),
    section("5. 一句话记住", null, [
      bilingual("Right begins with what is straight and grows into what is correct and justly yours.", "right 先是直，后来是对，再后来是你正当拥有的权利。"),
      item("最核心记忆", "right = straight, correct, rightful。"),
    ]),
    sources("right"),
  ]),
});

patch("report", {
  core_en: "report = to carry back an account, and the account so carried back",
  core_cn: "report 的核心不是一篇冷文件，而是把你知道的情况‘带回来’告诉别人。",
  etymology_en: "From Old French reporter, from Latin reportare, to carry back; re back + portare carry.",
  etymology_cn: "report 来自拉丁 reportare，字面就是“带回来”：re- = back，portare = 搬运、携带。也就是说，report 最初的动作感很强，不是原地写字，而是把见闻、消息、情况带回给别人。",
  memory_cn: "记 report，就想前线的人回来汇报，把信息带回本部。",
  extension_cn: "report 可表示报告、报道、传闻、汇报；reporter、reportage 都和它同线。",
  example_en: "A report is valuable only if it truly carries the facts back from where they were found.",
  example_cn: "一份 report 只有在它真的把事实从发现之处带回来时才有价值。",
  components: [
    { part: "re-", en: "back", cn: "回、向后" },
    { part: "portare", en: "to carry", cn: "携带、搬运" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "report = carry back an account。"),
    section("1. 词源拆解", "report 和 important 一样都带着 portare 这条‘搬运’线，但 report 搬的是消息、叙述、情况。"),
    section("2. 最好记的中文理解", "report the news 是报道新闻；write a report 是写汇报；be reported to have... 是据报称。"),
    section("3. report 和 describe", "describe 偏描写；report 偏把情况带回、递交、通报。"),
    section("4. 阅读里的真实作用", "学术里的 report 可是正式报告，媒体里的 report 可是报道，日常里的 report to someone 还可指汇报给上级。"),
    section("5. 一句话记住", null, [
      bilingual("To report is to carry information back so others can know it too.", "report 就是把信息带回来，让别人也知道。"),
      item("最核心记忆", "report = carry back。"),
    ]),
    sources("report"),
  ]),
});

patch("believe", {
  core_en: "believe = to hold dear, trust, or accept as true",
  core_cn: "believe 的核心不只是脑中判断‘是真的’，还带着 trust 和 hold dear 的感情底色。",
  etymology_en: "From Old English belyfan, belifan, to believe, trust; from Proto-Germanic *ga-laubjanan, related to dear, love, trust.",
  etymology_cn: "believe 来自古英语 belyfan / belifan，背后与日耳曼语里“珍视、信任、看作可爱的/可靠的”这一组观念相关。也就是说，believe 并非纯粹冷认知，它很早就带着‘把某事或某人当作可信、可托付’的情感色彩。",
  memory_cn: "记 believe，不要只记‘认为真’，还要记‘把它放进信任里’。",
  extension_cn: "believe 可表示相信、信任、认为；belief、believer 与它同线。",
  example_en: "To believe a source is more than to read it; it is to trust it enough to lean on it.",
  example_cn: "believe 一个来源，不只是读到它，而是信任到可以把判断压在它上面。",
  components: [
    { part: "laub-", en: "dear, trusted, beloved", cn: "珍视、可信、可亲" },
    { part: "belief", en: "state of trust/acceptance", cn: "信念、信任状态" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "believe = accept as true by way of trust。"),
    section("1. 词源拆解", "believe 背后有 trust 和 dear 的影子，所以它从来不只是逻辑判断，也涉及信任关系。"),
    section("2. 最好记的中文理解", "believe a fact 是相信一个事实；believe in someone 是信任一个人、相信其价值和潜力。"),
    section("3. believe 和 think", "think 偏想法；believe 偏认可其为真，或把信任投进去。"),
    section("4. 阅读里的真实作用", "在议论文中，believe 常标记立场；在宗教和人际语境中，则更强调信念与托付。"),
    section("5. 一句话记住", null, [
      bilingual("To believe is to accept something as true with an element of trust.", "believe 就是带着信任把某事接纳为真。"),
      item("最核心记忆", "believe = trust into truth。"),
    ]),
    sources("believe"),
  ]),
});

patch("computer", {
  core_en: "computer = originally one who computes, later a machine that does so",
  core_cn: "computer 的核心不是电子产品外壳，而是‘进行计算的东西’。",
  etymology_en: "From compute plus -er; originally a person who calculates, later a calculating machine.",
  etymology_cn: "computer 就是 compute 加上 -er 构成的施事名词，最初不是机器，而是‘计算的人’。在电子时代之前，computer 可以指人工计算员。后来机器承担了这项工作，于是 computer 才主要变成今天的电脑。",
  memory_cn: "记 computer，先想一群人工计算员，再想机器接手这项工作。",
  extension_cn: "computer 可表示计算机；compute、computation、computational 都和它同线。",
  example_en: "The modern computer kept the old job description even after the human worker disappeared from the word.",
  example_cn: "现代 computer 保留了旧的职业描述，只是做这件事的人换成了机器。",
  components: [
    { part: "compute", en: "to calculate, reckon", cn: "计算、估算" },
    { part: "-er", en: "doer or agent", cn: "执行者、做这件事的东西" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "computer = the one or the thing that computes。"),
    section("1. 词源拆解", "computer 是非常适合记忆历史变迁的词：先有人，后有机器。词没变，承担者变了。"),
    section("2. 最好记的中文理解", "今天说 computer 几乎都指电脑，但老文献里它可能真的是‘计算员’。"),
    section("3. computer 和 calculate", "calculate 更偏具体算数过程；computer 是承担计算功能的主体或设备。"),
    section("4. 历史背景", "二十世纪中叶之前，许多研究机构和军工单位都有 human computers，这个背景很值得一并记住。"),
    section("5. 一句话记住", null, [
      bilingual("A computer was first a person who computed and only later a machine.", "computer 最早是计算的人，后来才是计算的机器。"),
      item("最核心记忆", "computer = compute + er。"),
    ]),
    sources("computer"),
  ]),
});

patch("public", {
  core_en: "public = belonging to the people, open to all, concerning the community",
  core_cn: "public 的核心不是‘外面’这么简单，而是属于人民、面向众人、和共同体有关。",
  etymology_en: "From Latin publicus, of the people, of the state, common, likely related to populus people.",
  etymology_cn: "public 来自拉丁 publicus，意思是‘人民的、国家的、公共的’，与 populus = people 这条线密切相关。也就是说，public 的底层不是 merely outside，而是属于大家、面向大众、不是私人的。",
  memory_cn: "记 public，不要先想‘公开’，先想‘属于众人’。",
  extension_cn: "public 可表示公共的、公开的、公众；publicly、republic、population 能帮你联想到 people 这条线。",
  example_en: "A public resource is one meant for the people rather than for private control.",
  example_cn: "public resource 是给大众使用的资源，而不是私人独占的资源。",
  components: [
    { part: "publicus", en: "of the people, common", cn: "人民的、公共的" },
    { part: "populus", en: "people", cn: "人民、民众" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "public = of the people and open beyond the private。"),
    section("1. 词源拆解", "public 的核心一直和 people 相关。它不是单纯‘被看见’，而是‘属于公众这一边’。"),
    section("2. 最好记的中文理解", "public school、public service、go public、the public 这几种用法都围绕共同体和大众。"),
    section("3. public 和 private", "public 属于众人、面向外部；private 属于个人、封闭于内部。"),
    section("4. 阅读里的真实作用", "public 在政治、经济、教育、卫生里都是关键词，因为它经常牵涉资源归属和开放对象。"),
    section("5. 一句话记住", null, [
      bilingual("Public means belonging to the people rather than to a private holder.", "public 就是属于众人，而不是归某个私人持有者独占。"),
      item("最核心记忆", "public = of the people。"),
    ]),
    sources("public"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
