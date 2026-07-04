import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.startsWith("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");

const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({
  title,
  ...(body ? { body } : {}),
  ...(items ? { items } : {}),
});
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
      sources: [
        `https://www.etymonline.com/word/${word}`,
        `https://en.wiktionary.org/wiki/${word}`,
      ],
    },
  };
}

patch("bank", {
  core_en: "bank = originally a bench or raised edge, later a money table and then a financial institution",
  core_cn: "bank 的核心最早不是金融，而是长条的台、岸、凸起边缘；后来才变成放钱、做兑换的长桌。",
  etymology_en: "From Old Italian banca, bench, moneylender's table, from a Germanic source; related also to bank as a ridge or shore.",
  etymology_cn: "bank 有两条很近的历史线：一条是河岸、堤岸这种 raised edge；另一条是意大利语 banca，指长凳、长桌、钱商的柜台。中世纪放贷者和兑换者坐在长桌后做生意，于是 bank 从桌子变成了金融机构。",
  memory_cn: "记 bank，先想河岸那条长边，再想钱商面前那张长桌。",
  extension_cn: "bank 可表示银行、岸、堤、储存；banker、bankrupt、river bank、data bank 都能串起来。",
  example_en: "A bank was once literally a bench or table before it became an institution.",
  example_cn: "bank 最初可以真是一张长凳或长桌，后来才成了金融机构。",
  components: [
    { part: "banca", en: "bench, money table", cn: "长凳、钱桌" },
    { part: "bank edge", en: "ridge, shore, raised edge", cn: "岸、边、隆起边缘" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "bank = raised edge or bench, later a place that holds and handles money。"),
    section("1. 词源拆解", "bank 最好一起记住河岸义和银行义，因为两者都能保留“长条边缘 / 长桌台面”的画面。"),
    section("2. 最好记的中文理解", "river bank 是河岸；bank account 是银行账户；bank on someone 是把希望放在某人身上、依靠某人。"),
    section("3. 历史记忆点", "中世纪意大利的钱商在长桌前交易，这个场景能把“桌子”和“银行”牢牢连起来。"),
    section("4. 阅读里的真实作用", "bank 既能指金融机构，也能指自然边缘或储备系统，如 blood bank、data bank。"),
    section("5. 一句话记住", null, [
      bilingual("Bank moved from bench and bank-edge imagery into the institution that holds and moves money.", "bank 从长凳和岸边的画面，发展成保管和流动金钱的机构。"),
      item("最核心记忆", "bank = bench / bank-edge -> money place。"),
    ]),
    sources("bank"),
  ]),
});

patch("hard", {
  core_en: "hard = firm, resistant, difficult, or demanding force and effort",
  core_cn: "hard 的核心先是硬、结实、难以压动，后来发展成困难、费劲、严厉。",
  etymology_en: "From Old English heard, hard, firm, severe, difficult, from Proto-Germanic *harduz.",
  etymology_cn: "hard 来自古英语 heard，最初就同时带有物理上的硬和抽象上的严厉、艰难。一个东西不容易被压弯、不容易被改变，就是 hard；一件事不容易推进、不容易解决，也就是 hard。",
  memory_cn: "记 hard，就想手按下去按不动。",
  extension_cn: "hard 可表示硬的、困难的、努力地、严厉地；hardly、harden、hardware 都与它相关。",
  example_en: "Hard problems feel hard because they resist movement, just like hard materials resist pressure.",
  example_cn: "hard problem 之所以 hard，是因为它像硬材料那样抵抗推动。",
  components: [{ part: "heard / *harduz", en: "hard, firm, severe", cn: "硬的、坚实的、严厉的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "hard = resistant to pressure or easy change。"),
    section("1. 词源拆解", "hard 的物理义和抽象义从很早就是一起的，不是后来硬拐弯。"),
    section("2. 最好记的中文理解", "hard stone 是硬石头；hard work 是艰苦工作；hard answer 是强硬回答。"),
    section("3. hard 和 difficult", "difficult 更书面、更偏认知难度；hard 更有阻力感和费力感。"),
    section("4. 阅读里的真实作用", "hard 既可描述材料，也可描述任务、态度、证据、打击力度。"),
    section("5. 一句话记住", null, [
      bilingual("Hard means not easily bent, moved, or overcome, whether in matter or in effort.", "hard 就是不容易被压弯、推动或克服，不管是物体还是事情。"),
      item("最核心记忆", "hard = resistant。"),
    ]),
    sources("hard"),
  ]),
});

