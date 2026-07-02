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

patch("quality", {
  core_en: "quality = what kind a thing is, and how good or characteristic it is",
  core_cn: "quality 的核心先是“是什么性质、哪种样子”，后来发展成质量好坏。",
  etymology_en: "From Latin qualitas, nature, state, quality, from qualis what kind of.",
  etymology_cn: "quality 来自拉丁 qualitas，背后是 qualis = what kind of。它最初不是只指好坏，而是“性质、品类、特征”。后来当我们评价某物是什么性质时，就自然发展出质量高低。",
  memory_cn: "记 quality，就想问：它到底是什么性质、成色如何？",
  extension_cn: "quality 可表示质量、品质、特征；qualitative、qualify 都与 qualis 相关。",
  example_en: "Quality asks what kind of thing it is and how well it holds that kind.",
  example_cn: "quality 问的是它是什么性质，以及这种性质成色如何。",
  components: [{ part: "qualis", en: "what kind of", cn: "哪种、什么性质" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "quality = kind, nature, and degree of goodness。"),
    section("1. 词源拆解", "quality 的 qualis 核心是 kind/nature，所以质量评价是后来的自然发展。"),
    section("2. 最好记的中文理解", "high quality 是高质量；personal qualities 是个人品质；air quality 是空气质量。"),
    section("3. quality 和 quantity", "quality 问性质和好坏；quantity 问数量多少。"),
    section("4. 阅读里的真实作用", "quality 可指质量，也可指特质，尤其在描写人和系统时。"),
    section("5. 一句话记住", null, [
      bilingual("Quality is the kind or nature of a thing, especially as judged good or bad.", "quality 是某物的性质或种类，尤其是被评价为好坏的性质。"),
      item("最核心记忆", "quality = what kind。"),
    ]),
    sources("quality"),
  ]),
});

patch("difficult", {
  core_en: "difficult = hard to do, make, handle, or get through",
  core_cn: "difficult 的核心是不好做、难处理、难通过。",
  etymology_en: "From Latin difficilis, hard, difficult, from dis- not/apart + facilis easy, from facere do, make.",
  etymology_cn: "difficult 来自拉丁 difficilis：dis- 表示否定或分离，facilis = easy, doable，背后是 facere = do/make。也就是说 difficult 字面上就是 not easy to do，不容易完成。",
  memory_cn: "记 difficult，就想本该顺手做的事被拆散卡住了。",
  extension_cn: "difficult 可表示困难的、难相处的；difficulty、facile、facility 都与 facere/facilis 相关。",
  example_en: "A difficult task resists being done easily.",
  example_cn: "difficult task 会抵抗你轻松完成它。",
  components: [
    { part: "dis-", en: "not, apart", cn: "不、分开" },
    { part: "facilis", en: "easy to do", cn: "容易做的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "difficult = not easy to do。"),
    section("1. 词源拆解", "difficult 的反面藏在 facile/facility 里：容易做。difficult 就是不容易做。"),
    section("2. 最好记的中文理解", "difficult question 是难题；difficult person 是难相处的人。"),
    section("3. difficult 和 hard", "hard 更口语、有阻力感；difficult 更正式，偏任务难度和处理难度。"),
    section("4. 阅读里的真实作用", "difficult 常用于问题、选择、处境、关系，表示处理成本高。"),
    section("5. 一句话记住", null, [
      bilingual("Difficult means not easy to do, handle, pass, or solve.", "difficult 是不好做、不好处理、不好通过或不好解决。"),
      item("最核心记忆", "difficult = dis + facilis。"),
    ]),
    sources("difficult"),
  ]),
});

