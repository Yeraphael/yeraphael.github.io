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

patch("fact", {
  core_en: "fact = something done, made, or established as real",
  core_cn: "fact 的核心不是一句话，而是已经做成、发生并站住的真实之事。",
  etymology_en: "From Latin factum, a thing done, deed, event, from facere to do or make.",
  etymology_cn: "fact 来自拉丁 factum，字面就是“已经做成的事”，背后是 facere = do, make。所以 fact 的底层不是观点，而是已经发生、已经被做出来、可作为现实根据的东西。",
  memory_cn: "记 fact，就想一件事已经落地，不再只是想法。",
  extension_cn: "fact 可表示事实、实际情况；factual、factor、factory、effect 都与 facere 这条做/造线相关。",
  example_en: "A fact is something that has been done or established, not merely imagined.",
  example_cn: "fact 是已经发生或被确立的东西，不只是想象。",
  components: [
    { part: "factum", en: "thing done, deed", cn: "已经做成的事、行为" },
    { part: "facere", en: "to do, make", cn: "做、制造" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "fact = a thing done or established as real。"),
    section("1. 词源拆解", "fact 的词源很硬：不是 opinion，而是 factum，做成之事。"),
    section("2. 最好记的中文理解", "in fact 是事实上；historical fact 是历史事实；fact check 是事实核查。"),
    section("3. fact 和 truth", "fact 偏具体事实；truth 更宽，可指真理、真实状态或价值判断。"),
    section("4. 阅读里的真实作用", "fact 在论证里常是支撑判断的硬地面，但也要看它是否真的被证据支持。"),
    section("5. 一句话记住", null, [
      bilingual("A fact is a thing done or established firmly enough to stand as reality.", "fact 是已经发生或确立到足以作为现实站住的东西。"),
      item("最核心记忆", "fact = factum, thing done。"),
    ]),
    sources("fact"),
  ]),
});

patch("house", {
  core_en: "house = a dwelling, shelter, or place that holds people or institutions",
  core_cn: "house 的核心是住处和容纳之所：人住在里面，机构也可被容纳其中。",
  etymology_en: "From Old English hus, dwelling, shelter, house, from Proto-Germanic *husan.",
  etymology_cn: "house 来自古英语 hus，意思就是住处、庇护所、房子。这是古老的日耳曼基础生活词。后来 house 不只指建筑，也可指家庭、机构、议院、公司，因为这些都是“被容纳在一个屋檐或组织壳里”的整体。",
  memory_cn: "记 house，就想一个能让人进入、停留、被保护的壳。",
  extension_cn: "house 可表示房子、家庭、机构、议院；household、housing、warehouse 都可一起记。",
  example_en: "A house is first shelter, and then any organized body held under one roof.",
  example_cn: "house 先是住所，后来也能指被同一屋檐或组织容纳的整体。",
  components: [{ part: "hus", en: "dwelling, shelter", cn: "住处、庇护所" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "house = shelter that holds people or an organized body。"),
    section("1. 词源拆解", "house 的历史很稳定：从物理住处出发，再扩展到被一个结构容纳的群体。"),
    section("2. 最好记的中文理解", "a house 是房子；the House of Commons 是下议院；publishing house 是出版社。"),
    section("3. house 和 home", "house 偏建筑或机构；home 偏归属感和生活中心。"),
    section("4. 阅读里的真实作用", "house 在政治、商业、家庭和建筑文本中都可能出现，核心是容纳结构。"),
    section("5. 一句话记住", null, [
      bilingual("A house is a sheltering structure that can hold people, families, or institutions.", "house 是容纳和庇护人、家庭或机构的结构。"),
      item("最核心记忆", "house = dwelling that holds。"),
    ]),
    sources("house"),
  ]),
});

