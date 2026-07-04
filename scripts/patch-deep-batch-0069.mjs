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

patch("sit", {
  core_en: "sit = to rest the body on the lower part, or to be positioned in a place",
  core_cn: "sit 的核心是“身体落座并停在某处”：由坐下扩展为位于、开会、任职。",
  etymology_en: "From Old English sittan, to sit, remain, occupy a seat, from Proto-Germanic *sitjan.",
  etymology_cn: "sit 是古英语底层动作词，表示坐着、停留、占据座位。它的核心不是移动，而是身体或身份在某个位置上稳定下来。",
  memory_cn: "记 sit，就想人把身体重量放到椅子上，位置稳定，不再走动。",
  extension_cn: "seat 是座位；session 是坐在一起开会的一段时间；situation 也有位置、处境的历史关联。",
  example_en: "To sit is to take or keep a resting position in a place.",
  example_cn: "sit 是在某处采取或保持坐着的稳定姿态。",
  components: [{ part: "sittan", en: "to sit, remain", cn: "坐、停留" }],
  core: "sit = settle in a seated position. 核心是“坐定/处在位置上”。",
  ety: "sit 不要硬拆，它是基础身体动作词。坐下意味着身体停住并占据位置，所以 sit later 可表示 sits on a committee 任职、a city sits on a river 位于。",
  mem: "sit down 是坐下；sit still 是坐着不动；the house sits on a hill 是房子坐落在山上。都保留“稳定占位”。",
  cmp: "sit 和 seat：sit 是动作或状态；seat 是座位，也可作动词表示使就座。sit in a seat 是坐在座位上。",
  read: "阅读中 sit 可能不是真坐，而是“位于、任职、开庭”。看主语是人、建筑、机构还是会议。",
  one_en: "To sit is to settle the body, or something by extension, in a fixed position.",
  one_cn: "sit 是让身体或某物稳定处在一个位置上。",
  hook: "sit = settle in place.",
});

patch("seek", {
  core_en: "seek = to go looking for something desired or needed",
  core_cn: "seek 的核心是“主动寻找”：不是碰巧看到，而是带着目标去找。",
  etymology_en: "From Old English secan, to seek, inquire, visit, from Proto-Germanic *sokjan.",
  etymology_cn: "seek 来自古英语 secan，表示寻找、询问、拜访。它强调主动朝目标发起搜索或追求。",
  memory_cn: "记 seek，就想一个人拿着线索出发，不知道答案在哪，但明确要找到它。",
  extension_cn: "seeker 是寻找者；seek out 是找出；forsake 的 sake/seek 关系复杂，学习时不建议硬联。",
  example_en: "To seek is to actively look for something one wants to find.",
  example_cn: "seek 是主动寻找自己想找到的东西。",
  components: [{ part: "secan/seek", en: "look for, inquire", cn: "寻找、询问" }],
  core: "seek = look for with purpose. 核心是“有目标地寻找”。",
  ety: "seek 是古英语基础词，和现代 search 接近，但 seek 更常用于抽象追求：seek help、seek truth、seek approval。",
  mem: "seek advice 是寻求建议；seek employment 是找工作；seek the truth 是追寻真相。它比 look for 更正式、更目标化。",
  cmp: "seek 和 search：search 更强调搜查动作和范围；seek 更强调追求目标，常搭配 help, truth, solution, opportunity。",
  read: "考研阅读中 seek 常体现主体目标：政府 seek to reduce costs，公司 seek profits，个人 seek identity。",
  one_en: "To seek is to look or move toward something with a clear purpose.",
  one_cn: "seek 是带着明确目标去寻找或追求。",
  hook: "seek = purposeful search.",
});

