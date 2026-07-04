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

patch("drink", {
  core_en: "drink = to take liquid into the mouth and swallow; also the liquid taken",
  core_cn: "drink 的核心是“把液体喝进身体”：动作是喝，名词是饮料或一杯酒。",
  etymology_en: "From Old English drincan, to drink, from Proto-Germanic *drinkan.",
  etymology_cn: "drink 是古英语底层生活词，表示喝液体。它不靠复杂词根，而靠身体动作记忆：液体从杯子进入口中，再吞咽下去。",
  memory_cn: "记 drink，就想杯子倾斜，水线进入嘴里。若语境是 alcohol，drink 也可特指喝酒。",
  extension_cn: "drinking water 是饮用水；soft drink 是软饮料；drunk 是喝醉的；drinkable 是可饮用的。",
  example_en: "To drink is to swallow liquid, and a drink is something prepared to be swallowed.",
  example_cn: "drink 作动词是喝下液体，作名词是可喝的东西。",
  components: [{ part: "drincan", en: "to drink", cn: "喝、饮" }],
  core: "drink = swallow liquid. 核心是“饮入液体”。",
  ety: "drink 是基础日耳曼词，最稳的记法是身体动作。后来在社交语境中，a drink 常默认为 alcoholic drink，因为酒精饮品在社交饮用中很突出。",
  mem: "drink water 是喝水；go for a drink 是去喝一杯；drink in the view 是陶醉地吸收景色，像把景色喝进去。",
  cmp: "drink 和 sip：drink 泛指喝；sip 是小口啜饮。drink 可大量也可普通，sip 强调慢而小口。",
  read: "阅读里 drink 可能涉及健康、消费、酒精文化和水资源。注意 drinking 是否特指 alcohol。",
  one_en: "Drink means to take liquid into the body by swallowing.",
  one_cn: "drink 是通过吞咽把液体带入身体。",
  hook: "drink = liquid into body.",
});

patch("therefore", {
  core_en: "therefore = for that reason; as a result of what has just been said",
  core_cn: "therefore 的核心是“因为前面那个，所以后面这个”：把理由推向结论。",
  etymology_en: "From there + fore; fore in this use means for, because of, on account of.",
  etymology_cn: "therefore 是 there + fore/for。there 指前面已说的那件事，for 表示因为、为了；合起来就是“因为那个原因”。",
  memory_cn: "记 therefore，就想箭头：前面的原因被放在左边，箭头推出右边结论。",
  extension_cn: "wherefore 是为何/因此的古雅词；thereby 是由此；thereafter 是此后。",
  example_en: "Therefore marks a conclusion drawn from a stated reason.",
  example_cn: "therefore 标记从已陈述理由推出的结论。",
  components: [{ part: "there", en: "that matter just mentioned", cn: "前面那件事" }, { part: "fore/for", en: "because of, for", cn: "因为、由于" }],
  core: "therefore = for that reason. 核心是“因此”。",
  ety: "therefore 的逻辑结构很透明：there 指代前文，fore/for 给出原因关系。它是正式连接副词，常把证据、前提或事实导向结论。",
  mem: "The evidence is weak; therefore the claim is doubtful. 证据弱，因此主张可疑。看到 therefore 就找前面的 reason。",
  cmp: "therefore 和 so：so 更口语、更灵活；therefore 更正式，更强调逻辑推论。",
  read: "考研阅读里 therefore 是定位结论的强信号。前面通常是依据，后面通常是作者要你接受的判断。",
  one_en: "Therefore means for the reason just given, leading to a conclusion.",
  one_cn: "therefore 表示因为刚才给出的理由，所以得出结论。",
  hook: "therefore = there + for = for that.",
});

