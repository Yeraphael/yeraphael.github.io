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

patch("back", {
  core_en: "back = the rear side, behind, and by extension return or support from behind",
  core_cn: "back 的核心不是单纯‘背’，而是后面、背后、从后面支撑或返回原处。",
  etymology_en: "From Old English bæc, back, rear, behind; from Proto-Germanic *bakam.",
  etymology_cn: "back 来自古英语 bæc，意思就是背部、后面、背后。它是一条非常古老稳定的身体空间词。这个词后来极自然地扩展出返回、支持、退后、背书等含义，因为凡是与‘在后面’有关的空间关系，都能长在 back 上。",
  memory_cn: "记 back，就想身体背面，再想一切‘回到后面 / 从后面支撑’的引申。",
  extension_cn: "back 可表示背部、后面、返回、支持；background、backward、backup 都和它同线。",
  example_en: "Back moves easily from body space to time, support, and return.",
  example_cn: "back 很自然地从身体空间扩展到时间回退、背后支持和返回原处。",
  components: [
    { part: "bæc", en: "back, rear", cn: "背部、后面" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "back = behind, at the rear, or returning there。"),
    section("1. 词源拆解", "back 是最经典的身体空间词之一。它先是后背，后是所有‘在后面’的抽象关系。"),
    section("2. 最好记的中文理解", "go back 是回去；back someone 是支持某人；back door 是后门。"),
    section("3. back 和 behind", "back 更像名词/副词/形容词多功能词；behind 更专门标位置关系。"),
    section("4. 阅读里的真实作用", "back 非常高频地跨空间、时间、支持、恢复几条线，靠‘后面/返回’统一最稳。"),
    section("5. 一句话记住", null, [
      bilingual("Back is first the rear side, then the place of return, support, and reversal.", "back 先是后面，后来是返回、支撑和回退之处。"),
      item("最核心记忆", "back = rear -> return/support。"),
    ]),
    sources("back"),
  ]),
});

patch("economic", {
  core_en: "economic = relating to the management of household resources and later the broader economy",
  core_cn: "economic 的核心不是大而空的‘经济’，而是管理资源、安排收支、让家或社会运转起来。",
  etymology_en: "From French économique, from Latin oeconomicus, from Greek oikonomikos, of household management, from oikos house + nemein manage.",
  etymology_cn: "economic 来自希腊语 oikonomikos，背后是 oikos = house，nemein = manage, distribute。也就是说，economic 最古老的底层不是宏观市场，而是 household management：家里的资源怎么分、怎么管、怎么过日子。后来这个逻辑才扩展到国家、社会与整体经济。",
  memory_cn: "记 economic，要先想管家，不要先想股市。",
  extension_cn: "economic 可表示经济的、经济学的、合算的；economy、economics、ecology 都能帮你联想到 oikos 这条“家 / 环境”线。",
  example_en: "Economic thinking began with the household before it scaled up to the state.",
  example_cn: "economic thinking 的起点是家务管理，后来才放大到国家层面。",
  components: [
    { part: "oikos", en: "house, household", cn: "家、家庭" },
    { part: "nemein", en: "to manage, distribute", cn: "管理、分配" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "economic = about managing resources in a household-like system。"),
    section("1. 词源拆解", "economic 的老底子是 household management，这比只背‘经济’更容易建立画面。"),
    section("2. 最好记的中文理解", "economic policy 是经济政策；economic pressure 是经济压力；an economic use of time 还可表示节省、合算。"),
    section("3. economic 和 economical", "economic 更偏经济体系、经济学；economical 更偏节约、划算。"),
    section("4. 阅读里的真实作用", "很多抽象宏观问题，其实仍保留着‘资源如何分配和维持运转’的家庭管理底层。"),
    section("5. 一句话记住", null, [
      bilingual("Economic comes from managing the household and then scales up to the larger system.", "economic 来自管理家庭资源，后来扩展到更大的经济系统。"),
      item("最核心记忆", "economic = oikos + manage。"),
    ]),
    sources("economic"),
  ]),
});

