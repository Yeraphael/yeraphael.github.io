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

patch("small", {
  core_en: "small = little in size, amount, degree, or social force",
  core_cn: "small 的核心是尺寸、数量、程度或力量都不大，处在较小范围内。",
  etymology_en: "From Old English smæl, narrow, slender, small, from Proto-Germanic *smalaz.",
  etymology_cn: "small 来自古英语 smæl，早期意思包括窄的、细的、小的。它最初很有空间画面：宽度不大、体量不展开。后来才自然扩展到数量少、程度低、影响小。",
  memory_cn: "记 small，先想一条很窄很细的东西，再想尺寸和分量都小。",
  extension_cn: "small 可表示小的、少的、不重要的；smaller、smallness、small-scale 都与它同线。",
  example_en: "A small change can still have a large effect if it touches the right point.",
  example_cn: "一个 small change 如果碰到关键点，也可能产生很大影响。",
  components: [{ part: "smæl", en: "narrow, slender, small", cn: "窄的、细的、小的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "small = limited in size, width, amount, or force。"),
    section("1. 词源拆解", "small 的早期空间感很强，先是窄、细、小，再扩展到抽象分量小。"),
    section("2. 最好记的中文理解", "small room 是小房间；small number 是小数量；small role 是小角色。"),
    section("3. small 和 little", "small 更客观，偏尺寸或规模；little 更容易带亲近、轻微或说话者情绪。"),
    section("4. 阅读里的真实作用", "small 在科技、经济、社会文本里常表示规模、影响、幅度较小，不一定贬义。"),
    section("5. 一句话记住", null, [
      bilingual("Small means kept within a narrow or limited size, amount, or force.", "small 就是尺寸、数量或力量被限制在较小范围里。"),
      item("最核心记忆", "small = narrow and limited。"),
    ]),
    sources("small"),
  ]),
});

patch("product", {
  core_en: "product = something brought forth or produced by a process",
  core_cn: "product 的核心不是货架上的商品，而是某个过程向外带出来的结果。",
  etymology_en: "From Latin productum, something produced, from producere, to lead or bring forth; pro forward + ducere lead.",
  etymology_cn: "product 来自拉丁 producere：pro- = forward，ducere = lead, bring。字面画面是把东西向前带出来、引出来。于是 product 最先是 produced thing，任何被过程制造、带出、生成的东西都可以叫 product。",
  memory_cn: "记 product，就想一条生产线把东西从里面带到外面。",
  extension_cn: "product 可表示产品、产物、结果；produce、production、productive 都与它同线。",
  example_en: "A product is what a process brings forth, whether it is a tool, a result, or an idea.",
  example_cn: "product 是一个过程带出来的东西，可以是工具、结果，也可以是想法。",
  components: [
    { part: "pro-", en: "forward", cn: "向前" },
    { part: "ducere", en: "to lead, bring", cn: "带领、带出" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "product = what is brought forth by making or process。"),
    section("1. 词源拆解", "product 的重点是 brought forth。它不是生来就等于商品，而是任何被生产过程带出来的产物。"),
    section("2. 最好记的中文理解", "industrial product 是工业产品；product of education 是教育的产物；by-product 是副产物。"),
    section("3. product 和 goods", "goods 更偏可交易商品；product 更强调生产或生成的结果。"),
    section("4. 阅读里的真实作用", "product 在商业、科学、社会学里都可指结果，不一定是卖的东西。"),
    section("5. 一句话记住", null, [
      bilingual("A product is whatever a process leads forward into existence.", "product 是一个过程向前带出来、带到存在中的东西。"),
      item("最核心记忆", "product = brought forth。"),
    ]),
    sources("product"),
  ]),
});

patch("experience", {
  core_en: "experience = knowledge gained by going through, trying, or testing events",
  core_cn: "experience 的核心不是简单“经历”，而是穿过事情、试过事情后留下的认识。",
  etymology_en: "From Latin experientia, trial, proof, experience, from experiri, to try, test; ex out + periri try, risk.",
  etymology_cn: "experience 来自拉丁 experientia，意思包括试验、证明、经验；背后是 experiri = to try, test。它的底层不是旁观，而是亲自过一遍、试一遍、经受过之后得到知识。",
  memory_cn: "记 experience，就想人从一件事里面走过去，身上带回了痕迹和认识。",
  extension_cn: "experience 可表示经历、经验、体验；experiment、expert 在更远处也和 try/test 这条线有关。",
  example_en: "Experience is knowledge with the mark of having passed through something.",
  example_cn: "experience 是带着“亲自经过”痕迹的知识。",
  components: [
    { part: "ex-", en: "out, through", cn: "向外、经过" },
    { part: "experiri", en: "to try, test", cn: "尝试、检验" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "experience = knowledge gained by trial and passage through events。"),
    section("1. 词源拆解", "experience 的核心是 trial。你不是听说，而是经历、测试、承受，然后知道。"),
    section("2. 最好记的中文理解", "work experience 是工作经验；a painful experience 是痛苦经历；user experience 是用户体验。"),
    section("3. experience 和 experiment", "experience 是经历后得到认识；experiment 是有意识地设计试验。"),
    section("4. 阅读里的真实作用", "experience 在教育、心理、商业里常指人实际经过某事后的感受和知识。"),
    section("5. 一句话记住", null, [
      bilingual("Experience is what you know because you have gone through and tested life directly.", "experience 是因为你亲自经过并检验过生活而知道的东西。"),
      item("最核心记忆", "experience = tested by going through。"),
    ]),
    sources("experience"),
  ]),
});