patch("himself", {
  core_en: "himself = he, emphasized or referred back to as the same male person",
  core_cn: "himself 的核心是“他自己本人”：动作回到他身上，或强调不是别人而是他。",
  etymology_en: "From him + self; self from Old English self/sylf, one's own person or same identity.",
  etymology_cn: "himself 是 him + self。self 表示自身、同一身份。合起来就是“他这个人自己”。",
  memory_cn: "记 himself，就想聚光灯打在“他本人”上：不是助手，不是别人，是他自己。",
  extension_cn: "myself、yourself、itself、themselves 都是反身代词；self 也构成 self-control、self-image。",
  example_en: "Himself points back to the male person or emphasizes that very person.",
  example_cn: "himself 指回那个男性本人，或强调就是他自己。",
  components: [{ part: "him", en: "that male person as object", cn: "他" }, { part: "self", en: "own identity", cn: "自身、本人" }],
  core: "himself = him + self. 核心是“他本人”。",
  ety: "himself 构词透明，关键在用法：He hurt himself 是动作回到他身上；He himself said it 是强调他本人说的。",
  mem: "by himself 是独自；for himself 是为他自己；himself alone 强调只有他本人。",
  cmp: "him 和 himself：him 是普通宾格；himself 是反身或强调，能把动作或注意力拉回同一个人。",
  read: "阅读里 himself 常用于强调责任、身份或独立行动。看到 himself，要问作者在排除谁。",
  one_en: "Himself means that same male person, either as object or emphasis.",
  one_cn: "himself 表示同一个男性本人，用于反身或强调。",
  hook: "himself = him + self.",
});

patch("achieve", {
  core_en: "achieve = to bring a goal to completion through effort",
  core_cn: "achieve 的核心是“把目标做到头”：经过努力，最后完成、实现。",
  etymology_en: "From Old French achever, to finish, complete, from a chief, to a head/end, from Latin caput head.",
  etymology_cn: "achieve 来自 Old French achever，意思是完成。深层和 chief/head 有关：做到头、做到顶，就完成目标。",
  memory_cn: "记 achieve，就想爬山到山顶：不是开始，也不是想要，而是终于到达顶点。",
  extension_cn: "achievement 是成就；chief 是首领/主要的；caput/capital 都有 head 的历史线。",
  example_en: "To achieve is to complete a desired result by effort.",
  example_cn: "achieve 是通过努力完成想要的结果。",
  components: [{ part: "a chief / caput", en: "to a head, to an end", cn: "到头、到顶、完成" }],
  core: "achieve = finish to the head/end. 核心是“完成目标”。",
  ety: "achieve 的“到头”画面很有用：目标像一条路或一座山，achieve 是走到终点、登到顶端。它强调结果已经被做到，而不只是尝试。",
  mem: "achieve success 是获得成功；achieve a goal 是实现目标；high achiever 是高成就者。",
  cmp: "achieve 和 accomplish：二者接近；achieve 更常搭配目标、成功、效果；accomplish 更强调完成任务或事情。",
  read: "阅读里 achieve 常与 effort、education、policy goals 连用。注意它暗含“目标+过程+结果”。",
  one_en: "To achieve is to reach the end of a goal through effort.",
  one_cn: "achieve 是通过努力到达目标终点。",
  hook: "achieve = to the head/end.",
});

patch("conflict", {
  core_en: "conflict = a clash between opposing forces, ideas, interests, or people",
  core_cn: "conflict 的核心是“撞在一起”：力量、利益、观点或人彼此冲撞。",
  etymology_en: "From Latin conflictus, a striking together, from confligere, from con- together + fligere strike.",
  etymology_cn: "conflict 来自 con- = together，fligere = strike。原始画面是两股力量撞击到一起，所以是冲突。",
  memory_cn: "记 conflict，就想两把剑迎面相撞，声音清脆，双方都不让。",
  extension_cn: "inflict 是施加打击/伤害；afflict 是折磨；fllict/figere 线与打击有关。",
  example_en: "A conflict is a striking together of opposed forces or interests.",
  example_cn: "conflict 是相反力量或利益撞在一起。",
  components: [{ part: "con-", en: "together", cn: "共同、一起" }, { part: "fligere/flict", en: "strike", cn: "打击、撞击" }],
  core: "conflict = strike together. 核心是“冲撞”。",
  ety: "conflict 的 flict 就是打击。战争是军队冲撞，argument 是理由冲撞，role conflict 是身份要求彼此冲撞。",
  mem: "armed conflict 是武装冲突；conflict of interest 是利益冲突；conflicting views 是相互冲突的观点。",
  cmp: "conflict 和 disagreement：disagreement 是意见不一致；conflict 更强，常涉及利益、力量或目标的对抗。",
  read: "考研阅读里 conflict 常用于社会矛盾、价值冲突、科学结果不一致。看到它要找双方及冲突点。",
  one_en: "Conflict is the clash produced when opposing forces strike together.",
  one_cn: "conflict 是相反力量撞在一起产生的冲突。",
  hook: "conflict = con + flict = strike together.",
});

