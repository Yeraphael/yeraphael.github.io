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
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);
function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    core_en: c.core_en,
    core_cn: c.core_cn,
    etymology_en: c.etymology_en,
    etymology_cn: c.etymology_cn,
    memory_cn: c.memory_cn,
    extension_cn: c.extension_cn,
    example_en: c.example_en,
    example_cn: c.example_cn,
    components: c.components,
    deep_dive: { sections: [
      section("Core meaning / 核心义", c.core),
      section("1. 词源拆解", c.ety),
      section("2. 最好记的中文理解", c.mem),
      section("3. 词义辨析", c.cmp),
      section("4. 阅读里的真实作用", c.read),
      section("5. 一句话记住", null, [bilingual(c.one_en, c.one_cn), item("最核心记忆", c.hook)]),
      sources(word),
    ] },
    confidence: "high",
    method: "verified_deep_ai_memory",
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("war", {
  core_en: "war = organized violent conflict between groups or states",
  core_cn: "war 的核心是“群体之间组织化的暴力冲突”。",
  etymology_en: "From Old North French werre, war, from a Germanic root meaning confusion, strife, quarrel.",
  etymology_cn: "war 来自古北法语 werre，源头是日耳曼语中表示混乱、争斗、冲突的词。战争不是单次打架，而是群体层面的持续冲突和破坏秩序。",
  memory_cn: "记 war，就想原本有秩序的社会被大规模冲突搅乱。",
  extension_cn: "warfare 是战争行为；warrior 是战士；civil war 是内战；war on poverty 是对贫困的斗争。",
  example_en: "War is conflict organized at the level of groups, armies, or states.",
  example_cn: "war 是群体、军队或国家层面的组织化冲突。",
  components: [{ part: "werre", en: "confusion, strife, war", cn: "混乱、争斗、战争" }],
  core: "war = organized strife。核心是“组织化冲突”。",
  ety: "war 的词源不是荣耀，而是混乱和争斗。它强调秩序被冲突打乱。",
  mem: "world war 是世界大战；trade war 是贸易战；war against disease 是对疾病的斗争。",
  cmp: "war 和 battle：battle 是一次战斗；war 是更长期、更大范围的战争状态。",
  read: "war 可实指军事战争，也可比喻大型社会行动，如 war on drugs。",
  one_en: "War is large-scale organized conflict that throws order into strife.",
  one_cn: "war 是把秩序卷入争斗的大规模组织化冲突。",
  hook: "war = werre = strife/confusion.",
});

patch("story", {
  core_en: "story = a narrative account of events, real or imagined",
  core_cn: "story 的核心是“把事件讲成一条叙事”。",
  etymology_en: "From Old French estorie, from Latin historia, narrative, history, from Greek historia, inquiry, knowledge by investigation.",
  etymology_cn: "story 和 history 有共同源头，来自 Greek historia = inquiry 调查、探究得到的知识。story 更偏讲述出来的事件线，既可以真实，也可以虚构。",
  memory_cn: "记 story，就想把零散事件串成“发生了什么、然后怎样”的线。",
  extension_cn: "storyteller 是讲故事的人；storey/story 可指楼层，是另一路用法；history 是历史。",
  example_en: "A story turns events into a meaningful narrative.",
  example_cn: "story 把事件变成有意义的叙事。",
  components: [{ part: "historia/estorie", en: "inquiry, narrative, history", cn: "探究、叙事、历史" }],
  core: "story = narrated events。核心是“事件叙述”。",
  ety: "historia 原本是调查所得知识。story 把这个传统拉向叙事：人通过讲述理解事件。",
  mem: "short story 是短篇故事；success story 是成功案例；cover story 是封面故事或托词。",
  cmp: "story 和 history：story 可真可假，强调叙事；history 强调过去事实和研究。",
  read: "story 在阅读里可指新闻报道、个人经历、叙事框架，也可能指借口。",
  one_en: "A story is events shaped into a narrative.",
  one_cn: "story 是被组织成叙事的事件。",
  hook: "story = history made tellable.",
});

