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

const deep = (word, sections) => ({ sections: [...sections, sources(word)] });

patch("sell", {
  core_en: "sell = to give or transfer goods in exchange for money",
  core_cn: "sell 的核心是“把东西交出去，换回钱或价值”。",
  etymology_en: "From Old English sellan, to give, furnish, hand over; the commercial sense developed from giving over for a price.",
  etymology_cn: "sell 来自 Old English sellan，早期核心是 give、hand over，给出、交付。商业社会里，当这种交付和价格交换绑定，就成了“卖”。所以 sell 不是单纯钱，而是“把所有权交给对方”。",
  memory_cn: "记 sell，就想一只手把商品递出去，另一只手收回钱：东西离开你，价值回来。",
  extension_cn: "seller 是卖方；sale 是销售、出售；sell out 是卖光或背叛；resell 是转卖。",
  example_en: "To sell is to hand something over for payment.",
  example_cn: "sell 是把某物交给别人并获得付款。",
  components: [{ part: "sellan", en: "to give, hand over", cn: "给出、交付" }],
  deep_dive: deep("sell", [
    section("Core meaning / 核心义", "sell = hand over for value。核心是“交出去换价值”。"),
    section("1. 词源拆解", "Old English sellan 原先不只商业买卖，而是交付、给予。现代 sell 把这个动作放进市场交换中。"),
    section("2. 最好记的中文理解", "sell a car 是卖车；sell an idea 是推销想法；sell well 是卖得好；sell out 是售罄或出卖原则。"),
    section("3. sell 和 buy", "sell 是卖方视角，东西从自己这里出去；buy 是买方视角，东西进入自己这里。同一笔交易，两边动词不同。"),
    section("4. 阅读里的真实作用", "sell 常在商业、媒体、政治表达中引申为“让别人接受”。sell a policy 不是把政策卖钱，而是把政策包装到别人愿意接受。"),
    section("5. 一句话记住", null, [
      bilingual("Sell means to hand something over in exchange for money or acceptance.", "sell 表示把东西交出去，以换取金钱或接受。"),
      item("最核心记忆", "sell = give over for value."),
    ]),
  ]),
});

patch("note", {
  core_en: "note = a mark that helps you notice, remember, or record something",
  core_cn: "note 的核心是“标记下来以便注意和记住”。",
  etymology_en: "From Latin nota, mark, sign, note; notare means to mark, observe, write down.",
  etymology_cn: "note 来自 Latin nota = mark/sign 标记、记号。做笔记就是把信息标出来；notice 是注意到标记；notable 是值得被标记、值得注意的。",
  memory_cn: "记 note，就想在书页边上做一个小标记：这里重要，以后要记得。",
  extension_cn: "note 可指笔记、便条、音符、注释，也可作动词“注意、记录”；notice、notable、notation 同源。",
  example_en: "A note is a small mark or record that makes something noticed or remembered.",
  example_cn: "note 是让某事被注意或记住的小标记或记录。",
  components: [{ part: "nota/notare", en: "mark, sign; to mark", cn: "标记、记号；做标记" }],
  deep_dive: deep("note", [
    section("Core meaning / 核心义", "note = mark for notice/memory。核心是“记号”。"),
    section("1. 词源拆解", "Latin nota 是标记。note 的笔记、音符、注释、注意都可以从“被标出来的点”理解。"),
    section("2. 最好记的中文理解", "take notes 是记笔记；a short note 是便条；note that... 是注意；musical notes 是音符。"),
    section("3. note 和 record", "note 通常较短，强调提醒和标记；record 更正式，强调保存事实、数据或声音。"),
    section("4. 阅读里的真实作用", "note 作动词时常引出作者强调的信息：It should be noted that... 这意味着后面是需要特别标记的点。"),
    section("5. 一句话记住", null, [
      bilingual("A note is a mark or short record made so something will be noticed or remembered.", "note 是为了让某事被注意或记住而做的标记或短记录。"),
      item("最核心记忆", "note = nota = mark."),
    ]),
  ]),
});