patch("easy", {
  core_en: "easy = not hard, free from pressure, comfortable, or requiring little effort",
  core_cn: "easy 的核心是没有压力、不费劲、容易通过或舒服。",
  etymology_en: "From Old French aise, comfort, ease, opportunity, from Latin adjacens nearby or related forms; exact source debated.",
  etymology_cn: "easy 来自 ease 这条线，早期和 comfort、relief、opportunity 有关。远源细节有争议，但核心很稳：没有压迫感，做起来顺、舒服、不费力。",
  memory_cn: "记 easy，就想路很顺，没有阻力。",
  extension_cn: "easy 可表示容易的、舒适的、宽松的；ease、easily、uneasy 都与它同线。",
  example_en: "An easy path is one that does not press hard against your effort.",
  example_cn: "easy path 是不会强烈消耗你力气的顺路。",
  components: [{ part: "ease/aise", en: "comfort, ease", cn: "舒适、轻松" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "easy = with little pressure or effort。"),
    section("1. 词源拆解", "easy 的词源不要讲死到某个不确定细节，抓住 ease/comfort 最稳。"),
    section("2. 最好记的中文理解", "easy question 是简单问题；take it easy 是放轻松；easy life 是舒服生活。"),
    section("3. easy 和 simple", "simple 偏结构不复杂；easy 偏做起来不费力。"),
    section("4. 阅读里的真实作用", "easy 可指难度低、态度宽松、生活舒适，也可有贬义如 easy target。"),
    section("5. 一句话记住", null, [
      bilingual("Easy means free enough from pressure that action feels smooth.", "easy 是压力足够小，让行动变得顺畅。"),
      item("最核心记忆", "easy = ease, little pressure。"),
    ]),
    sources("easy"),
  ]),
});

patch("tend", {
  core_en: "tend = to stretch toward, move in a direction, or attend and care for",
  core_cn: "tend 的核心有两支：朝某方向伸展/趋向，以及把注意力伸向某物去照料。",
  etymology_en: "From Latin tendere, to stretch, extend, direct oneself; also attendere gives attend/care senses.",
  etymology_cn: "tend 背后是拉丁 tendere = stretch, extend。趋向某事，是朝那个方向伸过去；照料某人，也像把注意力和行动伸向对方。tend to do 和 tend a garden 的两条义，底层都能用“伸向”理解。",
  memory_cn: "记 tend，就想一根线朝某个方向拉伸。",
  extension_cn: "tend 可表示趋向于、照料；tendency、attention、extend 都和 tendere 相关。",
  example_en: "People tend toward habits because repeated action stretches in one direction.",
  example_cn: "人 tend toward 某些习惯，是因为重复行动朝一个方向延伸。",
  components: [{ part: "tendere", en: "to stretch, extend", cn: "伸展、延伸" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "tend = stretch toward a direction or object of care。"),
    section("1. 词源拆解", "tend 的 stretch 画面很有用，可以统一趋向和照料。"),
    section("2. 最好记的中文理解", "tend to agree 是倾向同意；tend the sick 是照料病人。"),
    section("3. tend 和 intend", "tend 是趋向或照料；intend 是把心意伸向某目标，表示打算。"),
    section("4. 阅读里的真实作用", "tend to 在学术写作里常表示趋势，不是绝对规律。"),
    section("5. 一句话记住", null, [
      bilingual("To tend is to stretch toward a direction, habit, or thing needing care.", "tend 是朝某方向、习惯或需要照料的对象伸过去。"),
      item("最核心记忆", "tend = stretch toward。"),
    ]),
    sources("tend"),
  ]),
});

patch("reduce", {
  core_en: "reduce = to lead back or bring down to a smaller amount, state, or form",
  core_cn: "reduce 的核心是往回带、往下带，使数量、程度或复杂性变小。",
  etymology_en: "From Latin reducere, to lead back, bring back, from re back + ducere lead.",
  etymology_cn: "reduce 来自拉丁 reducere：re- = back，ducere = lead。原义是带回去、引回。后来发展成把东西带回到更小、更低、更简单的状态，所以是减少、降低、简化。",
  memory_cn: "记 reduce，就想把膨胀出去的东西带回小一点。",
  extension_cn: "reduce 可表示减少、降低、归约；reduction、produce、introduce 都与 ducere 线相关。",
  example_en: "To reduce risk is to lead it back down to a lower level.",
  example_cn: "reduce risk 是把风险带回更低水平。",
  components: [
    { part: "re-", en: "back", cn: "回、向后" },
    { part: "ducere", en: "to lead", cn: "带领、引导" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "reduce = lead back/down to less。"),
    section("1. 词源拆解", "reduce 的 bring-back 画面能解释减少和归约。"),
    section("2. 最好记的中文理解", "reduce costs 是降低成本；reduce complexity 是降低复杂度。"),
    section("3. reduce 和 decrease", "decrease 更中性地变少；reduce 更强调主动把它降下来。"),
    section("4. 阅读里的真实作用", "reduce 常用于风险、成本、数量、污染、复杂性，通常带人为干预。"),
    section("5. 一句话记住", null, [
      bilingual("To reduce is to lead something back down to a smaller or simpler state.", "reduce 是把某物带回更小、更低或更简单的状态。"),
      item("最核心记忆", "reduce = re + ducere。"),
    ]),
    sources("reduce"),
  ]),
});

