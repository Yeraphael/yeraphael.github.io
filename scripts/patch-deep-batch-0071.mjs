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
const deep = (sections) => ({ sections });
const sources = (word) =>
  section("交叉验证来源", "按 Etymonline 和 Wiktionary 核对后改写成学习解释，不是原文复制。", [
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

patch("response", {
  core_en: "response = an answer or reaction sent back to a call, question, action, or stimulus",
  core_cn: "response 的核心是“回过去的东西”：回答、回应、反应，都是对前面刺激或问题的回声。",
  etymology_en: "From Old French respons and Latin responsum, from respondere; re- back + spondere pledge.",
  etymology_cn: "response 来自拉丁 respondere 的名词线。re- 表示 back，spondere 原本有郑重承诺、担保的意思。最早的画面不是随便说一句，而是对别人的话或要求作出回应、承担回答。",
  memory_cn: "记 response，就想问题像球扔过来，你把回答这个球打回去。",
  extension_cn: "response 可表示回答、反应、响应、应答；respond、responsible、correspond 在更远处都能看到 answer/back 的关系。",
  example_en: "A response is what comes back after a question, event, or stimulus.",
  example_cn: "response 是问题、事件或刺激之后回来的东西。",
  components: [
    { part: "re-", en: "back", cn: "向回、回应" },
    { part: "spondere", en: "to pledge, promise", cn: "承诺、郑重作答" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "response = something sent back as an answer or reaction。"),
    section("1. 词源拆解", "response 的底层是 respondere：向回作答。spondere 的承诺感让 response 不只是声音反弹，而是对前面提问、刺激、要求或事件作出的承担式回应。"),
    section("2. 最好记的中文理解", "answer a question 是回答问题；response to stress 是压力反应；immune response 是免疫系统对入侵物的回应。"),
    section("3. response 和 answer", "answer 多偏具体答案；response 更宽，可以是语言回答，也可以是身体、情绪、市场、制度、机器的反应。"),
    section("4. 阅读里的真实作用", "response 常出现在因果链里：stimulus -> response，policy -> public response，problem -> institutional response。它提示你找前面的触发物。"),
    section("5. 一句话记住", null, [
      bilingual("A response is what comes back after something calls, asks, strikes, or stimulates.", "response 是某物发问、触发、冲击或刺激之后回来的回应。"),
      item("最核心记忆", "response = re + spondere, answer back。"),
    ]),
    sources("response"),
  ]),
});

patch("beyond", {
  core_en: "beyond = on the farther side, past a limit, or outside the reach of something",
  core_cn: "beyond 的核心是“在更远那边”：越过边界、范围、能力或理解之外。",
  etymology_en: "From Old English begeondan, on the other side of; be- by/at + geond yonder.",
  etymology_cn: "beyond 来自古英语 begeondan，意思是在另一边、远的那一边。be- 在这里偏位置关系，geond/yond 表示 yonder、远处那边。它后来从空间上的那边，扩展到抽象边界之外。",
  memory_cn: "记 beyond，就想站在一条线前，beyond 是线外更远的那一侧。",
  extension_cn: "beyond 可表示超过、超出、在远处、非某人所能理解；beyond control、beyond doubt、beyond reach 都是边界外的画面。",
  example_en: "A result beyond expectation lies on the far side of what people expected.",
  example_cn: "beyond expectation 是结果跑到了预期边界之外。",
  components: [
    { part: "be-", en: "by, at, around", cn: "在旁、处于某位置" },
    { part: "yond", en: "yonder, farther there", cn: "远处那边" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "beyond = farther than a point, line, limit, or understanding。"),
    section("1. 词源拆解", "beyond 的古英语 begeondan 很直观：站在这里，看向更远的那边。后来这个“那边”不只指空间，也可以指能力边界、数量边界、认知边界。"),
    section("2. 最好记的中文理解", "beyond the river 是河那边；beyond 100 是超过 100；beyond me 是超出我理解。"),
    section("3. beyond 和 over", "over 常强调越过上方或超过数值；beyond 更强调已经到了边界外面的那一侧，带“够不着、管不了、想不到”的感觉。"),
    section("4. 阅读里的真实作用", "beyond 常提示限制被突破：beyond expectation、beyond control、beyond the scope。它后面的名词通常就是被越过的边界。"),
    section("5. 一句话记住", null, [
      bilingual("Beyond means on the far side of a line, limit, ability, or understanding.", "beyond 是在某条线、限制、能力或理解的更远一侧。"),
      item("最核心记忆", "beyond = be + yond, farther side。"),
    ]),
    sources("beyond"),
  ]),
});

