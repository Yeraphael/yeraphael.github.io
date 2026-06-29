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

patch("why", {
  core_en: "why = for what reason, by what cause, for what purpose",
  core_cn: "why 的核心不是单纯“为什么”三个字，而是追问：这件事是由什么原因、为了什么目的。",
  etymology_en: "From Old English hwi, instrumental case of hwaet what, meaning by what, for what reason, from the same interrogative family as what.",
  etymology_cn: "why 来自古英语 hwi，它本来就是 what 的一个工具格形式，意思接近“凭什么、因为什么、为了什么”。所以 why 最底层其实是把 what 推向原因和目的。",
  memory_cn: "记 why，不要只记提问口气，要记它是在问：by what cause?",
  extension_cn: "why 可表示为什么、为何、缘由，也可在口语里表示惊讶或引出解释。",
  example_en: "Good etymology does not stop at what a word means now; it asks why it came to mean that.",
  example_cn: "好的词源分析不会停在一个词现在是什么意思，还会追问它为什么变成这个意思。",
  components: [
    { part: "hwi", en: "for what, by what", cn: "因为什么、凭什么" },
    { part: "what family", en: "interrogative base", cn: "疑问词家族底座" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "why = by what cause or for what purpose。"),
    section("1. 词源拆解", "why 不是孤立冒出来的，它和 what 是一家。古英语 hwi 本来就在问“凭什么、因为什么”。"),
    section("2. 最好记的中文理解", "what 问“是什么”，why 问“是因为什么”。它不是换了一个词，而是把同一疑问根推进到原因层。"),
    section("3. why 和 because", "why 负责追问原因；because 负责给出原因。一个是开口追问，一个是把链条补上。"),
    section("4. 阅读里的真实作用", "why 在议论文里常常是逻辑发动机：not just what happened, but why it happened."),
    section("5. 一句话记住", null, [
      bilingual("Why is what turned toward cause and purpose.", "why 就是把 what 转向原因和目的。"),
      item("最核心记忆", "why = by what cause。"),
    ]),
    sources("why"),
  ]),
});

patch("system", {
  core_en: "system = an organized whole made by putting parts together into order",
  core_cn: "system 的核心不是冷冰冰的“系统”，而是把零散部分放到一起，形成有结构、有秩序的整体。",
  etymology_en: "From Late Latin systema, from Greek systema, organized whole, from syn together plus a verb base meaning cause to stand, set up.",
  etymology_cn: "system 来自拉丁 systema，源头是希腊语 systema，意思就是“组合成的整体”。它背后可拆成 syn = together，再加上“使站立、使建立”的动词底子，所以 system 的图像是把各部分安放到一起，让整体站住。",
  memory_cn: "记 system 就想搭骨架：零件不是堆一堆，而是被组织到位，整个结构能立起来。",
  extension_cn: "system 可指制度、体系、系统、装置、方法；systematic、ecosystem、nervous system 都在这条线上。",
  example_en: "A vocabulary site becomes useful only when the words, data, audio, and notes form one system.",
  example_cn: "一个词汇网站只有在单词、数据、音频和笔记组成一个系统时才真正有用。",
  components: [
    { part: "syn-", en: "together", cn: "一起" },
    { part: "sta-/stanai", en: "to stand, set up", cn: "站立、建立" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "system = parts standing together in order。"),
    section("1. 词源拆解", "system 的重点不是某台机器，而是 organized whole。希腊语 systema 本身就强调“合成出来的整体”。"),
    section("2. 最好记的中文理解", "system 可以是计算机系统，也可以是政治制度、思维体系。共同点都不是“东西多”，而是“彼此有组织关系”。"),
    section("3. system 和 collection", "collection 只是收在一起；system 则是安排好、互相作用、整体能运转。"),
    section("4. 阅读里的真实作用", "system 常带结构感、规则感、连接感，不只是设备名词。"),
    section("5. 一句话记住", null, [
      bilingual("A system is not a pile of parts but parts made to stand together.", "system 不是零件堆，而是被组织得能一起立住的整体。"),
      item("最核心记忆", "system = together + stand as a whole。"),
    ]),
    sources("system"),
  ]),
});

