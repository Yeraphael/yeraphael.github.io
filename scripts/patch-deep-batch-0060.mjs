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

patch("potential", {
  core_en: "potential = power that is possible but not yet fully actual",
  core_cn: "potential 的核心是“还没实现、但里面有能力”。",
  etymology_en: "From Latin potentialis, powerful, possible, from potentia, power, from posse, to be able.",
  etymology_cn: "potential 来自 Latin potentia = power 能力、力量，源头 posse = be able 能。潜力就是能力还没有完全变成现实，但已经可能存在。",
  memory_cn: "记 potential，就想种子里有一棵树的能力，只是还没长出来。",
  extension_cn: "potent 是有力的；power 与 posse 的能力意义场相近；potentially 是潜在地。",
  example_en: "Potential is ability waiting to become actual.",
  example_cn: "potential 是等待变成现实的能力。",
  components: [{ part: "potentia/posse", en: "power, be able", cn: "力量、能够" }],
  core: "potential = possible power。核心是“可能的力量”。",
  ety: "potentia 的 power 说明 potential 不是空想，而是可发展成现实的内在能力。",
  mem: "potential risk 是潜在风险；potential customer 是潜在客户；realize potential 是发挥潜力。",
  cmp: "potential 和 possible：possible 只是可能；potential 强调内部有发展成现实的能力。",
  read: "potential 常用于风险、能力、市场和技术，要看它是机会还是隐患。",
  one_en: "Potential is power that can become real but has not yet fully appeared.",
  one_cn: "potential 是可以变成现实、但尚未完全显现的力量。",
  hook: "potential = potent power not yet actual.",
});

patch("degree", {
  core_en: "degree = a step on a scale of rank, amount, temperature, angle, or education",
  core_cn: "degree 的核心是“尺度上的一级台阶”。",
  etymology_en: "From Latin gradus, step, grade, degree.",
  etymology_cn: "degree 来自 Latin gradus = step 台阶、等级。温度度数、角度、程度、学位，本质都是某个尺度上的一级或位置。",
  memory_cn: "记 degree，就想楼梯每一级都有刻度：往上一步就是一个程度。",
  extension_cn: "grade、gradual、graduate 同源；by degrees 是逐渐地。",
  example_en: "A degree is a measured step on a scale.",
  example_cn: "degree 是尺度上的一个测量台阶。",
  components: [{ part: "gradus", en: "step, grade", cn: "台阶、等级" }],
  core: "degree = measured step。核心是“刻度台阶”。",
  ety: "gradus 的台阶画面统一所有义：30 degrees、high degree、college degree 都是等级/刻度。",
  mem: "degree of freedom 是自由度；university degree 是大学学位；to some degree 是在某种程度上。",
  cmp: "degree 和 level：level 强调水平层级；degree 更强调可测量的程度或正式学位。",
  read: "degree 常限制判断强度：to a large/some degree 不是绝对。",
  one_en: "Degree is a step or point on a measured scale.",
  one_cn: "degree 是测量尺度上的一步或一点。",
  hook: "degree = gradus = step.",
});

patch("resource", {
  core_en: "resource = a source one can turn back to for supply, support, or help",
  core_cn: "resource 的核心是“可以回头取用的来源”。",
  etymology_en: "From Old French resourse, relief, resource, from resourdre, to rise again, from Latin resurgere, rise again.",
  etymology_cn: "resource 来自 re- + source/rise 的词族，早期有重新升起、救援、可依靠之物的感觉。资源就是遇到需要时能回头调用、帮助你重新支撑起来的东西。",
  memory_cn: "记 resource，就想井水、粮仓、知识库：需要时可以回去取。",
  extension_cn: "source 是来源；resourceful 是足智多谋的；human resources 是人力资源。",
  example_en: "A resource is a usable source of support.",
  example_cn: "resource 是可用来提供支持的来源。",
  components: [{ part: "re-", en: "again, back", cn: "再次、回来" }, { part: "source/resurgere", en: "rise/source", cn: "升起、来源" }],
  core: "resource = usable support source。核心是“可调用来源”。",
  ety: "resource 的救援感很值得记：资源不是摆设，而是在需要时能帮你恢复、行动和解决问题。",
  mem: "natural resources 是自然资源；online resources 是线上资源；limited resources 是有限资源。",
  cmp: "resource 和 source：source 是来源；resource 是可被利用来支持行动的来源。",
  read: "resource 常用于经济、教育、环境，注意资源分配、稀缺和可持续。",
  one_en: "A resource is a source you can draw on for support or action.",
  one_cn: "resource 是你可以调用来支持行动的来源。",
  hook: "resource = source you can return to.",
});

