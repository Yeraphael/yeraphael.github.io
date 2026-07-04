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

patch("various", {
  core_en: "various = different kinds, not all the same",
  core_cn: "various 的核心是“有差异的多种”：不是一个样子，而是种类、形式、角度各不相同。",
  etymology_en: "From Latin varius, changing, diverse, different.",
  etymology_cn: "various 来自 Latin varius = diverse/different。它强调差异性和多样性，像一组颜色、意见或方法各不相同。",
  memory_cn: "记 various，就想调色盘上很多颜色：都属于颜色，但每一块都不一样。",
  extension_cn: "vary 是变化；variety 是种类/多样性；variable 是变量；variation 是变体。",
  example_en: "Various methods means several different kinds of methods.",
  example_cn: "various methods 表示几种不同的方法。",
  components: [{ part: "vari-", en: "different, changing", cn: "不同的、变化的" }, { part: "-ous", en: "full of", cn: "充满……的" }],
  core: "various = full of differences. 核心是“多种不同”。",
  ety: "various 的 vari- 是“变”和“不同”。所以它不是 many 的简单替代，而是强调多个项目之间有类型或特征差别。",
  mem: "various reasons 是各种原因；various cultures 是不同文化；various forms 是多种形式。",
  cmp: "various 和 different：different 可比较两个或多个；various 常修饰复数名词，强调一组中的多样性。",
  read: "阅读里 various 常提示作者接下来会列举不同因素、方法或观点。它帮助你预期分类结构。",
  one_en: "Various means several kinds marked by difference.",
  one_cn: "various 表示若干种彼此有差异的类型。",
  hook: "various = vari = different/change.",
});

patch("basic", {
  core_en: "basic = forming the base or foundation of something",
  core_cn: "basic 的核心是“在底部支撑”：基础的、根本的、入门的。",
  etymology_en: "From base + -ic; base from Greek basis, step, pedestal, foundation, from bainein, to go, step.",
  etymology_cn: "basic 来自 base，而 base 的深层 Greek basis 表示台座、基础、脚步站立处。basic 就是在底下支撑整体的东西。",
  memory_cn: "记 basic，就想房子的地基：看起来不华丽，但没有它上面都站不住。",
  extension_cn: "base 是基础；basis 是依据；basement 是地下室；basically 是基本上。",
  example_en: "Basic knowledge is foundation knowledge on which other learning stands.",
  example_cn: "basic knowledge 是其他学习站立其上的基础知识。",
  components: [{ part: "base/basis", en: "foundation, pedestal", cn: "基础、底座" }, { part: "-ic", en: "related to", cn: "与……有关" }],
  core: "basic = foundation-level. 核心是“基础层”。",
  ety: "basic 的 base 画面非常稳：一个系统下面的底座。基础技能、基本权利、基本事实，都是更复杂结构依赖的底层部分。",
  mem: "basic skills 是基本技能；basic needs 是基本需求；basic principle 是基本原则。",
  cmp: "basic 和 simple：basic 强调基础、根本；simple 强调不复杂。基础的东西不一定简单。",
  read: "阅读里 basic 常标出论证底层条件，如 basic rights、basic assumptions。它通常比 ordinary 更有支撑意义。",
  one_en: "Basic means belonging to the base on which other things rest.",
  one_cn: "basic 表示属于支撑其他事物的基础层。",
  hook: "basic = base + ic.",
});