patch("put", {
  core_en: "put = to place, set, or cause something to be in a position",
  core_cn: "put 的核心就是“放置、安放、使进入某个位置或状态”。",
  etymology_en: "Middle English putten, of uncertain origin; likely from a Germanic or Scandinavian source related to pushing, thrusting, or putting forward.",
  etymology_cn: "put 的词源并不完全确定。Etymonline 将它标为来源不明，但普遍认为它和日耳曼/北欧语系里“推、戳、往前放”的动作有关。所以对 put 最稳妥的理解不是编造假词根，而是抓住它一开始就很具体的动作感：把某物弄到某个位置上。",
  memory_cn: "记 put，就想一只手把东西推到位上。",
  extension_cn: "put 可表示放、写上、投入、使处于、表达；构成大量高频短语，如 put on、put off、put up、put into。",
  example_en: "The key is not just to collect notes, but to put each note in the right place.",
  example_cn: "关键不只是收集笔记，而是把每条笔记放到对的位置上。",
  components: [
    { part: "uncertain origin", en: "likely linked to thrusting or placing", cn: "词源未定，但大概率与推放动作有关" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "put = place something into position。"),
    section("1. 词源拆解", "put 是典型的古老高频动词，形式非常短，历史也容易混杂。这里最重要的是诚实：它的远源不够确定，但其动作核心非常稳定。"),
    section("2. 最好记的中文理解", "put the book on the table 是把书放上去；put someone in danger 是把某人置于危险中。都是“使进入某位置/状态”。"),
    section("3. put 和 place", "place 更正式、更静态；put 更口语、更有手的动作感。"),
    section("4. 阅读里的真实作用", "put 往往不只讲物理位置，还讲抽象安放：put into words, put pressure on, put effort into。"),
    section("5. 一句话记住", null, [
      bilingual("Put means to move something into a chosen position or state.", "put 就是把某物弄到一个选定的位置或状态。"),
      item("最核心记忆", "put = place by action。"),
    ]),
    sources("put"),
  ]),
});

patch("blank", {
  core_en: "blank = white, pale, empty, or left unfilled",
  core_cn: "blank 的核心不是“空白”这么抽象，而是先有“白的、发亮的、没有内容覆盖的”，再发展成空着、留空、脑子一片空白。",
  etymology_en: "From Old French blanc white, shining, from a Germanic source meaning bright, gleaming, white.",
  etymology_cn: "blank 来自古法语 blanc = 白的、明亮的，背后是日耳曼语里“发亮、闪白”的意思。也就是说，blank 最开始不是“什么都没有”，而是“白着、空着、没被写上东西”。",
  memory_cn: "记 blank，先想一张白纸，再想它为什么会表示空白、空缺、发懵。",
  extension_cn: "blank 可表示空白的、空着的、茫然的，也可作名词表示空格、空白处；blankly、blankness 是同线词。",
  example_en: "A blank page is literally white space, and metaphorically a space not yet filled.",
  example_cn: "一张 blank page 先是字面上的白纸，再引申成还没有被填充的空间。",
  components: [
    { part: "blanc", en: "white, shining", cn: "白的、发亮的" },
    { part: "Germanic bright root", en: "gleam, shine", cn: "闪亮、发白" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "blank = white and therefore unfilled。"),
    section("1. 词源拆解", "blank 先是颜色义。白纸为什么叫 blank page？因为它还是白的，还没写上东西。"),
    section("2. 最好记的中文理解", "blank check 是空白支票；fill in the blanks 是填空；a blank expression 是脸上没有表情、像空掉了一样。"),
    section("3. blank 为什么能表示“发懵”", "因为脸上或脑中像一块没内容的白板，没有反应、没有填入内容。"),
    section("4. 阅读里的真实作用", "blank 可用于页面、表格、表情、记忆、屏幕等，核心始终是“未被填充”。"),
    section("5. 一句话记住", null, [
      bilingual("Blank began as white and grew into the idea of something left unfilled.", "blank 先是白，后来变成没有被填进去内容。"),
      item("最核心记忆", "blank = white -> empty。"),
    ]),
    sources("blank"),
  ]),
});

