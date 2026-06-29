import fs from "node:fs";
import path from "node:path";

const dataDir = "data";
const fileName = fs.readdirSync(dataDir).find((name) => name.includes("AI") && name.includes("词源") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find data/AI词源.json");
const filePath = path.join(dataDir, fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const sources = (word) => section("交叉验证来源", "按 Etymonline 与 Wiktionary 核对后改写成学习解释；不是原文复制。", [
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
    verification: { status: "verified", sources: [`https://www.etymonline.com/word/${word}`, `https://en.wiktionary.org/wiki/${word}`] },
  };
}

patch("company", {
  core_en: "company = people who share presence, bread, work, or organized association",
  core_cn: "company 的核心不只是“公司”，而是一起相处、同行、共事的一群人；后来才强烈发展为商业组织。",
  etymology_en: "From Old French compagnie, from Late Latin companio/compania, literally those who share bread, from com with plus panis bread.",
  etymology_cn: "company 来自古法语 compagnie，源头是后期拉丁 companio / compania，字面是“共食面包的人”：com = 一起，panis = 面包。",
  memory_cn: "记 company 最好记“shared bread”：一起吃面包的人，后来变成伙伴、同伴、公司。",
  extension_cn: "company 可指陪伴、同伴、来客、连队、公司、陪同；companion 与它同根。",
  example_en: "Good company can make hard learning feel lighter.",
  example_cn: "好的陪伴能让困难的学习变得轻一些。",
  components: [
    { part: "com-", en: "with, together", cn: "一起、共同" },
    { part: "panis", en: "bread", cn: "面包" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "company = shared presence。最早画面不是工商注册，而是“和谁一起坐在桌边吃面包”。"),
    section("1. 词源拆解", "company 来自 Late Latin companio/compania，经 Old French compagnie 进入英语。companion、company 同根，字面都是“bread-fellow”。"),
    section("2. 最好记的中文理解", "keep someone company 是陪伴某人；a publishing company 是出版公司；in company with 是与……一道。"),
    section("3. 从伙伴到公司", "先有一起生活/同行的人群，再发展成有组织的商团、行会、军队单位，最终是现代 company。"),
    section("4. 文化画面", "一起吃面包是最古老也最温暖的社会关系之一，所以 company 先是 companionship，再是 corporate company。"),
    section("5. 一句话记住", null, [bilingual("Company began as people who shared bread together.", "company 最早是一起分享面包的人。"), item("最核心记忆", "company = shared bread -> companions -> corporation。")]),
    sources("company"),
  ]),
});

patch("conversation", {
  core_en: "conversation = turning with others in shared talk, exchange, or way of living",
  core_cn: "conversation 的核心不只是“对话”，而是人与人一起转向、来回交换，先是共同生活/交往，后是交谈。",
  etymology_en: "From Latin conversatio, intercourse, way of life, from conversari, to live with, keep company with, literally to turn around with.",
  etymology_cn: "conversation 来自拉丁 conversatio，早期意思有交往、共同生活、行为方式；源自动词 conversari = 与……一起相处、往来，字面可理解为“和别人一起转动/来往”。",
  memory_cn: "记 conversation 不要只想说话，而要想两个人围着一个话题来回转、互动。",
  extension_cn: "conversation 可指对话、交往、互动、交谈风格；converse 与它同根。",
  example_en: "A real conversation about a word moves back and forth between form, use, and history.",
  example_cn: "关于一个词的真正对话，会在形式、用法和历史之间来回移动。",
  components: [
    { part: "con-", en: "with, together", cn: "一起" },
    { part: "versare", en: "to turn, turn about repeatedly", cn: "转动、反复转" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "conversation = turning together。真正的 conversation 不是单向广播，而是双方围着某个主题来回转动。"),
    section("1. 词源拆解", "conversation 来自 Latin conversatio，源自动词 conversari。这个动词原义可理解为 live with / keep company with / turn around with。"),
    section("2. 最好记的中文理解", "conversation 是来回交流。不是一个人宣布，而是双方互动、回应、转向。"),
    section("3. 早期义为何不是纯“对话”", "拉丁和中世纪用法里 conversation 还可表示生活方式、交往方式，因为和别人一起相处本身就包含持续互动。"),
    section("4. 阅读里的真实作用", "conversation 常可引申为 broader exchange，比如 national conversation，不一定只是面对面聊天。"),
    section("5. 一句话记住", null, [bilingual("Conversation is people turning together in shared exchange.", "conversation 是人们在共同交换中彼此转向。"), item("最核心记忆", "conversation = turn with others。")]),
    sources("conversation"),
  ]),
});