patch("rich", {
  core_en: "rich = having abundant resources, wealth, quality, or content",
  core_cn: "rich 的核心是“资源、成分或内容很充足”。",
  etymology_en: "From Old English rice, powerful, wealthy, from a Germanic root related to rule and realm.",
  etymology_cn: "rich 来自 Old English rice，早期有强大、有权势、富有的意思，和 realm/rule 的权力意义场有关。财富只是资源充足的一种；rich soil、rich culture 也是“成分丰厚”。",
  memory_cn: "记 rich，就想一个仓库或土壤里东西很多、很厚、很有营养。",
  extension_cn: "richness 是丰富；enrich 是使丰富；the rich 是富人。",
  example_en: "Rich means full of valuable resources or qualities.",
  example_cn: "rich 表示充满有价值的资源或品质。",
  components: [{ part: "rice/rik-", en: "powerful, wealthy, ruler-like", cn: "强大、富有、有权势" }],
  core: "rich = abundant value。核心是“有价值的充足”。",
  ety: "rich 的古义带权力和财富。后来从钱扩展到任何高含量、高价值、高层次的东西。",
  mem: "rich people 是富人；rich soil 是肥沃土壤；rich experience 是丰富经历；rich color 是浓郁颜色。",
  cmp: "rich 和 wealthy：wealthy 主要指有钱；rich 更广，可指内容、味道、颜色、文化丰富。",
  read: "rich 常做评价词，表示资源或内容密度高，不一定是经济财富。",
  one_en: "Rich means abundant in wealth, value, quality, or content.",
  one_cn: "rich 表示财富、价值、品质或内容很充足。",
  hook: "rich = full of valuable substance.",
});

patch("later", {
  core_en: "later = at a time after the present or after another time",
  core_cn: "later 的核心是“更靠后的时间”。",
  etymology_en: "From late + comparative -er; late comes from Old English laet, slow, tardy, late.",
  etymology_cn: "later 来自 late + -er，意思是更晚、更靠后。late 的古义是迟、慢，later 就是相对于某个时间点再往后。",
  memory_cn: "记 later，就想时间线上当前点右边更远的位置。",
  extension_cn: "late 是晚的；latest 是最新的；later on 是后来；sooner or later 是迟早。",
  example_en: "Later means further along the time line.",
  example_cn: "later 表示在时间线上更靠后。",
  components: [{ part: "late", en: "after the expected time", cn: "晚、迟" }, { part: "-er", en: "comparative", cn: "比较级：更……" }],
  core: "later = more late。核心是“之后”。",
  ety: "late 是靠后，-er 是比较级。later 的参照点可以是现在，也可以是过去叙事中的某个时刻。",
  mem: "see you later 是稍后见；later years 是晚年；two days later 是两天后。",
  cmp: "later 和 after：later 常作副词/形容词，表示后来；after 常作介词/连词，连接具体参照点。",
  read: "later 是时间顺序词，帮助梳理事件链，尤其在叙事和实验步骤中。",
  one_en: "Later means at a time further after the reference point.",
  one_cn: "later 表示在参照时间点之后更靠后。",
  hook: "later = late + er.",
});

patch("again", {
  core_en: "again = once more, back to a previous state, or in return",
  core_cn: "again 的核心是“再一次，或回到原来的方向/状态”。",
  etymology_en: "From Old English ongean/again, toward, opposite, back, in return.",
  etymology_cn: "again 来自 Old English ongean，早期有 toward/opposite/back 的方向感。后来发展成“回到先前动作”，也就是再一次。",
  memory_cn: "记 again，就想动作绕了一圈又回到同一个点：再来一遍。",
  extension_cn: "again and again 是反复；against 与 again 有历史关联，带“相对、反对”的方向感。",
  example_en: "Again means a return of the same action or state.",
  example_cn: "again 表示同一动作或状态再次回来。",
  components: [{ part: "ongean", en: "back, opposite, in return", cn: "回来、相对、作为回应" }],
  core: "again = back once more。核心是“返回再来”。",
  ety: "again 的早期方向感解释了 repeat：动作回到原位，再发生一次。",
  mem: "try again 是再试一次；again and again 是一次又一次；never again 是再也不。",
  cmp: "again 和 once more：once more 更明确一次；again 可表示再次、恢复、反过来回应。",
  read: "again 常在论证中表示重复或回到前点，也可在 then again 中表示换个角度。",
  one_en: "Again means the action or state comes back once more.",
  one_cn: "again 表示动作或状态又回来了。",
  hook: "again = back into the same action.",
});