patch("message", {
  core_en: "message = something sent to communicate meaning",
  core_cn: "message 的核心是“被送出去的意思”：从一个人或媒介传到另一个人那里。",
  etymology_en: "From Old French message, from Medieval Latin missaticum, from Latin mittere, to send.",
  etymology_cn: "message 的深层是 mittere = send。它不是普通 words，而是被发送、传递、要让对方接收到的内容。",
  memory_cn: "记 message，就想一张纸条或手机通知：意义被装进去，然后发给别人。",
  extension_cn: "mission 是派遣任务；transmit 是传送；missile 是被发射出去的东西；messenger 是信使。",
  example_en: "A message is meaning sent from a sender to a receiver.",
  example_cn: "message 是从发送者传给接收者的意义内容。",
  components: [{ part: "mittere/miss", en: "to send", cn: "发送、派遣" }, { part: "-age", en: "result or thing", cn: "结果、事物" }],
  core: "message = sent meaning. 核心是“发送出去的信息”。",
  ety: "message 和 mission、transmit 同根，重点是 send。语言、广告、艺术、新闻都可以 carry a message，因为它们把某种意义送到读者或观众那里。",
  mem: "text message 是短信；leave a message 是留言；the message of the film 是电影传达的信息。",
  cmp: "message 和 information：information 是信息内容本身；message 更强调被发送、被表达、被接收的 communicative unit。",
  read: "阅读里 message 常问作者/文本/广告想传递什么。找 message，就是找被包装并送给读者的核心意思。",
  one_en: "A message is meaning packaged and sent to someone.",
  one_cn: "message 是被包装并发送给某人的意义。",
  hook: "message = miss/mittere = sent content.",
});

patch("per", {
  core_en: "per = for each, by means of, or through a unit",
  core_cn: "per 的核心是“穿过每一个单位来计算”：每、按照、经由。",
  etymology_en: "From Latin per, through, by, for each.",
  etymology_cn: "per 来自拉丁语 per，基本意思是 through/by。用于数字时，就是“穿过每一个单位”：per day = 每一天一份。",
  memory_cn: "记 per，就想一个计数器逐格穿过单位：一天一天算、每人每人算、按规则算。",
  extension_cn: "percent 是 per cent 每一百中；permit 原义有让通过；perform 是彻底完成/执行，词源中也含 per。",
  example_en: "Per marks the unit through which a rate is counted.",
  example_cn: "per 标出速率或数量按哪个单位来计算。",
  components: [{ part: "per", en: "through, by, for each", cn: "通过、按照、每" }],
  core: "per = through each unit. 核心是“每/按”。",
  ety: "per 是拉丁介词，语义很薄但很有用：through/by。现代英语中 per 常用于正式数字表达，把总量分摊到单位上。",
  mem: "60 miles per hour 是每小时 60 英里；cost per student 是每个学生成本；as per rules 是按照规则。",
  cmp: "per 和 every：every 更日常，强调每一个；per 更正式，常用于比例、速率、价格和制度表达。",
  read: "阅读里 per 常出现在数据题。看到 per capita, per year, per unit，要马上锁定分母单位。",
  one_en: "Per means by or for each unit in a rate or rule.",
  one_cn: "per 表示在比率或规则中按每个单位计算。",
  hook: "per = through each unit.",
});

patch("promote", {
  core_en: "promote = to move something forward, upward, or into wider support",
  core_cn: "promote 的核心是“往前推”：推动发展、提升职位、宣传推广。",
  etymology_en: "From Latin promovere, to move forward, from pro- forward + movere move.",
  etymology_cn: "promote 来自 pro- = forward，movere = move。原始画面是把某人某事向前推，所以能表示促进、晋升、推广。",
  memory_cn: "记 promote，就想两只手把一个项目、一个人或一个产品往前推到更高更显眼的位置。",
  extension_cn: "motion 是运动；move 是移动；promotion 是晋升/促销；remote 是移到远处。",
  example_en: "To promote is to move a person, idea, product, or process forward.",
  example_cn: "promote 是把人、想法、产品或进程向前推动。",
  components: [{ part: "pro-", en: "forward", cn: "向前" }, { part: "movere/mot", en: "to move", cn: "移动、推动" }],
  core: "promote = move forward. 核心是“推进”。",
  ety: "promote 的 mot 是 move。职位晋升是人在等级中向前/向上移动；政策促进是让发展向前；广告推广是把产品推到公众面前。",
  mem: "promote growth 是促进增长；promote a product 是推广产品；be promoted 是被晋升。三个意思都能用“向前推”统一。",
  cmp: "promote 和 improve：improve 是使变好；promote 是推动它发展或传播，不一定直接改变质量。",
  read: "阅读里 promote 常用于政策目的、商业营销和社会价值。看清楚被推动的是 growth、health、sales 还是 awareness。",
  one_en: "To promote is to push something forward in rank, growth, or public attention.",
  one_cn: "promote 是在等级、发展或公众注意中把某物往前推。",
  hook: "promote = pro + move.",
});