patch("problem", {
  core_en: "problem = something thrown forward as an obstacle, question, or challenge",
  core_cn: "problem 的核心不是泛泛“问题”，而是有个东西挡在前面，需要解决、回答或越过去。",
  etymology_en: "From Greek problema, obstacle, task, question proposed for solution, from proballein, to throw forward, from pro forward plus ballein throw.",
  etymology_cn: "problem 来自希腊语 problema，原义是障碍物、被提出待解的问题；源自动词 proballein = 向前抛出，pro = 向前，ballein = 投掷。",
  memory_cn: "记 problem 就想路上被扔出一块石头，挡在前面，你必须处理它。",
  extension_cn: "problem 可指难题、争议、麻烦、数学题、研究问题和社会问题。",
  example_en: "A false etymology solves no problem; it only hides the real one.",
  example_cn: "错误词源解决不了问题，它只会掩盖真正的问题。",
  components: [
    { part: "pro-", en: "forward", cn: "向前" },
    { part: "ballein", en: "to throw", cn: "投掷、抛出" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "problem = obstacle set in front。这个词天生就有“挡在你前面”的画面。"),
    section("1. 词源拆解", "problem 来自 Greek problema，经 Latin problema 进入英语。problema 来自 proballein：pro- forward + ballein throw。"),
    section("2. 最好记的中文理解", "problem 既可以是外部障碍，也可以是被提出等待回答的 question。"),
    section("3. problem 和 question", "question 偏追问和待回答；problem 更偏难点和阻碍。两者能重叠，但核心不同。"),
    section("4. 阅读里的真实作用", "problem may mean obstacle, difficulty, or issue under discussion。要看它是实际困难，还是待研究的核心问题。"),
    section("5. 一句话记住", null, [bilingual("A problem is something thrown in front of you to answer, solve, or overcome.", "problem 是被抛到你面前，需要回答、解决或克服的东西。"), item("最核心记忆", "problem = obstacle thrown forward。")]),
    sources("problem"),
  ]),
});

patch("university", {
  core_en: "university = a whole learned community organized for study",
  core_cn: "university 的核心不只是“大学校园”，而是一个围绕学习组织起来的整体共同体。",
  etymology_en: "From Medieval Latin universitas, the whole, aggregate, corporation, from universus whole; in medieval use, a corporation of masters and students.",
  etymology_cn: "university 来自中世纪拉丁 universitas，原义是整体、总和、团体、法人共同体，来自 universus = 整体的。中世纪时它特指师生共同组成的学术共同体。",
  memory_cn: "记 university 不要只想楼和校门，要想一整个学习共同体：masters + students。",
  extension_cn: "university 可指大学、大学系统、大学共同体，也和 universe、universal 同根。",
  example_en: "A university is not only a place, but a community built around learning.",
  example_cn: "大学不只是一个地方，更是围绕学习建立的共同体。",
  components: [
    { part: "universus", en: "whole, entire", cn: "整体、全部" },
    { part: "-itas", en: "quality/corporate noun", cn: "性质/整体名词后缀" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "university = learned whole/community。它先是共同体，再是机构。"),
    section("1. 词源拆解", "university 来自 Medieval Latin universitas。这个词早期并不只指学校，也指 corporation、guild、collective body。"),
    section("2. 最好记的中文理解", "大学的核心不是几栋楼，而是一群因学习和授课组织起来的人。"),
    section("3. 历史背景", "中世纪大学首先是“masters and scholars”的法人共同体。Oxford 等老校文件里仍保留这种观念。"),
    section("4. university / college", "college 可是大学内学院，也可独立高等院校；university 更强调整体高等教育共同体。"),
    section("5. 一句话记住", null, [bilingual("A university originally meant a whole corporate community of teachers and students.", "university 最初指由教师和学生组成的整体共同体。"), item("最核心记忆", "university = universitas, the learned whole。")]),
    sources("university"),
  ]),
});

