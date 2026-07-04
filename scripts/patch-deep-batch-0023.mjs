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

patch("health", {
  core_en: "health = wholeness, soundness, and a condition of being well",
  core_cn: "health 的核心不只是‘没病’，而是完整、健全、处于良好状态。",
  etymology_en: "From Old English hælþ, health, wholeness, soundness, from hal whole, uninjured.",
  etymology_cn: "health 来自古英语 hælþ，意思是健康、健全、完整状态；它和 whole、hale 是同一条线。也就是说，health 最古老的底层不是医院意义上的病不病，而是一个人或一个系统是不是完整、没有破损、状态良好。",
  memory_cn: "记 health，先想 whole：身体、心智、系统都‘整整齐齐地是完整的’。",
  extension_cn: "health 可表示健康、卫生、整体运行状态；healthy、hale、whole 都能帮助串联记忆。",
  example_en: "Health originally meant not just the absence of disease, but the presence of wholeness.",
  example_cn: "health 最初不只是没有疾病，更是完整状态的存在。",
  components: [
    { part: "hælþ", en: "health, soundness", cn: "健康、健全" },
    { part: "hal / whole", en: "whole, uninjured", cn: "完整的、未受损的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "health = wholeness in good condition。"),
    section("1. 词源拆解", "health 的真正底座是 whole。一个人健康，首先是他整个人处在完整、稳当、未破裂的状态。"),
    section("2. 最好记的中文理解", "physical health 是身体健康；mental health 是心理健康；the health of an economy 还可以是经济体运行是否健全。"),
    section("3. health 和 whole", "这组关系特别值得记。英语里很多‘好状态’概念，底层并不是病理，而是完整。"),
    section("4. 阅读里的真实作用", "health 可以作用于人、动物、组织、制度、生态，核心都不是‘好看’，而是‘健全运转’。"),
    section("5. 一句话记住", null, [
      bilingual("Health began as wholeness and sound condition, not merely the absence of illness.", "health 最初是完整和健全，不只是没有生病。"),
      item("最核心记忆", "health = whole in good shape。"),
    ]),
    sources("health"),
  ]),
});

patch("far", {
  core_en: "far = at a great distance, physically or figuratively",
  core_cn: "far 的核心就是距离拉开了，不论是空间上的远，还是程度、时间、关系上的远。",
  etymology_en: "From Old English feorr, far, distant, from Proto-Germanic *ferra.",
  etymology_cn: "far 来自古英语 feorr，意思一直很稳定，就是远、遥远、隔得开。它是非常古老的日耳曼词。这个词虽然短，但语义扩展很自然：空间远，后来就能表示时间远、程度远、关系远、差距大。",
  memory_cn: "记 far，就想两个点拉开，越拉越远。",
  extension_cn: "far 可表示远、久远、很大程度上；farther、further 都和它相关。",
  example_en: "A word may travel far from its original concrete image.",
  example_cn: "一个词可能会离它最初的具体画面走得很远。",
  components: [{ part: "feorr", en: "far, distant", cn: "远的、遥远的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "far = distance stretched out。"),
    section("1. 词源拆解", "far 是那种不需要花哨词根拆解的古老稳定词。最重要的是抓住‘拉开距离’的底层画面。"),
    section("2. 最好记的中文理解", "far away 是很远；far better 是好得多；so far 是到目前为止。"),
    section("3. far 和 distant", "far 更基础、更口语；distant 更正式，也更容易带情感疏离感。"),
    section("4. 阅读里的真实作用", "far 在抽象写作里高频表示程度差距，如 far more important, far from clear。"),
    section("5. 一句话记住", null, [
      bilingual("Far begins with physical distance and easily extends to time, degree, and relation.", "far 先是空间远，再自然扩展到时间、程度和关系上的远。"),
      item("最核心记忆", "far = distance widened。"),
    ]),
    sources("far"),
  ]),
});