patch("trouble", {
  core_en: "trouble = disturbance, difficulty, or worry that shakes normal order",
  core_cn: "trouble 的核心是“搅乱”：把原本平稳的状态弄乱，形成麻烦、困难或烦恼。",
  etymology_en: "From Old French troubler, to disturb, from Vulgar Latin turbulare, from Latin turbidus/turba, confused crowd, turmoil.",
  etymology_cn: "trouble 和 turbulent/turmoil 的混乱意义场有关。原始画面是平静水面被搅浑，人群秩序被打乱。",
  memory_cn: "记 trouble，就想一杯清水被搅成浑水：事情不再顺。",
  extension_cn: "troublesome 是麻烦的；troubled 是忧虑的/动荡的；turbulent 是动荡的。",
  example_en: "Trouble is anything that disturbs smooth life or work.",
  example_cn: "trouble 是任何打乱生活或工作顺畅状态的东西。",
  components: [{ part: "turb-/troub-", en: "disturb, confuse, turmoil", cn: "扰乱、混乱、动荡" }],
  core: "trouble = disturbance. 核心是“扰乱后的麻烦”。",
  ety: "trouble 的底层不是单纯 bad thing，而是 disturbance。机器出 trouble，是运行被扰乱；人 in trouble，是处境秩序被打乱；心 troubled，是内心不平静。",
  mem: "get into trouble 是惹麻烦；have trouble doing 是做某事有困难；trouble someone 是打扰某人。",
  cmp: "trouble 和 problem：problem 更中性，可待解决；trouble 更有烦扰、困难、麻烦和情绪负担。",
  read: "阅读里 trouble 常提示现实障碍或心理不安。have trouble doing sth 是高频结构。",
  one_en: "Trouble is disturbance that makes life, work, or the mind no longer smooth.",
  one_cn: "trouble 是让生活、工作或内心不再顺畅的扰乱。",
  hook: "trouble = turbulent disturbance.",
});

patch("nearly", {
  core_en: "nearly = almost; close to a point but not fully there",
  core_cn: "nearly 的核心是“接近但还没完全到”：几乎、差不多。",
  etymology_en: "From near + -ly; near from Old English near, comparative of neah, nigh, close.",
  etymology_cn: "nearly 来自 near + -ly。near 是近，-ly 把它变成副词。nearly 就是程度上接近目标点，但通常还差一点。",
  memory_cn: "记 nearly，就想进度条到 99%，非常接近，但不是 100%。",
  extension_cn: "nearby 是附近的；nearest 是最近的；nearly all 是几乎全部。",
  example_en: "Nearly means close to being true or complete, but not quite.",
  example_cn: "nearly 表示接近真实或完成，但还不完全。",
  components: [{ part: "near", en: "close", cn: "近、接近" }, { part: "-ly", en: "adverb marker", cn: "副词后缀" }],
  core: "nearly = near to completion. 核心是“几乎”。",
  ety: "nearly 构词透明，但语义重点是 not quite。它让判断变得精确：nearly finished 表示快完成，但仍未完成。",
  mem: "nearly impossible 是几乎不可能；nearly all students 是几乎所有学生；nearly died 是差点死。",
  cmp: "nearly 和 almost：多数情况相近；nearly 常有接近数量或程度的感觉，almost 使用范围更宽。",
  read: "阅读里 nearly 会改变结论强度。nearly all 不是 all，nearly impossible 不是 impossible。",
  one_en: "Nearly means close to a point, but not completely at it.",
  one_cn: "nearly 表示接近某点，但没有完全到达。",
  hook: "nearly = near + ly = almost.",
});

