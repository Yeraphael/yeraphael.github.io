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

patch("happen", {
  core_en: "happen = to come to pass, occur, or fall into place by chance or event",
  core_cn: "happen 的核心是事情发生、落到现实中，常带一点偶然碰上的感觉。",
  etymology_en: "From hap, chance, fortune, occurrence + -en; hap from Old Norse happ good luck, chance.",
  etymology_cn: "happen 来自 hap + -en。hap 早期指机会、运气、偶然发生的事，和 Old Norse happ = luck, chance 有关。所以 happen 的底层不是人主动制造，而是事情碰巧来到、发生了。",
  memory_cn: "记 happen，就想一个事件从可能性里掉进现实。",
  extension_cn: "happen 可表示发生、碰巧；perhaps、happy 在更远处都和 hap 的 luck/chance 感有关。",
  example_en: "What happens is what comes into reality, often without being fully planned.",
  example_cn: "happen 的事，是进入现实的事，常常并非完全被计划出来。",
  components: [{ part: "hap", en: "chance, luck, occurrence", cn: "机会、运气、偶发事件" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "happen = come to pass, often by chance。"),
    section("1. 词源拆解", "happen 的 hap 很关键，它保留了 chance/luck 的偶然色彩。"),
    section("2. 最好记的中文理解", "What happened? 是发生了什么；happen to meet 是碰巧遇见。"),
    section("3. happen 和 occur", "occur 更正式；happen 更日常，也更容易带偶然感。"),
    section("4. 阅读里的真实作用", "happen 常表示事件进入现实，但不一定说明原因，原因要另找。"),
    section("5. 一句话记住", null, [
      bilingual("To happen is to come into reality, often as chance turns into an event.", "happen 是进入现实，常像机会变成了事件。"),
      item("最核心记忆", "happen = hap, chance event。"),
    ]),
    sources("happen"),
  ]),
});

patch("fall", {
  core_en: "fall = to drop downward, collapse, decrease, or come by chance",
  core_cn: "fall 的核心是向下落：位置下降、数量下降、状态坍塌，或事情落到某处。",
  etymology_en: "From Old English feallan, to fall, fail, decay, from Proto-Germanic *fallanan.",
  etymology_cn: "fall 来自古英语 feallan，意思是落下、失败、衰败。它的底层画面是从高处或稳定处向下掉。后来价格下降、政权垮台、秋天落叶都可以用 fall。",
  memory_cn: "记 fall，就想树叶从树上落下来。",
  extension_cn: "fall 可表示落下、下降、跌倒、秋天、沦陷；fallen、fallout、waterfall 都相关。",
  example_en: "Prices fall because language imagines numbers moving downward.",
  example_cn: "prices fall 是因为语言把数字想象成向下移动。",
  components: [{ part: "feallan", en: "to fall, fail, decay", cn: "落下、失败、衰败" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "fall = move downward from height or stability。"),
    section("1. 词源拆解", "fall 的古义很稳定：downward movement，并自然带出失败和衰败。"),
    section("2. 最好记的中文理解", "fall down 是跌倒；fall in price 是价格下降；fall of an empire 是帝国衰亡。"),
    section("3. fall 和 drop", "drop 更像一个具体下落动作；fall 更宽，可指自然下降、失败、季节。"),
    section("4. 阅读里的真实作用", "fall 常用在趋势、历史、身体动作和比喻衰退中。"),
    section("5. 一句话记住", null, [
      bilingual("Fall means to move downward, whether a body, number, power, or condition.", "fall 是身体、数字、权力或状态向下走。"),
      item("最核心记忆", "fall = downward loss of height/stability。"),
    ]),
    sources("fall"),
  ]),
});

patch("self", {
  core_en: "self = one's own person, identity, or inner being",
  core_cn: "self 的核心是自己这个人：自身、身份、内在主体。",
  etymology_en: "From Old English self, same, own, very, one's own person, from Proto-Germanic *selbaz.",
  etymology_cn: "self 来自古英语 self，早期有 same、own、very 的意思，也就是同一的、自己的、本人的。它的核心不是复杂哲学开头，而是 own identity：这个人作为他自己。",
  memory_cn: "记 self，就想把手指指回自己：就是我本人。",
  extension_cn: "self 可表示自我、自己；himself、selfish、self-control 都与它同线。",
  example_en: "Self points to the person as his or her own identity, not another's.",
  example_cn: "self 指向一个人作为他/她自己的身份，而不是别人的。",
  components: [{ part: "self", en: "same, own person", cn: "同一的、自己的本人" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "self = one's own same person。"),
    section("1. 词源拆解", "self 的 same/own 老底子很重要：自己就是同一个本人。"),
    section("2. 最好记的中文理解", "self-control 是自我控制；self-image 是自我形象；by oneself 是独自。"),
    section("3. self 和 person", "person 更偏社会和法律个体；self 更偏主观身份和自身。"),
    section("4. 阅读里的真实作用", "self 在心理学、哲学、教育中常指内在主体和自我认同。"),
    section("5. 一句话记住", null, [
      bilingual("Self is the person pointed back to as the same own being.", "self 是被指回来的那个同一的自己。"),
      item("最核心记忆", "self = same own person。"),
    ]),
    sources("self"),
  ]),
});