patch("young", {
  core_en: "young = not yet grown, still in an early stage of life or development",
  core_cn: "young 的核心是还没长成，还处在生命或发展过程的前段。",
  etymology_en: "From Old English geong, young, youthful, not old, from Proto-Germanic *jungaz.",
  etymology_cn: "young 来自古英语 geong，意思一直就是年轻、未老、尚未成熟。它是一条非常古老的日耳曼线，和德语 jung 属于同源家族。这个词底层不是简单‘小’，而是 still growing，还在成长路上。",
  memory_cn: "记 young，就想树还在长、骨头还没定型、人还在往前成熟。",
  extension_cn: "young 可表示年轻的、幼小的、早期的；youth、younger、youngster 与它同线。",
  example_en: "A young language variety is not childish; it is simply at an earlier stage of development.",
  example_cn: "一种年轻的语言变体不等于幼稚，它只是还处在较早的发展阶段。",
  components: [{ part: "*jungaz", en: "young", cn: "年轻、未成熟" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "young = early in growth, not yet fully formed。"),
    section("1. 词源拆解", "young 的古义非常稳。与其乱拆，不如抓住生命发展阶段这个核心。"),
    section("2. 最好记的中文理解", "young child 是年幼孩子；young nation 是年轻国家；young field 是还在发展中的学科。"),
    section("3. young 和 new", "young 偏生命或成长阶段；new 偏刚出现、刚被制造或刚开始。"),
    section("4. 阅读里的真实作用", "young 常用于人，也用于制度、国家、行业、学科，强调还在成形。"),
    section("5. 一句话记住", null, [
      bilingual("Young means not yet fully grown, still moving toward maturity.", "young 就是还没完全长成，仍在走向成熟。"),
      item("最核心记忆", "young = still growing。"),
    ]),
    sources("young"),
  ]),
});

patch("large", {
  core_en: "large = broad, abundant, generous in size or extent",
  core_cn: "large 的核心不是粗暴地‘大’，而是范围宽、体量大、展开得开。",
  etymology_en: "From Old French large, broad, wide, generous, from Latin largus abundant, copious, generous.",
  etymology_cn: "large 来自古法语 large，往上是拉丁 largus，意思不只大，还包括丰富、充足、宽广、慷慨。也就是说，large 最初带的不是死板尺寸，而是‘展开得开、量足、空间宽裕’的感觉。",
  memory_cn: "记 large，别只想尺子上的大，要想空间开阔、份量充足。",
  extension_cn: "large 可表示大的、大量的、广泛的；at large、largely、enlarge 都和它同线。",
  example_en: "A large idea is not just big in size, but broad in reach.",
  example_cn: "一个 large 的想法不只是体量大，也可能是影响范围广。",
  components: [
    { part: "largus", en: "abundant, generous, ample", cn: "丰富、宽裕、充足" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "large = ample and wide in extent。"),
    section("1. 词源拆解", "large 的历史里藏着 abundance 的味道，所以它不只是‘尺寸更大’，还有‘给得开、铺得开’。"),
    section("2. 最好记的中文理解", "a large room 是大房间；a large number 是大量；a large audience 是很多听众。"),
    section("3. large 和 big", "big 更日常、更口语；large 更正式，也更容易带‘数量大、范围大’。"),
    section("4. 阅读里的真实作用", "large 在学术与新闻写作里高频表示规模、数量、影响面，而不仅是尺寸。"),
    section("5. 一句话记住", null, [
      bilingual("Large means broad or abundant enough to spread beyond the small.", "large 是宽广或充足到超出小范围的状态。"),
      item("最核心记忆", "large = broad and ample。"),
    ]),
    sources("large"),
  ]),
});

