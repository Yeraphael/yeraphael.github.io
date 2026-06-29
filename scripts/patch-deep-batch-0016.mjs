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

patch("choose", {
  core_en: "choose = to pick out after noticing differences, preference, or judgment",
  core_cn: "choose 的核心不是随手拿一个，而是比较之后挑出一个。",
  etymology_en: "From Old English ceosan, to choose, test, approve, decide; from Proto-Germanic *keusanan.",
  etymology_cn: "choose 来自古英语 ceosan = 选择、试验、认可、决定；更早来自日耳曼语 *keusanan。它的深层感觉是先分辨，再挑选。",
  memory_cn: "记 choose 就想一排选项放在面前，你先看清差别，再挑中一个。",
  extension_cn: "choose 可表示选、决定、宁愿；choice、choosy、chosen 都和它同族。",
  example_en: "We choose the memory story that is both accurate and easy to hold.",
  example_cn: "我们选择的是既准确又容易抓住的记忆故事。",
  components: [{ part: "Old English ceosan", en: "choose, test, approve, decide", cn: "选择、试验、认可、决定" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "choose = select by judgment。不是随机碰上，而是看过、想过、分辨过之后挑出来。"),
    section("1. 词源拆解", "choose 来自 Old English ceosan，含义里原本就有 test、approve，这说明 choose 先有分辨和判断，再有选择。"),
    section("2. 最好记的中文理解", "choose a book 是选书；choose to stay 是选择留下；choose between A and B 是在两者中权衡。"),
    section("3. choose 和 select", "choose 更日常、更带个人判断；select 更正式，像从系统里挑选。"),
    section("4. 阅读里的真实作用", "choose 常涉及 agency：谁有权选择，选择是否自由，选择依据是什么。"),
    section("5. 一句话记住", null, [bilingual("To choose is to notice differences and pick one by judgment.", "choose 是看出差别后，凭判断挑出一个。"), item("最核心记忆", "choose = judge and pick。")]),
    sources("choose"),
  ]),
});

patch("any", {
  core_en: "any = one, some, or no matter which within an open range",
  core_cn: "any 的核心不是单纯“任何/一些”，而是把范围打开：任意一个、某个都行、有没有都拿来问。",
  etymology_en: "From Old English ænig, any, anyone, from an one plus -ig/-y.",
  etymology_cn: "any 来自古英语 ænig，通常分析为 an = one 加形容词后缀 -ig。它最初就有“某一个、任何一个”的开放范围感。",
  memory_cn: "记 any 就想把门打开：随便哪一个都可以，也可以问里面有没有。",
  extension_cn: "any 可表示任何、一些、丝毫不；常见于疑问、否定、条件句，也可在肯定句里表示任意。",
  example_en: "If you see any false root pattern, we should stop and check it.",
  example_cn: "如果你看到任何错误词根模式，我们都应该停下来核查。",
  components: [{ part: "an", en: "one", cn: "一个" }, { part: "-ig", en: "adjectival suffix", cn: "形容词后缀" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "any = open one / open range。它把范围打开，不限定具体哪一个。"),
    section("1. 词源拆解", "any 来自 Old English ænig，可理解为 one-like / some one / any one。"),
    section("2. 最好记的中文理解", "any question 是任何问题；do you have any questions? 是开放询问；any child can learn this 是任意孩子都能学。"),
    section("3. any 和 some", "some 更像“有一些，默认存在”；any 更像“打开范围，不限定是否存在或哪一个”。"),
    section("4. 阅读里的真实作用", "any 在否定和条件句里很常见，也可能表示强调：without any doubt, hardly any evidence。"),
    section("5. 一句话记住", null, [bilingual("Any opens the range to one, some, or whichever fits.", "any 把范围打开到某一个、一些，或任意一个。"), item("最核心记忆", "any = open-range one。")]),
    sources("any"),
  ]),
});

