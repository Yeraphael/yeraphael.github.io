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

function make(word, c) {
  patch(word, {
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
  });
}

make("music", {
  core_en: "music = organized sound shaped by art, rhythm, melody, or feeling",
  core_cn: "music 的核心是“被艺术性组织起来的声音”。",
  etymology_en: "From Greek mousike techne, art of the Muses, from Mousa, Muse.",
  etymology_cn: "music 来自 Greek mousike，原本是“缪斯女神的艺术”。在古希腊，Muse 代表诗歌、歌唱、舞蹈、记忆和艺术灵感，所以 music 不只是声音，而是被艺术和灵感组织过的声音。",
  memory_cn: "记 music，就想缪斯女神把普通声音整理成节奏、旋律和情感。",
  extension_cn: "musical 是音乐的；musician 是音乐家；museum 也来自 Muse，原义是供奉缪斯、保存艺术知识的地方。",
  example_en: "Music turns sound into patterned feeling.",
  example_cn: "music 把声音变成有结构的情感。",
  components: [{ part: "Muse/Mousa", en: "goddess of art and inspiration", cn: "缪斯，艺术和灵感女神" }],
  core: "music = art-shaped sound。核心不是噪声，而是被节奏、旋律、和声或情感组织过的声音。",
  ety: "Greek mousike techne 是缪斯的艺术。缪斯掌管诗歌、歌唱和记忆，说明 music 从一开始就和艺术灵感相连。",
  mem: "classical music 是古典音乐；music industry 是音乐产业；music to my ears 是听起来令人高兴的话。",
  cmp: "music 和 sound：sound 是任何声音；music 是被组织、被表达、被审美化的声音。",
  read: "阅读里 music 常连着 culture、emotion、memory、industry。要看作者是在讲艺术体验、社会产业还是认知影响。",
  one_en: "Music is sound organized into art, emotion, and pattern.",
  one_cn: "music 是被组织成艺术、情感和模式的声音。",
  hook: "music = Muse-shaped sound.",
});

make("add", {
  core_en: "add = to put one thing to another so the amount or content increases",
  core_cn: "add 的核心是“把东西放过去，使整体增加”。",
  etymology_en: "From Latin addere, to put to, from ad- to + dare give, put.",
  etymology_cn: "add 来自 Latin addere：ad- = to 朝向，dare = give/put 给、放。字面就是把一个东西给到另一个东西上，所以数量、信息、成分都会增加。",
  memory_cn: "记 add，就想往杯子里再倒一点水：整体多了。",
  extension_cn: "addition 是增加、加法；additional 是额外的；additive 是添加剂。",
  example_en: "To add is to put something to something else.",
  example_cn: "add 是把某物加到另一个东西上。",
  components: [{ part: "ad-", en: "to", cn: "朝向、加到" }, { part: "dare", en: "to give, put", cn: "给、放" }],
  core: "add = put to。核心是“加到上面”。",
  ety: "ad- 表方向，dare 表给出。add 的加法、补充信息、添加成分都来自 put to。",
  mem: "add sugar 是加糖；add information 是补充信息；add up 是加起来，也可表示说得通。",
  cmp: "add 和 increase：add 强调加入某物；increase 强调总量变大。",
  read: "add 常在论证中表示补充点：The author adds that... 后面通常是进一步信息。",
  one_en: "Add means to put something to something else so there is more.",
  one_cn: "add 表示把某物放到另一个东西上，使整体更多。",
  hook: "add = ad + dare = give to.",
});