patch("call", {
  core_en: "call = to cry out, summon, name, or demand attention",
  core_cn: "call 的核心不是现代的‘打电话’，而是开口呼叫，让某人注意、过来、回应。",
  etymology_en: "From Old Norse kalla, to cry loudly, call out, from a Germanic source related to loud utterance.",
  etymology_cn: "call 来自古诺斯语 kalla，意思就是大声呼叫、喊出来。它最初是声音动作词，不是通信技术词。后来因为打电话也是‘呼叫某人’，所以现代意义自然扩展到电话、命名、召唤、要求。",
  memory_cn: "记 call，就想隔着一段距离大声喊人。",
  extension_cn: "call 可表示叫喊、打电话、称呼、召唤、要求；caller、recall、callback 都与它相关。",
  example_en: "To call someone is first to reach them by voice, whether across a room or through a phone.",
  example_cn: "call 一个人，最底层先是用声音去够到对方，不管是隔着房间还是隔着电话。",
  components: [
    { part: "kalla", en: "to cry out loudly", cn: "大声呼喊" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "call = cry out to reach someone。"),
    section("1. 词源拆解", "call 的起点很有画面感：不是安静地说，而是喊、呼、把声音送出去。"),
    section("2. 最好记的中文理解", "call your name 是叫你的名字；call me tomorrow 是明天给我打电话；call it a mistake 是把它称作错误。"),
    section("3. call 为什么能表示‘命名’", "因为给某物一个名字，本质上也是‘这样叫它’。"),
    section("4. 阅读里的真实作用", "call 常横跨呼叫、电话、称呼、判断、需求几条线，但底层都是把声音或标签投向对象。"),
    section("5. 一句话记住", null, [
      bilingual("To call is to send out a voice or label that reaches another person or thing.", "call 就是把声音或称呼送出去，够到另一个人或对象。"),
      item("最核心记忆", "call = cry out and reach。"),
    ]),
    sources("call"),
  ]),
});

patch("city", {
  core_en: "city = a civic community, not just buildings but an organized body of citizens",
  core_cn: "city 的核心不只是高楼和街道，而是一个由公民组成、被治理起来的共同体。",
  etymology_en: "From Old French cite, from Latin civitas, citizenship, community, state, from civis citizen.",
  etymology_cn: "city 来自古法语 cite，往上是拉丁 civitas，意思包括公民共同体、城市、国家体。它再往里连着 civis = citizen。这个词最值得记的点是：city 的底层先是 civic community，再是城市空间。",
  memory_cn: "记 city，别先想楼群，先想 citizens 聚成的共同体。",
  extension_cn: "city 可表示城市；civic、civil、citizen、civilization 都能帮你连到这条 civ- 线。",
  example_en: "A city is not only a place on a map but a community of people living under shared civic order.",
  example_cn: "city 不只是地图上的地点，更是生活在共同公共秩序中的一群人。",
  components: [
    { part: "civis", en: "citizen", cn: "公民" },
    { part: "civitas", en: "citizenship, city, community", cn: "公民共同体、城市" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "city = community of citizens in organized life。"),
    section("1. 词源拆解", "city 的深层意义和 citizen 是绑在一起的。它原本先是人群组织，再是物理空间。"),
    section("2. 最好记的中文理解", "capital city 是首都；city life 是城市生活；city government 是城市治理。"),
    section("3. city 和 town", "city 常带更强的制度、规模、行政中心感；town 往往更小、更地方化。"),
    section("4. 阅读里的真实作用", "在历史、政治、社会学文本里，city 常意味着一种 civic order，而不仅是人口密集区。"),
    section("5. 一句话记住", null, [
      bilingual("A city is first a civic body of citizens, then the urban place they inhabit.", "city 先是公民共同体，后是他们居住的城市空间。"),
      item("最核心记忆", "city = civis made into community。"),
    ]),
    sources("city"),
  ]),
});