patch("month", {
  core_en: "month = a period of time originally measured by the moon",
  core_cn: "month 的核心是“按月亮周期划出的时间段”。",
  etymology_en: "From Old English monath, month, related to moon; originally a lunar cycle.",
  etymology_cn: "month 来自 Old English monath，和 moon 月亮同源。古人看月亮从新月到满月再回到新月，用这个周期来计算时间，所以 month 的底层是“月亮走完一圈”。",
  memory_cn: "记 month，就想夜空里的月亮变化一轮：这就是一个月的原始钟表。",
  extension_cn: "monthly 是每月的；moon 是月亮；calendar month 是日历月；lunar month 是阴历月。",
  example_en: "A month began as the time measured by one cycle of the moon.",
  example_cn: "month 最初是由月亮一轮变化衡量出来的时间。",
  components: [{ part: "moon/month", en: "moon cycle", cn: "月亮周期" }],
  deep_dive: deep("month", [
    section("Core meaning / 核心义", "month = moon-measured time。核心是“月亮周期”。"),
    section("1. 词源拆解", "month 和 moon 是同源亲戚。现代月份由日历固定，但词源提醒你，月份最早来自天象观察。"),
    section("2. 最好记的中文理解", "this month 是这个月；monthly report 是月报；six-month period 是六个月期间。"),
    section("3. month 和 moon", "moon 是天体，month 是由月亮周期抽象出来的时间单位。一个是物，一个是时间计量。"),
    section("4. 文化背景：月亮和历法", "很多古代历法都依赖月相，因为月亮比太阳季节更容易被日常观察。month 保存了这种古老时间经验。"),
    section("5. 一句话记住", null, [
      bilingual("A month is time once counted by the changing moon.", "month 是曾经按月亮变化来计算的时间。"),
      item("最核心记忆", "month = moon's cycle."),
    ]),
  ]),
});

patch("community", {
  core_en: "community = a group of people sharing place, interests, life, or responsibility",
  core_cn: "community 的核心是“共享某种生活、地点、利益或责任的人群”。",
  etymology_en: "From Latin communitas, community, fellowship, from communis, common, shared by all.",
  etymology_cn: "community 来自 Latin communitas，源头 communis = common/shared 共同的、共享的。它不是简单一群人，而是一群人之间有共同地点、共同利益、共同身份或共同责任。",
  memory_cn: "记 community，就想大家共用一口井、一条街、一个论坛或一套价值：共享把人连成共同体。",
  extension_cn: "common 是共同的；communal 是公共的、共同体的；communicate 也和共同分享信息有关。",
  example_en: "A community is people connected by what they share.",
  example_cn: "community 是被共享之物连接起来的人群。",
  components: [
    { part: "com-", en: "together", cn: "共同、一起" },
    { part: "communis", en: "common, shared", cn: "共同的、共享的" },
  ],
  deep_dive: deep("community", [
    section("Core meaning / 核心义", "community = shared people。核心是“共享连接成群”。"),
    section("1. 词源拆解", "communis 是共同的。community 把 shared place、shared interest、shared identity、shared responsibility 都装进去。"),
    section("2. 最好记的中文理解", "local community 是当地社区；academic community 是学术共同体；online community 是线上社群。"),
    section("3. community 和 society", "society 更大、更制度化；community 更强调成员之间的共同纽带和归属感。"),
    section("4. 阅读里的真实作用", "community 常出现在社会治理、教育、网络、环境文章里。作者常讨论共同体如何互助、冲突或形成身份。"),
    section("5. 一句话记住", null, [
      bilingual("A community is a group formed by shared place, life, interests, or responsibility.", "community 是由共同地点、生活、利益或责任形成的人群。"),
      item("最核心记忆", "community = common sharing."),
    ]),
  ]),
});

