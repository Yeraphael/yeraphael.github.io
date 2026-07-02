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

patch("benefit", {
  core_en: "benefit = a good effect, advantage, or helpful act",
  core_cn: "benefit 的核心不是抽象“好处”，而是某件事带来的善意效果、利益或帮助。",
  etymology_en: "From Latin benefactum, good deed, from bene well + facere to do, make; later advantage or profit.",
  etymology_cn: "benefit 来自拉丁 bene = well, good，加 facere = do, make 这条线。最早的画面接近 good deed，也就是做出来的好事。后来它从善行扩展成好处、利益、受益。",
  memory_cn: "记 benefit，就想有人做了一件好事，结果真的让别人得到了好处。",
  extension_cn: "benefit 可表示益处、好处、福利、受益；beneficial、benefactor、beneficiary 都与它同线。",
  example_en: "A benefit is a good effect that comes from an action, policy, or relationship.",
  example_cn: "benefit 是行动、政策或关系带出来的有益效果。",
  components: [
    { part: "bene", en: "well, good", cn: "好、善、良好地" },
    { part: "facere", en: "to do, make", cn: "做、制造" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "benefit = good done or good received。"),
    section("1. 词源拆解", "benefit 的核心很清楚：bene + facere，做好事、产生好结果。"),
    section("2. 最好记的中文理解", "health benefit 是健康好处；public benefit 是公共利益；benefit from reading 是从阅读中受益。"),
    section("3. benefit 和 advantage", "advantage 偏有利条件；benefit 更强调实际得到的好处或帮助。"),
    section("4. 阅读里的真实作用", "benefit 在政策、经济、健康、教育文本里常表示某项行动带来的正向结果。"),
    section("5. 一句话记住", null, [
      bilingual("A benefit is the good that is done to someone or received from something.", "benefit 是某人得到的好处，或某事做出来的善果。"),
      item("最核心记忆", "benefit = bene + facere, good done。"),
    ]),
    sources("benefit"),
  ]),
});

patch("low", {
  core_en: "low = not high, near the ground, lower in level, amount, rank, or spirit",
  core_cn: "low 的核心是低：靠近地面、水平低、数量少、地位低或情绪低。",
  etymology_en: "From Old Norse lagr, low, low-lying, from Proto-Germanic *lega-, lying flat or low.",
  etymology_cn: "low 来自古诺斯语 lagr，意思是低的、低洼的。它和 lying low 的画面很近：东西贴近地面、没有升高。后来就自然扩展成数值低、地位低、声音低、情绪低。",
  memory_cn: "记 low，就想东西贴着地面，没起来。",
  extension_cn: "low 可表示低的、少的、低落的、低声的；lower、lowland、below 都可一起联想。",
  example_en: "Low numbers, low voices, and low spirits all share the same downward image.",
  example_cn: "low numbers、low voices、low spirits 都共享同一个向下的画面。",
  components: [{ part: "lagr", en: "low, low-lying", cn: "低的、低洼的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "low = close to the ground or below a normal level。"),
    section("1. 词源拆解", "low 的起点是空间低位，后来低位变成任何尺度上的低。"),
    section("2. 最好记的中文理解", "low price 是低价；low voice 是低声；feel low 是情绪低落。"),
    section("3. low 和 short", "short 偏长度不足；low 偏高度、水平或程度在下面。"),
    section("4. 阅读里的真实作用", "low 常用于数值、地位、音量、情绪、风险、温度等多种尺度。"),
    section("5. 一句话记住", null, [
      bilingual("Low means placed near the ground or below the expected level.", "low 就是靠近地面，或低于预期水平。"),
      item("最核心记忆", "low = lying below。"),
    ]),
    sources("low"),
  ]),
});