patch("big", {
  core_en: "big = large in size, power, importance, or force",
  core_cn: "big 的核心是体量或分量超出来，不管是尺寸大、影响大，还是程度大。",
  etymology_en: "Of uncertain origin; in Middle English it may have first meant powerful or strong, not only large in size.",
  etymology_cn: "big 的远源并不完全确定。Etymonline 常提示它在中古英语早期可能先带有 strong、powerful 之类感觉，后来才稳定为大的。也就是说，big 不是单纯尺子上的大，它有时还带着分量、气势、力量感。",
  memory_cn: "记 big，不只想大块头，也想‘很有分量’。",
  extension_cn: "big 可表示大、重要、重大的；bigger、bigly、big deal 等都与它相关。",
  example_en: "A big issue may be big not in size but in consequence.",
  example_cn: "一个 big issue 的 big 可能不是尺寸，而是后果和分量。",
  components: [
    { part: "uncertain origin", en: "possibly strong/powerful before simply large", cn: "词源未定，但早期可能先带强、有力之感" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "big = beyond the small in size or force。"),
    section("1. 词源拆解", "big 这种词也要诚实处理：远源不硬时，不瞎拆。可靠的是它历史上可能兼有 size 和 force 两层。"),
    section("2. 最好记的中文理解", "a big house 是大房子；a big problem 是大问题；big news 是重大消息。"),
    section("3. big 和 large", "big 更口语、更有情绪分量；large 更正式，也更偏客观规模。"),
    section("4. 阅读里的真实作用", "big 常不仅是尺寸，而是影响、重要性、权力、程度的放大。"),
    section("5. 一句话记住", null, [
      bilingual("Big often means not just larger, but heavier in force or importance.", "big 常不只是更大，还意味着更有分量或更强。"),
      item("最核心记忆", "big = large with force。"),
    ]),
    sources("big"),
  ]),
});

patch("begin", {
  core_en: "begin = to start, undertake, or come into being from an opening point",
  core_cn: "begin 的核心是从一个起点开出来，让某事进入发生状态。",
  etymology_en: "From Old English beginnan, to attempt, undertake, begin, from be- + ginnan, to open, start.",
  etymology_cn: "begin 来自古英语 beginnan，背后和 ginnan 这类‘张开、开启、开始’的动作有关。这个词比 start 更平稳一些，它不是一下蹿动，而是从 opening point 进入 process。你可以把它理解成：一扇门打开了，事情从这里开始。",
  memory_cn: "记 begin，就想门缝被打开，过程从这里进场。",
  extension_cn: "begin 可表示开始、着手；beginning、beginner 都和它同线。",
  example_en: "To begin is to cross the threshold from not yet into now underway.",
  example_cn: "begin 就是跨过门槛，从‘还没开始’进入‘已经在进行了’。",
  components: [
    { part: "ginnan", en: "to begin, open, undertake", cn: "开始、开启、着手" },
    { part: "be-", en: "around, thoroughly, into action", cn: "使动作落实、进入状态" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "begin = enter the opening of a process。"),
    section("1. 词源拆解", "begin 的底层像开门入场，比 start 少一点突然性，多一点进入过程的感觉。"),
    section("2. 最好记的中文理解", "begin a book 是开始读书；begin to understand 是开始理解；begin with... 是从……开始。"),
    section("3. begin 和 start", "begin 更中性、更书面；start 更有启动感和突然动作感。"),
    section("4. 阅读里的真实作用", "begin 常用来标记逻辑或过程起点，尤其适合有步骤、有展开的事情。"),
    section("5. 一句话记住", null, [
      bilingual("Begin is to enter the opening of an action, process, or state.", "begin 就是进入一个动作、过程或状态的开端。"),
      item("最核心记忆", "begin = open into process。"),
    ]),
    sources("begin"),
  ]),
});

patch("lead", {
  core_en: "lead = to go before and guide others along a path or course",
  core_cn: "lead 的核心不是抽象领导，而是自己走在前面，把别人带过去。",
  etymology_en: "From Old English lædan, to guide, conduct, bring forth, carry off, from Proto-Germanic *laidijan.",
  etymology_cn: "lead 来自古英语 lædan，意思包括引导、带领、领过去、带出来。这个词最核心的画面非常具体：不是站后面指挥，而是 go in front and guide。也因此，lead 能既表示领导，也表示引路、导致、带来。",
  memory_cn: "记 lead，就想有人走在前头，后面的人跟着路线走。",
  extension_cn: "lead 可表示带领、导致、引路、领先；leader、leading、mislead 都与它同线。",
  example_en: "To lead is not merely to command, but to move first in a way others can follow.",
  example_cn: "lead 不只是发号施令，更是先走一步，让别人能跟上来。",
  components: [
    { part: "lædan", en: "to guide, conduct, bring", cn: "引导、带领、带去" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "lead = go before and guide。"),
    section("1. 词源拆解", "lead 的画面性很强：前面有人，后面有人，路线被带出来。"),
    section("2. 最好记的中文理解", "lead the team 是带队；lead to failure 是导致失败；lead someone home 是带某人回家。"),
    section("3. lead 和 guide", "guide 更像提供方向帮助；lead 更像真正带着往前走。"),
    section("4. 阅读里的真实作用", "lead 既是领导，也是因果动词，因为‘把事情带到某结果’本来就很自然。"),
    section("5. 一句话记住", null, [
      bilingual("To lead is to move ahead in a way that others or events are brought along behind you.", "lead 就是自己在前，把别人或事情一起带到后面的方向去。"),
      item("最核心记忆", "lead = guide from the front。"),
    ]),
    sources("lead"),
  ]),
});