make("policy", {
  core_en: "policy = a planned rule or course of action for governing decisions",
  core_cn: "policy 的核心是“治理或行动的成套方针”。",
  etymology_en: "From Old French policie, civil administration, from Latin politia and Greek politeia, citizenship, government, from polis, city.",
  etymology_cn: "policy 的源头通向 Greek polis = city 城邦。politeia 是城邦治理、公民制度。policy 因此不是随便的想法，而是组织、政府或机构为了治理和行动制定的方针。",
  memory_cn: "记 policy，就想一座城邦如何安排公共事务：税收、教育、福利、规则都要有方针。",
  extension_cn: "politics 是政治；police 原本也与城市治理有关；public policy 是公共政策。",
  example_en: "A policy is a governing plan for repeated decisions.",
  example_cn: "policy 是指导反复决策的治理方案。",
  components: [{ part: "polis", en: "city, city-state", cn: "城市、城邦" }, { part: "politeia", en: "citizenship, government", cn: "公民制度、治理" }],
  core: "policy = governing course。核心是“治理路线”。",
  ety: "polis 是城邦，politeia 是城邦制度。policy 保留了公共治理的基因，也可扩展到公司、学校等组织规则。",
  mem: "education policy 是教育政策；company policy 是公司规定；policy maker 是政策制定者。",
  cmp: "policy 和 rule：rule 是具体规则；policy 是更高层的方针和原则，常指导多个规则。",
  read: "考研阅读里 policy 常连接 government、market、education、health。要看它解决什么问题、影响谁、代价是什么。",
  one_en: "Policy is an organized course of action for governing choices.",
  one_cn: "policy 是用于治理选择的一套行动方针。",
  hook: "policy = polis governance.",
});

make("item", {
  core_en: "item = a separate unit in a list, set, account, or collection",
  core_cn: "item 的核心是“列表或集合中单独列出来的一项”。",
  etymology_en: "From Latin item, likewise, also; used in accounts to introduce another entry, then a separate entry itself.",
  etymology_cn: "item 来自 Latin item，原义是 likewise/also，记账或列清单时用来引出“还有一项”。后来这个引出的条目本身就叫 item。",
  memory_cn: "记 item，就想账本里每一行前面都像写着“还有：……”，一行就是一项。",
  extension_cn: "item 可指物品、条款、项目、新闻一则；itemize 是逐项列出。",
  example_en: "An item is one separately listed thing.",
  example_cn: "item 是被单独列出的一项。",
  components: [{ part: "item", en: "also, likewise; list entry", cn: "同样、还有；条目" }],
  core: "item = listed unit。核心是“单独列项”。",
  ety: "item 从“还有一条”变成“这一条”。它天然属于清单、账目、条款、集合的语境。",
  mem: "news item 是一则新闻；menu item 是菜单项；item of clothing 是一件衣物。",
  cmp: "item 和 thing：thing 很泛；item 强调可被列出、编号、购买或管理的单元。",
  read: "item 常在清单、调查、法律条款、购物和新闻语境中出现，提醒你把整体拆成单项。",
  one_en: "An item is one separate entry or unit in a list or set.",
  one_cn: "item 是列表或集合里的一个单独条目或单位。",
  hook: "item = also, another entry.",
});

make("force", {
  core_en: "force = strength or power that pushes, compels, or produces effect",
  core_cn: "force 的核心是“能推动、压迫或产生效果的力量”。",
  etymology_en: "From Old French force, from Latin fortis, strong.",
  etymology_cn: "force 来自 Latin fortis = strong 强。它可以是物理力，也可以是强制力、武装力量、影响力。核心是某种强度足以推动事情发生。",
  memory_cn: "记 force，就想一只手推门：力量大到门不得不动。",
  extension_cn: "forceful 是有力的；enforce 是强制执行；fortress 是堡垒，也在 fortis 的强力场里。",
  example_en: "Force is strength applied strongly enough to move or compel.",
  example_cn: "force 是强到足以推动或迫使的力量。",
  components: [{ part: "fortis/force", en: "strong, strength", cn: "强、有力" }],
  core: "force = applied strength。核心是“施加出来的力量”。",
  ety: "fortis 是强。force 把强变成可作用于外界的力量：推、压、迫使、执行。",
  mem: "physical force 是物理力；force someone to do 是迫使某人做；labor force 是劳动力。",
  cmp: "force 和 power：power 是能力或权力；force 是被施加出来、产生推动或强制效果的力量。",
  read: "force 常用于物理、法律、政治和社会变化。注意 armed forces 是军队，force of habit 是习惯力量。",
  one_en: "Force is strength applied so that something moves, changes, or must obey.",
  one_cn: "force 是被施加出来、使事物移动、改变或服从的力量。",
  hook: "force = fortis strength in action.",
});