patch("pause", {
  core_en: "pause = a temporary stop or break before continuing",
  core_cn: "pause 的核心是“暂时停一下，之后还可能继续”。",
  etymology_en: "From Latin pausa, stop, halt, from Greek pausis, stopping, from pauein, to stop.",
  etymology_cn: "pause 来自 Greek pausis/Latin pausa，意思是停止、停顿。它和 stop 的区别在于 pause 常是短暂停，保留继续的可能。",
  memory_cn: "记 pause，就想音乐里按下暂停键：声音停住，但不是结束。",
  extension_cn: "pausal 是停顿的；pause button 是暂停键；without pause 是不停顿。",
  example_en: "A pause is a brief stop in an ongoing action.",
  example_cn: "pause 是持续行动中的短暂停顿。",
  components: [{ part: "pauein/pausa", en: "to stop, halt", cn: "停止、停顿" }],
  core: "pause = temporary stop。核心是“暂止”。",
  ety: "pausis 的 stop 感很直接，但现代 pause 通常暗示还会恢复。",
  mem: "pause a video 是暂停视频；pause for thought 是停下来思考；a long pause 是长时间停顿。",
  cmp: "pause 和 stop：pause 是暂时停；stop 更可能终止。",
  read: "pause 在叙事中可表现犹豫，在技术中是暂停功能，在政策中可能是暂缓。",
  one_en: "Pause means to stop briefly before continuing.",
  one_cn: "pause 表示继续之前短暂停下。",
  hook: "pause = stop, but not the end.",
});

patch("opinion", {
  core_en: "opinion = what one thinks, judges, or believes, not necessarily proven fact",
  core_cn: "opinion 的核心是“个人判断或看法，不一定是已证事实”。",
  etymology_en: "From Latin opinio, opinion, belief, conjecture, from opinari, to think, suppose.",
  etymology_cn: "opinion 来自 Latin opinari = think/suppose 认为、猜想。它不是 fact，而是人对事实、价值或选择形成的判断。",
  memory_cn: "记 opinion，就想一个人把事实放进自己脑子里后得出的看法。",
  extension_cn: "opine 是发表意见；public opinion 是民意；opinionated 是固执己见的。",
  example_en: "An opinion is a personal judgment or belief about something.",
  example_cn: "opinion 是关于某事的个人判断或信念。",
  components: [{ part: "opinari/opinio", en: "to think, suppose; opinion", cn: "认为、猜想；意见" }],
  core: "opinion = personal judgment。核心是“看法”。",
  ety: "opinari 的 suppose 提醒你：opinion 可能合理，但需要证据才能变成可信结论。",
  mem: "in my opinion 是依我看；public opinion 是公众意见；expert opinion 是专家意见。",
  cmp: "opinion 和 fact：fact 是可核实事实；opinion 是人对事物的判断。",
  read: "阅读中区分 opinion 和 evidence 很重要，作者观点不等于事实本身。",
  one_en: "An opinion is what someone thinks or judges, not automatically a fact.",
  one_cn: "opinion 是某人的想法或判断，不自动等于事实。",
  hook: "opinion = opinari = suppose/think.",
});