patch("regard", {
  core_en: "regard = to look at, notice, consider, or hold someone or something in a certain view",
  core_cn: "regard 的核心是“带着注意去看”：看待、认为、关注、尊重都从这个动作伸出来。",
  etymology_en: "From Old French regard/regarder, to look at or take notice of; re- intensive + garder look, heed.",
  etymology_cn: "regard 来自古法语 regarder，意思是看、注意、留心。re- 在这里多半是加强作用，garder 和守望、看护、留意相关。所以 regard 的底层不是冷冰冰地想，而是把目光和注意力放到某物上。",
  memory_cn: "记 regard，就想守卫盯着一个方向看：看见、留意、评价。",
  extension_cn: "regard 可表示看作、认为、关注、尊敬；regarding 是关于，disregard 是不理会、不重视。",
  example_en: "To regard a claim as doubtful is to look at it with a doubtful judgment.",
  example_cn: "regard a claim as doubtful 是带着怀疑判断去看这个说法。",
  components: [
    { part: "re-", en: "intensive or back", cn: "加强或回看" },
    { part: "garder", en: "look, heed, guard", cn: "看、留意、守护" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "regard = look at with attention, then judge or value。"),
    section("1. 词源拆解", "regard 的 garder 线把“看”和“守”连在一起：真正关注某物时，你会看着它、留心它，再形成判断或态度。"),
    section("2. 最好记的中文理解", "regard him as a friend 是把他看作朋友；high regard 是高度尊重；in this regard 是在这个方面。"),
    section("3. regard 和 consider", "consider 更偏思考判断；regard 保留了“看待”的画面，常带态度、评价和尊重。"),
    section("4. 阅读里的真实作用", "regard 常连接作者态度：be regarded as、with regard to、in this regard。看到它要判断“谁把谁看成什么”。"),
    section("5. 一句话记住", null, [
      bilingual("To regard is to look at something with attention and form a view of it.", "regard 是带着注意看某物，并形成一种看法。"),
      item("最核心记忆", "regard = attentive looking。"),
    ]),
    sources("regard"),
  ]),
});

patch("reader", {
  core_en: "reader = one who reads, interprets, studies, or receives written meaning",
  core_cn: "reader 的核心是“读的人”：不只是看字，而是把符号解释成意义的人。",
  etymology_en: "From Old English rædere, one who counsels, reads aloud, scholar, interpreter; from rædan read, advise, interpret.",
  etymology_cn: "reader 来自古英语 rædere，原本可指劝告者、朗读者、学者、解释者。它背后的 read 早期不只是“看文字”，还有 advise、interpret、judge 的意义，所以 reader 是把文字或迹象读出意义的人。",
  memory_cn: "记 reader，就想一个人不是扫字母，而是在把符号解码成判断。",
  extension_cn: "reader 可指读者、读本、阅读器、审稿人；readership 表示读者群，e-reader 是电子阅读器。",
  example_en: "A careful reader does not only see words; he interprets how they work.",
  example_cn: "细心的 reader 不只是看见单词，而是理解它们如何起作用。",
  components: [
    { part: "read", en: "read, interpret, advise", cn: "阅读、解释、判断" },
    { part: "-er", en: "person or thing that does", cn: "做某事的人或物" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "reader = the person or device that reads and interprets。"),
    section("1. 词源拆解", "reader 的关键在 read 的旧义：读不是机械看字，而是解释、判断、理解。古英语 rædere 可以是读者，也可以有 adviser/interpreter 的色彩。"),
    section("2. 最好记的中文理解", "article reader 是文章读者；card reader 是读卡器；a school reader 是读本。核心都是从符号里读出信息。"),
    section("3. reader 和 audience", "audience 偏听众或受众；reader 特别强调通过文字、文本或设备读取信息。"),
    section("4. 阅读里的真实作用", "reader 常指文章面向的人，也常用于作者和读者关系。考研阅读里 reader 可能是实际读者，也可能是书、报纸、设备的功能名。"),
    section("5. 一句话记住", null, [
      bilingual("A reader is someone or something that turns written signs into meaning.", "reader 是把书面符号转成意义的人或工具。"),
      item("最核心记忆", "reader = read + er, interpreter of signs。"),
    ]),
    sources("reader"),
  ]),
});