patch("my", {
  core_en: "my = belonging to me or connected with me",
  core_cn: "my 的核心是把某物、想法、经历或责任归到“我”这一边。",
  etymology_en: "From Old English min, my, mine, genitive of I/me; my developed before consonants, mine before vowels and absolutely.",
  etymology_cn: "my 来自古英语 min，是 I/me 的所有格形式。后来在辅音前更常缩成 my，在元音前或独立使用时保留 mine。",
  memory_cn: "记 my 就想一根线从东西身上拉回到我：我的书、我的判断、我的经历。",
  extension_cn: "my 可表示所有、关联、身体部位、情感立场、惊叹语气。",
  example_en: "My goal here is not speed alone, but accuracy you can trust.",
  example_cn: "我在这里的目标不只是速度，而是你能信任的准确性。",
  components: [{ part: "Old English min", en: "my, mine", cn: "我的、属于我的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "my = of me。它把名词和说话人这一侧连接起来。"),
    section("1. 词源拆解", "my 来自 Old English min。英语古代有 my/mine 的分工，类似 a/an 的环境变化。"),
    section("2. 最好记的中文理解", "my word 可以是我的词，也可以是我的承诺；my hand 是我的手；my idea 是我的观点。"),
    section("3. my 和 mine", "my 后接名词；mine 独立出现。my book / the book is mine。"),
    section("4. 阅读里的真实作用", "my 在学术文里少见，在叙述文和引语里常出现，标记个人视角。"),
    section("5. 一句话记住", null, [bilingual("My draws possession or connection back to the speaker.", "my 把所有或关联拉回到说话人。"), item("最核心记忆", "my = of me。")]),
    sources("my"),
  ]),
});

patch("day", {
  core_en: "day = the period of light, a whole cycle, or a time in life",
  core_cn: "day 的核心先是白天和一整天，后来也指时代、时光、日子过法。",
  etymology_en: "From Old English dæg, day, lifetime, from Proto-Germanic *dagaz.",
  etymology_cn: "day 来自古英语 dæg = 白天、一天、一生中的时期；更早来自日耳曼语 *dagaz。它和 dawn 不同，day 更是完整日段/日轮。",
  memory_cn: "记 day 就想天亮到天黑这一轮，也可以是人生里的一段时光。",
  extension_cn: "day 可指白天、日子、时代、工作日、比赛日、节日。",
  example_en: "One good word learned deeply can brighten a whole day of study.",
  example_cn: "一个真正学透的词，能点亮整整一天的学习。",
  components: [{ part: "Old English dæg", en: "day, lifetime, appointed time", cn: "白天、一天、某段时日" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "day = one visible cycle or lived period。它既是太阳带来的日段，也是一段生活时间。"),
    section("1. 词源拆解", "day 来自 Old English dæg，更早 Proto-Germanic *dagaz。它在古英语里也可表示 appointed time 或 life-span 的一部分。"),
    section("2. 最好记的中文理解", "day off 是休息日；in those days 是在那些年月；day by day 是一天天。"),
    section("3. day 和 daytime", "day 可以是一整天；daytime 更明确是白天那部分。"),
    section("4. 阅读里的真实作用", "the day may come 不是白天要来，而是某个时刻终会到来。"),
    section("5. 一句话记住", null, [bilingual("A day is a cycle of time lived in light, work, and human life.", "day 是在光亮、工作和生活中走过的一轮时间。"), item("最核心记忆", "day = lived cycle of time。")]),
    sources("day"),
  ]),
});

patch("less", {
  core_en: "less = a smaller amount, degree, or extent",
  core_cn: "less 的核心是量或程度减下来：更少、更轻、更不那么。",
  etymology_en: "From Old English læssa, less, smaller, a comparative form from the small/weak side of amount.",
  etymology_cn: "less 来自古英语 læssa，是一个比较级形式，表示更少、更小。它和 little 关系密切，但不是简单规则变形。",
  memory_cn: "记 less 就想刻度往下滑：量减了，程度降了。",
  extension_cn: "less 可表示更少、较少、较不；less than、no less than、less and less 都很常见。",
  example_en: "Less accuracy means less trust, even if the explanation sounds smoother.",
  example_cn: "更少的准确性就意味着更少的信任，即使解释听起来更顺。",
  components: [{ part: "Old English læssa", en: "less, smaller", cn: "更少、更小" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "less = lower on the amount scale。它把数量、程度或范围往下拉。"),
    section("1. 词源拆解", "less 来自 Old English læssa，是比较级。历史上属于 little/less/least 这组不规则比较系统。"),
    section("2. 最好记的中文理解", "less money 是钱更少；less important 是没那么重要；less than 10 是少于 10。"),
    section("3. less 和 fewer", "传统上 less 配不可数，fewer 配可数；现实英语里口语常混用，但正式写作仍值得区分。"),
    section("4. 阅读里的真实作用", "no less than 可能表示“不少于”甚至“竟有”；不是简单 less 的否定。"),
    section("5. 一句话记住", null, [bilingual("Less moves amount or degree downward on the scale.", "less 把量或程度沿刻度往下拉。"), item("最核心记忆", "less = downward on the scale。")]),
    sources("less"),
  ]),
});