patch("program", {
  core_en: "program = something written publicly beforehand, then a planned sequence of actions or instructions",
  core_cn: "program 的核心不是只指软件，而是预先写下、安排好的一套步骤、计划或指令。",
  etymology_en: "From Greek programma, a written public notice, from prographein, to write before; pro before + graphein write.",
  etymology_cn: "program 来自希腊语 programma，原意是预先写下的公告、书面通知：pro- = before，graphein = write。后来它扩展成活动安排、课程计划、广播节目，再到计算机程序。共同点都是预先写好的一套安排。",
  memory_cn: "记 program，就想活动开始前贴出来的那张流程单。",
  extension_cn: "program 可表示项目、计划、节目、程序；programme、programmer、programming 都与它同线。",
  example_en: "A computer program is a modern form of written instructions prepared in advance.",
  example_cn: "computer program 是现代形式的预先写好的指令。",
  components: [
    { part: "pro-", en: "before", cn: "在前、预先" },
    { part: "graphein", en: "to write", cn: "写" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "program = written plan or instructions set beforehand。"),
    section("1. 词源拆解", "program 的核心是 before-writing，不是天生就等于代码。"),
    section("2. 最好记的中文理解", "training program 是培训项目；TV program 是电视节目；program code 是程序代码。"),
    section("3. program 和 plan", "plan 更宽；program 更像被写下并可执行的一套安排。"),
    section("4. 历史记忆点", "从公告、节目单到计算机指令，program 一直保留“预先写好流程”的底层。"),
    section("5. 一句话记住", null, [
      bilingual("A program is a written arrangement prepared before action begins.", "program 是行动开始前就写好、安排好的一套东西。"),
      item("最核心记忆", "program = pro + graph, written beforehand。"),
    ]),
    sources("program"),
  ]),
});

patch("worker", {
  core_en: "worker = one who works, acts, labors, or produces through effort",
  core_cn: "worker 的核心不是某个工厂身份，而是通过劳动和行动产出东西的人。",
  etymology_en: "From work + -er; work from Old English weorc, deed, action, something done.",
  etymology_cn: "worker 是 work + -er。work 来自古英语 weorc，意思包括工作、行为、作品、完成的事。worker 因此是做事的人、劳动者、通过努力让事情发生的人。",
  memory_cn: "记 worker，就想一双手正在把事情做出来。",
  extension_cn: "worker 可表示工人、劳动者、工作者；work、workplace、workforce 都与它同线。",
  example_en: "A worker is defined not only by a job title but by work actually done.",
  example_cn: "worker 不只由职位定义，更由实际做出来的工作定义。",
  components: [
    { part: "work / weorc", en: "deed, action, labor", cn: "行为、工作、劳动" },
    { part: "-er", en: "person who does", cn: "做这件事的人" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "worker = person who performs work。"),
    section("1. 词源拆解", "worker 的核心很直：work 的执行者。重点是 work 本身有 deed/action 的老底子。"),
    section("2. 最好记的中文理解", "factory worker 是工厂工人；social worker 是社工；knowledge worker 是知识工作者。"),
    section("3. worker 和 employee", "employee 强调受雇关系；worker 强调劳动和工作行为。"),
    section("4. 阅读里的真实作用", "worker 在经济、社会、劳动权益文本里常代表生产和劳动主体。"),
    section("5. 一句话记住", null, [
      bilingual("A worker is a person whose role is defined by doing work and producing effort.", "worker 是通过做事和付出劳动被定义的人。"),
      item("最核心记忆", "worker = work + er。"),
    ]),
    sources("worker"),
  ]),
});

patch("market", {
  core_en: "market = a place or system for buying, selling, and exchange",
  core_cn: "market 的核心不是抽象经济词，而是人们聚到一起买卖交换的场所和机制。",
  etymology_en: "From Latin mercatus, trade, market, from mercari to trade, from merx goods, merchandise.",
  etymology_cn: "market 来自拉丁 mercatus，意思是贸易、市场，背后是 merx = 商品、货物。最早的画面很具体：货物被带到一个地方，人们在那里交换。后来 market 才扩展成市场机制、需求群体、销售范围。",
  memory_cn: "记 market，就想摊位、货物、人声和交换。",
  extension_cn: "market 可表示市场、集市、销路、营销；merchant、merchandise、commerce 在更广处相关。",
  example_en: "A market begins as a place of exchange and grows into a system of demand and trade.",
  example_cn: "market 从交换场所开始，发展成需求和交易系统。",
  components: [
    { part: "merx", en: "goods, merchandise", cn: "货物、商品" },
    { part: "mercatus", en: "trade, market", cn: "贸易、市场" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "market = place or system of exchange。"),
    section("1. 词源拆解", "market 的商品和交易底色很强，它不是先有理论，而是先有货物和交换。"),
    section("2. 最好记的中文理解", "local market 是本地市场；job market 是就业市场；market a product 是营销产品。"),
    section("3. market 和 shop", "shop 是具体店；market 是更大的交换场或需求系统。"),
    section("4. 阅读里的真实作用", "market 在经济文本里常指供需系统，在商业文本里也指目标消费者群体。"),
    section("5. 一句话记住", null, [
      bilingual("A market is where goods, value, and demand meet for exchange.", "market 是货物、价值和需求相遇并发生交换的地方或系统。"),
      item("最核心记忆", "market = goods in exchange。"),
    ]),
    sources("market"),
  ]),
});