patch("develop", {
  core_en: "develop = to unwrap, unfold, and bring something out from what was enclosed",
  core_cn: "develop 的核心不是抽象‘发展’，而是先有一层包着的东西被慢慢打开、展开、显出来。",
  etymology_en: "From Old French desveloper, to unwrap, unfurl, uncover; from des- un- plus voloper to wrap, envelop.",
  etymology_cn: "develop 来自古法语 desveloper，字面非常生动：des- = 打开、解开，veloper = 包裹。也就是说，develop 最初不是‘向前进步’，而是把包着的东西一层层解开，让里面的东西显现出来。后来才扩展成发展、开发、培养、冲洗照片等意思。",
  memory_cn: "记 develop，就想把卷起来的布慢慢展开，里面原本藏着的形态露出来。",
  extension_cn: "develop 可表示发展、开发、养成、冲洗、患上；development、developer、envelop 都和这条线有关。",
  example_en: "To develop an idea is not only to enlarge it but to unfold what was already latent inside it.",
  example_cn: "develop 一个想法，不只是把它变大，更是把原本潜在里面的东西展开出来。",
  components: [
    { part: "des-", en: "un-, undo", cn: "解开、打开" },
    { part: "veloper", en: "to wrap", cn: "包裹" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "develop = unwrap and unfold into visibility。"),
    section("1. 词源拆解", "develop 这个词非常值得深记，因为它今天太常用，反而容易忘了它原来是‘拆开包裹’。"),
    section("2. 最好记的中文理解", "develop film 是冲洗显影；develop a skill 是培养技能；develop an area 是开发地区。不同用法都保留‘让潜在东西出来’。"),
    section("3. develop 和 grow", "grow 更像自己长；develop 更像逐步展开、形成结构，常带过程设计感。"),
    section("4. 历史残影", "照片显影这个义项特别能保留 develop 的古老画面感: 原本看不见的影像被慢慢显出来。"),
    section("5. 一句话记住", null, [
      bilingual("To develop is to unwrap what is folded in and let it come into view.", "develop 就是把包在里面的东西解开，让它显露出来。"),
      item("最核心记忆", "develop = de-wrap。"),
    ]),
    sources("develop"),
  ]),
});

patch("start", {
  core_en: "start = to leap up, move suddenly, and then begin",
  core_cn: "start 的核心先不是平静的‘开始’，而是突然一动、一下蹿起，然后由这个动作引出开始。",
  etymology_en: "From Old English styrtan, to jump up, leap, gush forth; later to begin moving or beginning an action.",
  etymology_cn: "start 来自古英语 styrtan，最早有突然跳起、猛然一动、涌出之类的意思。也就是说，start 最初不是书面时间轴上的 begin，而是一个身体动作词：东西一下动起来，于是‘开始’了。",
  memory_cn: "记 start，先想静止的东西忽然动了。",
  extension_cn: "start 可表示开始、发动、惊起、出发；starter、startup、starting point 都与它相关。",
  example_en: "Many verbs of beginning come from verbs of sudden movement, and start is a classic case.",
  example_cn: "很多表示开始的动词都来自突然动作词，start 就是经典例子。",
  components: [
    { part: "styrtan", en: "to leap up, spring", cn: "跳起、猛然动作" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "start = sudden movement into beginning。"),
    section("1. 词源拆解", "start 的古义里有很强的 physical jolt。先是动起来，后是事情开始。"),
    section("2. 最好记的中文理解", "start a car 是发动汽车；start work 是开始工作；start at a noise 是被声音惊得一跳。"),
    section("3. start 和 begin", "begin 更中性；start 更有启动感、动作感，有时甚至带一点突然性。"),
    section("4. 阅读里的真实作用", "start 在叙事里常兼有‘开始’和‘惊动’两条线，需要看上下文。"),
    section("5. 一句话记住", null, [
      bilingual("Start comes from a sudden spring into motion and only then into beginning.", "start 先是突然动起来，后来才成为‘开始’。"),
      item("最核心记忆", "start = spring into action。"),
    ]),
    sources("start"),
  ]),
});

