import fs from "node:fs";
import path from "node:path";

const fileName = fs.readdirSync("data").find((name) => name.startsWith("AI") && name.endsWith(".json"));
if (!fileName) throw new Error("Cannot find AI etymology json in data/");

const filePath = path.join("data", fileName);
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const byWord = new Map(data.words.map((entry) => [entry.word, entry]));

const section = (title, body, items) => ({ title, ...(body ? { body } : {}), ...(items ? { items } : {}) });
const item = (head, body) => ({ head, body });
const bilingual = (en, cn) => ({ en, cn });
const deep = (sections) => ({ sections });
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

patch("eat", {
  core_en: "eat = to take food into the mouth, chew, swallow, and consume",
  core_cn: "eat 的核心是把食物送入口中、咀嚼、吞下并消耗掉。",
  etymology_en: "From Old English etan, to eat, consume, from Proto-Germanic *etanan and Proto-Indo-European *ed- to eat.",
  etymology_cn: "eat 来自古英语 etan，更早可追到日耳曼 *etanan 和印欧 *ed- = to eat。这是极古老的人类基本动作词，几乎不需要花哨拆解：生存首先要吃，把外部食物变成身体能量。",
  memory_cn: "记 eat，就想最原始的生存动作：把外面的食物变成身体的一部分。",
  extension_cn: "eat 可表示吃、消耗、侵蚀；eat up、eat away 都从 consume 发展而来。",
  example_en: "Rust eats metal in a metaphorical sense because it consumes it little by little.",
  example_cn: "rust eats metal 是比喻用法，因为锈会一点点消耗金属。",
  components: [{ part: "*ed-", en: "to eat", cn: "吃，印欧古老词根" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "eat = take in and consume。"),
    section("1. 词源拆解", "eat 是基础生存词，历史极古老，核心一直稳定在取食和消耗。"),
    section("2. 最好记的中文理解", "eat food 是吃东西；eat up time 是耗掉时间；eat away at confidence 是一点点侵蚀信心。"),
    section("3. eat 和 consume", "eat 更日常、身体化；consume 更正式，也可指资源、能源、时间消耗。"),
    section("4. 阅读里的真实作用", "eat 的引申常和逐步消耗有关，不一定真的入口。"),
    section("5. 一句话记住", null, [
      bilingual("To eat is to take something in and consume it, literally or metaphorically.", "eat 是把某物纳入并消耗掉，可以是字面，也可以是比喻。"),
      item("最核心记忆", "eat = take in and consume。"),
    ]),
    sources("eat"),
  ]),
});

patch("always", {
  core_en: "always = at all times, through every way or occasion",
  core_cn: "always 的核心是所有时间点都覆盖，一个也不漏。",
  etymology_en: "From all + way/ways; originally all the way, at all times, continuously.",
  etymology_cn: "always 来自 all + ways 这类结构，早期意思接近 all the way、at all times。它的底层不是一次又一次这么弱，而是整条时间路径都被覆盖。",
  memory_cn: "记 always，就想从起点到终点整条路都亮着。",
  extension_cn: "always 可表示总是、一直、永远；as always、almost always 都高频。",
  example_en: "Always stretches a claim across the whole line of time.",
  example_cn: "always 把一个判断拉满整条时间线。",
  components: [
    { part: "all", en: "the whole", cn: "全部" },
    { part: "ways", en: "ways, course, path", cn: "路径、方式" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "always = all the time, all along the way。"),
    section("1. 词源拆解", "always 的 all 很关键：它不是多数时候，而是原则上全部时间。"),
    section("2. 最好记的中文理解", "I always forget 是我总是忘；as always 是一如既往。"),
    section("3. always 和 often", "often 是经常；always 是总是，覆盖力度强得多。"),
    section("4. 阅读里的真实作用", "always 是绝对化词，看到它要注意作者是不是在加强语气或做普遍判断。"),
    section("5. 一句话记住", null, [
      bilingual("Always means all along the way of time, with no ordinary exception.", "always 是沿着整条时间路径都如此，通常不留例外。"),
      item("最核心记忆", "always = all ways / all times。"),
    ]),
    sources("always"),
  ]),
});