patch("human", {
  core_en: "human = of people, earthly persons, or the qualities belonging to them",
  core_cn: "human 的核心不是抽象“人类”，而是属于人的、尘世中的、具有人之特征的。",
  etymology_en: "From Latin humanus, of man, human, humane, learned, civilized; probably linked to homo and possibly to humus/earthling ideas, though details are not fully settled.",
  etymology_cn: "human 来自拉丁 humanus，意思包括人的、人性的、仁慈的、有教养的。它和 homo 这条“人”线密切相关，也常被联系到 humus/earth 的“地上的存在者”感觉，但细节并不完全一致定论。",
  memory_cn: "记 human 就想“earthly people”：不是神，而是生活在地上的人，带着有限、情感、文明和脆弱。",
  extension_cn: "human 可指人类的、人性的、有人情味的，也可作名词指人。",
  example_en: "A human explanation respects both accuracy and memory.",
  example_cn: "一种有人味的解释，会同时尊重准确性和记忆。",
  components: [
    { part: "humanus", en: "human, humane, refined", cn: "人的、仁慈的、有教养的" },
    { part: "homo / earthling line", en: "man, person, earthly being", cn: "人、地上的存在者" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "human = belonging to people。它既是生物意义的人，也是情感、教养、仁慈等“人性”的载体。"),
    section("1. 词源拆解", "human 来自 Latin humanus，经法语进入英语。Etymonline 指它与 homo “man/human”相关，也常联系到 earthling 的观念，但音变细节并非完全 settled。"),
    section("2. 最好记的中文理解", "human rights 是人的权利；human error 是人的失误；be more human 是更有人情味。"),
    section("3. human 和 humane", "human 是人的；humane 是仁慈的、人道的。二者同源，但现代用法分工明显。"),
    section("4. 文化画面", "把 human 想成地上的存在者很有帮助：有限、会犯错、也会关怀他人。"),
    section("5. 一句话记住", null, [bilingual("Human means of people, with all the earthly limits and qualities of being a person.", "human 表示属于人，带着作为地上之人的全部局限与特质。"), item("最核心记忆", "human = earthly person / of people。")]),
    sources("human"),
  ]),
});

patch("state", {
  core_en: "state = the way something stands: condition, position, political body, or formal declaration",
  core_cn: "state 的核心是“站立的样子”：某物处于什么状态、站在什么位置，后来也指国家和陈述。",
  etymology_en: "From Latin status, standing, position, condition, public order, from stare to stand.",
  etymology_cn: "state 来自拉丁 status = 站立、位置、状态、等级、公共秩序，源自动词 stare = 站立。英语里的 status、state、station 都和这条“站立/定位”线有关。",
  memory_cn: "记 state 就想一个东西站定之后呈现的样子：物体的状态、人的身份、国家的形态、正式声明。",
  extension_cn: "state 可指状态、州、国家、政府、正式陈述；作动词表示陈述。",
  example_en: "The current state of the data does not support that conclusion.",
  example_cn: "数据当前的状态并不支持那个结论。",
  components: [
    { part: "stare", en: "to stand", cn: "站立" },
    { part: "status", en: "standing, position, condition", cn: "站立状态、位置、条件" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "state = standing condition。无论是状态还是国家，都可理解为“站定成形的样子”。"),
    section("1. 词源拆解", "state 来自 Latin status，经法语进入英语。status 源自动词 stare = to stand。"),
    section("2. 最好记的中文理解", "state of mind 是心理状态；state government 是州政府/国家政体；state the reason 是把理由正式说出来。"),
    section("3. 为什么 state 会有“国家”义", "一个政治共同体如果“站住了、成形了”，就成为 state。这里是秩序和公共体的引申。"),
    section("4. 阅读里的真实作用", "state 常需判断词性：the state of X 是状态；the State 是国家/政府；to state 是陈述。"),
    section("5. 一句话记住", null, [bilingual("State is the way something stands as a condition, order, or public body.", "state 是某物站定后呈现的状态、秩序或公共体。"), item("最核心记忆", "state = what stands / how it stands。")]),
    sources("state"),
  ]),
});