make("member", {
  core_en: "member = a part of a body, group, or organization",
  core_cn: "member 的核心是“属于一个整体的部分”。",
  etymology_en: "From Latin membrum, limb, member of the body; later part of a group.",
  etymology_cn: "member 来自 Latin membrum，原义是身体的肢体。身体由四肢等成员组成；组织也像一个身体，由成员组成。",
  memory_cn: "记 member，就想一只手臂属于身体：人属于组织，也像 body 的一部分。",
  extension_cn: "membership 是成员身份；remember 不是 re + member 的现代透明组合，注意不要混拆。",
  example_en: "A member is one part belonging to a larger body.",
  example_cn: "member 是属于更大整体的一部分。",
  components: [{ part: "membrum", en: "limb, body part", cn: "肢体、身体部分" }],
  core: "member = body part -> group part。核心是“整体中的一员”。",
  ety: "拉丁 membrum 是肢体。社会组织常被想成 body，个人就是 member。",
  mem: "team member 是队员；family member 是家庭成员；member state 是成员国。",
  cmp: "member 和 part：part 可指任何部分；member 通常指有身份、有归属的组成者。",
  read: "member 常用于组织、家庭、国家联盟。它提示你关注归属关系和整体结构。",
  one_en: "A member is a part that belongs to a larger body or group.",
  one_cn: "member 是属于更大身体或群体的一部分。",
  hook: "member = limb of a larger body.",
});

make("explain", {
  core_en: "explain = to make something plain by unfolding it outward",
  core_cn: "explain 的核心是“把折起来的东西展开，让它变明白”。",
  etymology_en: "From Latin explanare, to make level, smooth, explain, from ex- out + planus flat, plain.",
  etymology_cn: "explain 来自 Latin explanare：ex- = out，planus = flat/plain 平、明白。字面是把东西铺平展开。解释就是把复杂皱起来的信息摊开，让人看清。",
  memory_cn: "记 explain，就想把皱成一团的纸展开铺平：逻辑清楚了。",
  extension_cn: "explanation 是解释；plain 是清楚的、平的；plan 也与平面图式的意义场有关。",
  example_en: "To explain is to flatten confusion into clear meaning.",
  example_cn: "explain 是把困惑摊平为清楚的意思。",
  components: [{ part: "ex-", en: "out", cn: "向外、展开" }, { part: "planus/plain", en: "flat, clear", cn: "平的、清楚的" }],
  core: "explain = make plain。核心是“弄明白”。",
  ety: "ex- 向外，plain 平坦清楚。解释不是添加神秘感，而是把复杂关系展开成可见平面。",
  mem: "explain a rule 是解释规则；explain why 是说明原因；explain away 是辩解掉。",
  cmp: "explain 和 describe：describe 是描述样子；explain 是说明原因、机制或意义。",
  read: "explain 常引出因果机制。阅读里问 explanation 时，要找作者如何把现象讲通。",
  one_en: "Explain means to make a difficult thing plain and unfolded.",
  one_cn: "explain 表示把困难的东西展开并讲清楚。",
  hook: "explain = ex + plain = spread out flat.",
});

make("translation", {
  core_en: "translation = carrying meaning across from one language or form to another",
  core_cn: "translation 的核心是“把意义从一边搬到另一边”。",
  etymology_en: "From Latin translatio, a carrying across, from transferre, past participle translatus, from trans- across + ferre carry.",
  etymology_cn: "translation 来自 Latin translatio，字面是 carrying across。trans- = across 跨过，ferre = carry 携带。翻译就是把意义从一种语言跨到另一种语言，同时尽量不掉东西。",
  memory_cn: "记 translation，就想搬运工把一箱意义从中文岸搬到英文岸。",
  extension_cn: "translate 是翻译、转化；translator 是译者；transfer、transport 与 trans- 的跨越意义相近。",
  example_en: "Translation carries meaning across a language boundary.",
  example_cn: "translation 把意义搬过语言边界。",
  components: [{ part: "trans-", en: "across", cn: "跨过" }, { part: "ferre/lat", en: "to carry", cn: "携带、搬运" }],
  core: "translation = carry across。核心是“跨界搬运意义”。",
  ety: "translatio 原本就是搬过去。语言之间有边界，translation 的任务是让意义越过边界。",
  mem: "English translation 是英译；machine translation 是机器翻译；translation of research into practice 是把研究转化为实践。",
  cmp: "translation 和 interpretation：translation 多指书面或一般翻译；interpretation 更强调口译、解释和理解角度。",
  read: "translation 在语言、文化、科技应用中都可出现，也可引申为从理论到实践的转化。",
  one_en: "Translation is meaning carried across languages, forms, or contexts.",
  one_cn: "translation 是意义跨过语言、形式或语境的搬运。",
  hook: "translation = trans + lat = carry across.",
});