patch("least", {
  core_en: "least = smallest in amount, degree, or importance",
  core_cn: "least 的核心是最少、最小、程度最低。",
  etymology_en: "From Old English læsest, superlative of læssa, less; ultimately related to little.",
  etymology_cn: "least 来自古英语 læsest，是 less 的最高级，也就是“更少”再推到最低点。它和 little 这一小/少的语义线有关。least 的关键是到下限：数量、程度、重要性都最低。",
  memory_cn: "记 least，就想一条刻度降到最低格。",
  extension_cn: "least 可表示最少、最小、最不重要；at least、least of all 都很高频。",
  example_en: "At least sets a lower boundary: not below this amount.",
  example_cn: "at least 是设一个下限：不能低于这个量。",
  components: [
    { part: "less", en: "smaller amount", cn: "更少" },
    { part: "-est", en: "superlative", cn: "最高级/最……" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "least = the lowest point of little or less。"),
    section("1. 词源拆解", "least 是 less 的最高级，底层很清楚：少到最低。"),
    section("2. 最好记的中文理解", "the least money 是最少的钱；at least 是至少；not least 是尤其不能忽略。"),
    section("3. least 和 fewest", "least 更宽，可说数量、程度、重要性；fewest 更偏可数名词数量最少。"),
    section("4. 阅读里的真实作用", "least 常用于设下限、排序、弱化或反讽强调。"),
    section("5. 一句话记住", null, [
      bilingual("Least is the smallest point on the scale of amount, degree, or importance.", "least 是数量、程度或重要性尺度上的最低点。"),
      item("最核心记忆", "least = less + est。"),
    ]),
    sources("least"),
  ]),
});

patch("face", {
  core_en: "face = the front of the head, the front surface, or to turn toward and confront",
  core_cn: "face 的核心是正面：人的脸、物体的前表面，以及正面朝向某事。",
  etymology_en: "From Old French face, from Latin facies, form, appearance, face.",
  etymology_cn: "face 来自拉丁 facies，意思包括外形、外观、脸。它的底层是 visible front：别人最先看到的正面。于是 face 既是脸，也是表面；作动词时就是转过正面去面对。",
  memory_cn: "记 face，就想把正面转过去，不躲。",
  extension_cn: "face 可表示脸、表面、面对；surface、facial、interface 都能帮助联想。",
  example_en: "To face a problem is to turn your front toward it instead of away from it.",
  example_cn: "face a problem 就是把正面转向问题，而不是背过去。",
  components: [{ part: "facies", en: "form, appearance, face", cn: "外形、外观、脸" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "face = visible front; turn front toward。"),
    section("1. 词源拆解", "face 的名词和动词义很统一：正面可见，所以面对就是把正面朝过去。"),
    section("2. 最好记的中文理解", "human face 是人的脸；face of a clock 是钟面；face difficulty 是面对困难。"),
    section("3. face 和 confront", "face 更基础；confront 更强，带正面冲突和对峙感。"),
    section("4. 阅读里的真实作用", "face 常把空间正面引申成心理和社会上的不逃避。"),
    section("5. 一句话记住", null, [
      bilingual("Face is the visible front, and to face is to turn that front toward something.", "face 是可见的正面；to face 是把正面转向某物。"),
      item("最核心记忆", "face = front toward。"),
    ]),
    sources("face"),
  ]),
});

patch("plan", {
  core_en: "plan = a flat drawing or arranged design that guides future action",
  core_cn: "plan 的核心不是空想，而是把未来行动铺在平面上、安排成可执行的图。",
  etymology_en: "From French plan, ground plan, map, from Latin planus flat, level.",
  etymology_cn: "plan 来自法语 plan，早期指平面图、地图、设计图，背后是拉丁 planus = flat, level。也就是说，plan 的老画面是把建筑或行动先摊平画出来。后来它从图纸发展成计划。",
  memory_cn: "记 plan，就想工程开始前先摊开一张平面图。",
  extension_cn: "plan 可表示计划、方案、平面图；plane、plain、planning 都可帮助联想 flat 这条线。",
  example_en: "A plan is a future action flattened into a visible design before it happens.",
  example_cn: "plan 是把未来行动先铺平成一张可见的设计图。",
  components: [{ part: "planus", en: "flat, level", cn: "平的、平坦的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "plan = flat design for future action。"),
    section("1. 词源拆解", "plan 的 flat 背景很适合记：先有平面图，后有行动方案。"),
    section("2. 最好记的中文理解", "make a plan 是制定计划；floor plan 是楼层平面图；plan ahead 是提前规划。"),
    section("3. plan 和 idea", "idea 是脑中看到的形式；plan 是把它安排成可执行路径。"),
    section("4. 阅读里的真实作用", "plan 常连接目标、步骤、资源和时间安排，不只是愿望。"),
    section("5. 一句话记住", null, [
      bilingual("A plan is a flattened design of action before the action begins.", "plan 是行动开始前被铺开画好的设计。"),
      item("最核心记忆", "plan = flat design。"),
    ]),
    sources("plan"),
  ]),
});

