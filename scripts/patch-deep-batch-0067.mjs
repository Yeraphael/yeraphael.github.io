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

patch("father", {
  core_en: "father = male parent; by extension, originator, founder, or source",
  core_cn: "father 的核心是“父亲/生发者”：既是男性父母，也可引申为开创者、源头、奠基人。",
  etymology_en: "From Old English faeder, from Proto-Germanic *fader, from Proto-Indo-European *pater-, father.",
  etymology_cn: "father 是印欧语里极古老的亲属称谓，和 Latin pater、Greek pater、Sanskrit pitar 同源。它不靠拆词根记，而靠“父亲=源头/保护/建立者”的文化核心记。",
  memory_cn: "记 father，就想家族关系里的源头人物；抽象用法里，the father of modern science 就是某领域的开创者。",
  extension_cn: "paternal 是父亲的；patriarch 是父权家长/族长；patriot 原义和 fatherland 祖国有关。",
  example_en: "A father is a male parent, and figuratively someone who begins or founds something.",
  example_cn: "father 是父亲，也可指开创某事的人。",
  components: [{ part: "*pater- / faeder", en: "father", cn: "父亲、父系源头" }],
  core: "father = male parent -> founder/source. 核心是“父亲，也就是来源或奠基者”。",
  ety: "father 属于语言最底层的亲属词，跨很多印欧语言都能看到类似形式。因为父亲常被视为家族、权威和起源的象征，它很自然发展出 founder 的引申义。",
  mem: "my father 是我父亲；founding fathers 是建国奠基者；father figure 是父亲般的人。看到 father，不只想亲属，也要想“来源/奠基”。",
  cmp: "father 和 parent：parent 是父母任一方，性别中性；father 明确男性父母，也更容易引申为创始人。",
  read: "阅读里 father 可能出现在家庭、心理、历史、政治语境。Founding Fathers 尤其指美国建国一代的政治奠基人物。",
  one_en: "Father means male parent, and often the person who gives origin to a family, idea, or institution.",
  one_cn: "father 是男性父母，也常指某个家族、思想或制度的源头人物。",
  hook: "father = parent-source-founder.",
});

patch("driver", {
  core_en: "driver = one who drives; a person or force that makes movement happen",
  core_cn: "driver 的核心是“驱动者”：可以是开车的人，也可以是推动变化的因素。",
  etymology_en: "From drive + -er; drive comes from Old English drifan, to force, urge, or impel.",
  etymology_cn: "driver 来自 drive + -er。drive 的古英语 drifan 本来有驱赶、迫使前进的意思。driver 就是让车、人、系统或趋势动起来的那个角色。",
  memory_cn: "记 driver，不只想司机；要想“把东西往前推的人或力量”。",
  extension_cn: "drive 是驾驶、驱动、动力；driving force 是推动力；device driver 是让硬件工作的驱动程序。",
  example_en: "A driver is a person or factor that makes something move or develop.",
  example_cn: "driver 是让某物移动或发展的人员或因素。",
  components: [{ part: "drive", en: "force, urge, move forward", cn: "驱赶、推动、使前进" }, { part: "-er", en: "person or thing that does", cn: "执行者、工具" }],
  core: "driver = one that drives. 核心是“驱动者”。",
  ety: "driver 的关键在 drive。drive 不是温和的 go，而是带推动力：把牛羊赶走、把车开动、把进程推进。因此 driver 可以是司机、驱动程序，也可以是 economic driver 经济驱动力。",
  mem: "bus driver 是公交司机；key driver 是关键推动因素；printer driver 是打印机驱动。所有意思都围绕“让它动起来”。",
  cmp: "driver 和 motor：motor 更偏发动机或动力机制；driver 更偏具体执行驱动的人、程序或因素。",
  read: "考研阅读常见 driver of change/growth，别翻成司机，要理解为推动社会、经济或技术变化的原因。",
  one_en: "A driver is whoever or whatever pushes something into motion.",
  one_cn: "driver 是把某事物推入运动或发展的那个人、程序或因素。",
  hook: "driver = drive + er = mover/impeller.",
});

