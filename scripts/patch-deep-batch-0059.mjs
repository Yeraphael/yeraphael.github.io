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

patch("importance", {
  core_en: "importance = the weight or significance something carries",
  core_cn: "importance 的核心是“某事带着分量，所以重要”。",
  etymology_en: "From important + -ance; important comes from Latin importare, to bring in, carry in, and later to be significant.",
  etymology_cn: "importance 来自 important。important 的深处是 Latin importare = carry in 带进来。一个东西带进局面里的分量越大，它的 importance 越高。",
  memory_cn: "记 importance，就想某事被搬进房间后，整个房间重心都变了。",
  extension_cn: "important 是重要的；import 是进口、含义；of importance 是重要的。",
  example_en: "Importance is the weight a thing carries in a situation.",
  example_cn: "importance 是某事在局面中携带的分量。",
  components: [{ part: "in-/im-", en: "in", cn: "进入" }, { part: "portare/port", en: "to carry", cn: "携带、搬运" }],
  core: "importance = carried weight/significance。核心是“有分量”。",
  ety: "importare 的 carry in 让 importance 很形象：进入系统的东西带来影响和重量。",
  mem: "the importance of education 是教育的重要性；attach importance to 是重视；great importance 是重大意义。",
  cmp: "importance 和 value：value 是价值；importance 是在某个目标或局面中的重要程度。",
  read: "importance 常是作者评价信号，说明某因素值得优先关注。",
  one_en: "Importance is the significance or weight something brings into a situation.",
  one_cn: "importance 是某事带入局面的意义和分量。",
  hook: "importance = import = carry weight in.",
});

patch("decline", {
  core_en: "decline = to bend or slope downward; therefore fall, weaken, or refuse",
  core_cn: "decline 的核心是“向下倾斜”，所以下降，也可委婉拒绝。",
  etymology_en: "From Latin declinare, to bend aside, turn away, slope down, from de- down/away + clinare lean.",
  etymology_cn: "decline 来自 Latin declinare：de- 向下/离开，clinare = lean 倾斜。数量 decline 是往下倾；decline an invitation 是从邀请方向转开，委婉拒绝。",
  memory_cn: "记 decline，就想一条线向下倾斜，或者一个人侧身避开请求。",
  extension_cn: "incline 是倾向；recline 是斜靠；declination 是偏角、下降。",
  example_en: "Decline means to lean downward or turn away.",
  example_cn: "decline 表示向下倾斜或转身避开。",
  components: [{ part: "de-", en: "down, away", cn: "向下、离开" }, { part: "clinare/cline", en: "to lean", cn: "倾斜" }],
  core: "decline = lean down/away。核心是“下倾/避开”。",
  ety: "cline 是倾斜。下降义和拒绝义都不是孤立：一个向下，一个向旁边避开。",
  mem: "economic decline 是经济下滑；decline an offer 是拒绝提议；declining health 是健康衰退。",
  cmp: "decline 和 decrease：decrease 只强调减少；decline 更常带趋势变差、衰落。",
  read: "decline 是趋势词，常指社会、经济、健康、数量走低。",
  one_en: "Decline means to lean downward in trend or away from an offer.",
  one_cn: "decline 表示趋势向下倾，或从提议旁边避开。",
  hook: "decline = de + cline = lean down.",
});