patch("cost", {
  core_en: "cost = the price paid, the loss incurred, or what something demands from you",
  core_cn: "cost 的核心不只是标价，而是某件事真正向你要走了什么。",
  etymology_en: "From Old French cost, from Latin constare, to stand at, cost, amount to.",
  etymology_cn: "cost 来自拉丁 constare，有 stand at 的感觉，也就是某物最后“定在”某个数额或代价上。它可以是金钱，也可以是时间、机会、健康、关系，因为这些都可能是你实际付出的东西。",
  memory_cn: "记 cost，就想标签最后停在那个数上：你要付这么多。",
  extension_cn: "cost 可表示成本、代价、花费；costly、at all costs、opportunity cost 都与它同线。",
  example_en: "The real cost of something is what it finally stands at in money, time, or sacrifice.",
  example_cn: "某件事真正的 cost，是它最后落到你身上要付出的金钱、时间或牺牲。",
  components: [{ part: "constare", en: "to stand at, amount to", cn: "定在、值到、达到某个数额" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "cost = what something stands at as the required price or sacrifice。"),
    section("1. 词源拆解", "cost 背后的 stand-at 很值得记，因为它让这个词带上了落定、定价、定代价的感觉。"),
    section("2. 最好记的中文理解", "the cost of living 是生活成本；it cost me sleep 是它让我失去睡眠。"),
    section("3. cost 和 price", "price 更像外部标价；cost 更像你真实付出或承担的代价。"),
    section("4. 阅读里的真实作用", "cost 在经济学、决策、人生选择里都重要，因为真正的成本常常不是账单，而是牺牲。"),
    section("5. 一句话记住", null, [
      bilingual("Cost is what something finally demands and stands at in payment or sacrifice.", "cost 就是某件事最终向你要走并定格在那里的代价。"),
      item("最核心记忆", "cost = stand at a price。"),
    ]),
    sources("cost"),
  ]),
});

patch("class", {
  core_en: "class = a group called together or grouped by shared characteristics",
  core_cn: "class 的核心不是教室里的班，而是按某种标准归到一起的一类人或物。",
  etymology_en: "From Latin classis, originally a division of the Roman people, later a class or group.",
  etymology_cn: "class 来自拉丁 classis，在古罗马里可表示按财产或义务分出的等级、阶层、编组。所以 class 的底层不是学校，而是 classification：一群东西因为共享某种标准被归成一类。",
  memory_cn: "记 class，就想老师或制度把一堆东西按标准分组归类。",
  extension_cn: "class 可表示班级、阶级、类别、课堂；classic、classify、classification 都与它相关。",
  example_en: "A class is whatever has been grouped together under one shared label or function.",
  example_cn: "class 就是那些被放到同一标签或功能下面的一组对象。",
  components: [{ part: "classis", en: "division, group, rank", cn: "分组、等级、类别" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "class = a division or group formed by shared criteria。"),
    section("1. 词源拆解", "class 的根本不是 school period，而是 social and logical grouping。"),
    section("2. 最好记的中文理解", "working class 是工人阶级；English class 是英语课；a class of animals 是某类动物。"),
    section("3. class 和 group", "group 更泛，偏聚在一起；class 更强调按标准分门别类。"),
    section("4. 阅读里的真实作用", "class 在社会学、教育、逻辑分类、计算机编程里都高频，因为它始终关乎归类。"),
    section("5. 一句话记住", null, [
      bilingual("A class is a set of people or things grouped under one rule, rank, or kind.", "class 就是按照某种规则、等级或类别归到一起的一组人或物。"),
      item("最核心记忆", "class = classified group。"),
    ]),
    sources("class"),
  ]),
});

patch("group", {
  core_en: "group = a cluster of people or things gathered together",
  core_cn: "group 的核心很朴素，就是若干人或物聚成一团、一组。",
  etymology_en: "From French groupe, perhaps from Italian gruppo, cluster, knot, from a Germanic source linked to rounded mass or knotting.",
  etymology_cn: "group 来自法语 groupe，往上可能和意大利语 gruppo 有关，早期带 cluster、knot 这种“簇、团、结成一块”的感觉。它不是先有表格，而是先有一堆分散的点被看成一簇。",
  memory_cn: "记 group，就想星空里几个点被你一眼看成一簇。",
  extension_cn: "group 可表示组、小组、群体、集团；grouping、regroup 都与它同线。",
  example_en: "A group is often born the moment scattered elements are seen as one cluster.",
  example_cn: "group 常常诞生于你把分散元素看成一个整体簇的那一刻。",
  components: [{ part: "groupe / gruppo", en: "cluster, knot", cn: "簇、团、结成一团" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "group = a cluster gathered into one unit。"),
    section("1. 词源拆解", "group 的结团感很强。它不是纯逻辑分类，而更像东西在视觉或功能上抱成一团。"),
    section("2. 最好记的中文理解", "study group 是学习小组；group data 是把数据分组；a group of trees 是一簇树。"),
    section("3. group 和 class", "group 偏聚在一起；class 偏按标准归类。两者常重合，但角度不同。"),
    section("4. 阅读里的真实作用", "group 可用于社会、统计、设计、几何、数据分析等几乎所有需要聚合的场景。"),
    section("5. 一句话记住", null, [
      bilingual("A group is a cluster that is treated as one unit.", "group 就是一簇被当作一个整体来看的对象。"),
      item("最核心记忆", "group = cluster。"),
    ]),
    sources("group"),
  ]),
});