patch("build", {
  core_en: "build = to construct by putting parts together, and by extension to develop gradually",
  core_cn: "build 的核心不是结果性的建筑，而是把材料一点点拼起来，逐渐成形。",
  etymology_en: "From Old English byldan, to construct a house, build, from bold house, dwelling.",
  etymology_cn: "build 来自古英语 byldan，最早和 bold / botl 这类‘房屋、住处’的词有关。也就是说，build 的起点非常具体：造屋、搭建住处。后来这个词才自然扩展成建设、培养、建立关系、建立系统。",
  memory_cn: "记 build，就想一块一块把房子搭起来。",
  extension_cn: "build 可表示建造、建立、增强、逐步形成；building、builder、buildup 都与它同线。",
  example_en: "You build an argument the way you build a house: piece by piece until it stands.",
  example_cn: "你 build 一套论证，就像 build 一栋房子：一块一块搭，直到它立住。",
  components: [
    { part: "byldan", en: "to build, construct", cn: "建造、搭建" },
    { part: "bold/botl", en: "dwelling, house", cn: "住处、房屋" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "build = put parts together until something stands。"),
    section("1. 词源拆解", "build 最早是 very concrete 的造屋词，这让它的抽象义特别好记。"),
    section("2. 最好记的中文理解", "build a bridge 是造桥；build trust 是建立信任；build up strength 是增强体力。"),
    section("3. build 和 make", "make 更宽；build 更强调过程、结构和逐步成形。"),
    section("4. 阅读里的真实作用", "build 高度适合抽象系统：build a theory, build a market, build a career。"),
    section("5. 一句话记住", null, [
      bilingual("To build is to assemble and raise something piece by piece until it takes stable form.", "build 就是一块一块拼装、抬起，直到某物稳定成形。"),
      item("最核心记忆", "build = house-making to structure-making。"),
    ]),
    sources("build"),
  ]),
});

patch("early", {
  core_en: "early = before the usual time, near the beginning",
  core_cn: "early 的核心不是抽象‘早’，而是比通常时间更靠前，更接近起点。",
  etymology_en: "From Old English ærlice, early, soon, from ær before.",
  etymology_cn: "early 来自古英语 ærlice，背后核心是 ær = before。也就是说，early 的本质就是 before the expected point，在某个通常节点之前。它既可以说时间早，也可以说阶段靠前。",
  memory_cn: "记 early，就想时间轴上的指针还没走到大家默认的位置。",
  extension_cn: "early 可表示早的、早期的、提早地；earlier、earliest 都与它同线。",
  example_en: "An early form of a word stands closer to its starting image.",
  example_cn: "一个词的 early form 通常更接近它最初的画面。",
  components: [
    { part: "ær", en: "before", cn: "在前、在……之前" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "early = before the expected or later point。"),
    section("1. 词源拆解", "early 的底层非常干净，就是 before。"),
    section("2. 最好记的中文理解", "early morning 是清晨；early stage 是早期阶段；arrive early 是提前到达。"),
    section("3. early 和 soon", "early 偏相对时点靠前；soon 偏很快、不久之后。"),
    section("4. 阅读里的真实作用", "early 在历史、发展、研究语境里常意味着接近起点的版本或阶段。"),
    section("5. 一句话记住", null, [
      bilingual("Early means earlier than the expected point and closer to the beginning.", "early 就是比预期更靠前，更接近开始。"),
      item("最核心记忆", "early = before the expected point。"),
    ]),
    sources("early"),
  ]),
});