patch("oil", {
  core_en: "oil = a smooth fatty or mineral liquid used for food, fuel, lubrication, or industry",
  core_cn: "oil 的核心是“油性液体”：滑、可燃、能润滑，也能作为食物、燃料或工业原料。",
  etymology_en: "From Old French oile, from Latin oleum, olive oil, from Greek elaion, olive oil, from elaia, olive tree.",
  etymology_cn: "oil 最早和橄榄油关系很深：Greek elaion、Latin oleum 都指橄榄油。后来从植物油扩大到各种油，包括矿物油、石油、润滑油。",
  memory_cn: "记 oil，就想地中海橄榄被压榨出金黄色液体；再扩展到石油和机器润滑油。",
  extension_cn: "olive oil 是橄榄油；petroleum 是石油；oily 是油腻的；oil painting 是油画。",
  example_en: "Oil began as the name of olive oil and expanded to many smooth, fatty, or combustible liquids.",
  example_cn: "oil 起初常指橄榄油，后来扩大到多种油性或可燃液体。",
  components: [{ part: "oleum / elaion", en: "olive oil", cn: "橄榄油" }],
  core: "oil = smooth fatty liquid. 核心是“油”。",
  ety: "oil 的历史画面是橄榄油，不是一开始就指现代石油。古代地中海生活里，橄榄油用于饮食、照明、护理和宗教仪式，所以 oil 后来能覆盖“可涂、可燃、可润滑”的液体。",
  mem: "cooking oil 是食用油；oil prices 是油价/石油价格；oil the machine 是给机器上油。先抓“滑而可用的液体”，再看语境决定是食用油还是石油。",
  cmp: "oil 和 fat：fat 可指固态或体内脂肪；oil 通常是液态油。petrol/gasoline 是汽油，而 oil 更宽，常指原油或润滑油。",
  read: "阅读里 oil 常连接能源、经济、环境、工业。oil-rich countries 指石油资源丰富国家，不是普通食用油多。",
  one_en: "Oil is a smooth liquid, originally olive oil, now food oil, fuel oil, or lubricant.",
  one_cn: "oil 是光滑油性液体，原指橄榄油，现可指食用油、燃油或润滑油。",
  hook: "oil = oleum = olive oil -> all oils.",
});

patch("anything", {
  core_en: "anything = any single thing, no matter which",
  core_cn: "anything 的核心是“任何一个东西/事情”：不限定是哪一个，只要属于 thing 的范围都可以。",
  etymology_en: "From any + thing.",
  etymology_cn: "anything 是透明合成词：any 表示任意、不限定，thing 表示事情或东西。合在一起就是“任意事情/任何东西”。",
  memory_cn: "记 anything，就想一个空篮子：什么都可以放进来，没有预先指定。",
  extension_cn: "something 是某事；nothing 是没有任何事；everything 是每件事；anything 常用于疑问、否定、条件和“任意”语境。",
  example_en: "Anything means any thing at all, without specifying which thing.",
  example_cn: "anything 表示任何事物，不指定具体是哪一个。",
  components: [{ part: "any", en: "one or some, no matter which", cn: "任意、不限定" }, { part: "thing", en: "object, matter, event", cn: "东西、事情" }],
  core: "anything = any thing. 核心是“不限定的任何事物”。",
  ety: "anything 没有复杂词源，重要的是 any 的开放性。它把范围打开：在疑问句里问是否存在某事；在否定句里否认任何事；在肯定句里强调无论什么都行。",
  mem: "Do you need anything? 是你需要什么吗；I don't know anything 是我什么都不知道；anything is possible 是一切皆有可能。",
  cmp: "anything 和 something：something 暗示存在某个东西；anything 更开放，常用于疑问、否定或任意选择。",
  read: "阅读里 anything 的作用常是扩大或清空范围。not anything = nothing，anything but = 绝不是，这个短语要特别注意。",
  one_en: "Anything means any thing at all, with the choice left open.",
  one_cn: "anything 表示任意事物，具体是哪一个保持开放。",
  hook: "anything = any + thing.",
});