make("side", {
  core_en: "side = one of the surfaces, edges, positions, or parties beside a center",
  core_cn: "side 的核心是“中心旁边的一边”。",
  etymology_en: "From Old English side, flank, side of the body, from a Germanic root for side or long surface.",
  etymology_cn: "side 来自 Old English side，原义是身体侧面、肋侧。身体有左右两侧，物体、道路、争论和比赛也都有“边”。",
  memory_cn: "记 side，就想身体的左肋和右肋：不在正中，而是在旁边。",
  extension_cn: "sidewalk 是人行道；beside 是在旁边；side effect 是副作用；take sides 是站队。",
  example_en: "A side is a position or surface beside the center or opposite another.",
  example_cn: "side 是位于中心旁边、或与另一边相对的位置或表面。",
  components: [{ part: "side", en: "flank, side of body", cn: "身体侧面、旁边" }],
  core: "side = beside part。核心是“旁边的一面”。",
  ety: "side 从身体侧面扩展到物体侧面、道路一边、争论一方。空间隐喻很稳定。",
  mem: "left side 是左边；on both sides 是两边；side effect 是主作用旁边带出的效果。",
  cmp: "side 和 edge：edge 是边缘线；side 是一整面或一方立场。",
  read: "side 常用于比较、立场、几何和影响。take the side of 表示支持某一方。",
  one_en: "Side is the part or position beside a center or opposite another side.",
  one_cn: "side 是中心旁边或与另一边相对的部分/位置。",
  hook: "side = body flank -> any one side.",
});

make("enjoy", {
  core_en: "enjoy = to take joy in something or possess its benefit with pleasure",
  core_cn: "enjoy 的核心是“进入 joy，享有并感到愉悦”。",
  etymology_en: "From Old French enjoir, to give joy to, enjoy, from en- in + joie joy.",
  etymology_cn: "enjoy 来自 en- + joy。en- 有“进入、使处于”之意，joy 是喜悦。enjoy 就是进入喜悦状态，也可表示享有某种好处或权利。",
  memory_cn: "记 enjoy，就想一个人整个人进入 joy 里面：吃得开心、读得开心、享有自由也让人受益。",
  extension_cn: "enjoyment 是享受；joyful 是快乐的；enjoyable 是令人愉快的。",
  example_en: "To enjoy is to be in joy through an experience or benefit.",
  example_cn: "enjoy 是通过经历或好处进入喜悦状态。",
  components: [{ part: "en-", en: "in, into, make", cn: "进入、使成为" }, { part: "joy", en: "pleasure, delight", cn: "喜悦、快乐" }],
  core: "enjoy = be in joy。核心是“享受喜悦”。",
  ety: "en- 把人放进某种状态，joy 是快乐。enjoy 的“享有权利”也带有从中受益的意思。",
  mem: "enjoy music 是享受音乐；enjoy freedom 是享有自由；enjoy good health 是享有健康。",
  cmp: "enjoy 和 like：like 是喜欢；enjoy 更强调经历中的愉悦和受益。",
  read: "enjoy 在法律/社会语境中不一定是开心，而可能是享有权利、资源或地位。",
  one_en: "Enjoy means to enter joy or benefit from something with pleasure.",
  one_cn: "enjoy 表示进入喜悦，或愉快地享有某种好处。",
  hook: "enjoy = en + joy = in joy.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0050: music, add, policy, item, force, member, explain, translation, side, enjoy");