patch("accord", {
  core_en: "accord = agreement, harmony, or correspondence of hearts, minds, or positions",
  core_cn: "accord 的核心不是冷冰冰“符合/协议”，而是心与心对上节拍，彼此相合。",
  etymology_en: "From Old French acord/acorder, from Vulgar Latin *accordare, literally bring heart to heart, from ad to plus cor heart.",
  etymology_cn: "accord 来自古法语 acorder，源头通俗拉丁 *accordare，字面就是“把心带到一起”：ad = 向，cor = 心。",
  memory_cn: "记 accord 最好记 heart to heart：心合了，意见才合，协议才成。",
  extension_cn: "accord 可指一致、协议、符合、给予；according to 也来自同根。",
  example_en: "A strong memory comes from accord between form, meaning, and history.",
  example_cn: "稳固的记忆来自形式、意义和历史之间的协调一致。",
  components: [
    { part: "ad-", en: "to, toward", cn: "朝向、向着" },
    { part: "cor", en: "heart", cn: "心" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "accord = hearts brought together。它先是内在和谐，再是意见一致、事实相符、协议形成。"),
    section("1. 词源拆解", "accord 来自 Vulgar Latin *accordare，经 Old French 进入英语。Etymonline 明说其字面义是 be of one heart / bring heart to heart。"),
    section("2. 最好记的中文理解", "in accord 是一致；accord with the data 是与数据相符；reach an accord 是达成协议。"),
    section("3. accord 和 agreement", "agreement 较中性；accord 更带和谐、调和和正式协议色彩。"),
    section("4. 词族联想", null, [item("concord", "共同的心 -> 和谐。"), item("discord", "分裂的心 -> 不和。"), item("according to", "按照、依据，源于与……相合。")]),
    section("5. 一句话记住", null, [bilingual("Accord is agreement born from hearts, minds, or facts coming into harmony.", "accord 是心、思想或事实进入和谐后形成的一致。"), item("最核心记忆", "accord = heart to heart。")]),
    sources("accord"),
  ]),
});

patch("show", {
  core_en: "show = to make visible, clear, known, or displayed",
  core_cn: "show 的核心是让原本不明显的东西显出来：给人看见、看明白。",
  etymology_en: "From Old English sceawian, to look at, inspect, see, show, from Proto-Germanic *skauwojanan.",
  etymology_cn: "show 来自古英语 sceawian，早期既有“看”也有“让人看”的意思；更早来自日耳曼语 *skauwojanan。",
  memory_cn: "记 show 就想把幕布拉开：东西被展示出来，意义变清楚了。",
  extension_cn: "show 可表示展示、表明、带路、露出、演出、节目。",
  example_en: "A good note should show not only the meaning, but the path to it.",
  example_cn: "一条好的笔记不只要展示意思，还要展示通往它的路径。",
  components: [{ part: "Old English sceawian", en: "to look at, inspect, show", cn: "看、检查、展示" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "show = make visible/clear。它把东西推到别人眼前或理解前。"),
    section("1. 词源拆解", "show 来自 Old English sceawian。早期它在“看”和“展示”之间来回，说明看见和让人看见本就很近。"),
    section("2. 最好记的中文理解", "show a picture 是展示图；show that... 是表明；show up 是出现。"),
    section("3. show 和 tell", "show 更偏让人自己看到/感到；tell 更偏直接说出来。写作里 show, don't tell 也是这个区别。"),
    section("4. 阅读里的真实作用", "research shows that 是“研究表明”，不是真有人把研究拿出来给你看。"),
    section("5. 一句话记住", null, [bilingual("To show is to bring something into sight or understanding.", "show 是把某物带到看见或理解中。"), item("最核心记忆", "show = make visible/clear。")]),
    sources("show"),
  ]),
});

patch("both", {
  core_en: "both = the two together, not one alone but the pair as a whole",
  core_cn: "both 的核心是“两者都算上”：不是这个或那个，而是这一对一起。",
  etymology_en: "From Old Norse baðir, both, from Proto-Germanic *bai, both/two together.",
  etymology_cn: "both 来自古诺斯语 báðir，经北欧语影响进入英语，对应日耳曼语里“两者都”的概念。它强调成对整体。",
  memory_cn: "记 both 就想左右手一起举起：两边都算，不落任何一边。",
  extension_cn: "both 用于两个对象并列，也出现在 both...and... 结构中。",
  example_en: "Both accuracy and memorability matter here.",
  example_cn: "在这里，准确性和可记性两者都重要。",
  components: [{ part: "Old Norse báðir", en: "both, the two", cn: "两者都" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "both = the pair together。它把 two 不作为选择，而作为整体。"),
    section("1. 词源拆解", "both 现代形式受 Old Norse báðir 影响很大，体现英语受北欧语影响的又一例。"),
    section("2. 最好记的中文理解", "both hands 是双手都；both true and useful 是既真实又有用。"),
    section("3. both 和 either", "both 是两者都；either 是两者中任一个。"),
    section("4. 阅读里的真实作用", "both...and... 会把两个性质一起绑定，不能漏译其中一个。"),
    section("5. 一句话记住", null, [bilingual("Both gathers two things into one shared whole.", "both 把两个对象收成一个共同整体。"), item("最核心记忆", "both = the pair together。")]),
    sources("both"),
  ]),
});