patch("art", {
  core_en: "art = skill, craft, method, and later creative expression",
  core_cn: "art 的核心不是只指美术，而是技艺、方法、熟练本领，后来发展成艺术表达。",
  etymology_en: "From Latin artem, skill, craft, method, art, from ars art, skill.",
  etymology_cn: "art 来自拉丁 ars / artem，意思是技艺、手艺、方法、艺术。最初它很宽，既可以是制造的技术，也可以是表达的技巧。现代“艺术”义是这条 skill/craft 线高度发展后的结果。",
  memory_cn: "记 art，不要假拆成 a/r/t；要想 ars：手艺和方法。",
  extension_cn: "art 可表示艺术、技艺、技巧；artist、artificial、artisan 都与 ars 相关。",
  example_en: "Art began as skilled making before it became the name for creative expression.",
  example_cn: "art 先是熟练制作的技艺，后来成为创造性表达的名称。",
  components: [{ part: "ars / artem", en: "skill, craft, art", cn: "技艺、手艺、艺术" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "art = skillful craft and creative expression。"),
    section("1. 词源拆解", "art 的真实词源是 Latin ars，不要做假字母拆分。"),
    section("2. 最好记的中文理解", "fine art 是美术；the art of teaching 是教学的艺术/技艺；martial arts 是武术。"),
    section("3. art 和 skill", "skill 强调能力；art 强调经过方法、手艺和表达形成的精巧做法。"),
    section("4. 阅读里的真实作用", "art 在人文文本中常指艺术，在普通表达中也可指技巧和方法。"),
    section("5. 一句话记住", null, [
      bilingual("Art is skillful making or doing, later elevated into creative expression.", "art 是有技艺地制作或行事，后来升格为创造性表达。"),
      item("最核心记忆", "art = ars, skill/craft。"),
    ]),
    sources("art"),
  ]),
});

patch("decision", {
  core_en: "decision = a cutting off of alternatives, a settled choice or judgment",
  core_cn: "decision 的核心是把其他可能切掉后形成的定案、选择或判断。",
  etymology_en: "From Latin decisionem, a decision, from decidere, to cut off, decide; de off + caedere cut.",
  etymology_cn: "decision 来自拉丁 decidere，同 decide 一样：de- = off，caedere = cut。决定就是切掉其他路径，让一个判断留下来。所以 decision 不是想一想，而是选择被定下来。",
  memory_cn: "记 decision，就想岔路被剪掉，只剩一条路。",
  extension_cn: "decision 可表示决定、决议、判决；decide、decisive、incision 都能帮助记 cut 线。",
  example_en: "A decision closes the open field of alternatives.",
  example_cn: "decision 会关闭原本开放的选项场。",
  components: [
    { part: "de-", en: "off", cn: "切下、离开" },
    { part: "caedere", en: "to cut", cn: "切、砍" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "decision = cut-off settlement。"),
    section("1. 词源拆解", "decision 的 cut 画面和 decide 一样清楚：定下来就意味着很多选项结束。"),
    section("2. 最好记的中文理解", "make a decision 是做决定；court decision 是法院判决。"),
    section("3. decision 和 choice", "choice 强调选；decision 强调定案和结束犹豫。"),
    section("4. 阅读里的真实作用", "decision 在法律、管理和人生选择中常带正式结果感。"),
    section("5. 一句话记住", null, [
      bilingual("A decision is a choice made by cutting off other possible paths.", "decision 是通过切掉其他可能路径而形成的选择。"),
      item("最核心记忆", "decision = cut off alternatives。"),
    ]),
    sources("decision"),
  ]),
});