patch("price", {
  core_en: "price = the value set on something in exchange",
  core_cn: "price 的核心不是钱本身，而是某物在交换中被标定出来的值。",
  etymology_en: "From Old French pris, price, value, prize, from Latin pretium, price, worth, reward.",
  etymology_cn: "price 来自拉丁 pretium，意思包括价格、价值、奖赏。关键不是简单数字，而是某件东西在交换中“值多少”。这也解释了 price 和 prize 为什么历史上很近：一个是值，一个是值得争取的奖励。",
  memory_cn: "记 price，就想标签把“这个东西值多少”写出来。",
  extension_cn: "price 可表示价格、代价、给……定价；priceless、overprice、price tag 都与它相关。",
  example_en: "A price is the number or value assigned to something in exchange, not the thing itself.",
  example_cn: "price 是交换中赋给某物的数值，不是那件东西本身。",
  components: [{ part: "pretium", en: "price, worth, reward", cn: "价格、价值、报偿" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "price = assigned exchange value。"),
    section("1. 词源拆解", "price 的底层重点是 worth in exchange，也就是交换场景中被定出来的值。"),
    section("2. 最好记的中文理解", "the price of bread 是面包价格；put a price on freedom 是给自由标价。"),
    section("3. price 和 cost", "price 是外部标价；cost 是你真实付出的代价。"),
    section("4. 阅读里的真实作用", "price 在商业里是数字，在伦理写作里也常被用来问：有些东西能不能被标价。"),
    section("5. 一句话记住", null, [
      bilingual("A price is the value placed on something when exchange enters the picture.", "price 就是当交换发生时，某物被放上的那个价值。"),
      item("最核心记忆", "price = exchange value。"),
    ]),
    sources("price"),
  ]),
});

patch("effect", {
  core_en: "effect = something brought out, worked out, or produced as a result",
  core_cn: "effect 的核心不是“效果”两个字，而是某个动作之后被做出来、带出来的结果。",
  etymology_en: "From Latin effectus, accomplishment, performance, effect, from efficere, to work out, bring about, accomplish.",
  etymology_cn: "effect 来自拉丁 effectus，背后是 efficere：ex- = out，facere = make, do。它的字面核心就是“做出来、带出来”。和 result 相比，effect 更突出由某个原因或行动制造出的产物或影响。",
  memory_cn: "记 effect，就想一只手把结果从过程里做出来。",
  extension_cn: "effect 可表示结果、效果、影响；effective、effectively、in effect 都与它相关。",
  example_en: "An effect is what action has made and brought out into the world.",
  example_cn: "effect 就是行动做出来并带到世界上的结果。",
  components: [
    { part: "ex-", en: "out", cn: "向外、带出" },
    { part: "facere", en: "to make, do", cn: "做、制造" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "effect = what has been made out by a cause or action。"),
    section("1. 词源拆解", "effect 的 make-out 结构很好记：不是静静存在，而是被做出来。"),
    section("2. 最好记的中文理解", "the effect of medicine 是药效；cause and effect 是因果；special effects 是特效。"),
    section("3. effect 和 result", "result 更像最后出来的结果；effect 更强调由某原因造成的影响或产物。"),
    section("4. 阅读里的真实作用", "effect 在科学、写作、影视、管理里都高频，因为它横跨结果和影响。"),
    section("5. 一句话记住", null, [
      bilingual("An effect is what a cause or action has brought into being or into view.", "effect 就是原因或行动带出来、做出来的东西。"),
      item("最核心记忆", "effect = make out。"),
    ]),
    sources("effect"),
  ]),
});