patch("teach", {
  core_en: "teach = to show, point out, instruct, and cause someone to learn",
  core_cn: "teach 的核心不是灌输，而是指出、展示、引导别人学会。",
  etymology_en: "From Old English tæcan, to show, point out, instruct, from Proto-Germanic *taikijan, related to token.",
  etymology_cn: "teach 来自古英语 tæcan，意思是展示、指出、教导。它和 token 这条“标记、指示”线有亲缘关系。真正的 teach 像是用标记把东西指出来，让学习者看见并学会。",
  memory_cn: "记 teach，就想手指指向一个标记：看这里。",
  extension_cn: "teach 可表示教、教会、使懂得；teacher、teaching、taught 都与它同线。",
  example_en: "To teach is to make something visible enough that another person can learn it.",
  example_cn: "teach 就是把某物变得足够可见，让别人能学会。",
  components: [
    { part: "tæcan", en: "to show, point out, instruct", cn: "展示、指出、教导" },
    { part: "token link", en: "sign, mark", cn: "标记、符号" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "teach = show the sign or way so learning can happen。"),
    section("1. 词源拆解", "teach 的老底子是 show/point out，这比只记“教”更准确。"),
    section("2. 最好记的中文理解", "teach English 是教英语；teach a lesson 是给一个教训；teach someone how 是教会方法。"),
    section("3. teach 和 train", "teach 偏让人理解和学会；train 偏反复训练技能和反应。"),
    section("4. 阅读里的真实作用", "teach 不只发生在课堂，经历、失败、社会也可以 teach people。"),
    section("5. 一句话记住", null, [
      bilingual("To teach is to point knowledge into view so another person can learn.", "teach 是把知识指到眼前，让别人能学会。"),
      item("最核心记忆", "teach = show and point out。"),
    ]),
    sources("teach"),
  ]),
});

patch("support", {
  core_en: "support = to carry from below, hold up, sustain, or back",
  core_cn: "support 的核心不是口头“支持”，而是从下面托住，让某物不倒、能继续。",
  etymology_en: "From Latin supportare, to carry, convey, bring up, from sub under + portare carry.",
  etymology_cn: "support 来自拉丁 supportare：sub- = under，portare = carry。字面画面就是从下面扛着、托着。后来它扩展成情感支持、资金支持、证据支持、系统支撑。",
  memory_cn: "记 support，就想一只手从下面托住快要掉下来的东西。",
  extension_cn: "support 可表示支持、支撑、赡养、证实；supporter、supportive 都与它同线。",
  example_en: "Evidence supports a claim the way a pillar supports a roof.",
  example_cn: "证据 support 一个观点，就像柱子支撑屋顶。",
  components: [
    { part: "sub-", en: "under", cn: "在下、从下" },
    { part: "portare", en: "to carry", cn: "携带、支撑着带" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "support = carry from underneath so something can stand。"),
    section("1. 词源拆解", "support 的下方托举画面非常清晰，不要只记抽象赞成。"),
    section("2. 最好记的中文理解", "support a family 是养家；support an argument 是支持论点；support a bridge 是支撑桥。"),
    section("3. support 和 help", "help 更泛；support 更像持续托住、供给稳定条件。"),
    section("4. 阅读里的真实作用", "support 在学术写作中常指证据支撑，在社会文本中常指经济或情感支撑。"),
    section("5. 一句话记住", null, [
      bilingual("To support is to carry from below so something can keep standing or continue.", "support 是从下面托住，让某物继续站住或运行。"),
      item("最核心记忆", "support = sub + port, carry under。"),
    ]),
    sources("support"),
  ]),
});

patch("among", {
  core_en: "among = in the middle of a group, surrounded by several others",
  core_cn: "among 的核心是在一群之中，被多个对象围在里面。",
  etymology_en: "From Old English on gemang, in a crowd, in a mixture; from gemang crowd, mixture, assembly.",
  etymology_cn: "among 来自古英语 on gemang，意思是在一群人或混合物中。gemang 带 crowd、mixture、assembly 的感觉。所以 among 不是两者之间，而是进入一群、一堆、一个集合内部。",
  memory_cn: "记 among，就想站在人群中间，四周都是人。",
  extension_cn: "among 可表示在……之中、在……之间分配；amongst 是变体。",
  example_en: "A word lives among other words, not alone in a dictionary box.",
  example_cn: "一个词生活在其他词之中，而不是孤零零躺在词典格子里。",
  components: [
    { part: "on gemang", en: "in a crowd or mixture", cn: "在人群或混合物中" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "among = inside a group or mixture。"),
    section("1. 词源拆解", "among 的核心是 crowd/mixture，不是简单位置点。"),
    section("2. 最好记的中文理解", "among students 是在学生中；share among friends 是在朋友之间分享。"),
    section("3. among 和 between", "between 常用于两者或清晰分开的对象之间；among 更像在一群内部。"),
    section("4. 阅读里的真实作用", "among 常用于群体、类别、样本、共同体内部的分布和关系。"),
    section("5. 一句话记住", null, [
      bilingual("Among means placed within a group, crowd, or mixture rather than between two clear points.", "among 是处在一群或混合体内部，而不是两个清晰点之间。"),
      item("最核心记忆", "among = in a crowd。"),
    ]),
    sources("among"),
  ]),
});