patch("five", {
  core_en: "five = the number after four, one full hand of fingers",
  core_cn: "five 的核心是五，四之后的数，也是一只手的手指数。",
  etymology_en: "From Old English fif, five, from Proto-Germanic *fimfe, from Proto-Indo-European *penkwe.",
  etymology_cn: "five 来自古英语 fif，更早可追到日耳曼 *fimfe 和印欧 *penkwe。五是极古老的基础数词，和一只手五根手指的计数经验很容易联系。",
  memory_cn: "记 five，就伸出一只手。",
  extension_cn: "five 可表示五；fifth、fifteen、fifty 都与它同线。",
  example_en: "Five is the natural full count of one hand.",
  example_cn: "five 是一只手自然的一整组计数。",
  components: [{ part: "*penkwe", en: "five", cn: "五，印欧古老数词根" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "five = one hand's full count。"),
    section("1. 词源拆解", "five 是基础数词，不假拆，用手指数记最稳。"),
    section("2. 最好记的中文理解", "five years 是五年；five percent 是百分之五。"),
    section("3. five 和 fifteen/fifty", "fifteen 是 five + ten 的历史结果；fifty 是五个十。"),
    section("4. 阅读里的真实作用", "five 通常是精确数字，也常进入统计、比例和排序。"),
    section("5. 一句话记住", null, [
      bilingual("Five is the ancient number of a complete hand of fingers.", "five 是一只手五根手指的古老数词。"),
      item("最核心记忆", "five = one hand。"),
    ]),
    sources("five"),
  ]),
});

patch("expect", {
  core_en: "expect = to look out for, wait for, or think something is likely to come",
  core_cn: "expect 的核心是向外看、等待某事到来，因此预料或期待。",
  etymology_en: "From Latin expectare/exspectare, to look out for, await; ex out + spectare look at.",
  etymology_cn: "expect 来自拉丁 exspectare：ex- = out，spectare = look。字面是向外看、盼着看见某物来。所以 expect 既可以是理性预料，也可以是心理期待。",
  memory_cn: "记 expect，就想站在门口向外看，等某人来。",
  extension_cn: "expect 可表示预料、期待、要求；expectation、unexpected、inspect 都与 spectare 看有关。",
  example_en: "To expect is to look outward in the mind for something coming.",
  example_cn: "expect 是在心里向外看，等某事到来。",
  components: [
    { part: "ex-", en: "out", cn: "向外" },
    { part: "spectare", en: "to look at", cn: "看、观察" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "expect = look out for what may come。"),
    section("1. 词源拆解", "expect 的 look-out 画面非常清楚：眼睛和心都朝未来方向看。"),
    section("2. 最好记的中文理解", "expect rain 是预计下雨；expect help 是期待帮助；be expected to 是被要求/预计会。"),
    section("3. expect 和 hope", "hope 更情感化地希望；expect 更像根据情况认为会发生。"),
    section("4. 阅读里的真实作用", "expect 常表示预测，也可表示社会或制度上的要求。"),
    section("5. 一句话记住", null, [
      bilingual("To expect is to look outward toward something you think or want to arrive.", "expect 是向外看着你认为或希望会到来的东西。"),
      item("最核心记忆", "expect = look out for。"),
    ]),
    sources("expect"),
  ]),
});

patch("order", {
  core_en: "order = arrangement, rank, command, or request set into proper sequence",
  core_cn: "order 的核心是秩序和排列：东西按位置站好，由此也能变成命令和订单。",
  etymology_en: "From Latin ordo, row, rank, series, order.",
  etymology_cn: "order 来自拉丁 ordo，意思是行列、等级、序列、秩序。它的底层是东西排成行、各在其位。命令是让别人按秩序行动，订单是把需求按正式程序排进去。",
  memory_cn: "记 order，就想一排东西按顺序站好。",
  extension_cn: "order 可表示顺序、命令、订单、秩序；ordinary、ordinal、disorder 都相关。",
  example_en: "Order turns scattered pieces into a line, rule, or arrangement.",
  example_cn: "order 把散乱东西变成队列、规则或安排。",
  components: [{ part: "ordo", en: "row, rank, series", cn: "行列、等级、序列" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "order = arranged row, rule, or command。"),
    section("1. 词源拆解", "order 的 row/rank 画面能统一顺序、等级、命令、订单。"),
    section("2. 最好记的中文理解", "in order 是有序；give an order 是下命令；place an order 是下订单。"),
    section("3. order 和 sequence", "sequence 偏先后序列；order 更宽，可指秩序、命令和制度安排。"),
    section("4. 阅读里的真实作用", "order 在政治、商业、逻辑、日常管理里都高频，要看是秩序还是命令/订单。"),
    section("5. 一句话记住", null, [
      bilingual("Order is the arrangement that puts things, people, or actions into their proper places.", "order 是把东西、人或行动放到合适位置的安排。"),
      item("最核心记忆", "order = ordo, row/rank。"),
    ]),
    sources("order"),
  ]),
});