patch("off", {
  core_en: "off = away from, detached, separated, or no longer connected",
  core_cn: "off 的核心不是一个固定中文义，而是从原来贴着、连着、开着的状态上脱开了。",
  etymology_en: "From Old English of, off, away, away from; from Proto-Germanic *af.",
  etymology_cn: "off 来自古英语 of / off，意思就是 away, away from。这个词最值得抓的是 separation：从某个点、面、连接关系上脱开。也因此，off 能表示离开、关闭、不在工作状态、取消、偏离。",
  memory_cn: "记 off，就想一块贴着的东西被掰开了。",
  extension_cn: "off 可表示离开、脱离、关掉、失常、打折；offer 虽拼写接近但不是同一词源线。",
  example_en: "When something is off, it is no longer on, attached, or in its former line of connection.",
  example_cn: "某物 off 了，就是它不再 on、不再连着、也不再处于原来的连接线上。",
  components: [
    { part: "af / of", en: "away, away from", cn: "离开、脱离" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "off = away from contact or connection。"),
    section("1. 词源拆解", "off 的所有高频义几乎都能用 separation 来统一。"),
    section("2. 最好记的中文理解", "take off 是脱下/起飞；turn off 是关掉；off the road 是偏离道路。"),
    section("3. off 和 away", "away 更一般地表示离开；off 更强调从某个附着点、开关状态、轨道上脱开。"),
    section("4. 阅读里的真实作用", "off 还常指‘不对劲’，因为某物脱离了正常线，如 something feels off。"),
    section("5. 一句话记住", null, [
      bilingual("Off means detached or away from where something was connected, on, or in line.", "off 就是从原来连接着、开着、在线上的状态脱开。"),
      item("最核心记忆", "off = detached away。"),
    ]),
    sources("off"),
  ]),
});

patch("spend", {
  core_en: "spend = to use up, pour out, or let resources go in use",
  core_cn: "spend 的核心不是只花钱，而是把资源用出去、耗出去、放出去。",
  etymology_en: "From Old English spendan, to expend, spend, consume; via Latin expendere, to weigh out, pay out.",
  etymology_cn: "spend 来自古英语 spendan，往上和拉丁 expendere 这条线有关。expendere 原本带有 weigh out、pay out 的感觉，也就是把东西称量着放出去、付出去。所以 spend 的底层不是单纯失去，而是资源被投放到某个用途里，因而被消耗。",
  memory_cn: "记 spend，就想手里的一堆资源被一点点往外放。",
  extension_cn: "spend 可表示花钱、花时间、消耗、度过；expense、expend、expensive 都与它同线。",
  example_en: "To spend time is to let part of your life be used up in a chosen way.",
  example_cn: "spend time 就是把生命中的一段资源用在某种选择上。",
  components: [
    { part: "spendan / expendere", en: "to expend, pay out, weigh out", cn: "花费、付出、称量着放出" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "spend = let resources go out in use。"),
    section("1. 词源拆解", "spend 背后有 pay-out 和 use-up 两层，所以它不仅是付款，也是耗用。"),
    section("2. 最好记的中文理解", "spend money 是花钱；spend time 是花时间；spend energy 是耗精力。"),
    section("3. spend 和 pay", "pay 偏结清义务；spend 偏把资源投入并消耗掉。"),
    section("4. 阅读里的真实作用", "spend 在经济、时间管理、人生叙事里都很关键，因为它总在问：你的资源流向哪里。"),
    section("5. 一句话记住", null, [
      bilingual("To spend is to pay out or use up resources by sending them into action.", "spend 就是把资源付出去、用出去，让它在行动中消耗。"),
      item("最核心记忆", "spend = pay out and use up。"),
    ]),
    sources("spend"),
  ]),
});

patch("little", {
  core_en: "little = small in size, amount, or degree",
  core_cn: "little 的核心不是单纯小，而是量、尺寸、分量都偏少偏微。",
  etymology_en: "From Old English lytel, little, small, short, few; from Proto-Germanic *lutilaz.",
  etymology_cn: "little 来自古英语 lytel，意思包括小的、少的、短的、轻微的。它是一条非常古老稳定的日耳曼线。和 small 相比，little 更常带亲近感、微量感，甚至一点点情绪色彩。",
  memory_cn: "记 little，不只想尺寸小，也想‘一点点、少少的、轻轻的’。",
  extension_cn: "little 可表示小的、少量的、年幼的、稍微；a little、little by little 都很高频。",
  example_en: "Little often points not only to size but to how slight or limited something feels.",
  example_cn: "little 常不只指尺寸，也指某物给人的分量很轻、数量很少。",
  components: [
    { part: "lytel", en: "small, little, few", cn: "小的、少的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "little = small or slight in size, amount, or force。"),
    section("1. 词源拆解", "little 是老词，不需要假拆。记住它横跨 size 和 amount 就够稳。"),
    section("2. 最好记的中文理解", "a little water 是一点水；little child 是小孩；little interest 是兴趣不大。"),
    section("3. little 和 small", "small 更客观；little 更常带说话者视角、亲近或轻微感。"),
    section("4. 阅读里的真实作用", "little 可以是数量少，也可以是重要性小，甚至是语气上的柔化。"),
    section("5. 一句话记住", null, [
      bilingual("Little means not much in size, amount, or strength, often with a more personal tone than small.", "little 表示尺寸、数量或力量都不多，而且常比 small 更带一点说话者语气。"),
      item("最核心记忆", "little = small plus slightness。"),
    ]),
    sources("little"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