patch("fit", {
  core_en: "fit = suitable in shape, condition, or health; to match or be made ready",
  core_cn: "fit 的核心是“合适到能放进去/能承担”：尺寸合、条件合、身体状态也合。",
  etymology_en: "Probably from Middle English fitten, to marshal or arrange; related to fit as a suitable arrangement, exact origin uncertain.",
  etymology_cn: "fit 的来源不完全确定，但现代核心很清楚：合适、配得上、状态够好。像钥匙进锁，形状、条件、状态都匹配。",
  memory_cn: "记 fit，就想拼图块刚好卡进去：不大不小，位置和功能都对。",
  extension_cn: "fitness 是健康/适合度；outfit 是服装装备；fit in 是融入；fit for purpose 是适合用途。",
  example_en: "Something fits when its form or condition matches what is needed.",
  example_cn: "fit 表示形状或状态与需要相匹配。",
  components: [{ part: "fit", en: "suitable, arranged, matching; origin uncertain", cn: "合适、匹配；来源不完全确定" }],
  core: "fit = match the requirement. 核心是“合适匹配”。",
  ety: "fit 不宜编拉丁词根。最可靠记法是 matching：衣服合身，想法合语境，身体 fit 是状态足以应对活动。",
  mem: "fit the role 是适合角色；keep fit 是保持健康；fit in with others 是融入他人。",
  cmp: "fit 和 suitable：fit 更有匹配、尺寸、状态合拍的画面；suitable 更正式，强调适合某用途或场合。",
  read: "阅读里 fit 可表示健康，也可表示理论与数据吻合。注意 fit the evidence 不是健身，而是与证据相符。",
  one_en: "Fit means matching the shape, purpose, or condition required.",
  one_cn: "fit 表示与所需的形状、用途或状态相匹配。",
  hook: "fit = puzzle-piece match.",
});

patch("above", {
  core_en: "above = higher than, or more than, a reference point",
  core_cn: "above 的核心是“在参照点之上”：空间上更高，数量上超过，文本中在上文。",
  etymology_en: "From Old English abufan, on top of, from a- on + bufan above, itself from be + ufan over/high.",
  etymology_cn: "above 是古英语复合词，核心就是 over/high。在某个参照物上方，后来扩展为超过某标准、上文提到的内容。",
  memory_cn: "记 above，就想一条水平线：线以上的都 above。",
  extension_cn: "above-mentioned 是上述的；above all 是最重要的是；over 和 upper 在意义场上接近。",
  example_en: "Above places something higher than a line, level, or earlier text.",
  example_cn: "above 把某物放在某条线、水平或前文之上。",
  components: [{ part: "a-/on", en: "on", cn: "在……上" }, { part: "bufan/ufan", en: "over, high", cn: "在上方、高处" }],
  core: "above = over a reference point. 核心是“在上”。",
  ety: "above 的参照点很重要：above the table 是桌面上方，above average 是超过平均，as mentioned above 是在上文。",
  mem: "above sea level 是海平面以上；above all 是首先/最重要的是；the above examples 是上述例子。",
  cmp: "above 和 over：over 可表示覆盖、跨越、结束等；above 更强调位置或等级高于参照点。",
  read: "阅读里 above 常用于数据阈值和文本指代。above 18 means 超过 18，不是空间上方。",
  one_en: "Above means higher than a point in space, scale, rank, or text.",
  one_cn: "above 表示在空间、尺度、等级或文本参照点之上。",
  hook: "above = over/high.",
});

patch("occur", {
  core_en: "occur = to happen, appear, or come to mind",
  core_cn: "occur 的核心是“跑到面前来”：事情发生，现象出现，念头浮现。",
  etymology_en: "From Latin occurrere, to run to meet, present itself, from ob- toward + currere run.",
  etymology_cn: "occur 来自 ob- = toward，currere = run。原始画面是某事跑到你面前，所以它发生、出现，或想法突然来到脑中。",
  memory_cn: "记 occur，就想一个事件从远处跑到眼前：你不得不注意到它。",
  extension_cn: "current 是流动的/当前的；course 是路线；occurence/occurrence 是发生；recur 是再次发生。",
  example_en: "An event occurs when it comes into reality or notice.",
  example_cn: "某事 occur，是它进入现实或注意范围。",
  components: [{ part: "ob-/oc-", en: "toward, against", cn: "朝向、迎面" }, { part: "currere/curr", en: "run", cn: "跑、流动" }],
  core: "occur = run into occurrence. 核心是“发生/出现”。",
  ety: "occur 的 curr 是 run。事件像跑到现场，念头像跑进脑中。It occurs to me = 一个想法来到我心里。",
  mem: "accidents occur 是事故发生；occur in nature 是在自然界出现；it occurred to me 是我突然想到。",
  cmp: "occur 和 happen：happen 更日常；occur 更正式，常用于事件、现象、想法的出现。",
  read: "考研阅读里 occur 常用于科学现象和事件描述。occur to sb 是固定结构，表示某人想到。",
  one_en: "To occur is to come into happening, appearance, or thought.",
  one_cn: "occur 是进入发生、出现或想法状态。",
  hook: "occur = ob + currere = run toward.",
});