patch("air", {
  core_en: "air = the invisible gas around the earth that we breathe; also atmosphere or manner",
  core_cn: "air 的核心是“围绕我们、可呼吸但看不见的气体空间”。",
  etymology_en: "From Greek aer, lower atmosphere, air, mist.",
  etymology_cn: "air 来自 Greek aer，指空气、低层大气、雾气。它既是物理空气，也可引申为氛围、神态，因为这些东西像空气一样包围人却不容易抓住。",
  memory_cn: "记 air，就想看不见但处处包围你的东西：你呼吸它，也感受房间的气氛。",
  extension_cn: "aerial 是空中的；airline 是航空公司；on air 是正在播出。",
  example_en: "Air is the invisible atmosphere we breathe and move through.",
  example_cn: "air 是我们呼吸并身处其中的无形大气。",
  components: [{ part: "aer", en: "air, lower atmosphere, mist", cn: "空气、大气、雾气" }],
  core: "air = invisible surrounding breath-space。核心是“包围人的气”。",
  ety: "Greek aer 指低层大气。air 的抽象义如 air of confidence，是一种像空气一样笼罩人的感觉。",
  mem: "fresh air 是新鲜空气；air pollution 是空气污染；an air of mystery 是神秘气氛。",
  cmp: "air 和 atmosphere：air 更物理和日常；atmosphere 可指大气层，也更常指氛围。",
  read: "air 在环境文章里常是空气，在媒体语境 on air 是广播播出，在描述中可指气质氛围。",
  one_en: "Air is the invisible atmosphere around us, physically or figuratively.",
  one_cn: "air 是围绕我们的无形空气，也可比喻气氛。",
  hook: "air = aer = surrounding breath.",
});

patch("night", {
  core_en: "night = the dark part of the day when the sun is absent",
  core_cn: "night 的核心是“太阳不在时的黑暗时段”。",
  etymology_en: "From Old English niht, night, from a very ancient Indo-European word for night.",
  etymology_cn: "night 来自 Old English niht，是极古老的基础时间词，和许多印欧语言中的夜晚词同源。它标记昼夜循环中黑暗、休息、未知的一半。",
  memory_cn: "记 night，就想太阳落下，世界进入黑暗和休息。",
  extension_cn: "nightly 是每夜的；overnight 是过夜、一夜之间；midnight 是午夜。",
  example_en: "Night is the dark period between sunset and sunrise.",
  example_cn: "night 是日落到日出之间的黑暗时段。",
  components: [{ part: "niht", en: "night", cn: "夜晚；古老基础词" }],
  core: "night = dark time。核心是“黑暗时间”。",
  ety: "night 是基础词，不要乱拆。人类很早就用它区分工作、休息、危险和梦境的时间。",
  mem: "at night 是在夜里；night shift 是夜班；good night 是晚安。",
  cmp: "night 和 evening：evening 是傍晚到夜初；night 是更广的夜间黑暗时段。",
  read: "night 可实指时间，也常带隐喻：未知、休息、危险、孤独。",
  one_en: "Night is the dark half of the daily cycle.",
  one_cn: "night 是每日循环中的黑暗半段。",
  hook: "night = sun absent, darkness present.",
});