patch("demand", {
  core_en: "demand = to ask for something with authority, need, or pressure",
  core_cn: "demand 的核心是“带着权力、需要或压力去要求”。",
  etymology_en: "From Old French demander, from Latin demandare, to entrust, order, from de- + mandare, to commit, command, literally put into one's hand.",
  etymology_cn: "demand 来自 Latin demandare，和 mandare 有关；mandare 可追到 manus 手 + dare 给，画面是“交到某人手里、命令某人承担”。现代 demand 既可指强烈要求，也可指市场需求对供给施加压力。",
  memory_cn: "记 demand，就想一只手把任务压到别人手里：你必须给我、做这个、满足这个需要。",
  extension_cn: "demand 可指要求、需求；demanding 是要求高的；supply and demand 是供求关系。",
  example_en: "Demand is a request backed by need, authority, or pressure.",
  example_cn: "demand 是由需要、权力或压力支撑的要求。",
  components: [
    { part: "manus", en: "hand", cn: "手" },
    { part: "dare/mandare", en: "to give, entrust, order", cn: "给、委托、命令" },
  ],
  deep_dive: deep("demand", [
    section("Core meaning / 核心义", "demand = pressured request/need。核心是“有压力的要求”。"),
    section("1. 词源拆解", "mandare 的古老画面是交到手里、委托命令。demand 比 ask 强，因为它带权威、必要性或市场压力。"),
    section("2. 最好记的中文理解", "demand an explanation 是要求解释；market demand 是市场需求；meet demand 是满足需求。"),
    section("3. demand 和 request", "request 是请求，可以礼貌温和；demand 更强，暗含你必须回应，或现实需求正在施压。"),
    section("4. 阅读里的真实作用", "demand 常在经济和社会文章中出现。它可能是人的要求，也可能是系统需求，如 labor demand、energy demand。"),
    section("5. 一句话记住", null, [
      bilingual("Demand means to require something with pressure, authority, or strong need.", "demand 表示带着压力、权威或强需求去要求某物。"),
      item("最核心记忆", "demand = put a requirement into someone's hands."),
    ]),
  ]),
});

patch("personal", {
  core_en: "personal = belonging to or concerning a particular person",
  core_cn: "personal 的核心是“属于某个具体的人”。",
  etymology_en: "From person + -al; person comes through Latin persona, originally a mask, role, or character, later an individual human being.",
  etymology_cn: "personal 来自 person + -al。person 的源头 Latin persona 原指戏剧面具、角色，后来表示一个具体的人。personal 就是与这个具体人的身份、生活、感受、信息有关。",
  memory_cn: "记 personal，就想舞台上每个人戴着自己的面具和角色：属于这个人的，就是 personal。",
  extension_cn: "person 是人；personality 是人格；personalize 是个性化；personal information 是个人信息。",
  example_en: "Personal means tied to one person's identity, life, or feelings.",
  example_cn: "personal 表示和某个人的身份、生活或感受相连。",
  components: [
    { part: "persona", en: "mask, role, person", cn: "面具、角色、个人" },
    { part: "-al", en: "related to", cn: "与……有关的" },
  ],
  deep_dive: deep("personal", [
    section("Core meaning / 核心义", "personal = person-related。核心是“关乎个人”。"),
    section("1. 词源拆解", "persona 从面具和角色发展成人。personal 表示某事不是抽象群体层面，而是落到具体个人身上。"),
    section("2. 最好记的中文理解", "personal choice 是个人选择；personal experience 是个人经历；personal data 是个人数据；nothing personal 是不是针对你个人。"),
    section("3. personal 和 private", "personal 强调关于个人；private 强调不公开、隐私。personal information 常常也 private，但两者不是完全一样。"),
    section("4. 阅读里的真实作用", "personal 常与 identity、choice、responsibility、privacy 连用。它把宏观问题拉回个体层面。"),
    section("5. 一句话记住", null, [
      bilingual("Personal means connected with a particular person rather than a group or abstraction.", "personal 表示与某个具体个人有关，而不是群体或抽象层面。"),
      item("最核心记忆", "personal = about the person."),
    ]),
  ]),
});