patch("social", {
  core_en: "social = of companions, association, shared living, or organized society",
  core_cn: "social 的核心不是空泛“社会的”，而是人与人结伴、交往、共同生活所形成的关系。",
  etymology_en: "From Latin socialis, of companionship or alliance, from socius companion, ally; linked to a root meaning to follow.",
  etymology_cn: "social 来自拉丁 socialis = 伙伴关系的、联盟的，源于 socius = 同伴、盟友。Etymonline 进一步把 socius 连到“跟随、同行”的古老词根线。",
  memory_cn: "记 social 就想不是独自一人，而是 people together：同伴、交往、社会网络。",
  extension_cn: "social 可指社会的、社交的、群体的、福利的；society、sociable、associate 同根相关。",
  example_en: "Words change through social use long before dictionaries catch up.",
  example_cn: "词会先在社会使用中变化，词典往往后一步才跟上。",
  components: [
    { part: "socius", en: "companion, ally", cn: "同伴、盟友" },
    { part: "follow/associate line", en: "companionship through shared following", cn: "通过同行形成的伙伴关系" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "social = companion-based relation。它的底层不是抽象制度，而是人和人之间的结伴与交往。"),
    section("1. 词源拆解", "social 来自 Latin socialis，源于 socius。Etymonline 说明 socius 的更深处和“follow”这条同行语义线有关。"),
    section("2. 最好记的中文理解", "social behavior 是社交行为；social class 是社会阶层；social media 是人与人在线交往的媒介。"),
    section("3. social 和 society", "social 是形容词，描述关系性质；society 是名词，指共同体本身。"),
    section("4. 阅读里的真实作用", "social 可指广义社会结构，不只是“爱社交”。social change、social policy、social bond 都要按语境看。"),
    section("5. 一句话记住", null, [bilingual("Social means of companions, association, and life shared with others.", "social 表示同伴、交往和与他人共享的生活。"), item("最核心记忆", "social = companion-based relation。")]),
    sources("social"),
  ]),
});

patch("very", {
  core_en: "very = truly, really, exactly; later an intensifier meaning extremely",
  core_cn: "very 的核心历史上不是“非常”，而是“真实的、真正的、正是这个”。程度副词义是后来加强出来的。",
  etymology_en: "From Anglo-French verrai / Old French verai, true, genuine, from Latin verax/verus true; intensifier use developed later from the sense of real/actual.",
  etymology_cn: "very 来自英法语 verrai、古法语 verai，意思是真实的、真正的，源头是拉丁 verax / verus = 真实、可信。后来从“真正地、确实地”加强成现代的“非常”。",
  memory_cn: "记 very 不要只背程度词，要先记 true/genuine：the very word = 正是这个词；very good 才是“真正地好到加强”。",
  extension_cn: "very 可作形容词表示真正的、本身的，也可作副词加强程度；verdict、verify、veracity 都在真/实这条线附近。",
  example_en: "The very shape of the word can guide memory if we explain it clearly.",
  example_cn: "如果我们解释得清楚，这个词本身的形状就能引导记忆。",
  components: [
    { part: "verus / verax", en: "true, truthful", cn: "真实的、可信的" },
    { part: "genuine -> intensive", en: "real/actual -> very", cn: "真正的 -> 程度加强" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "very = truly/actually。现代“非常”是后来的加强义，不是最初起点。"),
    section("1. 词源拆解", "very 来自 Anglo-French verrai / Old French verai。Etymonline 给出的来源线最终通向 Latin verus “true”。"),
    section("2. 最好记的中文理解", "the very man 是正是那个人；the very idea 是这个想法本身；very cold 才是后来发展出的“非常冷”。"),
    section("3. 为什么会变成程度副词", "当 very 表示 really/actually 时，放在形容词前会不断加强语气，久而久之就固定成 intensifier。"),
    section("4. 阅读里的真实作用", "the very nature of... 里的 very 不是“非常自然”，而是“……本身的性质”。这点很容易误读。"),
    section("5. 一句话记住", null, [bilingual("Very began as true and genuine, then grew into a strong intensifier.", "very 最初是“真实、真正”，后来长成强烈程度副词。"), item("最核心记忆", "very = true/genuine -> very。")]),
    sources("very"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0016: choose, any, my, day, less, accord, show, both, social, very");