patch("income", {
  core_en: "income = money or value that comes in regularly",
  core_cn: "income 的核心是“进入你账户或生活的收入”。",
  etymology_en: "From in + come; originally that which comes in.",
  etymology_cn: "income 是非常透明的 in + come：进来的东西。现代主要指钱、工资、收益进入个人、家庭或机构。",
  memory_cn: "记 income，就想钱从外面流进账户。",
  extension_cn: "incoming 是进来的；outcome 是结果，出来的东西；income tax 是所得税。",
  example_en: "Income is money that comes in to a person or organization.",
  example_cn: "income 是进入个人或组织的钱。",
  components: [{ part: "in", en: "in, into", cn: "进入" }, { part: "come", en: "come", cn: "来" }],
  core: "income = money coming in。核心是“进账”。",
  ety: "in + come 的画面清楚：财富流向你这边。注意它和 outcome 的方向相反。",
  mem: "monthly income 是月收入；low income 是低收入；income gap 是收入差距。",
  cmp: "income 和 salary：salary 是工资薪水；income 更广，包括工资、投资、租金等。",
  read: "income 常用于社会经济文章，关注收入分配、阶层、税收和不平等。",
  one_en: "Income is money or value coming in.",
  one_cn: "income 是流入的钱或价值。",
  hook: "income = in + come.",
});

patch("amount", {
  core_en: "amount = the total quantity that rises or adds up",
  core_cn: "amount 的核心是“加起来达到的总量”。",
  etymology_en: "From Old French amonter, to go up, amount to, from a- to + mont, mountain, from Latin mons.",
  etymology_cn: "amount 来自 Old French amonter，原义是向上升、累计到某个数。像数字堆成一座山，最后达到的高度就是总量。",
  memory_cn: "记 amount，就想硬币一枚枚堆起来，堆到一个高度。",
  extension_cn: "amount to 是总计为、等同于；mountain/mount 有上升和山的画面。",
  example_en: "Amount is the total that things add up to.",
  example_cn: "amount 是事物加起来达到的总数。",
  components: [{ part: "a-", en: "to", cn: "到、向" }, { part: "mont/mount", en: "rise, mountain", cn: "上升、山" }],
  core: "amount = total reached by adding up。核心是“累计总量”。",
  ety: "amont/mount 的上升画面解释 amount：数字累积，上升到某个总数。",
  mem: "large amount 是大量；amount of money 是金额；amount to nothing 是结果等于没有。",
  cmp: "amount 和 number：number 多用于可数个体；amount 多用于不可数总量。",
  read: "amount 是数量词，尤其注意 large/small amount of 后通常接不可数名词。",
  one_en: "Amount is the total quantity reached by adding things up.",
  one_cn: "amount 是事物累计后达到的总量。",
  hook: "amount = mount up.",
});

patch("disease", {
  core_en: "disease = a condition of dis-ease, where normal health is disturbed",
  core_cn: "disease 的核心是“不安适、不健康的状态”。",
  etymology_en: "From Old French desaise, discomfort, inconvenience, from des- lack/opposite + aise ease.",
  etymology_cn: "disease 原本就是 dis-ease：缺少 ease 安适。先指不舒服、不安适，后来专门化为疾病，即身体正常功能被扰乱的状态。",
  memory_cn: "记 disease，就想身体失去 ease，不再顺畅舒服。",
  extension_cn: "ease 是轻松、安适；uneasy 是不安的；diseased 是患病的。",
  example_en: "Disease is a loss of normal ease in the body.",
  example_cn: "disease 是身体失去正常安适的状态。",
  components: [{ part: "dis-/des-", en: "lack, opposite", cn: "缺少、相反" }, { part: "ease/aise", en: "comfort, ease", cn: "安适、舒适" }],
  core: "disease = dis-ease。核心是“失去安适”。",
  ety: "这个词非常适合按字面记：dis + ease。医学上的 disease 是身体系统不再安稳运行。",
  mem: "heart disease 是心脏病；infectious disease 是传染病；disease prevention 是疾病预防。",
  cmp: "disease 和 illness：disease 更医学、可诊断；illness 更偏病人的主观患病状态。",
  read: "disease 常出现在医学、公共卫生、社会政策中，注意病因、传播和预防。",
  one_en: "Disease is the body's loss of normal ease and healthy function.",
  one_cn: "disease 是身体失去正常安适和健康功能。",
  hook: "disease = dis + ease.",
});