patch("instead", {
  core_en: "instead = in the place of something else",
  core_cn: "instead 的核心是“站到另一个东西的位置上”，所以是反而、代替。",
  etymology_en: "From Middle English in stede, in place; stead means place or position.",
  etymology_cn: "instead 来自 in stead，也就是 in place 在……位置上。stead 是古老的“位置、地点”。所以 instead 不是随便“反而”，而是 A 不占这个位置了，B 来占。",
  memory_cn: "记 instead，就想舞台上原本 A 站的位置，现在换成 B 站在那里。",
  extension_cn: "instead of 是代替、而不是；stead 还在 homestead、steadfast 里留下痕迹。",
  example_en: "Instead means one choice takes the place of another.",
  example_cn: "instead 表示一个选择占据另一个选择的位置。",
  components: [
    { part: "in", en: "in", cn: "在……里面" },
    { part: "stead", en: "place, position", cn: "位置、地点" },
  ],
  deep_dive: deep("instead", [
    section("Core meaning / 核心义", "instead = in place of。核心是“替位”。"),
    section("1. 词源拆解", "in stead 字面就是在某个位置上。instead 表示一个行动、选择、对象替代了原本预期的那个。"),
    section("2. 最好记的中文理解", "drink tea instead 是改喝茶；instead of coffee 是代替咖啡；He stayed home instead 是他反而待在家。"),
    section("3. instead 和 however", "however 是转折连接；instead 是替代关系。A 没发生，B 占了 A 的位置，才是 instead。"),
    section("4. 阅读里的真实作用", "instead 常提示方案替换或论证反向：作者不是只转折，而是在说真正发生的是另一个选择。"),
    section("5. 一句话记住", null, [
      bilingual("Instead means in the place of the expected thing or action.", "instead 表示站到原本预期的事物或行动的位置上。"),
      item("最核心记忆", "instead = in stead = in place."),
    ]),
  ]),
});

patch("challenge", {
  core_en: "challenge = a call to answer, prove, fight, or overcome",
  core_cn: "challenge 的核心是“逼你回应、证明或克服的东西”。",
  etymology_en: "From Old French chalenge, accusation, claim, dispute; from Latin calumnia, accusation, trickery, legal claim.",
  etymology_cn: "challenge 来自 Old French chalenge，早期意思有指控、索赔、争议，源头和 Latin calumnia 有关。后来从法律/争端中的“提出质疑、要求回应”扩展为挑战、难题、邀请竞争。",
  memory_cn: "记 challenge，就想有人站出来说：你能证明吗？你敢应战吗？你能解决吗？",
  extension_cn: "challenge 可指挑战、难题、质疑，也可作动词；challenging 是有挑战性的；challenger 是挑战者。",
  example_en: "A challenge calls on someone to respond with proof, effort, or courage.",
  example_cn: "challenge 要求某人用证明、努力或勇气回应。",
  components: [{ part: "chalenge/calumnia", en: "accusation, claim, dispute", cn: "指控、主张、争议" }],
  deep_dive: deep("challenge", [
    section("Core meaning / 核心义", "challenge = call to respond。核心是“要求回应”。"),
    section("1. 词源拆解", "challenge 早期和指控、争议有关。有人提出质疑或要求，你必须回应；难题也是这样，它逼你拿出能力。"),
    section("2. 最好记的中文理解", "face a challenge 是面对挑战；challenge an idea 是质疑观点；a legal challenge 是法律挑战。"),
    section("3. challenge 和 difficulty", "difficulty 是困难本身；challenge 更像困难向你发出邀请或质疑，要求你证明能力。"),
    section("4. 阅读里的真实作用", "challenge 常在科技、教育、社会变革中出现。它不一定负面，也可表示推动成长的任务。"),
    section("5. 一句话记住", null, [
      bilingual("A challenge is something that calls you to answer, prove, compete, or overcome.", "challenge 是要求你回应、证明、竞争或克服的东西。"),
      item("最核心记忆", "challenge = a call that demands response."),
    ]),
  ]),
});