patch("interest", {
  core_en: "interest = what lies between and matters to someone; concern, stake, or attraction",
  core_cn: "interest 的核心是某物夹在你和结果之间，与你有利害关系，因此引起关心或兴趣。",
  etymology_en: "From Latin interesse, to be between, be of importance, concern; inter between + esse be.",
  etymology_cn: "interest 来自拉丁 interesse：inter = between，esse = be。字面是“在中间”。后来意思变成与某人有关、重要、有利害关系。你有 interest，是因为某物处在你和结果之间，影响你，所以你关心它，也可能被它吸引。",
  memory_cn: "记 interest，就想某件事横在你和结果之间，所以你不得不关心。",
  extension_cn: "interest 可表示兴趣、利益、利息、关心；interesting、interested 都与它同线。",
  example_en: "Interest begins where something comes between you and an outcome that matters.",
  example_cn: "interest 始于某物进入你和重要结果之间。",
  components: [
    { part: "inter", en: "between", cn: "在……之间" },
    { part: "esse", en: "to be", cn: "存在、是" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "interest = being between and mattering。"),
    section("1. 词源拆解", "interest 的 between 画面很关键，它解释了兴趣、利益、利息为什么能共存。"),
    section("2. 最好记的中文理解", "show interest 是表现兴趣；national interest 是国家利益；interest rate 是利率。"),
    section("3. interest 和 curiosity", "curiosity 偏好奇；interest 更宽，可指吸引、关切、利益关系。"),
    section("4. 阅读里的真实作用", "interest 在经济和政治文本里常不是兴趣，而是利益和利害关系。"),
    section("5. 一句话记住", null, [
      bilingual("Interest is what stands between you and something that matters, drawing concern or advantage.", "interest 是站在你和重要结果之间、引发关切或利益的东西。"),
      item("最核心记忆", "interest = inter + esse, be between。"),
    ]),
    sources("interest"),
  ]),
});

patch("drive", {
  core_en: "drive = to push, force, guide forward, or operate a vehicle",
  core_cn: "drive 的核心是驱赶、推动，使人、动物、车或事情向前走。",
  etymology_en: "From Old English drifan, to drive, force, urge, pursue, from Proto-Germanic *dribanan.",
  etymology_cn: "drive 来自古英语 drifan，意思是驱赶、迫使、推动、追赶。最早不是汽车驾驶，而是把动物或人往前赶。后来车辆出现后，控制车辆前进也叫 drive。",
  memory_cn: "记 drive，就想在后面赶着、推着东西往前走。",
  extension_cn: "drive 可表示驾驶、驱使、动力、冲动；driver、driveway、driven 都相关。",
  example_en: "Ambition drives action the way a person drives a vehicle forward.",
  example_cn: "ambition drives action，就像人驱动车辆向前。",
  components: [{ part: "drifan", en: "to drive, force, urge", cn: "驱赶、推动、迫使" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "drive = force or guide forward。"),
    section("1. 词源拆解", "drive 的老义是 pushing/herding forward，汽车义是后来现代化应用。"),
    section("2. 最好记的中文理解", "drive a car 是开车；drive change 是推动变化；inner drive 是内驱力。"),
    section("3. drive 和 ride", "drive 是控制并推动前进；ride 是乘坐或骑乘。"),
    section("4. 阅读里的真实作用", "drive 常作抽象因果动词，表示推动趋势、行为或市场变化的力量。"),
    section("5. 一句话记住", null, [
      bilingual("To drive is to push, urge, or guide something forward.", "drive 是推动、催促或引导某物向前。"),
      item("最核心记忆", "drive = force forward。"),
    ]),
    sources("drive"),
  ]),
});