patch("refer", {
  core_en: "refer = to carry attention back or across to another source, person, or meaning",
  core_cn: "refer 的核心是“把注意力带过去”：提及、指向、查阅、转交。",
  etymology_en: "From Latin referre, to carry back, report, from re- back + ferre carry.",
  etymology_cn: "refer 来自 re- = back，ferre = carry。原始画面是把信息、问题或注意力带回某个来源或带给另一个人。",
  memory_cn: "记 refer，就想手指指向另一页：答案不在这里，请看那里。",
  extension_cn: "reference 是参考/指称；referee 原是被咨询裁决的人；transfer、offer、relate 都和 ferre 相关。",
  example_en: "To refer is to direct someone or something to another source or meaning.",
  example_cn: "refer 是把某人或某事指向另一个来源或意义。",
  components: [{ part: "re-", en: "back", cn: "回、再" }, { part: "ferre/fer", en: "carry, bring", cn: "携带、带去" }],
  core: "refer = carry attention back/to. 核心是“指向”。",
  ety: "refer 的 carry 画面能统一多义：refer to a book 是指向书；refer a patient 是转诊；the word refers to X 是这个词指称 X。",
  mem: "refer to the chart 是参考图表；refer to him as a friend 是称他为朋友；refer a case to court 是移交案件。",
  cmp: "refer 和 mention：mention 是提到；refer 更强调指向、关联或让人去看另一个来源。",
  read: "阅读里 refer to 高频，可能是“提到、指的是、参考”。看宾语是文本、词语还是人。",
  one_en: "To refer is to carry attention toward another source, person, or meaning.",
  one_cn: "refer 是把注意力带向另一个来源、人或意义。",
  hook: "refer = re + ferre = carry back/to.",
});

patch("die", {
  core_en: "die = to stop living",
  core_cn: "die 的核心是“生命停止”：人、动物、植物死亡，也可指声音、火光、习惯等消失。",
  etymology_en: "From Old Norse deyja, to die, replacing or reinforcing Old English steorfan in many uses.",
  etymology_cn: "die 来自古诺尔斯语 deyja，表示死亡。它是北欧语进入英语的基础动词之一，现代英语中成为最普通的“死”。",
  memory_cn: "记 die，就想生命线停止跳动；抽象用法里，是某种活动或能量慢慢熄灭。",
  extension_cn: "dead 是死的；death 是死亡；dying 是垂死的；die out 是灭绝/消失。",
  example_en: "To die is for life, sound, fire, or activity to come to an end.",
  example_cn: "die 是生命、声音、火光或活动走向终止。",
  components: [{ part: "deyja", en: "to die", cn: "死亡" }],
  core: "die = life ends. 核心是“终止生命”。",
  ety: "die 不用硬拆词根。它来自北欧语底层生活词，意义直接。引申义保留“生命力停止”：the fire died，the tradition died out。",
  mem: "die of disease 是死于疾病；die from injuries 是因伤死亡；die out 是逐渐消失。",
  cmp: "die 和 pass away：die 直接中性；pass away 是委婉说法，更礼貌柔和。",
  read: "阅读里 die 可用于生命死亡，也可用于制度、语言、物种消亡。die out 常见于生态和文化主题。",
  one_en: "To die is to reach the end of life or active force.",
  one_cn: "die 是生命或活动力量走到终点。",
  hook: "die = life stops.",
});

patch("town", {
  core_en: "town = a settled community, larger than a village and smaller than a city",
  core_cn: "town 的核心是“有边界的聚居地”：比村庄大，通常比城市小。",
  etymology_en: "From Old English tun, enclosure, homestead, village, from Proto-Germanic *tunaz, fenced place.",
  etymology_cn: "town 来自 Old English tun，原指围起来的地方、农庄、聚落。核心是 enclosure：人们在边界内定居，形成小城镇。",
  memory_cn: "记 town，就想一圈围栏把房屋、市场和人群围成一个共同生活区。",
  extension_cn: "downtown 是市中心；township 是镇区；tun 这条线也和一些地名后缀有关。",
  example_en: "A town is a settled place historically imagined as an enclosed community.",
  example_cn: "town 是一个定居地，历史画面是被围起来的共同生活区。",
  components: [{ part: "tun/town", en: "enclosure, homestead, settlement", cn: "围地、家园、聚落" }],
  core: "town = enclosed settlement. 核心是“聚居城镇”。",
  ety: "town 的老画面不是高楼，而是围起来的聚落。边界内有人居住、交易、管理，规模发展后成为城镇。",
  mem: "small town 是小镇；town center 是镇中心；out of town 是不在城里/出城。",
  cmp: "town 和 city：town 通常规模较小、行政和经济复杂度较低；city 更大、更城市化。",
  read: "阅读里 town 常承载社区、地方经济、城乡变化。small-town 有时暗示熟人社会和地方生活方式。",
  one_en: "A town is a bounded settlement where people live as a community.",
  one_cn: "town 是有边界的聚居社区。",
  hook: "town = tun = enclosed settlement.",
});