patch("access", {
  core_en: "access = a way of coming to or entering something; the right or ability to use it",
  core_cn: "access 的核心是“接近并进入”：可以是通道，也可以是使用权、接触机会。",
  etymology_en: "From Latin accessus, approach, from accedere, to go to, from ad- to + cedere go.",
  etymology_cn: "access 来自 ad- = to，cedere = go。原始画面是“走向某处”。能走到门口并进去，就有 access；能进入系统、资源、信息，也叫 access。",
  memory_cn: "记 access，就想一扇门和钥匙：有路走过去，有权限进去，才能使用里面的东西。",
  extension_cn: "accessible 是可进入/可获得的；excess 是走出去太多、过量；process、proceed 也和 cedere 的 go 有关。",
  example_en: "Access is the way or permission to reach, enter, or use something.",
  example_cn: "access 是到达、进入或使用某物的路径或权限。",
  components: [{ part: "ad-/ac-", en: "to, toward", cn: "向、朝" }, { part: "cedere/cess", en: "to go, yield", cn: "走、让步" }],
  core: "access = go toward and enter/use. 核心是“进入通达”。",
  ety: "access 的 cess 来自 cedere = go。它先是靠近、通达，后来特别适合现代语境：access data、access the internet、access education。不是拥有本身，而是能不能到达并使用。",
  mem: "internet access 是上网接入；access to education 是受教育机会；gain access 是获得进入权。都可以想成“门打开了”。",
  cmp: "access 和 entrance：entrance 多指具体入口；access 更抽象，可指通道、权限、机会、可达性。",
  read: "阅读里 access 常和 inequality、technology、health care、education 连用，讨论谁能接触资源，谁被挡在门外。",
  one_en: "Access is the ability or route to reach and use something.",
  one_cn: "access 是到达并使用某物的能力、通道或权限。",
  hook: "access = ad + cedere = go toward.",
});

patch("sport", {
  core_en: "sport = play, amusement, or physical competition",
  core_cn: "sport 的核心原来是“从严肃事务中转开去玩”，后来专指体育运动和竞技。",
  etymology_en: "Shortened from disport, from Old French desporter, to amuse or divert, from des- away + porter carry.",
  etymology_cn: "sport 是 disport 的缩短形式。desporter 本来是“把自己从正事中带开”，也就是娱乐、消遣。后来这种消遣中特别重要的一类就是身体运动和竞赛，于是 sport 成了体育。",
  memory_cn: "记 sport，就想人从工作桌前被“带开”，到球场上活动、游戏、比赛。",
  extension_cn: "disport 是嬉戏；sportsmanship 是体育精神；sporting 可指运动的、公平的，也可指冒险娱乐的。",
  example_en: "Sport grew from the idea of amusement into organized physical games and competition.",
  example_cn: "sport 从娱乐消遣发展成有组织的身体游戏和竞技。",
  components: [{ part: "des-/dis-", en: "away", cn: "离开、转开" }, { part: "porter", en: "to carry", cn: "携带、带走" }],
  core: "sport = diversion/play -> athletic competition. 核心是“玩乐中的身体竞技”。",
  ety: "sport 的词源很有画面：dis-port = carry away。人从压力、责任、正事中被带走，去玩、消遣。现代 sport 保留了 play 的快乐，但加入规则、训练、竞争和观众。",
  mem: "play sports 是做运动；sports event 是体育赛事；sport as entertainment 是作为娱乐的体育。它不是一开始就只有“体育课”的意思。",
  cmp: "sport 和 game：game 强调游戏规则和比赛形式，可不一定耗体力；sport 通常强调身体运动、竞技和训练。",
  read: "阅读里 sport 常涉及教育、商业化、健康、民族身份和公平竞争。注意它既是身体活动，也是社会文化产业。",
  one_en: "Sport is play carried away from ordinary work into physical games and competition.",
  one_cn: "sport 是从日常正事中转出来的玩乐，后来发展成身体运动和竞技。",
  hook: "sport < disport = carry away into play.",
});