patch("culture", {
  core_en: "culture = cultivation of land, mind, habits, and shared ways of life",
  core_cn: "culture 的核心不是文艺标签，而是耕作、培养，再到一个群体被长期养成的生活方式。",
  etymology_en: "From Latin cultura, cultivation, care, tilling, from colere to till, cultivate, inhabit, care for.",
  etymology_cn: "culture 来自拉丁 cultura，最早和耕种、照料、培养有关，背后是 colere = till, cultivate, care, inhabit。土地可以被耕作，心智可以被培养，一个社会的习惯也会被长期培育出来，这就是 culture 的深层画面。",
  memory_cn: "记 culture，就想一块土地被反复耕作，最后长出一个群体的生活方式。",
  extension_cn: "culture 可表示文化、培养、养殖；cultivate、agriculture、colony 在更广处相关。",
  example_en: "Culture is what a community cultivates over time until it becomes a shared way of life.",
  example_cn: "culture 是一个共同体长期培养出来，最后成为共享生活方式的东西。",
  components: [
    { part: "colere", en: "to cultivate, till, care for", cn: "耕作、培养、照料" },
    { part: "cultura", en: "cultivation, care", cn: "耕作、培养、照料" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "culture = cultivated life and mind。"),
    section("1. 词源拆解", "culture 的根是 cultivation。它不是装饰词，而是长期养成的结果。"),
    section("2. 最好记的中文理解", "traditional culture 是传统文化；cell culture 是细胞培养；popular culture 是大众文化。"),
    section("3. culture 和 civilization", "culture 更偏生活方式、价值和符号；civilization 更偏大型社会组织和制度成果。"),
    section("4. 阅读里的真实作用", "culture 常解释人们为什么以某种方式生活、相信、表达和组织关系。"),
    section("5. 一句话记住", null, [
      bilingual("Culture is what people cultivate in land, mind, habit, and shared life.", "culture 是人们在土地、心智、习惯和共同生活中培养出来的东西。"),
      item("最核心记忆", "culture = cultivation。"),
    ]),
    sources("culture"),
  ]),
});

patch("power", {
  core_en: "power = ability, strength, authority, or force to act and produce effects",
  core_cn: "power 的核心是能做成事的力量：能力、体力、权力或能量。",
  etymology_en: "From Old French povoir, power, ability, from Latin potere, to be able.",
  etymology_cn: "power 来自古法语 povoir，源头是拉丁 potere = to be able。也就是说，power 的底层不是只指暴力或电力，而是 ability to act：能够行动、能够造成结果。",
  memory_cn: "记 power，就想“能”：有能力让事情发生。",
  extension_cn: "power 可表示力量、能力、权力、功率；possible、potent、potential 都与 pot- 能力线相关。",
  example_en: "Power is the ability to make something happen or prevent it from happening.",
  example_cn: "power 是让某事发生或阻止它发生的能力。",
  components: [
    { part: "potere", en: "to be able", cn: "能够、有能力" },
    { part: "pouvoir", en: "power, ability", cn: "能力、力量" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "power = ability or force to act。"),
    section("1. 词源拆解", "power 和 possible 深处相连，都围绕 can / be able 这个核心。"),
    section("2. 最好记的中文理解", "political power 是政治权力；electric power 是电力；the power to choose 是选择能力。"),
    section("3. power 和 strength", "strength 偏强度和体力；power 更宽，可指权力、能力、能量和作用力。"),
    section("4. 阅读里的真实作用", "power 在政治、物理、心理、技术文本里都高频，关键看它是 authority 还是 energy/ability。"),
    section("5. 一句话记住", null, [
      bilingual("Power is the ability or force that makes action and effects possible.", "power 是让行动和结果成为可能的能力或力量。"),
      item("最核心记忆", "power = ability to act。"),
    ]),
    sources("power"),
  ]),
});

patch("share", {
  core_en: "share = a portion cut off for someone, and to divide or use something jointly",
  core_cn: "share 的核心先是一份被切出来的部分，后来是分给别人、共同拥有或共同使用。",
  etymology_en: "From Old English scearu, division, portion, cutting, from sceran to cut.",
  etymology_cn: "share 来自古英语 scearu，意思是分割、份额、切出来的一部分，背后是 sceran = to cut。这个词的画面很清楚：先把整体切成份，然后每个人得到或共同使用一份。",
  memory_cn: "记 share，就想把一块蛋糕切开分给大家。",
  extension_cn: "share 可表示分享、份额、股票、共同拥有；shareholder、sharing 都与它同线。",
  example_en: "To share is to divide something so that more than one person has a part in it.",
  example_cn: "share 是把某物分开，让不止一个人拥有其中一部分。",
  components: [
    { part: "scearu", en: "division, portion", cn: "分割、份额" },
    { part: "sceran", en: "to cut", cn: "切、分开" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "share = cut portion; take part together。"),
    section("1. 词源拆解", "share 的切分画面很适合记：不是模糊给，而是从整体里分出份额。"),
    section("2. 最好记的中文理解", "share food 是分享食物；market share 是市场份额；share a room 是共用房间。"),
    section("3. share 和 divide", "divide 强调分开动作；share 强调分后参与、拥有或共同使用。"),
    section("4. 阅读里的真实作用", "share 在经济中可指份额/股票，在社交中可指分享信息和资源。"),
    section("5. 一句话记住", null, [
      bilingual("A share is a cut portion, and to share is to let others have a part.", "share 是切出来的一份；to share 是让别人也有一份。"),
      item("最核心记忆", "share = cut a portion。"),
    ]),
    sources("share"),
  ]),
});