patch("store", {
  core_en: "store = a supply kept for use, or the place where goods are kept and sold",
  core_cn: "store 的核心是“储备起来以备使用”，后来也指存货所在的商店。",
  etymology_en: "From Old French estor, provisions, supply, from estorer, to furnish, build, restore, ultimately related to Latin instaurare, renew, restore.",
  etymology_cn: "store 来自 Old French estor，指供给、储备，和 estorer 供给、装备有关。先有“储备货物”，再有放货和卖货的地方，所以 store 同时能表示存储和商店。",
  memory_cn: "记 store，就想仓库里一排排货物：存起来，之后要用或卖。",
  extension_cn: "storage 是存储；storehouse 是仓库；restore 是恢复、重建；in store 是即将发生或储备着。",
  example_en: "A store is a kept supply, and then the place that keeps goods.",
  example_cn: "store 先是被保存的供给，后来是保存货物的地方。",
  components: [{ part: "estor/estorer", en: "supply, furnish, store up", cn: "供给、装备、储备" }],
  deep_dive: deep("store", [
    section("Core meaning / 核心义", "store = kept supply。核心是“储备”。"),
    section("1. 词源拆解", "store 的早期重点是 provisions/supply。商店之所以叫 store，是因为那里有储备的商品，可以被购买。"),
    section("2. 最好记的中文理解", "store data 是存储数据；a grocery store 是杂货店；food stores 是食物储备；in store for us 是等待着我们的事。"),
    section("3. store 和 shop", "store 美式英语中常指商店，强调货物储备；shop 英式/美式都可，常强调购买或小店。"),
    section("4. 阅读里的真实作用", "store 在科技文章里常是数据存储，在商业文章里是商店，在环境文章里可能是储存能量或碳。核心都不离“保存起来”。"),
    section("5. 一句话记住", null, [
      bilingual("Store means to keep a supply for later use, or the place where such goods are kept.", "store 表示把供给保存起来以备后用，或保存这些货物的地方。"),
      item("最核心记忆", "store = supply kept."),
    ]),
  ]),
});

patch("check", {
  core_en: "check = to stop, control, or examine by putting something under scrutiny",
  core_cn: "check 的核心是“拦住并核查”，从国际象棋的将军发展到检查、制止。",
  etymology_en: "From chess: Old French eschec, check, from Arabic/Persian shah, king. In chess, check stops the king, then the word expanded to stop, control, examine.",
  etymology_cn: "check 的精彩来源在国际象棋。它经由法语来自波斯/阿拉伯 shah = king 国王。棋局里 check 是“将军”：国王被威胁，必须停下来处理。于是 check 发展出制止、控制、核查、检查的意思。",
  memory_cn: "记 check，就想棋盘上国王被将军：先停住，确认哪里有威胁，再处理。",
  extension_cn: "check 可指检查、核对、制止、支票、对勾；checkmate 是将死；checklist 是检查清单。",
  example_en: "To check is to stop and examine before allowing something to continue.",
  example_cn: "check 是先拦住并检查，再决定是否继续。",
  components: [{ part: "shah/eschec", en: "king in chess; check", cn: "棋中的国王；将军" }],
  deep_dive: deep("check", [
    section("Core meaning / 核心义", "check = stop and examine/control。核心是“拦住核查”。"),
    section("1. 词源拆解", "check 来自象棋术语：king 被攻击时必须回应。这个“必须停下处理”的画面，后来变成检查账目、核对信息、控制增长。"),
    section("2. 最好记的中文理解", "check the answer 是核对答案；check growth 是抑制增长；security check 是安检；check a box 是打勾。"),
    section("3. check 和 examine", "examine 强调仔细检查；check 更强调快速核对、确认或阻止问题继续。"),
    section("4. 文化背景：从 shah 到 checkmate", "checkmate 来自“国王死/无路可走”的棋局表达。check 保留了较轻的阶段：国王还没死，但必须马上停下应对。"),
    section("5. 一句话记住", null, [
      bilingual("Check means to stop, control, or examine something before it can move on.", "check 表示在某事继续之前先拦住、控制或检查。"),
      item("最核心记忆", "check = chess king stopped."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0046: sell, note, month, community, demand, personal, instead, challenge, store, check");
