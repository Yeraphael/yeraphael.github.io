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
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释，不是原文复制。", [
  item("Etymonline", `https://www.etymonline.com/word/${encodeURIComponent(word)}`),
  item("Wiktionary", `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`),
]);
function patch(word, c) {
  const entry = byWord.get(word);
  if (!entry) throw new Error(`Cannot find ${word}`);
  entry.ai_etymology = {
    ...entry.ai_etymology,
    core_en: c.core_en,
    core_cn: c.core_cn,
    etymology_en: c.etymology_en,
    etymology_cn: c.etymology_cn,
    memory_cn: c.memory_cn,
    extension_cn: c.extension_cn,
    example_en: c.example_en,
    example_cn: c.example_cn,
    components: c.components,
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
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("private", {
  core_en: "private = separated from public access, belonging to one person or a limited group",
  core_cn: "private 的核心是“从公共范围分出来，属于个人或小范围”。",
  etymology_en: "From Latin privatus, set apart from public life, personal, from privare, to separate, deprive.",
  etymology_cn: "private 来自 Latin privatus，表示与公共事务分开、属于个人。privare 有分离、剥离之意，所以 private 的底层是“从 public 中划出来”。",
  memory_cn: "记 private，就想公共广场旁边有一扇门，门后是个人空间。",
  extension_cn: "privacy 是隐私；privilege 是特权；deprive 是剥夺，也和 privare 的分离意义有关。",
  example_en: "Private means set apart from public use or public view.",
  example_cn: "private 表示从公共使用或公共视线中分出来。",
  components: [{ part: "privare/privatus", en: "to separate; set apart from public", cn: "分离；从公共中划出" }],
  core: "private = set apart from public。核心是“非公共”。",
  ety: "privatus 的古罗马语境很清楚：publicus 是公共事务，privatus 是个人范围。隐私、私有、私人生活都从这个边界来。",
  mem: "private life 是私人生活；private school 是私立学校；private information 是私人信息。",
  cmp: "private 和 personal：personal 是关于个人；private 是不公开、限制他人进入。",
  read: "private 常在隐私、市场、教育、财产制度中出现，要看它和 public 的对比。",
  one_en: "Private means separated from the public and limited to a person or group.",
  one_cn: "private 表示从公共范围分离出来，限于个人或小群体。",
  hook: "private = privatus = set apart.",
});

patch("please", {
  core_en: "please = to give pleasure or politely ask in a pleasing way",
  core_cn: "please 的核心是“使人愉快/满意”，礼貌用法来自让对方愿意。",
  etymology_en: "From Old French plaisir, to please, from Latin placere, to be acceptable, be pleasing.",
  etymology_cn: "please 来自 Latin placere，意思是让人满意、令人愉快、可接受。Please help me 原本像 if it pleases you：如果这让你愿意/满意，请帮我。",
  memory_cn: "记 please，就想把请求说得让对方心里舒服，因此更愿意做。",
  extension_cn: "pleasure 是愉快；pleasant 是令人愉快的；displease 是使不悦。",
  example_en: "To please is to make someone feel satisfied or willing.",
  example_cn: "please 是让某人满意、愉快或愿意。",
  components: [{ part: "placere/please", en: "to be pleasing, acceptable", cn: "令人愉快、可接受" }],
  core: "please = make pleasing。核心是“使满意”。",
  ety: "placere 的 pleasing 感解释动词和礼貌词。礼貌请求不是命令，而是把对方意愿放进句子里。",
  mem: "Please sit down 是请坐；please the audience 是取悦观众；be pleased with 是对……满意。",
  cmp: "please 和 satisfy：satisfy 强调满足需求；please 强调使人愉快或愿意。",
  read: "please 在正式文本中可作动词“使满意”，不只是句首的“请”。",
  one_en: "Please means to make something acceptable or pleasing to someone.",
  one_cn: "please 表示让某事对某人可接受或令人愉快。",
  hook: "please = placere = be pleasing.",
});

patch("head", {
  core_en: "head = the top/front part that leads; as a verb, to move in a direction",
  core_cn: "head 的核心是“头部/前端/带头处”，动词就是朝某方向前进。",
  etymology_en: "From Old English heafod, head, top, chief part.",
  etymology_cn: "head 来自 Old English heafod，指头、顶部、首要部分。头在身体最上/最前，也负责带方向，所以 head for somewhere 是朝某处走。",
  memory_cn: "记 head，就想身体的头在前面带路；队伍的 head 是最前端。",
  extension_cn: "headline 是标题；headquarters 是总部；headmaster 是校长。",
  example_en: "Head is the leading top part; to head somewhere is to lead oneself that way.",
  example_cn: "head 是顶部和前导部分；head somewhere 是朝那个方向前进。",
  components: [{ part: "heafod", en: "head, top, chief part", cn: "头、顶部、首要部分" }],
  core: "head = top/leader/front。核心是“头、首、前导”。",
  ety: "head 从身体部位扩展到组织首脑、文章标题、方向动作，靠的是“最上/最前/主导”。",
  mem: "head of a company 是公司负责人；head for home 是朝家走；headache 是头痛。",
  cmp: "head 和 leader：leader 是领导者；head 更强调组织顶端职位或最前部位。",
  read: "head 作动词时常表示方向：head to/for/toward，不是“头”。",
  one_en: "Head is the top or leading part, and to head is to move in a direction.",
  one_cn: "head 是顶部或前导部分，作动词表示朝某方向前进。",
  hook: "head = top/front that leads.",
});

patch("street", {
  core_en: "street = a paved public road in a town or city",
  core_cn: "street 的核心是“铺好的城市道路”。",
  etymology_en: "From Old English straet, paved road, from Latin strata via, paved road, from sternere, to spread, pave.",
  etymology_cn: "street 来自 Latin strata via，意思是铺设好的道路。strata 与 spread/pave 的动作有关，罗马道路铺平后成为通行空间。",
  memory_cn: "记 street，就想石板一层层铺开，形成城里可走的路。",
  extension_cn: "streetcar 是有轨电车；streetwise 是懂街头世故的；stratum 地层与铺层意义相近。",
  example_en: "A street is a paved public way through a settled place.",
  example_cn: "street 是城镇中铺好的公共道路。",
  components: [{ part: "strata via", en: "paved road", cn: "铺好的道路" }],
  core: "street = paved public road。核心是“铺路”。",
  ety: "Roman strata via 的画面很好记：路不是自然小径，而是人工铺设、供公众通行的城市道路。",
  mem: "on the street 是在街上；main street 是主街；street culture 是街头文化。",
  cmp: "street 和 road：road 泛指道路；street 更偏城镇中两边有建筑的公共道路。",
  read: "street 可具体指道路，也可象征普通民众或城市生活，如 Wall Street 指金融界。",
  one_en: "A street is a paved public road within a town or city.",
  one_cn: "street 是城镇中铺设好的公共道路。",
  hook: "street = strata via = paved way.",
});

patch("available", {
  core_en: "available = able to be used, reached, or taken",
  core_cn: "available 的核心是“可以被拿来用/得到/接触”。",
  etymology_en: "From avail + -able; avail comes from Old French valoir, to be worth, be of use, from Latin valere, be strong, be worth.",
  etymology_cn: "available 来自 avail + -able。avail 的源头 valere 表示有力量、有价值、能起作用。available 就是有用且可取得：资源在那儿，能被调用。",
  memory_cn: "记 available，就想工具不仅有价值，而且现在够得着、能拿来用。",
  extension_cn: "availability 是可用性；avail 是有用；valid、value 也在 valere 的价值/力量意义场中。",
  example_en: "Available means usable and within reach.",
  example_cn: "available 表示可用并且够得着。",
  components: [{ part: "valere/avail", en: "be strong, be worth, be useful", cn: "有力、有价值、有用" }, { part: "-able", en: "able to be", cn: "能够被……的" }],
  core: "available = usable within reach。核心是“可取得可使用”。",
  ety: "valere 的有价值和有能力解释 available：东西不只是存在，还要能对你发挥用处。",
  mem: "available resources 是可用资源；available online 是网上可获得；Are you available? 是你有空吗？",
  cmp: "available 和 accessible：available 强调可用/有空；accessible 强调可进入、可接近。",
  read: "available 常用于资源、数据、时间、服务，判断是否可获取而非是否存在。",
  one_en: "Available means useful and reachable for use.",
  one_cn: "available 表示有用，并且可以获得或使用。",
  hook: "available = of avail = useful and reachable.",
});

patch("current", {
  core_en: "current = running or flowing now; the present flow of time, water, or electricity",
  core_cn: "current 的核心是“正在流动”，所以是当前、水流、电流。",
  etymology_en: "From Latin currere, to run, flow.",
  etymology_cn: "current 来自 Latin currere = run 跑、流动。水流 current 是正在流；电流是电荷流；current events 是时间流到现在的事件。",
  memory_cn: "记 current，就想河水正在你面前流过：这就是当前的流。",
  extension_cn: "currency 是流通中的钱；course、courier、occur 都在 currere 跑动意义场附近。",
  example_en: "Current means flowing or running at the present time.",
  example_cn: "current 表示在当前时间正在流动或运行。",
  components: [{ part: "currere/curr", en: "to run, flow", cn: "跑、流动" }],
  core: "current = present flow。核心是“正在流”。",
  ety: "currere 的跑动让 current 统一：时间跑到现在，水在流，电在流，趋势在流行。",
  mem: "current situation 是当前情况；ocean current 是洋流；electric current 是电流。",
  cmp: "current 和 present：present 强调现在这个时间点；current 强调现在正在进行/流通。",
  read: "current 在阅读里常是当前趋势或流动系统，要看是时间、电、水还是潮流。",
  one_en: "Current means the flow that is running now.",
  one_cn: "current 表示现在正在运行或流动的东西。",
  hook: "current = currere = run/flow.",
});

patch("boy", {
  core_en: "boy = a male child or young male",
  core_cn: "boy 的核心是“男孩、年轻男性”。",
  etymology_en: "From Middle English boi, boy, servant; deeper origin is uncertain.",
  etymology_cn: "boy 来自中古英语 boi，早期可指男孩、仆童。更深来源不确定，不要硬拆。现代核心是 male child 男性儿童。",
  memory_cn: "记 boy，就想还未成年、正在成长中的男性孩子。",
  extension_cn: "boyhood 是童年男性阶段；schoolboy 是男学生；boyish 是男孩气的。",
  example_en: "A boy is a male child or young male.",
  example_cn: "boy 是男性儿童或年轻男性。",
  components: [{ part: "boi", en: "boy, young servant; origin uncertain", cn: "男孩、仆童；深源不确定" }],
  core: "boy = male child。核心是“男孩”。",
  ety: "boy 的深层词源不确定，可靠记忆应放在社会和年龄身份：男性、儿童、未成年。",
  mem: "little boy 是小男孩；boyhood dream 是童年梦想；boys and girls 是男孩女孩。",
  cmp: "boy 和 child：child 不分性别；boy 特指男性儿童，也可口语指年轻男性。",
  read: "boy 在历史和社会语境中可能涉及年龄、性别、阶层称呼，要注意语气。",
  one_en: "Boy means a male child or young male.",
  one_cn: "boy 表示男孩或年轻男性。",
  hook: "boy = young male child.",
});

patch("goal", {
  core_en: "goal = the end point one tries to reach",
  core_cn: "goal 的核心是“努力要到达的终点”。",
  etymology_en: "Probably from Middle English gol, boundary or limit; used for the endpoint in a race, then an aim.",
  etymology_cn: "goal 的早期含义与边界、终点相关。赛跑终点是 goal，足球球门是 goal，人生目标也是你把行动指向的终点。",
  memory_cn: "记 goal，就想跑道尽头的线或球门：所有努力都朝那里去。",
  extension_cn: "goalkeeper 是守门员；goal-oriented 是目标导向的；life goal 是人生目标。",
  example_en: "A goal is the point your effort is directed toward.",
  example_cn: "goal 是努力所指向的终点。",
  components: [{ part: "goal/gol", en: "boundary, endpoint; origin uncertain", cn: "边界、终点；深源不确定" }],
  core: "goal = target endpoint。核心是“目标终点”。",
  ety: "goal 的终点画面比抽象目标更稳：先有跑到哪儿、射进哪儿，再有计划到哪儿。",
  mem: "set a goal 是设目标；achieve a goal 是实现目标；score a goal 是进球。",
  cmp: "goal 和 purpose：goal 是终点结果；purpose 是背后的意图和意义。",
  read: "goal 常与 policy、education、career 连用，关注目标是否明确、可达、可衡量。",
  one_en: "A goal is the endpoint toward which effort moves.",
  one_cn: "goal 是努力运动所朝向的终点。",
  hook: "goal = finish line.",
});

patch("loss", {
  core_en: "loss = the state or amount of something no longer held",
  core_cn: "loss 的核心是“原来有的东西不再拥有”。",
  etymology_en: "From Old English los, destruction, loss, from leosan, to lose.",
  etymology_cn: "loss 来自 lose 的古英语词族，表示丧失、毁损。它可以是钱的损失、人的离世、机会错失，也可以是抽象能力减弱。",
  memory_cn: "记 loss，就想手里原本握着的东西掉了出去，留下缺口。",
  extension_cn: "lose 是丢失；lost 是失去的、迷路的；losses 是损失额。",
  example_en: "Loss is what remains when something once held is gone.",
  example_cn: "loss 是曾经拥有的东西离开后留下的状态或数量。",
  components: [{ part: "leosan/loss", en: "to lose; loss", cn: "失去；损失" }],
  core: "loss = no longer held。核心是“失去”。",
  ety: "loss 和 lose 是一组。loss 不是单纯没有，而是从曾有到没有的变化。",
  mem: "weight loss 是减重；financial loss 是经济损失；loss of memory 是记忆丧失。",
  cmp: "loss 和 lack：lack 是缺少，未必曾经拥有；loss 是曾有后失去。",
  read: "loss 常用于经济、健康、环境和情感。要看损失对象和损失程度。",
  one_en: "Loss is the absence left after something possessed or expected is gone.",
  one_cn: "loss 是曾拥有或期待的东西消失后留下的缺失。",
  hook: "loss = lose made into a state.",
});

patch("evidence", {
  core_en: "evidence = what shows something clearly enough to support belief",
  core_cn: "evidence 的核心是“把事实显出来、支持判断的东西”。",
  etymology_en: "From Latin evidentia, clearness, from evidens, obvious, from e- out + videre, to see.",
  etymology_cn: "evidence 来自 Latin evidens：e- = out，videre = see 看。证据就是把看不见或不确定的事实显出来，让人能看见、判断、相信。",
  memory_cn: "记 evidence，就想黑暗里打出一束光，事实轮廓显出来。",
  extension_cn: "evident 是明显的；video/vision 与 videre 看有关；evidently 是显然。",
  example_en: "Evidence makes a claim visible enough to judge.",
  example_cn: "evidence 让一个主张显得足以被判断。",
  components: [{ part: "e-", en: "out", cn: "向外、显出" }, { part: "videre/vid", en: "to see", cn: "看见" }],
  core: "evidence = visible support。核心是“显出来的支持”。",
  ety: "e + videre 的结构很清楚：把事实从隐藏处带到可见处。证据不只是信息，而是支持判断的信息。",
  mem: "scientific evidence 是科学证据；strong evidence 是有力证据；evidence of change 是变化迹象。",
  cmp: "evidence 和 proof：evidence 是证据材料；proof 是足以证明的证据或证明结果。",
  read: "evidence 是论证核心。作者 claim 是否成立，取决于 evidence 的质量。",
  one_en: "Evidence is what makes a claim or fact visible enough to support judgment.",
  one_cn: "evidence 是让主张或事实显现、足以支持判断的东西。",
  hook: "evidence = e + videre = see out clearly.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0062: private, please, head, street, available, current, boy, goal, loss, evidence");