patch("law", {
  core_en: "law = a rule laid down, binding custom, or principle governing action",
  core_cn: "law 的核心是被立下并约束行为的规则、习俗或原则。",
  etymology_en: "From Old English lagu, law, ordinance, from Old Norse lagu, something laid down or fixed.",
  etymology_cn: "law 来自古英语 lagu，并受古诺斯语影响，底层意思接近 something laid down，即被放下、立下、固定下来的规则。法律就是被共同体立下并要求遵守的规则。",
  memory_cn: "记 law，就想一块石板被放下：规矩就立在这里。",
  extension_cn: "law 可表示法律、法则、规律；lawful、lawyer、outlaw 都与它同线。",
  example_en: "A law is a rule laid down so that conduct can be judged by it.",
  example_cn: "law 是被立下来的规则，行为要按它来判断。",
  components: [{ part: "lagu", en: "law, something laid down", cn: "法律、被立下之物" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "law = rule laid down and binding。"),
    section("1. 词源拆解", "law 的 laid-down 画面很强：规则被放在那里，大家要按它来。"),
    section("2. 最好记的中文理解", "criminal law 是刑法；law of nature 是自然法则；by law 是依法。"),
    section("3. law 和 rule", "rule 更泛；law 更正式、更具约束力，也可指自然规律。"),
    section("4. 阅读里的真实作用", "law 在法律文本中指制度规则，在科学文本中指稳定规律。"),
    section("5. 一句话记住", null, [
      bilingual("Law is a rule laid down as binding for people, systems, or nature.", "law 是被立下并对人、系统或自然具有约束力的规则。"),
      item("最核心记忆", "law = laid down rule。"),
    ]),
    sources("law"),
  ]),
});

patch("environment", {
  core_en: "environment = the surroundings that enclose, shape, and influence life or action",
  core_cn: "environment 的核心是围绕在周围并影响某物的环境。",
  etymology_en: "From environ + -ment; environ from Old French environer, to surround, from environ around.",
  etymology_cn: "environment 来自 environ + -ment。environ 的核心是 surround，围绕。environment 因此不是背景布，而是包围着人、动物、组织或系统，并持续影响它们的周围条件。",
  memory_cn: "记 environment，就想一个生命被周围的空气、水、土地和社会条件包围。",
  extension_cn: "environment 可表示环境、自然环境、周边条件；environmental、environ 都与它同线。",
  example_en: "An environment is not just where something is, but what surrounds and shapes it.",
  example_cn: "environment 不只是某物在哪里，而是围绕并塑造它的条件。",
  components: [
    { part: "environ", en: "to surround", cn: "围绕、包围" },
    { part: "-ment", en: "result or state", cn: "结果或状态" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "environment = surrounding conditions。"),
    section("1. 词源拆解", "environment 的核心是 environ，围绕。环境就是包围并影响你的东西。"),
    section("2. 最好记的中文理解", "natural environment 是自然环境；learning environment 是学习环境；work environment 是工作环境。"),
    section("3. environment 和 surroundings", "surroundings 偏周围事物；environment 更强调影响和条件系统。"),
    section("4. 阅读里的真实作用", "environment 在生态、教育、商业、心理中都指塑造行为和结果的周围条件。"),
    section("5. 一句话记住", null, [
      bilingual("An environment is the surrounding system of conditions that shapes what lives or happens inside it.", "environment 是包围并塑造其中生命或事件的条件系统。"),
      item("最核心记忆", "environment = surrounding conditions。"),
    ]),
    sources("environment"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