patch("stand", {
  core_en: "stand = to be upright, remain in place, or take a position",
  core_cn: "stand 的核心是“站住”。",
  etymology_en: "From Old English standan, to stand, from a very ancient Germanic/Indo-European root for standing.",
  etymology_cn: "stand 来自 Old English standan，是基础动词，表示站立、停住、保持位置。抽象上，立场也是你站的位置；stand for 是站出来代表。",
  memory_cn: "记 stand，就想双脚踩地，身体直立，位置稳定。",
  extension_cn: "understand 原本有站在其中/下面理解的历史；standard、stance、stable 都有站立/稳定意义场。",
  example_en: "To stand is to be upright or hold a position.",
  example_cn: "stand 是直立或保持一个位置。",
  components: [{ part: "standan", en: "to stand", cn: "站立、保持位置" }],
  core: "stand = be upright/hold position。核心是“立住”。",
  ety: "stand 的身体画面扩展到立场、忍受、代表和摆放：都和保持位置有关。",
  mem: "stand up 是站起来；stand for freedom 是代表自由；can't stand noise 是受不了噪音。",
  cmp: "stand 和 stay：stand 强调直立或立场；stay 强调停留和保持状态。",
  read: "stand for 在阅读里常是代表；take a stand 是表明立场。",
  one_en: "Stand means to be upright and hold a physical or mental position.",
  one_cn: "stand 表示直立并保持身体或心理位置。",
  hook: "stand = hold your ground.",
});

patch("political", {
  core_en: "political = related to the governing of a city, state, or public power",
  core_cn: "political 的核心是“与公共治理和权力安排有关”。",
  etymology_en: "From Greek politikos, of citizens or the state, from polites citizen, from polis city-state.",
  etymology_cn: "political 来自 Greek polis = city-state 城邦。politikos 是关于公民和城邦事务的。政治的核心不是八卦，而是公共事务、权力、制度、利益如何安排。",
  memory_cn: "记 political，就想城邦广场上人们讨论法律、战争、税收和权力。",
  extension_cn: "politics 是政治；policy 是政策；police 原本也与城市治理有关。",
  example_en: "Political matters concern public power, government, and collective decisions.",
  example_cn: "political matters 涉及公共权力、政府和集体决策。",
  components: [{ part: "polis", en: "city-state", cn: "城邦" }, { part: "politikos", en: "of citizens/public affairs", cn: "公民和公共事务的" }],
  core: "political = polis/public power。核心是“公共权力”。",
  ety: "polis 的城邦背景说明 political 总是关于共同生活如何被治理。",
  mem: "political system 是政治制度；political rights 是政治权利；political debate 是政治辩论。",
  cmp: "political 和 social：social 更广泛指社会关系；political 特别指权力、治理、制度和公共决策。",
  read: "political 常提示利益和权力结构，要看谁有权、谁受影响。",
  one_en: "Political means connected with public power and the governing of collective life.",
  one_cn: "political 表示与公共权力和共同生活治理有关。",
  hook: "political = polis affairs.",
});

patch("nothing", {
  core_en: "nothing = no thing; absence of any object, amount, or fact",
  core_cn: "nothing 的核心是“没有任何东西”。",
  etymology_en: "From Old English nan thing, no thing.",
  etymology_cn: "nothing 是 no + thing 的合成，古英语里就是 nan thing。它不是小东西，而是连一个 thing 都没有。",
  memory_cn: "记 nothing，就想桌面上空空如也：没有任何一件东西。",
  extension_cn: "nothingness 是虚无；nothing but 是只不过、只有；for nothing 是免费或白费。",
  example_en: "Nothing means not even one thing.",
  example_cn: "nothing 表示连一件东西都没有。",
  components: [{ part: "no", en: "not any", cn: "没有任何" }, { part: "thing", en: "thing", cn: "东西、事情" }],
  core: "nothing = no thing。核心是“无物”。",
  ety: "nothing 的结构很透明：no thing。抽象上也可指无意义、无结果、无价值。",
  mem: "nothing happened 是什么也没发生；nothing to do 是没事做；nothing but trouble 是只有麻烦。",
  cmp: "nothing 和 none：nothing 指没有东西/事情；none 指没有一个人或一项，常回答数量。",
  read: "nothing 常在否定范围里很强，nothing but 反而表示“只有”。",
  one_en: "Nothing means no thing at all.",
  one_cn: "nothing 表示完全没有任何东西。",
  hook: "nothing = no + thing.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0060: potential, degree, resource, pause, opinion, income, amount, disease, stand, political, nothing");