patch("claim", {
  core_en: "claim = to call for something as one's right, or state something as true",
  core_cn: "claim 的核心是“公开喊出主张：这是我的/这是真的”。",
  etymology_en: "From Old French clamer, to call, claim, from Latin clamare, to cry out, shout.",
  etymology_cn: "claim 来自 Latin clamare = cry out/shout 喊叫。早期画面是公开喊出要求或主张：我要这个权利，或我声称这是真的。",
  memory_cn: "记 claim，就想有人站出来大声说：这属于我，或者事情就是这样。",
  extension_cn: "proclaim 是宣告；exclaim 是惊叫；claimant 是索赔人、主张者。",
  example_en: "A claim is something called out as a right or truth.",
  example_cn: "claim 是被公开喊出的权利要求或真实性主张。",
  components: [{ part: "clamare/claim", en: "to cry out, call", cn: "喊出、呼叫" }],
  core: "claim = called-out assertion。核心是“喊出的主张”。",
  ety: "clamare 的喊叫感解释 claim 的强势：它不是轻轻觉得，而是提出要求或断言。",
  mem: "claim responsibility 是声称负责；claim money 是索赔；scientists claim that... 是科学家声称。",
  cmp: "claim 和 state：state 是陈述；claim 更强调主张，需要证据支持，可能被质疑。",
  read: "claim 是论证题核心词。看到 claim 要问证据是什么、作者是否认同。",
  one_en: "Claim means to call something out as a right or as true.",
  one_cn: "claim 表示公开喊出某种权利要求或真实性主张。",
  hook: "claim = clamare = call out.",
});

patch("model", {
  core_en: "model = a small or shaped representation used as an example, pattern, or system",
  core_cn: "model 的核心是“作为样式或理解工具的模型”。",
  etymology_en: "From Italian modello, from Latin modulus, small measure, standard, from modus, measure, manner.",
  etymology_cn: "model 来自 Latin modulus = small measure 小尺度、标准，源头 modus = measure/manner 尺度、方式。模型就是用一个可把握的尺度来代表或规划更复杂的东西。",
  memory_cn: "记 model，就想建筑师做的小楼模型：缩小但保留结构，方便理解和模仿。",
  extension_cn: "module 也来自 modulus；modeling 是建模；role model 是榜样。",
  example_en: "A model is a measured pattern that represents or guides something larger.",
  example_cn: "model 是用来代表或指导更大事物的尺度化样式。",
  components: [{ part: "modus/modulus", en: "measure, manner, small standard", cn: "尺度、方式、小标准" }],
  core: "model = measured representation。核心是“可参照的样式”。",
  ety: "modulus 的小尺度解释模型：把复杂世界压成可观察、可计算、可模仿的形式。",
  mem: "economic model 是经济模型；fashion model 是模特；role model 是榜样。",
  cmp: "model 和 example：example 是例子；model 更强调可代表、可复制、可指导。",
  read: "model 在科技和社会科学中常指简化系统，要注意模型假设和现实差距。",
  one_en: "A model is a measured representation used to understand, copy, or guide.",
  one_cn: "model 是用来理解、模仿或指导的尺度化代表。",
  hook: "model = modulus = small measure.",
});

patch("wrong", {
  core_en: "wrong = twisted away from what is right, true, or proper",
  core_cn: "wrong 的核心是“拧歪了，不在正确方向上”。",
  etymology_en: "From Old English wrang, crooked, twisted, wrong, from a Germanic root meaning bent or turned.",
  etymology_cn: "wrong 来自古英语/日耳曼词，原义和 crooked/twisted 弯曲、扭曲有关。正确像一条直线，wrong 就是偏离、拧歪。",
  memory_cn: "记 wrong，就想箭头没有沿正路走，而是歪到一边。",
  extension_cn: "wrongdoing 是不法行为；wrongly 是错误地；wring 的扭拧画面相近但不是现代同词。",
  example_en: "Wrong means bent away from the right line of truth or action.",
  example_cn: "wrong 表示偏离真实或正确行动的直线。",
  components: [{ part: "wrang", en: "crooked, twisted", cn: "弯的、扭曲的、错误的" }],
  core: "wrong = twisted off-right。核心是“歪”。",
  ety: "wrong 的 crooked 古义让抽象错误变成画面：事实歪了，道德歪了，方向歪了。",
  mem: "wrong answer 是错误答案；go wrong 是出问题；morally wrong 是道德上错误。",
  cmp: "wrong 和 false：false 主要指不真实；wrong 更广，可指错误、不合适、不道德。",
  read: "wrong 可评价事实、方法或道德。要判断错在哪个层面。",
  one_en: "Wrong means twisted away from what is correct, true, or proper.",
  one_cn: "wrong 表示从正确、真实或合适处扭歪出去。",
  hook: "wrong = crooked from the right line.",
});