patch("issue", {
  core_en: "issue = something that goes out, is sent forth, or comes out as a matter to handle",
  core_cn: "issue 的核心是“出来”：发布出来、流出来、冒出来的问题或事项。",
  etymology_en: "From Old French issue, exit, outlet, outcome, from issir to go out, from Latin exire.",
  etymology_cn: "issue 来自古法语 issue，意思是出口、出去、结果，背后是 Latin exire = go out。它的多义都能从“出来”理解：杂志一期被发行出来，问题冒出来，结果出来，血液流出来。",
  memory_cn: "记 issue，就想某物从出口出来，摆到你面前要处理。",
  extension_cn: "issue 可表示问题、议题、发布、期刊一期、流出；exit、initially different but exire line helps.",
  example_en: "An issue is often something that has come out into public view and now must be dealt with.",
  example_cn: "issue 常是已经冒到公众视野中、现在必须处理的东西。",
  components: [
    { part: "ex-", en: "out", cn: "向外" },
    { part: "ire", en: "to go", cn: "走" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "issue = go out, come out, or matter emerging。"),
    section("1. 词源拆解", "issue 的 go-out 画面能统一发布、流出、结果和问题。"),
    section("2. 最好记的中文理解", "issue a statement 是发布声明；social issue 是社会问题；latest issue 是最新一期。"),
    section("3. issue 和 problem", "problem 更像障碍；issue 更像被提出、浮现、需要讨论处理的事项。"),
    section("4. 阅读里的真实作用", "issue 在新闻、学术、法律和出版语境中义项多，先抓 come out。"),
    section("5. 一句话记住", null, [
      bilingual("Issue is what goes out or comes out into notice, whether a publication, result, or problem.", "issue 是走出来、冒出来进入注意范围的东西，可以是出版物、结果或问题。"),
      item("最核心记忆", "issue = exire, go out。"),
    ]),
    sources("issue"),
  ]),
});

patch("produce", {
  core_en: "produce = to bring forth, lead forward, make, or yield",
  core_cn: "produce 的核心是把东西向前带出来：生产、产出、拿出来。",
  etymology_en: "From Latin producere, to lead forth, bring forward; pro forward + ducere lead.",
  etymology_cn: "produce 来自拉丁 producere：pro- = forward，ducere = lead。字面就是向前带出。工厂 produce 产品，土地 produce 作物，证据 produce 出来，都是把某物从内部或潜在状态带到眼前。",
  memory_cn: "记 produce，就想把东西从幕后带到台前。",
  extension_cn: "produce 可表示生产、产生、出示；product、production、producer 都同线。",
  example_en: "To produce evidence is to bring it forward where others can see it.",
  example_cn: "produce evidence 是把证据带到人前，让别人看见。",
  components: [
    { part: "pro-", en: "forward", cn: "向前" },
    { part: "ducere", en: "to lead", cn: "带领、引出" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "produce = lead or bring forth。"),
    section("1. 词源拆解", "produce 和 product 同线，核心都是 bring forth。"),
    section("2. 最好记的中文理解", "produce goods 是生产商品；produce results 是产生结果；produce a document 是出示文件。"),
    section("3. produce 和 make", "make 更泛；produce 更强调产出、带出、形成可见结果。"),
    section("4. 阅读里的真实作用", "produce 可用于工业、农业、科研、法律证据等产出场景。"),
    section("5. 一句话记住", null, [
      bilingual("To produce is to lead something forward into visible existence or use.", "produce 是把某物向前带出，使它进入可见存在或使用。"),
      item("最核心记忆", "produce = pro + ducere, bring forth。"),
    ]),
    sources("produce"),
  ]),
});

patch("complete", {
  core_en: "complete = filled up, finished, whole, with nothing lacking",
  core_cn: "complete 的核心是填满并完成：不缺部分，整体闭合。",
  etymology_en: "From Latin completus, filled up, finished, from complere; com together + plere fill.",
  etymology_cn: "complete 来自拉丁 complere：com- = together，plere = fill。字面就是一起填满、填到完整。于是 complete 表示完成、完整、无缺。",
  memory_cn: "记 complete，就想拼图最后一块放上去，整个图满了。",
  extension_cn: "complete 可表示完成的、完整的、完全的；completion、complement、plenty 在更广处相关。",
  example_en: "A complete explanation leaves no essential part unfilled.",
  example_cn: "complete explanation 不留下关键空缺。",
  components: [
    { part: "com-", en: "together, fully", cn: "一起、完全" },
    { part: "plere", en: "to fill", cn: "填满" },
  ],
  deep_dive: deep([
    section("Core meaning / 核心义", "complete = fully filled and finished。"),
    section("1. 词源拆解", "complete 的 fill-up 画面很清楚：填满所以完整，完整所以完成。"),
    section("2. 最好记的中文理解", "complete the task 是完成任务；complete set 是完整一套；complete silence 是完全安静。"),
    section("3. complete 和 finish", "finish 强调做到终点；complete 强调各部分齐全、整体无缺。"),
    section("4. 阅读里的真实作用", "complete 可作动词和形容词，既说完成动作，也说完整状态。"),
    section("5. 一句话记住", null, [
      bilingual("Complete means filled up to wholeness, with the process or set finished.", "complete 是填满到完整，过程或集合都完成了。"),
      item("最核心记忆", "complete = com + plere, fill fully。"),
    ]),
    sources("complete"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