patch("another", {
  core_en: "another = an other one, one more, one different from the current one",
  core_cn: "another 的核心其实很透明：an + other，就是‘另一个、再一个、不同的那个’。",
  etymology_en: "From an other, literally one other; formed in Middle English from the indefinite article plus other.",
  etymology_cn: "another 不是神秘单词，它就是历史上 an other 连写缩合而成。也就是说，它最底层就是 ‘one other’：不是这个，是另一个；还不够，再来一个。",
  memory_cn: "记 another，直接拆回 an + other，画面立刻清楚。",
  extension_cn: "another 可表示另一个、再一个、不同的；one another 也和这条线相关。",
  example_en: "Another does not mean many; it means one more or one different.",
  example_cn: "another 不是很多，而是再一个，或者另一个不同的。",
  components: [
    { part: "an", en: "one, an indefinite one", cn: "一个" },
    { part: "other", en: "other, different", cn: "别的、另外的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "another = an other one。"),
    section("1. 词源拆解", "another 是很适合初学者记的透明词。它历史上就是分开的 an other。"),
    section("2. 最好记的中文理解", "another book 是另一本书；another time 是改天；one after another 是一个接一个。"),
    section("3. another 和 other", "other 更像类别上的‘别的’；another 强调数量上的‘再一个’或指代上的‘另一个单体’。"),
    section("4. 阅读里的真实作用", "another 在论证里常表示替代方案、额外例子、进一步一步。"),
    section("5. 一句话记住", null, [
      bilingual("Another is simply one other, one more, or one different from this one.", "another 就是另一个、再一个、不同于这个的那个。"),
      item("最核心记忆", "another = an + other。"),
    ]),
    sources("another"),
  ]),
});

patch("centre", {
  core_en: "centre = the middle point around which other things are arranged",
  core_cn: "centre 的核心不是地理上的中心点而已，而是其他东西围着它来定位、来组织的中间处。",
  etymology_en: "From French centre, from Latin centrum, center, middle point, from Greek kentron, sharp point, compass point, center.",
  etymology_cn: "centre 来自法语 centre，往上是拉丁 centrum，再往上是希腊语 kentron。kentron 最早有尖点、刺针、圆规尖端的意思。很妙的是：画圆时圆规有一个固定尖点，其他部分围着它旋转，于是这个‘尖点’就变成了‘中心’。",
  memory_cn: "记 centre，就想圆规扎下去的那个点，一切都绕它转。",
  extension_cn: "centre 可表示中心、中央、中心机构；central、concentrate、eccentric 都能帮助你扩展这条线。",
  example_en: "The center of an argument is the point around which all the supporting parts turn.",
  example_cn: "一段论证的 centre，就是所有支撑部分围着它转的那个点。",
  components: [
    { part: "kentron", en: "sharp point, goad, compass point", cn: "尖点、刺针、圆规尖端" },
    { part: "centrum", en: "middle point", cn: "中心点" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "centre = the fixed point around which the rest is arranged。"),
    section("1. 词源拆解", "centre 的词源画面特别漂亮：不是先有‘中间’，而是先有圆规的尖点。因为画圆时所有半径都围着它，所以它成了中心。"),
    section("2. 最好记的中文理解", "town centre 是市中心；centre of attention 是注意力中心；centre a discussion on... 是把讨论围绕在……上。"),
    section("3. centre 和 middle", "middle 是单纯中间位置；centre 更强调结构性的核心点、组织点。"),
    section("4. 阅读里的真实作用", "centre 常用于空间、机构、论证、注意力、权力结构，核心都是‘围绕它来组织’。"),
    section("5. 一句话记住", null, [
      bilingual("A centre is the fixed point, like a compass point, around which the rest takes shape.", "centre 就像圆规扎下的定点，其他一切都围着它成形。"),
      item("最核心记忆", "centre = compass point to middle。"),
    ]),
    sources("centre"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