patch("serious", {
  core_en: "serious = weighty, earnest, important, or potentially dangerous",
  core_cn: "serious 的核心是“有重量”：严肃认真、重要，甚至严重到让人警惕。",
  etymology_en: "From Old French serios and Late Latin seriosus, from Latin serius, weighty, important, grave.",
  etymology_cn: "serious 来自拉丁 serius，意思是有分量的、重要的、庄重的。现代 serious 的严肃、认真、严重，都可以理解成“这件事有重量，不能轻飘飘对待”。",
  memory_cn: "记 serious，就想一块重石头放在桌上：没人会拿它当玩笑。",
  extension_cn: "serious 可表示严肃的、认真的、严重的、危险的；seriously 既可表示认真地，也可表示严重到某种程度。",
  example_en: "A serious problem has enough weight to demand attention.",
  example_cn: "serious problem 有足够分量，必须认真处理。",
  components: [{ part: "serius", en: "weighty, important, grave", cn: "有分量的、重要的、庄重的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "serious = weighty enough not to be treated lightly。"),
    section("1. 词源拆解", "serious 的底层是 weighty/grave。把它记成“有重量”，就能统一 serious person、serious illness、serious discussion。"),
    section("2. 最好记的中文理解", "serious student 是认真学生；serious accident 是严重事故；serious question 是不能随便回答的问题。"),
    section("3. serious 和 severe", "serious 强调值得认真对待、有分量；severe 更强调程度重、严厉或痛苦强。"),
    section("4. 阅读里的真实作用", "serious 经常改变语气：作者用 serious 说明问题不是小事，后文通常会给原因、后果或解决方案。"),
    section("5. 一句话记住", null, [
      bilingual("Serious means weighty: important, earnest, or grave enough to require real attention.", "serious 是有重量：重要、认真或严重到需要真正注意。"),
      item("最核心记忆", "serious = weighty/grave。"),
    ]),
    sources("serious"),
  ]),
});

patch("near", {
  core_en: "near = close in distance, time, relation, or likelihood",
  core_cn: "near 的核心是“近”：空间近、时间近、关系近，或差一点就要发生。",
  etymology_en: "From Old English near, closer, nearer, comparative of neah/neh, nigh; influenced by Old Norse naer.",
  etymology_cn: "near 来自古英语 near，本来是 neah/neh 的比较级，意思是更近。后来 near 自己变成了普通的“近”，再产生 nearer 作为新的比较级。它的核心一直是距离被拉短。",
  memory_cn: "记 near，就想两个点之间的距离被压短，越来越靠近。",
  extension_cn: "near 可表示靠近、近似、临近、亲近；nearly 表示几乎，nearby 表示附近。",
  example_en: "A near victory is not a victory, but it comes very close.",
  example_cn: "near victory 不是胜利，但离胜利很近。",
  components: [{ part: "neah / near", en: "nigh, closer", cn: "近、更近" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "near = close to a point, time, person, or result。"),
    section("1. 词源拆解", "near 很古老，本来就是“更近”的比较形式。这个历史很适合记：near 的本能就是缩短距离。"),
    section("2. 最好记的中文理解", "near the school 是在学校附近；near future 是不久的将来；near failure 是差点失败。"),
    section("3. near 和 close", "close 更强调贴近、密切，有时带关闭义；near 更中性，强调距离、时间或可能性接近某点。"),
    section("4. 阅读里的真实作用", "near 常用于时间预测、空间定位、数量近似和结果边缘：near zero、near future、near the end。"),
    section("5. 一句话记住", null, [
      bilingual("Near means the distance to a point, time, person, or result is small.", "near 表示离某个点、时间、人或结果的距离很小。"),
      item("最核心记忆", "near = distance shortened。"),
    ]),
    sources("near"),
  ]),
});