patch("consider", {
  core_en: "consider = to look at carefully, think over, and weigh in the mind",
  core_cn: "consider 的核心是仔细看、反复想，把某事放进心里权衡。",
  etymology_en: "From Latin considerare, to look at closely, observe, consider; traditionally linked with sidus star, though the exact development is debated.",
  etymology_cn: "consider 来自拉丁 considerare，意思是仔细观察、认真思考。传统解释常把它和 sidus = star 联系起来，像是在观星以判断形势；这个联系有争议，但“仔细观察后思考”的核心是稳的。",
  memory_cn: "记 consider，就想抬头看星象一样认真观察，然后再判断。",
  extension_cn: "consider 可表示考虑、认为、体谅；consideration、considerable 都与它同线。",
  example_en: "To consider a question is to hold it before the mind long enough to judge it.",
  example_cn: "consider 一个问题，就是把它放在心里看够久，直到能判断。",
  components: [
    { part: "considerare", en: "to observe carefully, think over", cn: "仔细观察、认真思考" },
    { part: "sidus link", en: "star, traditionally suggested but debated", cn: "星，传统联系但有争议" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "consider = observe carefully and weigh mentally。"),
    section("1. 词源拆解", "consider 的核心要保守处理：确定的是仔细观察和思考，观星联系可作为记忆背景，但不要说成绝对。"),
    section("2. 最好记的中文理解", "consider the evidence 是考虑证据；consider him honest 是认为他诚实。"),
    section("3. consider 和 think", "think 很宽；consider 更强调认真、持续、带权衡地想。"),
    section("4. 阅读里的真实作用", "consider 常用于论证推进：请读者把某个因素纳入判断。"),
    section("5. 一句话记住", null, [
      bilingual("To consider is to look at something carefully and let the mind weigh it.", "consider 是仔细看某事，并让心智去权衡它。"),
      item("最核心记忆", "consider = observe and weigh。"),
    ]),
    sources("consider"),
  ]),
});

patch("industry", {
  core_en: "industry = diligent work, productive activity, and organized production",
  core_cn: "industry 的核心先是勤勉劳动，后来才是工业、行业和有组织生产。",
  etymology_en: "From Latin industria, diligence, activity, purpose, from industrius diligent, active.",
  etymology_cn: "industry 来自拉丁 industria，早期意思是勤奋、活动、用心、努力。后来随着生产组织和经济部门发展，industry 才变成工业、行业。它的老底色不是机器，而是 sustained productive effort。",
  memory_cn: "记 industry，先想勤勉劳作，再想机器和行业。",
  extension_cn: "industry 可表示工业、行业、勤勉；industrial、industrious 都与它同线。",
  example_en: "Industry first meant diligence before it came to mean factories and economic sectors.",
  example_cn: "industry 先是勤勉，后来才是工厂和经济部门。",
  components: [{ part: "industria", en: "diligence, activity, effort", cn: "勤勉、活动、努力" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "industry = diligent productive activity。"),
    section("1. 词源拆解", "industry 的历史告诉我们，工业不是冰冷机器词，它先有人的持续劳动和用心。"),
    section("2. 最好记的中文理解", "the car industry 是汽车行业；heavy industry 是重工业；industrious person 是勤勉的人。"),
    section("3. industry 和 business", "business 更偏商业活动；industry 更偏生产部门、行业体系或勤勉活动。"),
    section("4. 阅读里的真实作用", "industry 在经济文本里可指部门，在历史文本里常连接工业化和生产组织。"),
    section("5. 一句话记住", null, [
      bilingual("Industry grew from diligent activity into organized production and economic sectors.", "industry 从勤勉活动发展成有组织生产和经济行业。"),
      item("最核心记忆", "industry = diligent production。"),
    ]),
    sources("industry"),
  ]),
});