patch("exist", {
  core_en: "exist = to stand out into being; to be real or present",
  core_cn: "exist 的核心是“站出来成为现实”：不是想象中有，而是在现实中存在。",
  etymology_en: "From Latin exsistere/existere, to stand forth, arise, become, from ex- out + sistere stand, cause to stand.",
  etymology_cn: "exist 来自 ex- = out，sistere = stand。原始画面是从背景或潜在状态中“站出来”，成为可确认的存在。",
  memory_cn: "记 exist，就想一个东西从雾里站出来：以前看不见，现在能确认它真的在那里。",
  extension_cn: "existence 是存在；existent 是存在的；assist、consist、persist、resist 都和 sistere/stand 这条线有关。",
  example_en: "To exist is to stand forth as something real.",
  example_cn: "exist 是作为真实事物站出来、存在着。",
  components: [{ part: "ex-", en: "out", cn: "向外、出来" }, { part: "sistere/st", en: "to stand", cn: "站立、使站住" }],
  core: "exist = stand out into reality. 核心是“真实存在”。",
  ety: "exist 的词源不是静静地 be，而是动态地 stand out。某物从无形、未知或可能性中显出来，站在现实里，这就是 exist。",
  mem: "Does life exist on other planets? 是其他星球是否存在生命；social problems exist 是社会问题确实存在。它强调现实性，而不是评价好坏。",
  cmp: "exist 和 live：live 指生命体活着；exist 更宽，任何真实存在的事物、状态、问题、制度都可 exist。",
  read: "阅读里 exist 常用于论证某现象是否真实存在。作者可能先证明 existence，再讨论原因或影响。",
  one_en: "To exist is to stand out as real in the world.",
  one_cn: "exist 是在世界中作为真实事物站出来。",
  hook: "exist = ex + stand = stand out.",
});

patch("advantage", {
  core_en: "advantage = a position, condition, or feature that puts someone ahead",
  core_cn: "advantage 的核心是“处在前面的位置”：让你更有利、更领先的条件或优势。",
  etymology_en: "From Old French avantage, from avant, before, from Late Latin abante, from ab + ante before.",
  etymology_cn: "advantage 和 avant/advance 的“在前面”画面有关。站在前面、占据前位，就更容易赢，所以 advantage 是优势、有利条件。",
  memory_cn: "记 advantage，就想赛跑起跑时有人站在更靠前的位置：不是已经胜利，而是更有利。",
  extension_cn: "advance 是前进；advanced 是先进的；disadvantage 是劣势；take advantage of 可指利用，也可指占便宜。",
  example_en: "An advantage is something that puts a person or group in a better position.",
  example_cn: "advantage 是把某人或群体放到更有利位置的东西。",
  components: [{ part: "avant/ante", en: "before, in front", cn: "在前、前方" }],
  core: "advantage = position in front. 核心是“领先位置带来的有利”。",
  ety: "advantage 的词源画面是 before/in front。竞争、谈判、学习、技术中，谁处在前面，谁就有更好的机会和条件。因此 advantage 不是单纯“好处”，而是相对于别人或目标的有利位置。",
  mem: "competitive advantage 是竞争优势；have an advantage over others 是比别人有优势；take advantage of an opportunity 是利用机会。",
  cmp: "advantage 和 benefit：benefit 是好处，未必有比较对象；advantage 通常隐含比较，让一方比另一方更有利。",
  read: "阅读里 advantage 常用于比较结构。看到它，要找参照对象：谁 over whom？在哪个方面处于前位？",
  one_en: "An advantage is a front-position condition that makes success easier.",
  one_cn: "advantage 是让成功更容易的前位条件或优势。",
  hook: "advantage = avant/ante = in front.",
});