patch("serve", {
  core_en: "serve = to be in service, give help, perform a duty, or be useful for a purpose",
  core_cn: "serve 的核心是“处在服务位置”：为人、制度、目的或功能效力。",
  etymology_en: "From Old French servir, from Latin servire, be a servant or be in service, related to servus slave.",
  etymology_cn: "serve 来自拉丁 servire，原义是做仆人、处于服役或服务状态，和 servus 奴仆相关。后来从身份上的服从，扩展到提供帮助、履行职责、满足用途。",
  memory_cn: "记 serve，就想一个人站在服务岗位上：听命、帮忙、履职、派上用场。",
  extension_cn: "serve 可表示服务、服役、端上食物、发球、起作用；service、servant、deserve、server 都能联想这条线。",
  example_en: "A tool serves a purpose when it does the job that purpose requires.",
  example_cn: "工具 serve a purpose，就是它为某个目的派上了用场。",
  components: [{ part: "servire", en: "to be a servant, be in service", cn: "做仆人、处于服务状态" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "serve = perform service or function for someone or something。"),
    section("1. 词源拆解", "serve 的老底子有 servant/slave 的身份感，所以它不是单纯 help，而是“为某人、某组织、某目的履行职责”。现代语境里这个身份感弱化成服务和功能。"),
    section("2. 最好记的中文理解", "serve customers 是服务顾客；serve in the army 是服役；serve food 是上菜；serve a purpose 是起作用。"),
    section("3. serve 和 help", "help 侧重帮一把；serve 侧重在某个角色、制度或功能中持续效力。"),
    section("4. 阅读里的真实作用", "serve 在学术文章里常常不译成服务，而是“起到……作用”：This example serves to show... 这个例子用来说明。"),
    section("5. 一句话记住", null, [
      bilingual("To serve is to stand in a role that gives duty, help, or useful function.", "serve 是站在某个角色中履行职责、提供帮助或发挥功能。"),
      item("最核心记忆", "serve = be in service。"),
    ]),
    sources("serve"),
  ]),
});

patch("president", {
  core_en: "president = the person who sits before or over a meeting, institution, company, or republic",
  core_cn: "president 的核心是“坐在前面主持的人”：会议、机构、公司或共和国的负责人。",
  etymology_en: "From Latin praesidens, present participle of praesidere, to preside; prae before + sedere sit.",
  etymology_cn: "president 来自拉丁 praesidere：prae = before，sedere = sit。字面画面是坐在前面、坐在上位主持。后来它可指会议主席、机构负责人、大学校长、公司总裁，也可指共和国总统。",
  memory_cn: "记 president，就想一个人坐在桌子前端主持全场。",
  extension_cn: "president 可表示总统、主席、校长、会长、总裁；preside 是主持，presidency 是任期或职位。",
  example_en: "A president is literally the one who sits before others to preside over them.",
  example_cn: "president 字面上就是坐在前面主持众人的人。",
  components: [
    { part: "prae-", en: "before", cn: "在前面" },
    { part: "sedere", en: "to sit", cn: "坐" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "president = the one sitting before others to preside。"),
    section("1. 词源拆解", "president 的 preside 线非常清楚：坐在前面，因此主持、管理、统领。它的现代政治义是后来的制度化用法。"),
    section("2. 最好记的中文理解", "company president 是公司总裁；university president 是大学校长；the President of the United States 是美国总统。"),
    section("3. president 和 chairman", "chairman/chair 强调坐主席位置的人；president 更正式，可用于国家、公司、大学、协会等负责人。"),
    section("4. 阅读里的真实作用", "president 不一定是总统。遇到 president 要看后面的组织：bank、college、association、republic 决定具体译法。"),
    section("5. 一句话记住", null, [
      bilingual("A president is the person seated before others with authority to preside.", "president 是坐在众人前面、拥有主持权的人。"),
      item("最核心记忆", "president = pre + sit, sit before。"),
    ]),
    sources("president"),
  ]),
});