patch("themselves", {
  core_en: "themselves = those people as their own selves, used reflexively or emphatically",
  core_cn: "themselves 的核心是他们自己：动作回到他们身上，或强调正是他们本人。",
  etymology_en: "From them + selves; self from Old English self, one's own person.",
  etymology_cn: "themselves 是 them + selves。them 指他们，selves 是 self 的复数，表示自身、本人。所以 themselves 的结构很透明：他们这些人本身。它既可反身，也可强调本人。",
  memory_cn: "记 themselves，就想箭头从他们发出，又回到他们自己身上。",
  extension_cn: "themselves 可表示他们自己、他们亲自；himself、herself、ourselves 可一起记。",
  example_en: "They built the system themselves means the action is emphasized as their own.",
  example_cn: "They built the system themselves 表示这事是他们亲自做的。",
  components: [
    { part: "them", en: "those people as object", cn: "他们" },
    { part: "selves", en: "own persons", cn: "自身、本人" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "themselves = them as their own selves。"),
    section("1. 词源拆解", "themselves 是透明组合词，不需要假拆：them + selves。"),
    section("2. 最好记的中文理解", "They hurt themselves 是他们伤到自己；They did it themselves 是他们亲自做的。"),
    section("3. 反身和强调", "反身时动作回到主语；强调时突出不是别人，而是他们本人。"),
    section("4. 阅读里的真实作用", "看到 themselves 要判断是反身动作还是强调身份，这会影响句意。"),
    section("5. 一句话记住", null, [
      bilingual("Themselves points back to them as the very people involved.", "themselves 指回他们自己这些当事人。"),
      item("最核心记忆", "themselves = them + selves。"),
    ]),
    sources("themselves"),
  ]),
});

patch("process", {
  core_en: "process = a going forward, a sequence of steps, or the act of working something through",
  core_cn: "process 的核心是向前推进的一连串步骤，而不是孤立结果。",
  etymology_en: "From Latin processus, advance, progress, from procedere, to go forward; pro forward + cedere go.",
  etymology_cn: "process 来自拉丁 processus，背后是 procedere：pro- = forward，cedere = go。字面就是向前走。后来它变成过程、程序、处理，因为这些都不是一下完成，而是一步步往前推进。",
  memory_cn: "记 process，就想一串步骤沿着箭头向前走。",
  extension_cn: "process 可表示过程、工序、处理；proceed、procedure、procession 都与它同线。",
  example_en: "A process is meaning in motion from one step to the next.",
  example_cn: "process 是从一步到下一步推进中的意义或行动。",
  components: [
    { part: "pro-", en: "forward", cn: "向前" },
    { part: "cedere", en: "to go", cn: "走、前进" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "process = forward movement through steps。"),
    section("1. 词源拆解", "process 的 go-forward 画面非常清楚，能统一过程、程序、加工处理。"),
    section("2. 最好记的中文理解", "learning process 是学习过程；process data 是处理数据；legal process 是法律程序。"),
    section("3. process 和 result", "process 是推进路径；result 是路径最后出来的东西。"),
    section("4. 阅读里的真实作用", "process 常提醒你关注中间机制，而不是只看最后结果。"),
    section("5. 一句话记住", null, [
      bilingual("A process is a forward movement through ordered steps toward some outcome.", "process 是通过有序步骤向某个结果推进的过程。"),
      item("最核心记忆", "process = proceed forward。"),
    ]),
    sources("process"),
  ]),
});

patch("rate", {
  core_en: "rate = a reckoned value, proportion, speed, or charge measured against a standard",
  core_cn: "rate 的核心不是一个固定中文词，而是按标准计算出来的比率、速度、价格或等级。",
  etymology_en: "From Medieval Latin rata, fixed amount, from Latin rata pars, fixed part, from reri to reckon.",
  etymology_cn: "rate 来自拉丁 rata pars = fixed part，背后和 reri = reckon, calculate 有关。它的底层是算出来的固定份额或标准值。于是 rate 可以是比率、速率、费用、评价等级。",
  memory_cn: "记 rate，就想把东西放到一个标准尺上算出数值。",
  extension_cn: "rate 可表示比率、速度、价格、评价；ratio、rational、rating 都可联想。",
  example_en: "A rate is a number made meaningful by the standard against which it is reckoned.",
  example_cn: "rate 是按照某个标准计算后才有意义的数。",
  components: [
    { part: "rata pars", en: "fixed part", cn: "固定份额" },
    { part: "reri", en: "to reckon, calculate", cn: "计算、估算" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "rate = reckoned measure against a standard。"),
    section("1. 词源拆解", "rate 和 reason/ratio 有同一类 reckon 背景，都是算清楚后得到的关系值。"),
    section("2. 最好记的中文理解", "interest rate 是利率；growth rate 是增长率；hourly rate 是时薪。"),
    section("3. rate 和 ratio", "ratio 更偏两个量的比例关系；rate 常带单位时间、收费或评级标准。"),
    section("4. 阅读里的真实作用", "rate 在经济、统计、健康、教育中都高频，因为它把变化和比较变成可计算数值。"),
    section("5. 一句话记住", null, [
      bilingual("A rate is a reckoned value measured against a unit, standard, or scale.", "rate 是按单位、标准或尺度计算出来的值。"),
      item("最核心记忆", "rate = reckoned fixed part。"),
    ]),
    sources("rate"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