patch("newspaper", {
  core_en: "newspaper = printed or digital paper carrying news and public information",
  core_cn: "newspaper 的核心是“承载新闻的纸/媒介”：从纸质报纸扩展到新闻机构和数字报。",
  etymology_en: "Compound of news + paper; news is plural-like formation from new, and paper comes from Latin papyrus via French.",
  etymology_cn: "newspaper 是 news + paper。news 来自 new，表示新近发生的消息；paper 来自 papyrus，原指纸草纸。合起来就是把新消息印在纸上的媒介。",
  memory_cn: "记 newspaper，就想早晨送来的那张纸：上面装着昨天到今天刚发生的新事。",
  extension_cn: "newsroom 是新闻编辑室；paper 可指论文、文件、报纸；press 可指新闻界。",
  example_en: "A newspaper is a paper, now also an institution or website, that publishes news.",
  example_cn: "newspaper 是发布新闻的报纸，也可指新闻机构或其网站。",
  components: [{ part: "news", en: "new information", cn: "新消息、新闻" }, { part: "paper", en: "writing/printing material", cn: "纸、印刷载体" }],
  core: "newspaper = news on paper. 核心是“新闻载体”。",
  ety: "newspaper 的构词透明：news 是新近消息，paper 是承载文字的材料。后来即使不再只有纸，newspaper 仍可指报社、报纸品牌或数字版，因为功能没有变：收集并发布公共新闻。",
  mem: "read a newspaper 是看报；local newspaper 是地方报；newspaper industry 是报业。别把 paper 只理解成一张纸，它也能代指媒体机构。",
  cmp: "newspaper 和 magazine：newspaper 通常更频繁、新闻性更强；magazine 更偏专题、评论、生活方式或月刊/周刊形式。",
  read: "阅读里 newspaper 常涉及媒体、舆论、民主监督、商业模式变化。digital newspaper 说明形式变了，news function 仍在。",
  one_en: "A newspaper is a news-carrying paper or media organization.",
  one_cn: "newspaper 是承载并发布新闻的纸质或机构性媒介。",
  hook: "newspaper = news + paper.",
});

patch("remember", {
  core_en: "remember = to bring something back into mind",
  core_cn: "remember 的核心是“把某事重新带回心里”：想起来、记得、别忘。",
  etymology_en: "From Old French remembrer, from Late Latin rememorari, from re- again + memor mindful.",
  etymology_cn: "remember 来自 re- = again，memor = mindful/remembering。词源画面是让记忆再次进入意识：以前在脑中，现在重新想起。",
  memory_cn: "记 remember，就想把掉到脑后的一件事重新拉回眼前。",
  extension_cn: "memory 是记忆；memorial 是纪念物；memorize 是记住；commemorate 是共同纪念。",
  example_en: "To remember is to call something back into the mind.",
  example_cn: "remember 是把某事重新召回脑中。",
  components: [{ part: "re-", en: "again, back", cn: "再次、回来" }, { part: "memor", en: "mindful, remembering", cn: "记忆、记得" }],
  core: "remember = bring back to memory. 核心是“重新想起”。",
  ety: "remember 的结构非常清楚：re + memor。memory 不是新造出来，而是重新被带回意识。由此它可以表示“记得过去”，也可以表示“记得要做某事”。",
  mem: "remember his name 是记得他的名字；remember to lock the door 是记得去锁门；remember doing it 是记得做过。注意 remember to do 和 remember doing 的区别。",
  cmp: "remember 和 recall：remember 更日常，既可表示记得事实也可表示别忘了去做；recall 更正式，更强调主动回想。",
  read: "阅读里 remember 常连接个人经历、历史记忆和认知过程。看到 remember，要判断是回忆过去，还是提醒未来行动。",
  one_en: "To remember is to bring a past fact or future duty back into mind.",
  one_cn: "remember 是把过去事实或未来要做的事带回脑中。",
  hook: "remember = re + memor = memory again.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