patch("suggest", {
  core_en: "suggest = to bring an idea up from below or put it quietly before the mind",
  core_cn: "suggest 的核心不是命令，而是把一个想法从旁边、从底下轻轻递上来。",
  etymology_en: "From Latin suggerere, to bring up, supply, suggest; sub under + gerere carry, bring.",
  etymology_cn: "suggest 来自拉丁 suggerere：sub- = under，gerere = carry, bring。字面像是从下面带上来、暗暗递上来。所以 suggest 的语气通常不是 force，而是提出、暗示、让一个想法进入对方脑中。",
  memory_cn: "记 suggest，就想从桌下轻轻递上一张纸条：你可以考虑这个。",
  extension_cn: "suggest 可表示建议、暗示、使人想到；suggestion、suggestive 都与它同线。",
  example_en: "A detail can suggest a whole history without stating it directly.",
  example_cn: "一个细节可以 suggest 一整段历史，而不必直接说出来。",
  components: [
    { part: "sub-", en: "under", cn: "在下、从下" },
    { part: "gerere", en: "to carry, bring", cn: "携带、带来" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "suggest = bring an idea up for consideration。"),
    section("1. 词源拆解", "suggest 的 sub- 让这个词带着一种不硬推的感觉：想法被带上来，但不是强塞给你。"),
    section("2. 最好记的中文理解", "suggest a plan 是提出计划；evidence suggests 是证据表明/暗示；suggest doing 是建议做。"),
    section("3. suggest 和 advise", "advise 更像给建议；suggest 更轻，也可表示迹象暗示。"),
    section("4. 阅读里的真实作用", "学术写作里 suggest 常用于谨慎结论：证据指向某方向，但不说死。"),
    section("5. 一句话记住", null, [
      bilingual("To suggest is to bring an idea forward gently enough for another mind to consider.", "suggest 就是把一个想法轻轻带出来，让别人可以考虑。"),
      item("最核心记忆", "suggest = carry an idea up。"),
    ]),
    sources("suggest"),
  ]),
});

patch("decide", {
  core_en: "decide = to cut off alternatives and settle on one judgment or course",
  core_cn: "decide 的核心不是模糊“决定”，而是把其他选项切掉，让一个判断落定。",
  etymology_en: "From Latin decidere, to cut off, determine; de off + caedere cut.",
  etymology_cn: "decide 来自拉丁 decidere：de- = off，caedere = cut。这个词特别好记：真正的决定不是所有路都保留，而是切掉别的路，只留下一个选择。所以 decide 的核心是 cut off alternatives。",
  memory_cn: "记 decide，就想拿刀把岔路剪掉，只留一条。",
  extension_cn: "decide 可表示决定、判定、解决；decision、decisive、incision 在词根上能帮助记 cut 这条线。",
  example_en: "To decide is to end the openness of choice by cutting off other paths.",
  example_cn: "decide 就是切掉其他路径，结束选择的开放状态。",
  components: [
    { part: "de-", en: "off, away", cn: "离开、切下" },
    { part: "caedere", en: "to cut", cn: "切、砍" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "decide = cut off alternatives and settle。"),
    section("1. 词源拆解", "decide 的 cut 画面非常清楚。一个决定会让很多可能性停止。"),
    section("2. 最好记的中文理解", "decide a question 是裁定问题；decide to leave 是决定离开；a decisive moment 是决定性时刻。"),
    section("3. decide 和 choose", "choose 偏选择一个；decide 更强调切断犹豫、让事情定下来。"),
    section("4. 阅读里的真实作用", "decide 在法律、科研、人生选择里都带有定案感。"),
    section("5. 一句话记住", null, [
      bilingual("To decide is to cut away other options until one judgment stands.", "decide 就是切掉其他选项，让一个判断站住。"),
      item("最核心记忆", "decide = cut off。"),
    ]),
    sources("decide"),
  ]),
});

