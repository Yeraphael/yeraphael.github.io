import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.includes("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");
const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) => section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);

function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    ...c,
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
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${encodeURIComponent(word)}`, `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`] },
  };
}

patch("digital", {
  core_en: "digital = expressed with digits; later, using electronic numerical signals",
  core_cn: "digital 的核心是“用 digit 表示”：digit 原是手指，后来是数字，所以 digital 是数字化、数码的。",
  etymology_en: "From Latin digitalis, of a finger, from digitus, finger or toe; digit later came to mean numeral.",
  etymology_cn: "digital 来自 digitus = 手指/脚趾。人类最早常用手指计数，所以 digit 从手指发展出“数字”义；digital 就是用数字编码和处理。",
  memory_cn: "记 digital，就想用手指数数：一根手指一个数，最后变成计算机里的 0 和 1。",
  extension_cn: "digit 是数字/手指；digitalize 是数字化；digital technology 是数字技术；analog 是连续模拟信号。",
  example_en: "Digital information is encoded as numbers rather than as a continuous physical signal.",
  example_cn: "digital 信息用数字编码，而不是连续的物理模拟信号。",
  components: [{ part: "digitus/digit", en: "finger; numeral", cn: "手指；数字" }, { part: "-al", en: "related to", cn: "与……有关" }],
  core: "digital = digit-based. 核心是“基于数字”。",
  ety: "digital 的词源画面很有趣：从手指到数字，再到计算机。因为计数从手指开始，digit 成了数字；现代电子技术用离散数字表示信息，于是 digital 成为数码时代关键词。",
  mem: "digital camera 是数码相机；digital economy 是数字经济；digital divide 是数字鸿沟。都围绕信息被数字化处理。",
  cmp: "digital 和 analog：digital 是离散数字编码；analog 是连续模拟变化。数字钟跳格，指针钟连续走。",
  read: "阅读里 digital 常涉及技术、经济、隐私、教育公平。看到 digital，要想到数据化、网络化和离散编码。",
  one_en: "Digital means based on digits, from finger-counting to electronic numerical code.",
  one_cn: "digital 表示基于数字，从手指数数发展到电子数字编码。",
  hook: "digital = digit = finger -> number.",
});

patch("suffer", {
  core_en: "suffer = to undergo, bear, or allow something painful or difficult",
  core_cn: "suffer 的核心是“在下面承受”：遭受痛苦，也可表示忍受、容许某事发生。",
  etymology_en: "From Latin sufferre, to bear, undergo, endure, from sub- under + ferre carry, bear.",
  etymology_cn: "suffer 来自 sub- = under，ferre = carry/bear。原始画面是人被压在某种重量下面，必须承受它。",
  memory_cn: "记 suffer，就想肩上压着一块石头：你不是主动选择快乐地做，而是在承受。",
  extension_cn: "suffering 是痛苦；insufferable 是难以忍受的；offer、transfer、refer 都含 ferre = carry 的历史线。",
  example_en: "To suffer is to bear pain, loss, pressure, or an unwanted condition.",
  example_cn: "suffer 是承受痛苦、损失、压力或不想要的处境。",
  components: [{ part: "sub-/suf-", en: "under", cn: "在下方" }, { part: "ferre/fer", en: "carry, bear", cn: "携带、承受" }],
  core: "suffer = bear from underneath. 核心是“承受”。",
  ety: "suffer 的 fer 是 carry/bear。人遭受疾病、损失、压迫时，就像在重物下方顶着。旧义还能表示 allow，因为“容忍某事存在”也是承受它。",
  mem: "suffer pain 是忍受疼痛；suffer losses 是遭受损失；suffer from disease 是患病。注意 suffer from 后常接长期问题来源。",
  cmp: "suffer 和 experience：experience 中性，经历好坏都可；suffer 通常负面，强调痛苦和承受。",
  read: "阅读里 suffer 常用于社会群体、经济损失、心理压力。看到它，要找承受者和压力来源。",
  one_en: "To suffer is to bear something painful or unwanted from underneath.",
  one_cn: "suffer 是在压力下承受痛苦或不想要的处境。",
  hook: "suffer = sub + ferre = bear under.",
});

patch("mental", {
  core_en: "mental = related to the mind, thinking, or inner psychological life",
  core_cn: "mental 的核心是“心智的”：思想、认知、情绪和心理状态都在这个范围内。",
  etymology_en: "From Late Latin mentalis, of the mind, from Latin mens, mind.",
  etymology_cn: "mental 来自 Latin mens = mind。它不是 brain 的生理脑本身，而是 mind 的思维、意识、情绪和心理层面。",
  memory_cn: "记 mental，就想头脑里的内部世界：想法、记忆、压力、情绪都在那里活动。",
  extension_cn: "mentality 是心态；mention 历史上与 mind/remember 有关；mental health 是心理健康。",
  example_en: "Mental describes what belongs to the mind rather than the body alone.",
  example_cn: "mental 描述属于心智的东西，而不只是身体层面。",
  components: [{ part: "mens/ment-", en: "mind", cn: "心智、头脑" }, { part: "-al", en: "related to", cn: "与……有关" }],
  core: "mental = mind-related. 核心是“心智/心理的”。",
  ety: "mental 的 ment 来自 mens。它可以指智力活动，如 mental calculation；也可指心理健康，如 mental illness。关键是内部心智，而不是外部身体动作。",
  mem: "mental health 是心理健康；mental effort 是脑力努力；mental image 是脑中图像。",
  cmp: "mental 和 physical：mental 指心智、心理、认知；physical 指身体、物质、体力。二者常被对比但现实中会相互影响。",
  read: "考研阅读里 mental 常与 health、stress、ability、representation 连用。要判断它是认知层面还是心理健康层面。",
  one_en: "Mental means belonging to the mind and its thoughts, emotions, or abilities.",
  one_cn: "mental 表示属于心智及其思想、情绪或能力。",
  hook: "mental = mens = mind.",
});

patch("positive", {
  core_en: "positive = placed as definite, real, affirmative, or constructive",
  core_cn: "positive 的核心是“被放定了的肯定状态”：确定的、正面的、积极的、阳性的。",
  etymology_en: "From Latin positivus, settled by agreement, from positus, placed, past participle of ponere, to put.",
  etymology_cn: "positive 来自 ponere/positus = put/place。先是“被放置、被设定”，再发展为确定的、肯定的；在价值判断中就是积极正面的。",
  memory_cn: "记 positive，就想把一个判断明确放在桌上：是的、成立、向好。",
  extension_cn: "position 是位置；compose、deposit、opposite 都和 ponere/place 有关；positive test 是阳性检测。",
  example_en: "Positive means firmly placed as yes, real, or beneficial in a context.",
  example_cn: "positive 表示在语境中被确定为肯定、真实或有益。",
  components: [{ part: "ponere/posit", en: "put, place", cn: "放置、设定" }, { part: "-ive", en: "having the quality", cn: "具有……性质" }],
  core: "positive = placed/affirmed. 核心是“肯定地设定”。",
  ety: "positive 的多义来自 place：一个命题被放定，就成了确定/肯定；态度朝建设性方向放置，就是积极；医学检测中结果被判定存在，就是 positive。",
  mem: "positive attitude 是积极态度；positive evidence 是确凿证据；test positive 是检测呈阳性。",
  cmp: "positive 和 optimistic：positive 更宽，可指肯定、阳性、明确、积极；optimistic 专指对未来抱乐观期待。",
  read: "阅读里 positive 不总是“积极”。positive result 可能是阳性结果，positive law 是实在法，positive evidence 是明确证据。",
  one_en: "Positive means placed as definite, affirmative, or constructively good.",
  one_cn: "positive 表示被确定为肯定、明确或建设性有益。",
  hook: "positive = posit = placed as yes.",
});

patch("outside", {
  core_en: "outside = the outer side or area beyond an inside boundary",
  core_cn: "outside 的核心是“在边界外面”：外侧、外部、局外。",
  etymology_en: "From out + side; side from Old English side, flank or edge.",
  etymology_cn: "outside 是 out + side。out 表示向外，side 表示一边、侧面；合起来就是边界外的那一侧。",
  memory_cn: "记 outside，就想房门为边界：门里是 inside，门外那一侧就是 outside。",
  extension_cn: "outsider 是局外人；outcome 是结果；outside chance 是小可能性，像站在正常范围外的机会。",
  example_en: "Outside means on or to the outer side of a boundary.",
  example_cn: "outside 表示在边界的外侧或向外侧。",
  components: [{ part: "out", en: "outward, beyond", cn: "向外、在外" }, { part: "side", en: "edge, flank", cn: "侧面、边" }],
  core: "outside = out side. 核心是“外侧”。",
  ety: "outside 构词透明，重点是 boundary。没有边界就没有 outside：房间、组织、系统、规则都能制造内外之分。",
  mem: "outside the house 是房子外面；outside help 是外部帮助；outside the law 是法律之外。",
  cmp: "outside 和 external：outside 日常，可作名词、形容词、副词、介词；external 更正式，强调外部来源或外在因素。",
  read: "阅读里 outside 常用来划定分析范围：outside factors、outside the system、outside influence。",
  one_en: "Outside is the side beyond the boundary of an inside.",
  one_cn: "outside 是内部边界之外的那一侧。",
  hook: "outside = out + side.",
});

patch("party", {
  core_en: "party = a part of people joined for pleasure, politics, or legal interest",
  core_cn: "party 的核心是“分出来的一部分人”：可以是聚会人群、政党、当事一方。",
  etymology_en: "From Old French partie, part, side, group, from Latin partire, to divide, from pars, part.",
  etymology_cn: "party 来自 pars/part = part。原义是一部分、一方。聚会是一群人聚在一起；政党是社会中的一派；合同 party 是某一方。",
  memory_cn: "记 party，不只想派对，要想“从整体中分出来的一帮人/一方”。",
  extension_cn: "part 是部分；partner 是伙伴；participate 是参与成为一部分；partial 是部分的/偏袒的。",
  example_en: "A party is a group or side that forms one part of a larger whole.",
  example_cn: "party 是更大整体中的一群人或一方。",
  components: [{ part: "pars/part-", en: "part, share, side", cn: "部分、份额、一方" }],
  core: "party = a part/side/group. 核心是“一方/一派/一群”。",
  ety: "party 的多义都从 part 来：聚会是参加的一群人；政党是政治中的一派；法律合同里的 party 是其中一方。",
  mem: "birthday party 是生日聚会；political party 是政党；both parties agreed 是双方同意。别被“派对”限制住。",
  cmp: "party 和 group：group 泛指群体；party 常带参与某活动、政治立场或法律关系的一方。",
  read: "考研阅读里 party 可能是政党或当事方，不一定是聚会。看搭配 political、ruling、third、contracting。",
  one_en: "A party is one part or side of people joined in an event, politics, or agreement.",
  one_cn: "party 是在活动、政治或协议中形成的一部分人或一方。",
  hook: "party = part/side.",
});

patch("dream", {
  core_en: "dream = images or hopes formed in sleep or imagination",
  core_cn: "dream 的核心是“睡眠或想象中的画面/愿望”：梦，也可以是理想。",
  etymology_en: "From Old English dream, originally joy, music, mirth; the sleep-vision sense became dominant later, influenced by related Germanic forms.",
  etymology_cn: "dream 的历史有些特别：古英语 dream 早期有欢乐、音乐的意思，后来睡眠中景象的意思成为主流。现代又从梦境引申为理想愿望。",
  memory_cn: "记 dream，就想夜里脑中出现画面，白天心里出现未来想要的画面。",
  extension_cn: "dreamer 是梦想者；dreamlike 是梦一般的；daydream 是白日梦。",
  example_en: "A dream is an inner image in sleep or a desired future in imagination.",
  example_cn: "dream 是睡眠中的内在画面，或想象中的未来愿望。",
  components: [{ part: "dream", en: "sleep vision; historically joy/music in Old English", cn: "梦境；古英语中曾有欢乐/音乐义" }],
  core: "dream = inner vision. 核心是“内在画面”。",
  ety: "dream 不适合编硬词根。稳定记法是 inner vision：睡觉时不受现实控制的画面，醒着时指向未来的理想画面。",
  mem: "have a dream 是做梦/有梦想；dream of success 是梦想成功；American Dream 是美国梦，指通过努力获得更好生活的社会理想。",
  cmp: "dream 和 goal：dream 更有想象和愿望色彩；goal 更具体、可计划、可衡量。",
  read: "阅读里 dream 常有个人理想、社会承诺或幻象意味。American Dream 要结合美国阶层流动和机会叙事理解。",
  one_en: "A dream is an inner vision, either in sleep or in hope.",
  one_cn: "dream 是内心画面，可以在睡眠中，也可以在希望中。",
  hook: "dream = inner vision of sleep or hope.",
});

patch("increasingly", {
  core_en: "increasingly = more and more over time",
  core_cn: "increasingly 的核心是“越来越”：程度、数量或频率随时间上升。",
  etymology_en: "From increasing + -ly; increase from Latin increscere, to grow upon, from in- in/on + crescere grow.",
  etymology_cn: "increase 来自 crescere = grow。increasingly 是副词，表示增长这个趋势不断推进：越来越多、越来越强、越来越明显。",
  memory_cn: "记 increasingly，就想折线图一路向上，不是一次增加，而是趋势性上升。",
  extension_cn: "increase 是增加；crescent 是新月，原义有增长；decrease 是减少。",
  example_en: "Increasingly means by a growing degree as time passes.",
  example_cn: "increasingly 表示随着时间程度不断增长。",
  components: [{ part: "in-", en: "in, on", cn: "进入、在……上" }, { part: "crescere/crease", en: "grow", cn: "增长" }, { part: "-ly", en: "adverb marker", cn: "副词后缀" }],
  core: "increasingly = more and more. 核心是“日益”。",
  ety: "increasingly 的中心是 crescere/grow。它不是简单 more，而是描述趋势：随着时间推移，某性质逐步增强。",
  mem: "increasingly important 是越来越重要；increasingly difficult 是越来越困难；increasingly common 是日益常见。",
  cmp: "increasingly 和 increasingly more 不宜重复；increasingly 本身已经含 more and more。gradually 强调慢慢，increasingly 强调程度上升。",
  read: "考研阅读里 increasingly 常提示时代趋势，后面通常接形容词。它会把局部现象推成变化方向。",
  one_en: "Increasingly means growing more so as time goes on.",
  one_cn: "increasingly 表示随着时间发展越来越如此。",
  hook: "increasingly = increase + ly = more and more.",
});

patch("trade", {
  core_en: "trade = exchange of goods, services, or skills; also a skilled occupation",
  core_cn: "trade 的核心是“往来交换”：商品服务交换，也可指长期从事的一门手艺或行业。",
  etymology_en: "From Middle English trade, path, track, course of conduct, related to tread; later business carried on in a regular course.",
  etymology_cn: "trade 早期有路、轨迹、惯常路径的意思，和 tread 踩踏/走路有关。长期沿一条商业路径往来，就成了买卖和行业。",
  memory_cn: "记 trade，就想商队沿固定路线来回走，带来货物，带走钱或别的货物。",
  extension_cn: "trader 是商人；trade-off 是权衡交换；trade union 是工会；tread 是踩踏、行走。",
  example_en: "Trade is regular exchange carried along routes or within an occupation.",
  example_cn: "trade 是沿路线或行业进行的常规交换。",
  components: [{ part: "trade/tread line", en: "track, course, regular path", cn: "轨迹、路径、惯常路线" }],
  core: "trade = regular exchange path. 核心是“交换往来”。",
  ety: "trade 的词源能把“贸易”和“手艺行业”连起来：人沿着固定路径反复做某事，形成商业往来；一个人长期走某门手艺的路，也就是 his trade。",
  mem: "international trade 是国际贸易；trade goods 是交易商品；learn a trade 是学一门手艺。",
  cmp: "trade 和 commerce：trade 更具体，可指买卖、行业或交换；commerce 更正式宏观，强调商业活动体系。",
  read: "阅读里 trade 常连接全球化、关税、劳动、环境。trade-off 则不是贸易，而是为得到一物而放弃另一物的权衡。",
  one_en: "Trade is regular exchange, historically imagined as movement along a path.",
  one_cn: "trade 是常规交换，历史画面像沿固定路径来回往来。",
  hook: "trade = trodden path -> exchange route.",
});

patch("contribute", {
  core_en: "contribute = to give together with others toward a shared result",
  core_cn: "contribute 的核心是“一起拿出来”：把力量、钱、想法或原因贡献到共同结果里。",
  etymology_en: "From Latin contribuere, to bring together, add, from con- together + tribuere assign, allot, give.",
  etymology_cn: "contribute 来自 con- = together，tribuere = give/assign。原始画面是大家把份额交到一起，形成共同成果。",
  memory_cn: "记 contribute，就想每个人往公共篮子里放一份：钱、时间、想法、原因都可以。",
  extension_cn: "contribution 是贡献；tribute 是贡品/致敬；distribute 是分发；attribute 是归因。",
  example_en: "To contribute is to give a share toward a common cause or result.",
  example_cn: "contribute 是为共同事业或结果给出自己的一份。",
  components: [{ part: "con-", en: "together", cn: "共同、一起" }, { part: "tribuere/tribute", en: "give, assign, allot", cn: "给予、分配、份额" }],
  core: "contribute = give together. 核心是“贡献一份”。",
  ety: "contribute 的 tribute 是 give/share。它既可指积极贡献，也可指某因素促成结果：Smoking contributes to disease，表示它把一份原因加入结果链。",
  mem: "contribute money 是捐钱；contribute to success 是促成成功；contribute an article 是投稿。",
  cmp: "contribute 和 donate：donate 更偏捐赠钱物；contribute 更宽，可贡献思想、劳动、文章，也可表示原因促成。",
  read: "阅读里 contribute to 很常见，通常表示“促成/导致”。要分清正面贡献和负面原因贡献。",
  one_en: "To contribute is to give a share that helps make a shared result.",
  one_cn: "contribute 是给出一份，帮助形成共同结果。",
  hook: "contribute = con + tribute = give together.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