patch("area", {
  core_en: "area = an open space, surface, region, or field within boundaries",
  core_cn: "area 的核心是被看作一个范围的空间、表面、地区或领域。",
  etymology_en: "From Latin area, level ground, open space, courtyard, threshing floor.",
  etymology_cn: "area 来自拉丁 area，意思包括平地、空地、院子、打谷场。它的底层不是抽象“领域”，而是一块展开的开放地面。后来它扩展成地区、范围、学科领域、面积。",
  memory_cn: "记 area，就想一块被划出来的平地。",
  extension_cn: "area 可表示地区、范围、面积、领域；areal、arena 在更广处可联想。",
  example_en: "An area is a space mentally or physically marked off as a field.",
  example_cn: "area 是在现实或心里被划出来的一块范围。",
  components: [{ part: "area", en: "level ground, open space", cn: "平地、空地" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "area = marked open space or field。"),
    section("1. 词源拆解", "area 的老画面是平整空地，这能解释为什么它后来指范围和面积。"),
    section("2. 最好记的中文理解", "urban area 是城市地区；research area 是研究领域；surface area 是表面积。"),
    section("3. area 和 region", "region 更偏地理或行政区域；area 更宽，可指任何划定范围。"),
    section("4. 阅读里的真实作用", "area 常用来把空间、主题、专业方向或数值范围框起来。"),
    section("5. 一句话记住", null, [
      bilingual("An area is a marked-off space, whether on land, on a surface, or in thought.", "area 是被划出来的一块范围，可以在土地、表面或思想中。"),
      item("最核心记忆", "area = open marked space。"),
    ]),
    sources("area"),
  ]),
});

patch("million", {
  core_en: "million = a thousand thousands, a very large counted number",
  core_cn: "million 的核心是一千个一千，也就是百万这个巨大计数单位。",
  etymology_en: "From Old French million, from Italian millione, augmentative of mille thousand.",
  etymology_cn: "million 来自意大利语 millione，背后是 Latin mille = thousand，-one 有放大感。字面可理解为“大千”，也就是 thousand thousand。它把数量从普通千级推到百万级。",
  memory_cn: "记 million，就想 mille 是一千，million 是一千的一千。",
  extension_cn: "million 可表示百万、大量；millionaire、millennium、mille- 都可联想。",
  example_en: "A million is a thousand multiplied by a thousand.",
  example_cn: "million 是一千乘一千。",
  components: [
    { part: "mille", en: "thousand", cn: "一千" },
    { part: "-one", en: "augmentative in Italian", cn: "意大利语放大后缀" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "million = thousand thousand。"),
    section("1. 词源拆解", "million 的核心在 mille，一千；millione 就像一个被放大的千。"),
    section("2. 最好记的中文理解", "one million 是一百万；millions of people 是数百万人/大量人群。"),
    section("3. million 和 billion", "million 是 10^6；billion 在现代英语里通常是 10^9。"),
    section("4. 阅读里的真实作用", "million 常用于人口、资金、规模，既可精确也可表示巨大数量。"),
    section("5. 一句话记住", null, [
      bilingual("A million is a thousand thousands, a magnified thousand.", "million 是一千个一千，是被放大的 thousand。"),
      item("最核心记忆", "million = mille enlarged。"),
    ]),
    sources("million"),
  ]),
});

patch("lot", {
  core_en: "lot = a share, portion, fate, or a large amount/group",
  core_cn: "lot 的核心先是一份、一签、一块分配物，后来变成许多、大量。",
  etymology_en: "From Old English hlot, object used to decide by chance, lot, portion, share.",
  etymology_cn: "lot 来自古英语 hlot，最早指抽签用的小物、抽中的份额、命运分配。一个 lot 是分到你名下的一份。后来 lot 可以指一块地、一批货、许多东西，因为它们都像被分成的一份或一组。",
  memory_cn: "记 lot，就想抽签抽到的一份。",
  extension_cn: "lot 可表示许多、一批、一块地、命运；lottery、allot 都与它同线。",
  example_en: "A lot was once a portion assigned by chance before it became a large amount.",
  example_cn: "lot 先是抽签分到的一份，后来才常表示很多。",
  components: [{ part: "hlot", en: "lot, share, object for drawing lots", cn: "签、份额、抽签物" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "lot = assigned portion, then group or large amount。"),
    section("1. 词源拆解", "lot 的命运感很强：抽到哪一份，哪一份就是你的 lot。"),
    section("2. 最好记的中文理解", "a lot of people 是很多人；parking lot 是停车场；his lot in life 是他的命运。"),
    section("3. lot 为什么能表示“很多”", "从一批、一组、一整份扩展到大量，是很自然的量化变化。"),
    section("4. 阅读里的真实作用", "lot 既可非常口语地表示许多，也可在地产、拍卖、命运语境中表示一份。"),
    section("5. 一句话记住", null, [
      bilingual("A lot is a portion assigned or grouped together, which can grow into a large amount.", "lot 是被分配或归成一组的一份，也可扩大成许多。"),
      item("最核心记忆", "lot = assigned share。"),
    ]),
    sources("lot"),
  ]),
});