patch("figure", {
  core_en: "figure = a shaped form, a number, or a person seen as a form in a context",
  core_cn: "figure 的核心是“有轮廓的形”：可指形体、图形、数字，也可指人物形象。",
  etymology_en: "From Latin figura, shape, form, figure, from fingere, to form, shape, fashion.",
  etymology_cn: "figure 来自 Latin figura = shape/form，深层 fingere = shape。数字是写出来的形，图形是形，人物也是社会或画面中的一个形象。",
  memory_cn: "记 figure，就想纸上出现一个轮廓：它可能是图形、数字，也可能是一个人的形象。",
  extension_cn: "figurative 是比喻的；configure 是配置成某种形；fiction 同源于 fingere 的“塑造/虚构”。",
  example_en: "A figure is a formed shape, whether visual, numerical, or personal.",
  example_cn: "figure 是形成的形，可以是视觉的、数字的或人物的。",
  components: [{ part: "fingere/fig-", en: "to shape, form, fashion", cn: "塑造、形成" }],
  core: "figure = shaped form. 核心是“形”。",
  ety: "figure 的多义都从 form 来：a human figure 是人形；Figure 1 是图；sales figures 是数字形态的数据；a public figure 是公众视野中的人物形象。",
  mem: "figure out 是想明白，像把模糊问题塑成清楚形状；key figure 是关键人物；figure in a report 是报告中的数字。",
  cmp: "figure 和 number：number 只指数；figure 可指数字，也可指图形、身形、人物，因此更宽。",
  read: "阅读里 figure 容易误判。看搭配：figures 表数据，Figure 2 表图，political figure 表人物，figure out 表理解。",
  one_en: "Figure means a formed shape, extended to numbers, diagrams, and persons.",
  one_cn: "figure 表示成形的轮廓，并扩展到数字、图形和人物。",
  hook: "figure = figura = shaped form.",
});

patch("road", {
  core_en: "road = a prepared way for travel; originally the act or route of riding",
  core_cn: "road 的核心是“供行进的路”：从骑行路线发展为道路。",
  etymology_en: "From Old English rad, a riding, journey, hostile incursion, from ridan, to ride.",
  etymology_cn: "road 和 ride 同源。早期 road 更像“骑行、行程、行进路线”，后来固定为可供人车通行的道路。",
  memory_cn: "记 road，就想马和车反复走过，地面被压出一条可以通行的路线。",
  extension_cn: "roadway 是车行道；railroad 是铁路；roadmap 是路线图；roadside 是路边。",
  example_en: "A road is a route made or used for moving from place to place.",
  example_cn: "road 是为了从一地到另一地而形成或修建的路线。",
  components: [{ part: "rad / ride", en: "riding, journey", cn: "骑行、行程" }],
  core: "road = route for travel. 核心是“行进路线”。",
  ety: "road 的历史画面不是静态地面，而是 movement：人骑马或车辆沿某条路线移动。走得多、修得好，就成了 road。",
  mem: "main road 是主路；on the road 是在路上；road to success 是通向成功之路。抽象用法也保留“路线”。",
  cmp: "road 和 street：road 强调连接地点的道路；street 更强调城镇中两侧有建筑的街道。",
  read: "阅读里 road 可指现实交通，也可隐喻发展路径，如 the road to reform。",
  one_en: "A road is a traveled way, historically tied to riding and journeying.",
  one_cn: "road 是供行进的路线，历史上和骑行、行程有关。",
  hook: "road = ride route.",
});