patch("want", {
  core_en: "want = to lack, and therefore need or desire",
  core_cn: "want 的核心历史上先是“缺少”，后来才强烈发展成“想要”。",
  etymology_en: "From Old Norse vanta, to lack, be wanting, from Proto-Germanic *wanen; the desire sense became strong later in English.",
  etymology_cn: "want 来自古诺斯语 vanta = 缺少、匮乏、需要，源于日耳曼语 *wanen。现代口语里强烈的“想要”义是在英语里后来扩大的，早期更像“缺这个”。",
  memory_cn: "记 want 不要只想“我想要三明治”，要先想“我缺它，所以我要它”。",
  extension_cn: "want 可表示想要、需要、缺少、匮乏、通缉；wanted 也是“被通缉的”。",
  example_en: "What learners want is often shaped by what they feel they lack.",
  example_cn: "学习者想要什么，往往取决于他们感觉自己缺什么。",
  components: [
    { part: "Old Norse vanta", en: "to lack, be without", cn: "缺少、没有" },
    { part: "lack -> desire", en: "what is missing becomes what is wanted", cn: "缺口引出欲望" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "want = lack before desire。欲望从缺口里长出来。"),
    section("1. 词源拆解", "want 进入英语时首先表示 be lacking、be deficient。Etymonline 明确指出 desire/wish for 的意义是后来才增强。"),
    section("2. 最好记的中文理解", "I want water 的深层感觉原本不是“我随便想要”，而是“我缺水/我需要水”。"),
    section("3. want 和 need", "want 可以较轻，表示愿望；need 更硬，表示必要。但 want 的历史深处其实也很接近 lack/need。"),
    section("4. 阅读里的真实作用", "wanted reforms、wanted poster、for want of 都不只是“想要”。for want of X = 因缺少 X。"),
    section("5. 一句话记住", null, [bilingual("Want began as lack; desire grows out of what is missing.", "want 最初是缺少；欲望从缺口里长出来。"), item("最核心记忆", "want = lack -> desire。")]),
    sources("want"),
  ]),
});

patch("must", {
  core_en: "must = necessity, obligation, or unavoidable conclusion",
  core_cn: "must 的核心是“逼着你走到这里”：必须、不得不、逻辑上只能如此。",
  etymology_en: "From Old English moste, past tense of motan, have to, be allowed to, be able to; later used as a present for obligation and necessity.",
  etymology_cn: "must 来自古英语 moste，是 motan 的过去式。motan 原本有“被允许、不得不、能够”的意思；后来 moste 反而当成现在时来表示义务和必要性。",
  memory_cn: "记 must 就想路被收窄到只剩一条：你必须这样做，或逻辑上只能这样推。",
  extension_cn: "must 可表示义务、强推断、必需之物；mustn't 表示禁止，不是“不必”。",
  example_en: "A deep etymology must stay accurate even when it tries to be memorable.",
  example_cn: "深度词源在努力好记时，也必须保持准确。",
  components: [
    { part: "motan", en: "have to, may, be allowed/able", cn: "必须、可以、被允许/能够" },
    { part: "moste", en: "past form later used as present necessity", cn: "后来被当作现在时使用的过去式" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "must = compelled necessity。不是建议，而是收紧到几乎没有回旋余地。"),
    section("1. 词源拆解", "must 来自 Old English moste，源于 motan。Etymonline 指它后来被当作 present tense 使用，表达 obligation 和 necessary inference。"),
    section("2. 最好记的中文理解", "You must leave 是必须离开；This must be true 是根据证据只能这样判断。"),
    section("3. must 和 should", "must 更硬、更少余地；should 更柔和，像建议或合理义务。"),
    section("4. 阅读里的真实作用", "must 表示逻辑推断时，不是外部命令，而是 evidence forces the conclusion。"),
    section("5. 一句话记住", null, [bilingual("Must is the road narrowed into necessity or unavoidable inference.", "must 是道路被收窄成必要性或不可避免的推断。"), item("最核心记忆", "must = compelled necessity。")]),
    sources("must"),
  ]),
});