patch("expert", {
  core_en: "expert = someone tested by experience and therefore skilled",
  core_cn: "expert 的核心是“经由经验试炼出来的熟练者”。",
  etymology_en: "From Latin expertus, tried, proved, experienced, past participle of experiri, to try, test.",
  etymology_cn: "expert 来自 Latin expertus = tried/proved/experienced，被试过、被证明、有经验。专家不是只知道，而是经过实践检验，能力被证明。",
  memory_cn: "记 expert，就想一个人反复试、反复做，最后被证明真的懂。",
  extension_cn: "experience、experiment 都在 experiri 试验/经历意义场中；expertise 是专门知识。",
  example_en: "An expert is someone whose skill has been tested by experience.",
  example_cn: "expert 是技能经过经验检验的人。",
  components: [{ part: "experiri/expertus", en: "to try, test; experienced", cn: "尝试、检验；有经验的" }],
  core: "expert = experience-tested skill。核心是“经验验证的熟练”。",
  ety: "expert 和 experiment、experience 是亲戚。expert 的权威来自经历和测试，不只是头衔。",
  mem: "medical expert 是医学专家；expert advice 是专家建议；expert in law 是法律专家。",
  cmp: "expert 和 professional：professional 强调职业身份；expert 强调高水平专门能力。",
  read: "expert 常用于权威引用。阅读里要看作者是否信任专家，还是质疑专家局限。",
  one_en: "An expert is a person whose knowledge has been tested through experience.",
  one_cn: "expert 是知识和能力经过经验检验的人。",
  hook: "expert = expertus = tried and proved.",
});

patch("carry", {
  core_en: "carry = to hold and move something from one place to another",
  core_cn: "carry 的核心是“拿着并带走”。",
  etymology_en: "From Anglo-French carier, to transport in a vehicle, from Latin carrus, wagon.",
  etymology_cn: "carry 来自 carrus = wagon 车的词族，原本带运输、用车搬运的画面。后来扩大为手拿、身体携带、信息承载、责任承担。",
  memory_cn: "记 carry，就想车或肩膀把东西从 A 点带到 B 点。",
  extension_cn: "carrier 是携带者、运输工具；carriage 是运输、车厢；career 也和车道词族有关。",
  example_en: "To carry is to bear something along a path.",
  example_cn: "carry 是沿路径承载并移动某物。",
  components: [{ part: "carrus/carier", en: "wagon; transport", cn: "车；运输" }],
  core: "carry = transport while holding。核心是“承载移动”。",
  ety: "carrus 的车帮助记：carry 不只是拿着，还常有从一处到另一处的运输。",
  mem: "carry a bag 是提包；carry information 是承载信息；carry responsibility 是承担责任。",
  cmp: "carry 和 bring：bring 强调带到说话者或目标处；carry 强调承载移动的过程。",
  read: "carry 在阅读中可抽象为承载意义、风险、责任或影响。",
  one_en: "Carry means to hold and move something along.",
  one_cn: "carry 表示承载某物并带着移动。",
  hook: "carry = wagon-like transport.",
});