patch("limit", {
  core_en: "limit = a boundary beyond which something cannot or should not go",
  core_cn: "limit 的核心是“边界线”：到这里为止，不能再超过。",
  etymology_en: "From Latin limes, boundary, border, path between fields.",
  etymology_cn: "limit 来自 Latin limes，表示边界、田地之间的小路或界线。限制就是给范围画边界。",
  memory_cn: "记 limit，就想田地边缘的一条界线：线内可以，线外不行。",
  extension_cn: "limited 是有限的；limitation 是限制；eliminate 另源复杂，但历史上也和门槛/界线意义有远联，学习时不用硬记。",
  example_en: "A limit is the line that marks how far something may go.",
  example_cn: "limit 是标出某事能走多远的边界线。",
  components: [{ part: "limes/limit-", en: "boundary, border", cn: "边界、界线" }],
  core: "limit = boundary line. 核心是“界限”。",
  ety: "limit 的 limes 画面很好记：农田和农田之间有一条界路，过了就越界。数字上是上限，行为上是限制，能力上是极限。",
  mem: "speed limit 是速度限制；within limits 是在限度内；limit damage 是限制损害扩大。",
  cmp: "limit 和 restriction：limit 是边界或上限本身；restriction 更强调外部规则对行为的约束。",
  read: "阅读里 limit 常与 growth、freedom、resources、power 连用。它提示某种扩张遇到了边界。",
  one_en: "A limit is the boundary that marks where something must stop.",
  one_cn: "limit 是标出某事必须停下的边界。",
  hook: "limit = limes = boundary.",
});

patch("sometimes", {
  core_en: "sometimes = at some times, but not always",
  core_cn: "sometimes 的核心是“在某些时候”：不是总是，也不是从不，而是偶尔/有时。",
  etymology_en: "From some + times.",
  etymology_cn: "sometimes 是 some + times。some 表示不确定的一部分，times 表示时间点或次数；合起来就是某些时候。",
  memory_cn: "记 sometimes，就想日历上只有几个日期被圈出来，不是每天都发生。",
  extension_cn: "sometime 可指某个时候；some time 是一段时间；always 是总是；never 是从不。",
  example_en: "Sometimes means on some occasions rather than on every occasion.",
  example_cn: "sometimes 表示在某些场合发生，而不是每次都发生。",
  components: [{ part: "some", en: "an unspecified part", cn: "某些、不确定的一部分" }, { part: "times", en: "occasions", cn: "时候、次数" }],
  core: "sometimes = at some times. 核心是“有些时候”。",
  ety: "sometimes 构词透明，难点在频率位置：它在 always 和 never 中间，表达非稳定、非全覆盖的发生。",
  mem: "Sometimes I agree 是我有时同意；sometimes useful 是有时有用；life is sometimes difficult 是生活有时困难。",
  cmp: "sometimes 和 sometime：sometimes 是频率副词“有时”；sometime 是“某个时候”。some time 分开写是一段时间。",
  read: "阅读里 sometimes 常软化判断，说明作者不想绝对化。它是限定词，影响论证强度。",
  one_en: "Sometimes means at some occasions, not always and not never.",
  one_cn: "sometimes 表示某些时候，既不是总是，也不是从不。",
  hook: "sometimes = some + times.",
});

patch("fear", {
  core_en: "fear = the feeling of danger, threat, or possible harm",
  core_cn: "fear 的核心是“面对危险或可能伤害时的紧张感”：害怕、恐惧、担忧。",
  etymology_en: "From Old English faer, sudden danger or calamity, later the emotion caused by danger.",
  etymology_cn: "fear 来自古英语 faer，早期更偏突然危险、灾祸。后来从外部危险转向内部情绪：危险出现，人心里产生恐惧。",
  memory_cn: "记 fear，就想黑暗中突然听到声响：先有危险感，再有害怕。",
  extension_cn: "fearful 是害怕的/可怕的；fearless 是无畏的；for fear of 是唯恐、以免。",
  example_en: "Fear is the emotion that rises when danger seems near.",
  example_cn: "fear 是危险似乎逼近时升起的情绪。",
  components: [{ part: "faer", en: "danger, calamity", cn: "危险、灾祸" }],
  core: "fear = danger-feeling. 核心是“危险感引起的恐惧”。",
  ety: "fear 的老词义先是 danger，再是 emotion。这能帮你理解 fear 不只是胆小，而是人对威胁的预警反应。",
  mem: "fear of failure 是害怕失败；without fear 是无所畏惧；for fear that 是唯恐。fear 可以是情绪，也可以作动词。",
  cmp: "fear 和 anxiety：fear 常有较明确的威胁对象；anxiety 更常是持续、不确定、弥散的焦虑。",
  read: "阅读里 fear 常被用来解释行为：人们因恐惧风险、失业、变化而做出选择。注意 fear 的对象是什么。",
  one_en: "Fear is the feeling produced by real or imagined danger.",
  one_cn: "fear 是真实或想象危险引发的情绪。",
  hook: "fear = danger felt inside.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