patch("kind", {
  core_en: "kind = a natural group or sort, and by extension friendly, gentle, kin-like",
  core_cn: "kind 有两条相连的核心：一是种类、本性；二是像亲族一样友善、温和。",
  etymology_en: "From Old English gecynd, nature, race, kind, from kin; adjective kind developed from natural, native, then friendly.",
  etymology_cn: "kind 来自古英语 gecynd，意思是自然、本性、种族、种类，背后和 kin = 亲属 同线。形容词 kind 的“仁慈”义也很有画面：像对待自己同族、亲人那样自然友善，于是 kind 从本性/同类发展出温和、善良。",
  memory_cn: "记 kind，一边想“同类”，一边想“像亲人一样待人”。",
  extension_cn: "kind 可表示种类、仁慈的；kin、kindness、mankind 都可一起记。",
  example_en: "Kindness is, historically, behavior that treats another as one of your own kind.",
  example_cn: "kindness 从历史感觉上看，是把别人当作同类、亲族来对待。",
  components: [
    { part: "kin", en: "family, relatives", cn: "亲属、家族" },
    { part: "gecynd", en: "nature, kind, race", cn: "本性、种类、族类" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "kind = natural sort; kin-like gentleness。"),
    section("1. 词源拆解", "kind 的两个现代义不是毫无关系。种类/本性来自 kin 线，仁慈义来自像同族一样自然友善。"),
    section("2. 最好记的中文理解", "a kind of bird 是一种鸟；a kind person 是善良的人。"),
    section("3. kind 和 type", "type 更分类学、模板感；kind 更自然、更日常，也能带本性意味。"),
    section("4. 阅读里的真实作用", "kind 在阅读中要先判断是名词“种类”，还是形容词“仁慈的”。"),
    section("5. 一句话记住", null, [
      bilingual("Kind means a natural sort, and kind behavior treats others as kin.", "kind 是自然种类；kind 的行为则像对待亲族一样对待别人。"),
      item("最核心记忆", "kind = kin, nature, gentle to one's kind。"),
    ]),
    sources("kind"),
  ]),
});

patch("friend", {
  core_en: "friend = one who loves, favors, supports, or stands close in affection",
  core_cn: "friend 的核心不是通讯录联系人，而是带着爱、善意和支持站在你这边的人。",
  etymology_en: "From Old English freond, friend, lover, present participle of freogan, to love, favor.",
  etymology_cn: "friend 来自古英语 freond，本来可指朋友、爱人，背后动词 freogan = love, favor。也就是说，friend 的老底子是 love/favor：不是熟人而已，而是对你有善意、愿意站在你这边的人。",
  memory_cn: "记 friend，就想 favor：这个人对你有善意，站你这边。",
  extension_cn: "friend 可表示朋友、支持者；friendly、friendship、befriend 都与它同线。",
  example_en: "A friend is someone whose favor and care are directed toward you.",
  example_cn: "friend 是把善意和关照朝向你的人。",
  components: [
    { part: "freond", en: "friend, lover", cn: "朋友、爱人" },
    { part: "freogan", en: "to love, favor", cn: "爱、偏爱、善待" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "friend = one who loves or favors you。"),
    section("1. 词源拆解", "friend 的历史比“熟人”深得多，它背后是 love and favor。"),
    section("2. 最好记的中文理解", "close friend 是亲密朋友；make friends 是交朋友；friend of the environment 是环境支持者。"),
    section("3. friend 和 acquaintance", "acquaintance 是认识的人；friend 是带善意、支持和情感连接的人。"),
    section("4. 阅读里的真实作用", "friend 也可扩展为支持者、盟友，如 a friend of reform。"),
    section("5. 一句话记住", null, [
      bilingual("A friend is someone whose love, favor, or support stands on your side.", "friend 是把爱、善意或支持放在你这边的人。"),
      item("最核心记忆", "friend = one who loves/favors。"),
    ]),
    sources("friend"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