patch("might", {
  core_en: "might = power, strength, and later possibility in a weakened modal sense",
  core_cn: "might 的核心先是“力量、能力”，后来才在情态动词里变成较弱的“可能”。",
  etymology_en: "From Old English miht, meaht, power, strength, ability; related to may as its past form and modal partner.",
  etymology_cn: "might 来自古英语 miht / meaht = 力量、能力、权力。它和 may 本来就是一条线：may 表示有能力、获准，might 则既是它的过去式，也逐渐发展出更弱、更远一点的可能性语气。",
  memory_cn: "记 might 时，先别只记“可能”，要先抓住 power 这层老底子。",
  extension_cn: "might 可作名词表示强大力量，也可作情态动词表示可能、委婉、假设。",
  example_en: "What now sounds like a weak possibility once carried the strong sense of power.",
  example_cn: "今天听起来像弱可能性的词，过去其实带着很强的“力量”意味。",
  components: [
    { part: "miht", en: "power, strength", cn: "力量、能力" },
    { part: "may line", en: "ability -> permission -> possibility", cn: "能力到许可再到可能性" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "might = power, later softened into possibility。"),
    section("1. 词源拆解", "might 的名词义非常古老，直指力量。情态动词义不是另一词，而是同一条历史线上的语法弱化。"),
    section("2. 最好记的中文理解", "with all his might 是用尽全力；it might rain 是可能下雨。两者看似很远，底层都与 ability / power 有关。"),
    section("3. might 和 may", "may 更直接；might 更远一点、更弱一点，也更常用于假设、委婉、过去转述。"),
    section("4. 阅读里的真实作用", "might 在学术和议论文里常用来压低断言强度，让语气更审慎。"),
    section("5. 一句话记住", null, [
      bilingual("Might began as power and later became a softer marker of possibility.", "might 最初是力量，后来变成更柔和的可能性标记。"),
      item("最核心记忆", "might = power -> possible。"),
    ]),
    sources("might"),
  ]),
});

patch("result", {
  core_en: "result = something that springs back, comes out, or follows from a prior action",
  core_cn: "result 的核心不是静态“结果”，而是某个过程之后冒出来、跟出来的东西。",
  etymology_en: "From Latin resultare, to leap back, rebound, from re back + saltare to leap.",
  etymology_cn: "result 来自拉丁 resultare，字面就是“跳回来、反弹出来”，其中 re- = back，saltare = jump。这个词很有画面感：前面的动作一发生，后面的东西像回弹一样出现，于是就成了“结果”。",
  memory_cn: "记 result，就想球撞墙后反弹回来；某个原因打出去，后果反弹出来。",
  extension_cn: "result 可表示结果、成果、后果，也可作动词 result in 表示导致；resultant 与它同线。",
  example_en: "A result is not random; it is what comes out of a chain that was already in motion.",
  example_cn: "result 不是凭空出现的，它是已经启动的链条最后带出来的东西。",
  components: [
    { part: "re-", en: "back", cn: "回、向后" },
    { part: "saltare", en: "to leap", cn: "跳跃" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "result = what leaps out from what came before。"),
    section("1. 词源拆解", "result 的拉丁源头非常生动，不是死板产物，而是 rebound。这个动态感很适合记忆因果关系。"),
    section("2. 最好记的中文理解", "the result of the experiment 是实验跑完后出来的结果；result in failure 是导致失败。"),
    section("3. result 和 consequence", "result 更中性，偏“出来了什么”；consequence 更容易带逻辑后果甚至负面意味。"),
    section("4. 阅读里的真实作用", "研究写作里，result 常是数据产出；论证写作里，它常是因果链的落点。"),
    section("5. 一句话记住", null, [
      bilingual("A result is what comes out, almost rebounds, from an earlier cause or action.", "result 是从先前原因或动作里弹出来的东西。"),
      item("最核心记忆", "result = leap back / come out。"),
    ]),
    sources("result"),
  ]),
});