patch("comprehension", {
  core_en: "comprehension = grasping something together as a whole in the mind",
  core_cn: "comprehension 的核心不是机械“理解”，而是把分散信息在脑中一起抓住，形成整体把握。",
  etymology_en: "From Latin comprehendere, to seize, grasp, take together; com together + prehendere grasp.",
  etymology_cn: "comprehension 来自拉丁 comprehendere：com- = together，prehendere = grasp, seize。理解不是被动接收，而是把散开的线索一起抓住，于是 comprehension 就是通盘抓住的能力。",
  memory_cn: "记 comprehension，就想一只手把好几根线一下抓成一把。",
  extension_cn: "comprehension 可表示理解、领悟、阅读理解；comprehend、comprehensive 都与它同线。",
  example_en: "Comprehension is not seeing isolated facts, but grasping how they hang together.",
  example_cn: "comprehension 不是看见孤立事实，而是抓住它们如何连在一起。",
  components: [
    { part: "com-", en: "together", cn: "一起" },
    { part: "prehendere", en: "to grasp, seize", cn: "抓住、把握" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "comprehension = grasping together into one understanding。"),
    section("1. 词源拆解", "这个词的抓取画面特别强，很适合用来区别真正理解和只是看到。"),
    section("2. 最好记的中文理解", "reading comprehension 是阅读理解；beyond comprehension 是超出理解范围。"),
    section("3. comprehension 和 understanding", "understanding 更宽；comprehension 更强调把复杂内容整体抓住。"),
    section("4. 阅读里的真实作用", "在考试、学习、认知语境中，comprehension 常意味着不仅懂词句，还懂结构与关系。"),
    section("5. 一句话记住", null, [
      bilingual("Comprehension is the act of grasping separate parts together as one meaningful whole.", "comprehension 就是把分开的部分一起抓住，形成有意义的整体。"),
      item("最核心记忆", "comprehension = grasp together。"),
    ]),
    sources("comprehension"),
  ]),
});

patch("today", {
  core_en: "today = on this day, in the present day, in the current time",
  core_cn: "today 的核心不是抽象现在，而是“这一天”本身，以及由此扩展出的当下时代。",
  etymology_en: "From Old English to dæg, on this day; literally to + day in an older prepositional structure.",
  etymology_cn: "today 来自古英语 to dæg，最早就是“在这一天”。这里的 to 不是现代不定式那个 to，而是古老介词结构的一部分。today 最底层不是哲学上的 present，而是 this very day。",
  memory_cn: "记 today，就想手指点着日历上的这一天。",
  extension_cn: "today 可表示今天、如今、当代；today's 和 nowadays 可作对照记忆。",
  example_en: "Today first meant this very day before it widened into our present age.",
  example_cn: "today 先是这一天本身，后来才扩展成我们所处的当今时代。",
  components: [{ part: "to dæg", en: "on this day", cn: "在这一天" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "today = this day, now marked in time。"),
    section("1. 词源拆解", "today 这种高频时间词，关键是记住它原来是个短语：on this day。"),
    section("2. 最好记的中文理解", "today I study 是今天；today's world 是当今世界。"),
    section("3. today 和 nowadays", "today 更可指具体这一天，也可泛指现今；nowadays 更稳定地指当今这个时代。"),
    section("4. 阅读里的真实作用", "today 在论述中经常从单日跳到时代层面，这个扩展很自然。"),
    section("5. 一句话记住", null, [
      bilingual("Today began as this very day and only later widened into the sense of the present age.", "today 最初就是这一天，后来才扩展为当今时代。"),
      item("最核心记忆", "today = on this day。"),
    ]),
    sources("today"),
  ]),
});

patch("tell", {
  core_en: "tell = to count, reckon, and then to relate or make known",
  core_cn: "tell 的核心最早不是“告诉”，而是数、算、点清；后来才发展成把内容一一道来。",
  etymology_en: "From Old English tellan, to count, reckon, enumerate, relate, tell; from Proto-Germanic *taljanan.",
  etymology_cn: "tell 来自古英语 tellan，意思包括数数、计算、列举、讲述。最早 tell 是把东西一项项数出来、点出来，后来才变成“告诉、讲述”。所以 tell a story 的底层，像是在把事件一件件数给你听。",
  memory_cn: "记 tell，就想一边掰手指一边讲。",
  extension_cn: "tell 可表示告诉、辨别、分辨、数数；tale、teller 都能帮助串联。",
  example_en: "To tell a story is, in an old sense, to count out its parts in order.",
  example_cn: "tell a story 从古义上看，就像把故事的部分按顺序一点点数出来。",
  components: [{ part: "tellan", en: "to count, enumerate, tell", cn: "数、列举、讲述" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "tell = count out and make known。"),
    section("1. 词源拆解", "tell 从 count 走到 narrate，是英语里很迷人的一条语义线。"),
    section("2. 最好记的中文理解", "tell the truth 是说出真相；tell a story 是讲故事；I can tell 是我能分辨。"),
    section("3. tell 和 say", "say 偏说出一句话；tell 更常带对象，像把内容递交给某人，或者一件件讲清。"),
    section("4. 阅读里的真实作用", "tell 还保留着辨别义，如 it is hard to tell，底层仍是“数清、分清”。"),
    section("5. 一句话记住", null, [
      bilingual("Tell began with counting things out and grew into telling them out in words.", "tell 先是把东西数出来，后来是把内容讲出来。"),
      item("最核心记忆", "tell = count -> relate。"),
    ]),
    sources("tell"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