patch("test", {
  core_en: "test = a trial or examination that reveals quality, truth, or strength",
  core_cn: "test 的核心不是考试本身，而是通过试炼或检验把真假、强弱、质量显出来。",
  etymology_en: "From Old French test, small vessel used in assaying metals, from Latin testum earthen pot; later trial or examination.",
  etymology_cn: "test 的历史很有画面：它和 testum = 陶罐、陶制容器有关，后来指检验金属成色用的小容器。金属被放进去烧炼、检验，真假成色就显出来。于是 test 从器具变成了检验行为，再变成考试、测试。",
  memory_cn: "记 test，就想把金属放进小坩埚里烧一烧，看成色。",
  extension_cn: "test 可表示测试、检验、考试、试炼；testing、testimony 在更远处可联想到证明和检验。",
  example_en: "A real test reveals what something is made of.",
  example_cn: "真正的 test 会把某物到底是什么成色显出来。",
  components: [
    { part: "testum", en: "earthen pot, vessel", cn: "陶罐、陶制容器" },
    { part: "assay image", en: "vessel for testing metal", cn: "检验金属成色的小容器" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "test = trial that reveals quality or truth。"),
    section("1. 词源拆解", "test 最好不要只记考试，要记金属检验的历史画面。"),
    section("2. 最好记的中文理解", "medical test 是医学检测；test a theory 是检验理论；pass a test 是通过考试。"),
    section("3. test 和 exam", "exam 更偏正式考试；test 更宽，可是任何能检验质量和真实性的试炼。"),
    section("4. 阅读里的真实作用", "test 常用于科学、教育、产品、人生考验，因为它都在揭示真实成色。"),
    section("5. 一句话记住", null, [
      bilingual("A test is a trial that puts something under pressure so its true quality appears.", "test 是把某物放到压力下检验，让真实成色显出来。"),
      item("最核心记忆", "test = assay and reveal。"),
    ]),
    sources("test"),
  ]),
});

patch("scientist", {
  core_en: "scientist = a person who practices science, systematic knowing through evidence and method",
  core_cn: "scientist 的核心是从事 science 的人，也就是用方法和证据系统求知的人。",
  etymology_en: "From science + -ist; coined in the 19th century for a person devoted to scientific study.",
  etymology_cn: "scientist 是 science + -ist 构成的词。science 来自 Latin scientia = knowledge，scire = to know；-ist 表示从事某活动或持某专业身份的人。这个词在 19 世纪被推广，用来称呼从事科学研究的人，类似 artist 对 art。",
  memory_cn: "记 scientist，就想 science 这套求知方法背后那个实践者。",
  extension_cn: "scientist 可表示科学家；science、scientific、scientism 都可一起记。",
  example_en: "A scientist is not merely a person with facts, but someone trained in a method of knowing.",
  example_cn: "scientist 不只是知道事实的人，而是受过系统求知方法训练的人。",
  components: [
    { part: "science", en: "systematic knowledge", cn: "系统知识、科学" },
    { part: "-ist", en: "person who practices or specializes in", cn: "从事者、专业身份者" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "scientist = practitioner of systematic knowing。"),
    section("1. 词源拆解", "scientist 的核心要回到 science = knowing。它不是白大褂形象，而是一种求知实践身份。"),
    section("2. 最好记的中文理解", "a climate scientist 是气候科学家；a social scientist 是社会科学家。"),
    section("3. 历史背景", "scientist 是近代词，19 世纪为现代专业科学身份而流行起来。"),
    section("4. 阅读里的真实作用", "scientist 在文章里常代表基于证据、模型、实验和同行共同体的知识生产者。"),
    section("5. 一句话记住", null, [
      bilingual("A scientist is a person whose work is disciplined, evidence-based knowing.", "scientist 是把求知变成有方法、有证据工作的人。"),
      item("最核心记忆", "scientist = science + ist。"),
    ]),
    sources("scientist"),
  ]),
});