patch("try", {
  core_en: "try = to test, sift, examine, or make an effort to see what holds",
  core_cn: "try 的核心不只是“尝试”，而是先有检验、筛选、试炼，再发展成试着去做。",
  etymology_en: "From Anglo-French trier, to pick out, sift, separate, examine, judge; related to the idea of sorting or testing.",
  etymology_cn: "try 来自英法语 trier，最初有“挑出、筛开、分辨、审理、检验”的意思。也就是说，try 的起点不是随便碰运气，而是通过试、筛、验来判断东西到底行不行。",
  memory_cn: "记 try，就想筛面粉或验金属：不是乱碰，而是试一试看它成不成。",
  extension_cn: "try 可表示尝试、设法、试验、审理、考验；trial、trier 与它同线。",
  example_en: "To try an idea is to test it, not merely to wish for it.",
  example_cn: "try 一个想法，核心是去检验它，而不只是希望它成功。",
  components: [
    { part: "trier", en: "to sift, pick out, examine", cn: "筛选、挑出、检验" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "try = test by effort。"),
    section("1. 词源拆解", "try 背后有明显的筛选感、审查感。它后来才自然扩展成‘尝试去做’。"),
    section("2. 最好记的中文理解", "try the key 是试钥匙；try a case 是审案；try again 是再试一次。不同场景都保留‘检验是否可行’。"),
    section("3. try 和 attempt", "attempt 更书面，强调发起动作；try 更贴近试验和碰实物、碰现实。"),
    section("4. 阅读里的真实作用", "try 往往暗含不确定性，但不是空想，而是要经过测试。"),
    section("5. 一句话记住", null, [
      bilingual("To try is to put something to the test and see whether it will hold.", "try 就是把某物放进检验里，看它撑不撑得住。"),
      item("最核心记忆", "try = test, then attempt。"),
    ]),
    sources("try"),
  ]),
});

patch("money", {
  core_en: "money = coined value, later general wealth and means of payment",
  core_cn: "money 的核心不是抽象财富，而是最初被铸出来、被承认可流通的价值。",
  etymology_en: "From Old French moneie, from Latin moneta mint, coinage; Moneta was an epithet of Juno, at whose temple Roman coins were struck.",
  etymology_cn: "money 来自古法语 moneie，源头是拉丁 moneta，意思是铸币厂、钱币。Moneta 还是罗马女神 Juno 的一个称号，因为古罗马的钱币曾在 Juno Moneta 神庙附近铸造。于是 moneta 从神庙地点，变成铸币，再变成钱。",
  memory_cn: "记 money，不只想纸币数字，要想古罗马铸币的金属声。",
  extension_cn: "money 可表示钱、财富、资金、支付能力；monetary、mint 都和这条线有历史关联。",
  example_en: "Money was first not an abstract number but something officially minted and recognized.",
  example_cn: "money 最初不是抽象数字，而是被正式铸造并被承认的东西。",
  components: [
    { part: "moneta", en: "mint, coinage", cn: "铸币厂、钱币" },
    { part: "Juno Moneta", en: "Roman religious-historical background", cn: "古罗马宗教与铸币背景" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "money = value stamped into accepted circulation。"),
    section("1. 词源拆解", "money 的历史背景很适合记忆：它不是凭空叫这个名字，而是和古罗马的铸币地点 Juno Moneta 连在一起。"),
    section("2. 最好记的中文理解", "money 先是 coins and coinage，后来才扩大成一般意义上的钱、财富、资金。"),
    section("3. 历史记忆点", "想到罗马铸币，就更容易明白 money 为什么带着‘官方承认的交换价值’这层味道。"),
    section("4. 阅读里的真实作用", "money 可指现金、资本、资助、经济实力，语义范围很广，但核心仍是可交换价值。"),
    section("5. 一句话记住", null, [
      bilingual("Money grew from minted coinage into the general idea of accepted value.", "money 从被铸造的钱币，扩展成被社会承认的价值。"),
      item("最核心记忆", "money = Moneta, minted value。"),
    ]),
    sources("money"),
  ]),
});