patch("sense", {
  core_en: "sense = perception, feeling, meaning, or sound judgment",
  core_cn: "sense 的核心是感知：身体感觉到，心智理解到，判断也变得有道理。",
  etymology_en: "From Latin sensus, perception, feeling, meaning, from sentire to feel, perceive.",
  etymology_cn: "sense 来自拉丁 sensus，意思包括感觉、感知、意义，背后是 sentire = feel, perceive。它从身体感官出发，扩展到意义理解和常识判断：你感觉得到，也就能明白。",
  memory_cn: "记 sense，就想感官接收到信号，然后心里懂了。",
  extension_cn: "sense 可表示感觉、意义、道理、判断力；sensitive、sentence、sentiment 都与 sentire 相关。",
  example_en: "Sense begins with perception and grows into meaning and judgment.",
  example_cn: "sense 从感知开始，发展成意义和判断。",
  components: [
    { part: "sentire", en: "to feel, perceive", cn: "感觉、察觉" },
    { part: "sensus", en: "perception, meaning", cn: "感知、意义" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "sense = perception that becomes meaning or judgment。"),
    section("1. 词源拆解", "sense 的根是 sentire，这条线把感觉、意义、情绪和判断连在一起。"),
    section("2. 最好记的中文理解", "sense of smell 是嗅觉；make sense 是讲得通；common sense 是常识。"),
    section("3. sense 和 meaning", "meaning 更专指意义；sense 更像被感知、理解后形成的意义或判断。"),
    section("4. 阅读里的真实作用", "sense 在阅读里要看是感官、意义、方向感还是判断力。"),
    section("5. 一句话记住", null, [
      bilingual("Sense is what perception gives the mind: feeling, meaning, or judgment.", "sense 是感知交给心智的东西：感觉、意义或判断。"),
      item("最核心记忆", "sense = sentire, feel and perceive。"),
    ]),
    sources("sense"),
  ]),
});

patch("lose", {
  core_en: "lose = to be deprived of, fail to keep, misplace, or fail to win",
  core_cn: "lose 的核心是没能留住：东西离开你、找不到了，或胜利没有保住。",
  etymology_en: "From Old English losian, to perish, be lost; related to los destruction, loss.",
  etymology_cn: "lose 来自古英语 losian，意思是失去、毁灭、迷失、变得不可得。它的底层不是简单“不见”，而是某物从你的控制、拥有或成功可能里脱离了。",
  memory_cn: "记 lose，就想手里握着的东西滑出去，留不住。",
  extension_cn: "lose 可表示失去、迷路、输掉、错过；loss、lost、loser 都与它同线。",
  example_en: "To lose is to fail to keep hold of something, whether an object, path, chance, or game.",
  example_cn: "lose 是没能握住某物，可以是东西、道路、机会或比赛。",
  components: [
    { part: "losian", en: "to be lost, perish", cn: "失去、迷失、毁掉" },
    { part: "loss", en: "destruction, loss", cn: "损失、失去" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "lose = fail to keep or remain connected to。"),
    section("1. 词源拆解", "lose 的核心是脱离控制：拥有脱开、方向脱开、胜利脱开。"),
    section("2. 最好记的中文理解", "lose keys 是丢钥匙；lose a game 是输比赛；lose your way 是迷路。"),
    section("3. lose 和 miss", "miss 常指错过或没击中；lose 更强调失去控制、拥有或结果。"),
    section("4. 阅读里的真实作用", "lose 可用于物品、能力、机会、身份、生命、比赛，统一用“没能留住”理解。"),
    section("5. 一句话记住", null, [
      bilingual("To lose is to fail to keep hold of something that slips out of possession, direction, or success.", "lose 是没能留住某物，它从拥有、方向或成功中滑出去。"),
      item("最核心记忆", "lose = fail to keep。"),
    ]),
    sources("lose"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