patch("contain", {
  core_en: "contain = to hold something together inside limits",
  core_cn: "contain 的核心是“把东西握在边界里面”。",
  etymology_en: "From Latin continere, to hold together, contain, from con- together + tenere hold.",
  etymology_cn: "contain 来自 Latin continere：con- = together，tenere = hold 握住、保持。容器 contain 水，就是把水保持在边界里；文章 contain ideas，就是把内容装在结构里。",
  memory_cn: "记 contain，就想双手围成一个圈，把东西拢在里面不散。",
  extension_cn: "container 是容器；content 是内容；continent 原义也有“连续保持在一起”的方向。",
  example_en: "To contain is to hold something inside a boundary.",
  example_cn: "contain 是把某物保持在边界内部。",
  components: [{ part: "con-", en: "together", cn: "一起" }, { part: "tenere/tain", en: "to hold", cn: "握住、保持" }],
  core: "contain = hold inside。核心是“内含”。",
  ety: "tenere 是握住，con- 是一起。contain 的本质是边界和保持：不让内容散出去。",
  mem: "box contains books 是盒子里有书；contain costs 是控制成本；contain the disease 是遏制疾病扩散。",
  cmp: "contain 和 include：include 强调作为部分包括；contain 强调在边界内部装着或控制住。",
  read: "contain 可是“包含”，也可是“控制”。contain inflation/disease 时是把危险限制在边界内。",
  one_en: "Contain means to hold something within limits.",
  one_cn: "contain 表示把某物保持在限制边界内。",
  hook: "contain = con + tenere = hold together.",
});

patch("main", {
  core_en: "main = chief, principal, or strongest part",
  core_cn: "main 的核心是“最主要、最有力量的部分”。",
  etymology_en: "From Old English maegen, strength, power, force; later chief or principal.",
  etymology_cn: "main 来自古英语 maegen，表示力量、能力、强度。最有力量、最能支撑整体的部分，自然就是主要部分。",
  memory_cn: "记 main，就想一棵树的主干：最粗、最有力，其他枝条依附它。",
  extension_cn: "mainly 是主要地；mainstream 是主流；mainland 是大陆主体。",
  example_en: "The main part is the strongest or most important part.",
  example_cn: "main part 是最有力或最重要的部分。",
  components: [{ part: "maegen", en: "strength, power", cn: "力量、能力" }],
  core: "main = chief strength。核心是“主力”。",
  ety: "main 的力量古义解释主要义：主干、主线、主因都是支撑整体的力量点。",
  mem: "main idea 是主旨；main road 是主路；main reason 是主要原因。",
  cmp: "main 和 major：main 强调中心和主导；major 强调规模、程度或重要性大。",
  read: "main 常提示答案中心：main idea/question/reason 都是阅读重点。",
  one_en: "Main means the chief or strongest part of a whole.",
  one_cn: "main 表示整体中最主要、最有支撑力的部分。",
  hook: "main = strength-bearing trunk.",
});

patch("soon", {
  core_en: "soon = after a short time; earlier than long delay",
  core_cn: "soon 的核心是“过很短时间就发生”。",
  etymology_en: "From Old English sona, immediately, at once; later after a short time.",
  etymology_cn: "soon 来自 Old English sona，早期有 immediately/at once 马上、立刻的意思。现代 soon 稍弱一些，表示不久、很快。",
  memory_cn: "记 soon，就想等待时间很短，事情马上就到眼前。",
  extension_cn: "as soon as 是一……就；sooner 是更早；sooner or later 是迟早。",
  example_en: "Soon means the time gap before something happens is short.",
  example_cn: "soon 表示某事发生前的时间间隔很短。",
  components: [{ part: "sona", en: "immediately, at once", cn: "马上、立刻" }],
  core: "soon = short wait。核心是“不久”。",
  ety: "sona 的立刻感保存在 soon 里，只是现代语气可以从马上到不久。",
  mem: "See you soon 是很快见；soon after 是不久之后；as soon as possible 是尽快。",
  cmp: "soon 和 early：soon 以现在或某参照点后的短间隔为核心；early 是比通常时间早。",
  read: "soon 是时间推进词，常提示事件紧接发生。as soon as 处理时间条件。",
  one_en: "Soon means after only a short time.",
  one_cn: "soon 表示只过很短时间之后。",
  hook: "soon = short time away.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0054: war, story, rich, later, again, air, night, contain, main, soon");