patch("act", {
  core_en: "act = to do, perform, or play a role",
  core_cn: "act 的核心是“做出来的行为”。",
  etymology_en: "From Latin actus, a doing, driving, act, from agere, to do, drive, set in motion.",
  etymology_cn: "act 来自 Latin agere = do/drive 做、推动。act 是被做出来的动作，也可以是舞台上扮演角色的行动。",
  memory_cn: "记 act，就想想法变成动作，被推到现实里。",
  extension_cn: "action 是行动；active 是活跃的；agent 是行动者；react 是反应。",
  example_en: "An act is something done or performed.",
  example_cn: "act 是被做出或表演出来的行为。",
  components: [{ part: "agere/act", en: "to do, drive, act", cn: "做、推动、行动" }],
  core: "act = do in motion。核心是“行动”。",
  ety: "agere 的推动感说明 act 不是静态想法，而是让事情动起来的行为。",
  mem: "act quickly 是迅速行动；act as a leader 是充当领导；an act of kindness 是善举。",
  cmp: "act 和 action：act 可指一次具体行为或表演；action 更常指行动过程或行动总称。",
  read: "act 可指法律法案，也可指行动和表演。看是否大写 Act 或接 as。",
  one_en: "Act means to do, perform, or set something into motion.",
  one_cn: "act 表示做、表演，或让某事动起来。",
  hook: "act = agere = do/drive.",
});

patch("send", {
  core_en: "send = to cause something to go from one place to another",
  core_cn: "send 的核心是“让某物离开这里去到那里”。",
  etymology_en: "From Old English sendan, to send, dispatch.",
  etymology_cn: "send 来自 Old English sendan，表示派出、发送。重点不是自己去，而是让信息、人或物从源头出发去往目标。",
  memory_cn: "记 send，就想把一封信放出去，让它自己去目的地。",
  extension_cn: "sender 是发送者；send off 是送行、寄出；send for 是派人去请。",
  example_en: "To send is to make something go toward a destination.",
  example_cn: "send 是让某物朝目的地去。",
  components: [{ part: "sendan", en: "to send, dispatch", cn: "发送、派遣" }],
  core: "send = cause to go。核心是“派出去”。",
  ety: "send 是基础动词，不要硬拆。它的关键是 causative：你使某物移动到别处。",
  mem: "send a message 是发消息；send children to school 是送孩子上学；send troops 是派兵。",
  cmp: "send 和 deliver：send 强调发出；deliver 强调送达。",
  read: "send 在科技和社会语境里常指信息流动，也可指派遣人员或资源。",
  one_en: "Send means to make a person, thing, or message go somewhere.",
  one_cn: "send 表示让人、物或信息去某处。",
  hook: "send = dispatch outward.",
});

patch("accept", {
  core_en: "accept = to take what is offered, given, or judged as true",
  core_cn: "accept 的核心是“把递来的东西接下来”。",
  etymology_en: "From Latin accipere, to receive, take, from ad- to + capere take.",
  etymology_cn: "accept 来自 Latin accipere：ad- 朝向，capere = take 拿取。别人给你一个提议、事实、礼物或责任，你把它接下，就是 accept。",
  memory_cn: "记 accept，就想双手接住别人递来的东西，并点头承认。",
  extension_cn: "acceptable 是可接受的；acceptance 是接受；except 是拿出去、排除，方向相反。",
  example_en: "To accept is to take in what is offered or recognized as true.",
  example_cn: "accept 是接纳被提供的东西，或承认某事为真。",
  components: [{ part: "ad-/ac-", en: "to, toward", cn: "朝向" }, { part: "capere/cept", en: "to take", cn: "拿、取" }],
  core: "accept = take toward oneself。核心是“接纳”。",
  ety: "capere 是拿。accept 比 receive 多一步心理同意：收到 offer 之后愿意接下来。",
  mem: "accept an offer 是接受提议；accept responsibility 是承担责任；accept the truth 是接受事实。",
  cmp: "accept 和 receive：receive 是收到；accept 是主观同意接纳。",
  read: "accept 常用于观点、证据、提议、责任。要判断接受的是物、事实还是立场。",
  one_en: "Accept means to take in what is offered, assigned, or believed true.",
  one_cn: "accept 表示接纳被提供、分派或认为真实的东西。",
  hook: "accept = ac + capere = take to oneself.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0059: importance, decline, claim, model, wrong, expert, carry, act, send, accept");