patch("ask", {
  core_en: "ask = to seek an answer, request something, or call for what one wants to know",
  core_cn: "ask 的核心不是只会“问”，而是向外发出需求：求答案、提请求、索取回应。",
  etymology_en: "From Old English ascian, earlier ahsian, to ask, call for an answer, request; from Proto-Germanic *aiskojanan, likely linked to wishing or seeking.",
  etymology_cn: "ask 来自古英语 ascian，早期还有 ahsian 这样的形式，意思就是“问、请求、索求回答”。再往上重建到日耳曼语系，多半和“想要、寻求”有关。也正因为它历史很老，英语里长期并存过 ask / aks 这样的语音变体。",
  memory_cn: "记 ask，就想把手伸出去：我想知道，我想得到，所以我开口。",
  extension_cn: "ask 可表示问、要求、请求、邀请；asking price、ask for、ask about 都很高频。",
  example_en: "To ask is to reach outward for an answer or response you do not already have.",
  example_cn: "ask 就是向外伸出去，要一个你自己还没有的答案或回应。",
  components: [
    { part: "ascian / ahsian", en: "ask, request", cn: "询问、请求" },
    { part: "seek/wish line", en: "desire moving outward", cn: "从想要走向开口寻求" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "ask = seek a response。"),
    section("1. 词源拆解", "ask 是非常古老的日常动词。它从一开始就兼有提问和请求两层，不是后来的偶然分叉。"),
    section("2. 最好记的中文理解", "ask a question 是提问；ask for help 是求助；ask someone to come 是邀请。共同点是向外要回应。"),
    section("3. ask / aks 现象", "历史上 ask 曾长期有 aks 变体，这不是现代才有的“错误”，而是古老的语音换位现象。"),
    section("4. 阅读里的真实作用", "ask 在学术与商业语境中也常表示‘要求、需要’，如 this asks whether..., the job asks a lot of you。"),
    section("5. 一句话记住", null, [
      bilingual("To ask is to reach outward for the answer, thing, or response you want.", "ask 就是向外伸手，要你想知道、想得到、想听到的东西。"),
      item("最核心记忆", "ask = seek by speaking。"),
    ]),
    sources("ask"),
  ]),
});

patch("seem", {
  core_en: "seem = to appear, to present oneself as fitting or looking a certain way",
  core_cn: "seem 的核心不是‘真的是’，而是‘呈现出来像是’。",
  etymology_en: "From Old Norse soema, to honor, conform to, be fitting, from an adjective meaning fitting or suitable.",
  etymology_cn: "seem 来自古诺斯语 soema，意思和“适合、体面、相称、合宜”有关，背后是形容词 soemr = fitting。也就是说，seem 最早并不是‘看起来好像’，而更接近‘显得合适、呈现得体’。后来才扩大成一般的‘似乎、看起来像’。",
  memory_cn: "记 seem 时，不要把它当成 see 的亲戚；更好的画面是‘呈现得像样、看上去合适’。",
  extension_cn: "seem 可表示似乎、看起来、显得；seemly、unseemly 还保留着“合宜 / 不合宜”的老味道。",
  example_en: "A word may seem simple now even if its older history was much more concrete.",
  example_cn: "一个词现在看起来也许很简单，但它更早的历史可能具体得多。",
  components: [
    { part: "soema", en: "to conform, be fitting", cn: "合适、相称、合乎体面" },
    { part: "soemr", en: "fitting, suitable", cn: "合宜的、得体的" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "seem = present an appearance, originally one of fitness or suitability。"),
    section("1. 词源拆解", "seem 的早期核心是 fitting，不是视觉错觉。后来从‘显得合宜’自然扩展到‘显得像是’。"),
    section("2. 最好记的中文理解", "it seems true 是看起来是真的；she seems calm 是她显得平静。都强调 appearance，不保证 reality。"),
    section("3. seem 和 appear", "appear 更中性也更正式；seem 更贴近说话者判断，常带一点主观感受。"),
    section("4. 历史残影", "seemly / unseemly 这组词还保留着 seem 古老的‘合适 / 不合适’味道，非常值得一起记。"),
    section("5. 一句话记住", null, [
      bilingual("Seem began with what looks fitting and grew into what appears to be the case.", "seem 先是显得合适，后来扩展成显得像是真的。"),
      item("最核心记忆", "seem = fitting appearance -> apparent state。"),
    ]),
    sources("seem"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