patch("maintain", {
  core_en: "maintain = to hold something in hand so it continues or remains true",
  core_cn: "maintain 的核心是“用手撑住不让它掉”：保持、维持，也可坚持主张。",
  etymology_en: "From Old French maintenir, from Latin manu tenere, to hold in the hand, from manus hand + tenere hold.",
  etymology_cn: "maintain 来自 manus = hand，tenere = hold。原始画面是“用手握住”。维持就是握住状态不让它失去。",
  memory_cn: "记 maintain，就想手一直扶着一扇门，防止它倒下或关上。",
  extension_cn: "maintenance 是维护；manual 是手工的；tenant、tenure、contain 都和 tenere = hold 有关。",
  example_en: "To maintain is to hold a condition, system, or claim so it continues.",
  example_cn: "maintain 是握住某种状态、系统或主张，使它继续存在。",
  components: [{ part: "manus/main-", en: "hand", cn: "手" }, { part: "tenere/tain", en: "hold", cn: "握住、保持" }],
  core: "maintain = hold by hand. 核心是“维持握住”。",
  ety: "maintain 的词源和中文“把持住”很接近。maintain order 是把秩序撑住；maintain a machine 是维护机器；maintain that... 是坚持某个说法。",
  mem: "maintain balance 是保持平衡；maintain equipment 是维护设备；maintain one's innocence 是坚持自己无罪。",
  cmp: "maintain 和 keep：keep 更日常；maintain 更正式，强调持续投入力量来保持状态。",
  read: "阅读里 maintain 常表示作者坚持观点，或制度维持某状态。要看宾语是 condition、system 还是 claim。",
  one_en: "To maintain is to hold something steady so it continues.",
  one_cn: "maintain 是把某物稳稳握住，使它持续。",
  hook: "maintain = main/manus + tain/hold.",
});

patch("wait", {
  core_en: "wait = to stay in place or delay action until something happens",
  core_cn: "wait 的核心是“停住等”：暂时不行动，等某人、某事或时机到来。",
  etymology_en: "From Old North French waitier, to watch, guard, from a Germanic source related to wake.",
  etymology_cn: "wait 的早期画面和 watch/guard 接近：保持清醒、看着、等着。等待不是空白，而是停留并注意目标是否出现。",
  memory_cn: "记 wait，就想夜里守门的人睁着眼：不走开，等信号出现。",
  extension_cn: "waiter 原是等待/侍候的人，现代是服务员；await 是正式的等待；wake 与保持醒着的意义场接近。",
  example_en: "To wait is to remain until the expected time, person, or event arrives.",
  example_cn: "wait 是停留到预期时间、人或事件到来。",
  components: [{ part: "waitier", en: "watch, guard, wait", cn: "观察、守候、等待" }],
  core: "wait = stay and watch until. 核心是“守候”。",
  ety: "wait 的词源提醒你：等待不只是 delay，而是带注意力的停留。你等车、等消息、等机会，都是在某个目标到来前保持状态。",
  mem: "wait for a bus 是等公交；can't wait 是等不及；wait and see 是等等看。",
  cmp: "wait 和 await：wait 更日常，常接 for；await 更正式，直接接宾语，如 await results。",
  read: "阅读里 wait 也可表示推迟行动。long wait 常暗示制度效率、医疗排队或资源不足。",
  one_en: "To wait is to stay alert and inactive until something expected arrives.",
  one_cn: "wait 是保持停留和注意，直到预期事物到来。",
  hook: "wait = watchful staying.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