patch("climate", {
  core_en: "climate = the long-term weather pattern of a region, originally a zone shaped by the earth's slope to the sun",
  core_cn: "climate 的核心是“地区长期天气格局”：最早和地球表面相对太阳的倾斜分区有关。",
  etymology_en: "From Old French climat, Latin clima, Greek klima, region or zone, literally slope or inclination, from *klei- to lean.",
  etymology_cn: "climate 来自希腊语 klima，原义是倾斜、斜坡，古代地理学用它指地球表面按太阳角度和昼长划出的区域。后来重点从“地球倾斜带来的区域”转到“某区域长期天气特征”。",
  memory_cn: "记 climate，就想阳光斜着照到地球不同地带，形成不同气候。",
  extension_cn: "climate 可表示气候，也可比喻社会、政治、思想氛围；climate change、political climate 都很高频。",
  example_en: "Climate is not today's weather but the long pattern a region lives under.",
  example_cn: "climate 不是今天的天气，而是一个地区长期处在的天气模式。",
  components: [
    { part: "klima", en: "slope, inclination, zone", cn: "倾斜、斜坡、地带" },
    { part: "*klei-", en: "to lean", cn: "倾斜、倚靠" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "climate = regional long-term weather pattern, originally a sun-angle zone。"),
    section("1. 词源拆解", "climate 的 slope/inclination 画面很有记忆点：地球表面不同纬度接收阳光角度不同，于是有不同气候带。"),
    section("2. 最好记的中文理解", "tropical climate 是热带气候；climate change 是气候变化；political climate 是政治氛围。"),
    section("3. climate 和 weather", "weather 是今天下不下雨、冷不冷；climate 是长期模式。weather 像一天心情，climate 像长期性格。"),
    section("4. 阅读里的真实作用", "climate 在自然科学文本里常指长期气候，在社会科学文本里也可指整体氛围，如 economic climate、cultural climate。"),
    section("5. 一句话记住", null, [
      bilingual("Climate is the long-term pattern of a region, rooted in the old idea of earth zones under the sun.", "climate 是地区长期模式，源头可记成太阳下的地球分区。"),
      item("最核心记忆", "climate = klima, slope/zone -> weather pattern。"),
    ]),
    sources("climate"),
  ]),
});

patch("heart", {
  core_en: "heart = the blood-pumping organ, and by extension the inner center of feeling, courage, memory, or character",
  core_cn: "heart 的核心是“心”：先是泵血器官，再扩展成情感、勇气、记忆和事物中心。",
  etymology_en: "From Old English heorte, from Proto-Germanic *hertan-, from PIE *kerd- heart; cognate with Latin cor and Greek kardia.",
  etymology_cn: "heart 来自古英语 heorte，往上可追到日耳曼语和印欧语的“心”词根。它和拉丁 cor、希腊 kardia 属同源大族，所以 cardio-、cordial 这类词在更远处都能和 heart 接上。",
  memory_cn: "记 heart，就想身体中间跳动的核心；人也把情感、勇气和最深处的想法放进这个核心里。",
  extension_cn: "heart 可表示心脏、内心、勇气、中心、要点；by heart 是凭记忆，heart of the city 是城市中心。",
  example_en: "The heart of an argument is its central point, not the organ in the body.",
  example_cn: "the heart of an argument 是论证的核心点，不是身体里的器官。",
  components: [
    { part: "heorte", en: "Old English heart", cn: "古英语：心" },
    { part: "*kerd-", en: "PIE heart root", cn: "印欧语：心" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "heart = physical heart, then inner center of feeling, courage, memory, or essence。"),
    section("1. 词源拆解", "heart 是英语最古老的身体词之一。古英语 heorte 已经既指心脏，也能指胸膛、灵魂、意志、欲望、勇气、心智。也就是说，很多比喻义不是现代硬造，而是很早就存在。"),
    section("2. 最好记的中文理解", "heart disease 是心脏病；a kind heart 是善良的心；learn by heart 是背熟；the heart of the matter 是问题核心。"),
    section("3. heart 和 mind", "heart 偏情感、勇气、内在中心；mind 偏思考、意识、理性活动。中文都可能说“心”，英文要看是 feeling 还是 thinking。"),
    section("4. 阅读里的真实作用", "heart 在阅读里经常不是器官，而是中心、关键、情感或勇气。看到 heart of，要优先想“核心”；看到 lose heart，要想“失去勇气”。"),
    section("5. 一句话记住", null, [
      bilingual("Heart is the body's central pump and the language's image for inner feeling, courage, and core meaning.", "heart 是身体的中央泵，也是语言里表示内心、勇气和核心意义的图像。"),
      item("最核心记忆", "heart = organ -> inner center。"),
    ]),
    sources("heart"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