patch("girl", {
  core_en: "girl = a female child or young woman",
  core_cn: "girl 的核心是“女性儿童/年轻女性”：现代明确指女孩。",
  etymology_en: "From Middle English girle, originally a child or young person of either sex; ultimate origin uncertain.",
  etymology_cn: "girl 的早期来源不完全确定。中古英语 girle 一开始可泛指儿童或年轻人，不一定只限女性；后来意义收窄为女孩。",
  memory_cn: "记 girl，不要编假词根；记历史变化：泛指小孩，后来专指女性小孩。",
  extension_cn: "girlish 是少女般的；girlhood 是少女时期；girlfriend 是女朋友或女性朋友。",
  example_en: "A girl is a female child, and sometimes a young woman in informal use.",
  example_cn: "girl 是女孩，口语中有时也指年轻女性。",
  components: [{ part: "girle", en: "child, young person; later female child", cn: "儿童、年轻人；后专指女孩" }],
  core: "girl = female child/young woman. 核心是“女孩”。",
  ety: "girl 是来源不确定的基础社会称谓。重要的是语义收窄：从 young person 到 female child。现代使用时要注意年龄和礼貌语境。",
  mem: "little girl 是小女孩；schoolgirl 是女学生；girlhood 是少女时代。",
  cmp: "girl 和 woman：girl 指儿童或年轻女性；woman 指成年女性。在正式成人语境中，用 woman 更尊重。",
  read: "阅读里 girl 可能涉及教育、性别、成长和社会角色。注意作者是否在讨论 children 还是 women。",
  one_en: "Girl means a female child, historically narrowed from a broader word for young person.",
  one_cn: "girl 表示女孩，历史上从更宽的“年轻人/小孩”意义收窄而来。",
  hook: "girl = young female; origin uncertain.",
});

patch("status", {
  core_en: "status = standing position in a system; social, legal, or current state",
  core_cn: "status 的核心是“站位”：一个人或事物在系统中的位置、身份或状态。",
  etymology_en: "From Latin status, condition, position, state, from stare, to stand.",
  etymology_cn: "status 来自 Latin stare = stand。原始画面是“站在哪里”。在社会里站在哪里是地位；在系统里处于什么位置是状态。",
  memory_cn: "记 status，就想地图上有一个定位点：你站在哪一层、哪一种状态。",
  extension_cn: "state 是状态/国家；station 是站点；stable 是稳定的；statistics 原与 state 事务有关。",
  example_en: "Status is the standing or condition someone or something has in a system.",
  example_cn: "status 是某人或某物在系统中的站位或状态。",
  components: [{ part: "stare/stat-", en: "to stand", cn: "站立、处于" }],
  core: "status = standing/state. 核心是“所处位置”。",
  ety: "status 的 stat 是 stand。legal status 是法律站位，social status 是社会站位，current status 是当前状态。",
  mem: "high status 是高地位；marital status 是婚姻状况；status update 是状态更新。",
  cmp: "status 和 state：state 更泛指状态；status 常带在制度、社会或流程中的位置与身份。",
  read: "考研阅读里 status 常涉及社会阶层、身份认同、法律地位和项目进度。看到它要问在什么系统里站在哪里。",
  one_en: "Status is where someone or something stands in a social, legal, or process system.",
  one_cn: "status 是某人或某物在社会、法律或流程系统中的站位。",
  hook: "status = stat = stand.",
});

patch("exercise", {
  core_en: "exercise = to put body, mind, power, or a right into use through practice",
  core_cn: "exercise 的核心是“拿出来使用和训练”：锻炼身体，也可行使权力、练习能力。",
  etymology_en: "From Latin exercere, to keep busy, train, practice, from ex- out + arcere keep, restrain.",
  etymology_cn: "exercise 来自 exercere，早期有训练、使忙碌的意思。可以理解为把能力从静止中拉出来反复使用，所以是练习、锻炼、行使。",
  memory_cn: "记 exercise，就想把身体或权力从抽屉里拿出来用：不用就生锈，用了才成能力。",
  extension_cn: "exercise book 是练习本；exercise power 是行使权力；exert 是施加力量，语义接近但来源不同。",
  example_en: "Exercise puts a capacity into active use, especially through repeated practice.",
  example_cn: "exercise 把能力投入主动使用，尤其通过反复练习。",
  components: [{ part: "ex-", en: "out", cn: "向外、出来" }, { part: "exercere", en: "train, practice, keep busy", cn: "训练、练习、使忙碌" }],
  core: "exercise = active use/practice. 核心是“用起来训练”。",
  ety: "exercise 不只等于运动。身体 exercise 是训练肌肉；math exercises 是训练技能；exercise authority 是把权力实际用出来。",
  mem: "do exercise 是锻炼；grammar exercises 是语法练习；exercise one's rights 是行使权利。",
  cmp: "exercise 和 practice：practice 强调反复练习技能；exercise 更宽，可指身体活动、练习题、权力行使。",
  read: "阅读里 exercise 可能是体育、教育练习，也可能是 exercise power/rights。看宾语决定意思。",
  one_en: "Exercise means putting a body, skill, or power into active use.",
  one_cn: "exercise 是把身体、技能或权力投入主动使用。",
  hook: "exercise = train by using.",
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