patch("bring", {
  core_en: "bring = to carry, lead, or cause something to come to a place, person, or state",
  core_cn: "bring 的核心是把某物带来，让它来到某处、某人面前或某种状态里。",
  etymology_en: "From Old English bringan, to bring, bring forth, produce, from Proto-Germanic *brenganan.",
  etymology_cn: "bring 来自古英语 bringan，意思就是带来、带到、带出。它是一条很古老稳定的日耳曼词线。bring 的重点不是 carry 的搬运动作本身，而是把对象带到说话关注的地点、人物或结果中。",
  memory_cn: "记 bring，就想手里拿着东西朝你这边走来。",
  extension_cn: "bring 可表示带来、导致、使进入；bring about、bring up、bring in 都很高频。",
  example_en: "A cause brings an effect into view.",
  example_cn: "一个 cause 会把 effect 带到眼前。",
  components: [{ part: "bringan", en: "to bring, bring forth", cn: "带来、带出" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "bring = carry or lead toward a target。"),
    section("1. 词源拆解", "bring 是基础方向动词，重点在 toward here / toward the target。"),
    section("2. 最好记的中文理解", "bring a book 是带书来；bring change 是带来变化；bring someone to tears 是使某人落泪。"),
    section("3. bring 和 take", "bring 朝说话者或目标带来；take 从这里带走或带向别处。"),
    section("4. 阅读里的真实作用", "bring 经常抽象成因果动词：bring about, bring consequences, bring pressure。"),
    section("5. 一句话记住", null, [
      bilingual("To bring is to move something toward a person, place, focus, or result.", "bring 就是把某物移向某人、某处、某个焦点或结果。"),
      item("最核心记忆", "bring = carry toward。"),
    ]),
    sources("bring"),
  ]),
});

patch("since", {
  core_en: "since = from a past point until now, and because of what has been true from there",
  core_cn: "since 的核心是从过去某一点一路到现在；从时间延续又发展出原因和既然。",
  etymology_en: "From Middle English sithens/sithence, from Old English siþþan, after that, since; siþ after/later + than.",
  etymology_cn: "since 来自古英语 siþþan，意思是 after that、从那以后。它最早是时间词：从某个过去点之后。后来在逻辑里，因为某事实从那一点起成立，就能引出“既然、因为”的因果用法。",
  memory_cn: "记 since，就想在时间轴上从某个点拉一条线到现在。",
  extension_cn: "since 可表示自从、从那以后、因为、既然；ever since 是加强版时间线。",
  example_en: "Since first marks a line from then to now, and then a reason built on that line.",
  example_cn: "since 先标出从那时到现在的一条线，然后才发展出基于事实的理由。",
  components: [
    { part: "siþþan", en: "after that, since", cn: "从那以后" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "since = from then onward, therefore given that。"),
    section("1. 词源拆解", "since 的时间义是根，原因义是枝。先有 after that，再有 because that has been the case。"),
    section("2. 最好记的中文理解", "since 2020 是自 2020 年以来；since you know it 是既然你知道。"),
    section("3. since 和 because", "because 直接给原因；since 常带“既然这个事实已经成立”的背景感。"),
    section("4. 阅读里的真实作用", "since 在阅读里容易混淆，先判断它接的是时间点还是逻辑理由。"),
    section("5. 一句话记住", null, [
      bilingual("Since draws a line from a past point and can turn that line into a reason.", "since 从过去一点画线到现在，也能把这条事实线变成理由。"),
      item("最核心记忆", "since = from then; given that。"),
    ]),
    sources("since"),
  ]),
});

patch("however", {
  core_en: "however = in whatever way, or nevertheless as a turn against expectation",
  core_cn: "however 的核心先是“无论怎样”，后来发展成“然而”，用来把话转向另一面。",
  etymology_en: "From how + ever; originally in whatever manner, by whatever means, later a concessive adverb meaning nevertheless.",
  etymology_cn: "however 是 how + ever。最初它很透明：how-ever = in whatever way，不管以什么方式。后来这种让步感发展成转折副词：前面说的虽然成立，however 后面还要补出另一面。",
  memory_cn: "记 however，就想它先说“不管怎样”，然后把话锋转过去。",
  extension_cn: "however 可表示然而、不过、无论如何；whatever、whenever、wherever 可一起记。",
  example_en: "However often means: grant the first point, then turn to the other side.",
  example_cn: "however 常常意味着：先承认前一点，然后转向另一面。",
  components: [
    { part: "how", en: "in what way", cn: "以什么方式" },
    { part: "ever", en: "at any time or in any case", cn: "无论、任何情况下" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "however = in whatever way; nevertheless。"),
    section("1. 词源拆解", "however 的转折义来自让步：无论怎样，事情还可以从另一面看。"),
    section("2. 最好记的中文理解", "However hard it is 是无论多难；However, this is not enough 是然而这还不够。"),
    section("3. however 和 but", "but 更短更直接；however 更书面，常放在句首或插入句中，转折更正式。"),
    section("4. 阅读里的真实作用", "however 是议论文里的转向标志，看到它就要准备接收反面、限制或修正。"),
    section("5. 一句话记住", null, [
      bilingual("However begins as whatever way and becomes a formal signal for turning the argument.", "however 先是无论怎样，后来成为正式的论证转向信号。"),
      item("最核心记忆", "however = how + ever -> nevertheless。"),
    ]),
    sources("however"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