patch("food", {
  core_en: "food = what feeds, nourishes, or sustains life",
  core_cn: "food 的核心不是只“食物名词”，而是凡能喂养、滋养、维持生命的东西。",
  etymology_en: "From Old English foda, food, nourishment, also fuel, from Proto-Germanic *fodon, from PIE *pa- to feed.",
  etymology_cn: "food 来自古英语 foda = 食物、营养，甚至也可指燃料；更早来自日耳曼语 *fodon，最终连到印欧词根 *pa- = 喂养。",
  memory_cn: "记 food 就想 feed：能喂养身体、维持生命的，就是 food。",
  extension_cn: "food 可指食物、营养来源、精神食粮、材料来源；food for thought 是思考材料。",
  example_en: "Good examples are food for memory, not decoration.",
  example_cn: "好的例子是记忆的养料，不是装饰。",
  components: [
    { part: "foda", en: "food, nourishment", cn: "食物、营养" },
    { part: "*pa-", en: "to feed", cn: "喂养" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "food = nourishment。它的底层不是菜名，而是生命所需的喂养。"),
    section("1. 词源拆解", "food 来自 Old English foda，经 Proto-Germanic *fodon，可追到 PIE *pa- “to feed”。"),
    section("2. 最好记的中文理解", "food 可是具体食物，也可比喻精神养料。food for thought 是让思考继续下去的喂养。"),
    section("3. food 和 meal", "food 是食物整体；meal 更像一顿饭。"),
    section("4. 阅读里的真实作用", "food chain、processed food、food supply 等都围绕 nourishment system。"),
    section("5. 一句话记住", null, [bilingual("Food is whatever feeds and sustains life.", "food 是凡能喂养并维持生命的东西。"), item("最核心记忆", "food = what feeds。")]),
    sources("food"),
  ]),
});

patch("country", {
  core_en: "country = a region, land, or political territory spread before a people",
  core_cn: "country 的核心不只是现代“国家”，而是眼前展开的一片地区、乡土、国土，后来才更强烈固定为政治国家。",
  etymology_en: "From Old French contree, region, district, from Vulgar Latin *(terra) contrata, land lying opposite or spread before one, from contra.",
  etymology_cn: "country 来自古法语 contree，源头是通俗拉丁 *(terra) contrata，可理解为“对面展开的土地/一片地区”，来自 contra。英语本族原生词本来更常是 land。",
  memory_cn: "记 country 不只想国旗，也想一片摊在你面前的土地：地区、乡村、祖国、国土。",
  extension_cn: "country 可指国家、地区、乡村、故乡、某种风格，如 country music。",
  example_en: "A word may travel across countries while keeping traces of its first home.",
  example_cn: "一个词可能穿越多个国家，同时保留它最初家园的痕迹。",
  components: [
    { part: "contra", en: "opposite, spread before", cn: "对面、在前方展开" },
    { part: "terra contrata", en: "land lying opposite / region", cn: "展开在面前的土地/地区" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "country = land region before a people。它先是地区和乡土，再逐渐承担现代国家义。"),
    section("1. 词源拆解", "country 来自 Old French contree，源自 Vulgar Latin *(terra) contrata。Etymonline 给出的解释是 land lying opposite / spread before one。"),
    section("2. 最好记的中文理解", "the country 可指乡下；a country 可指国家；one's country 可指祖国。"),
    section("3. country 和 nation", "nation 更偏人民共同体、民族政治体；country 更偏土地、地区、国土视角。"),
    section("4. 阅读里的真实作用", "country in older texts may mean region or countryside, not always sovereign state。"),
    section("5. 一句话记住", null, [bilingual("Country is the land region spread before a people, later also the political nation-state.", "country 是展开在人民面前的一片土地，后来也指政治国家。"), item("最核心记忆", "country = land/region -> nation-state。")]),
    sources("country"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0015: company, conversation, problem, university, human, state, want, must, food, country");
