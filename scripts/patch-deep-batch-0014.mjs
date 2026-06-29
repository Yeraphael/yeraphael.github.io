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

patch("also", {
  core_en: "also = in the same way, in addition, too",
  core_cn: "also 的核心是“同样再加上”：把另一个对象拉到同一条线上。",
  etymology_en: "From Old English eallswa, literally all so, meaning just so, likewise, quite so.",
  etymology_cn: "also 来自古英语 eallswa，字面是 all + so，即“完全如此、同样如此”。后来发展成“也、此外”。",
  memory_cn: "记 also 就想 all so：这个也如此，另一个也被加入同一组。",
  extension_cn: "also 用于添加同类信息，较 too 更书面，位置通常靠近所修饰内容。",
  example_en: "The word also carries an older image under the modern meaning.",
  example_cn: "这个词也在现代意思下面带着一个更旧的画面。",
  components: [{ part: "all", en: "entirely", cn: "完全" }, { part: "so", en: "thus, in this way", cn: "如此、这样" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "also = same addition。它把新增信息接到已有信息上，说“这个也一样”。"),
    section("1. 词源拆解", "also 来自 Old English eallswa，all + so，原义接近 quite so、just so、likewise。"),
    section("2. 最好记的中文理解", "also 不是强转折，而是添加。A is useful; B is also useful = B 也在同一评价线上。"),
    section("3. also / too / as well", "also 较书面，常在句中；too 更口语，常句末；as well 也常句末。"),
    section("4. 阅读里的真实作用", "also 常提示并列论据或补充事实。遇到 also，要把它添加到前文同类结构里。"),
    section("5. 一句话记住", null, [bilingual("Also adds another item in the same way.", "also 把另一个项目以同样方式加进来。"), item("最核心记忆", "also = all so / likewise。")]),
    sources("also"),
  ]),
});

patch("come", {
  core_en: "come = to move toward the speaker, a place, a state, or an event",
  core_cn: "come 的核心是朝某个中心到来：来到说话人这里，或进入某个状态/事件。",
  etymology_en: "From Old English cuman, to come, approach, arrive, from Proto-Germanic *kweman.",
  etymology_cn: "come 来自古英语 cuman = 来、接近、到达；更早来自日耳曼语 *kweman。它和 become 里的 come 是同一核心。",
  memory_cn: "记 come 就想箭头朝你或目标中心移动：过来、到来、发生、变成。",
  extension_cn: "come 可表示来、到达、发生、产生、进入状态、来自。",
  example_en: "Meanings come from use, history, and repeated association.",
  example_cn: "意义来自用法、历史和反复联想。",
  components: [{ part: "Old English cuman", en: "to come, approach, arrive", cn: "来、接近、到达" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "come = move toward a center。这个中心可以是说话人、目标地点、时间点或状态。"),
    section("1. 词源拆解", "come 来自 Old English cuman，更早 Proto-Germanic *kweman。它是英语最基础的移动动词之一。"),
    section("2. 最好记的中文理解", "come here 是来这里；winter comes 是冬天到来；come true 是进入真实状态；come from 是来源于。"),
    section("3. come 和 go", "come 朝中心来，go 离开中心去。Come here；go there。"),
    section("4. 阅读里的真实作用", "come to mean、come from、come about 都很常见，分别表示逐渐意味着、来自、发生。"),
    section("5. 一句话记住", null, [bilingual("Come means moving toward arrival, presence, or a new state.", "come 表示朝到达、出现或新状态移动。"), item("最核心记忆", "come = move toward arrival。")]),
    sources("come"),
  ]),
});

patch("such", {
  core_en: "such = of this kind or quality, so great or of the sort just mentioned",
  core_cn: "such 的核心是“这种样子/这类性质”：把人或物归入刚提到的类别或程度。",
  etymology_en: "From Old English swylc/swilc, literally so-like, from swa so plus -lic like.",
  etymology_cn: "such 来自古英语 swylc / swilc，字面是 so + like，即“像这样、如此这类”。",
  memory_cn: "记 such 就想 so-like：这样的、如此这般的。",
  extension_cn: "such 可表示此类、如此程度、这样的事物；such as 用于举例。",
  example_en: "Such words are simple on the surface but deep in history.",
  example_cn: "这样的词表面简单，历史却很深。",
  components: [{ part: "swa/so", en: "so, thus", cn: "如此" }, { part: "-lic/like", en: "like, of that form", cn: "像……的" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "such = so-like kind。它指“像这样的一类”或“达到如此程度”。"),
    section("1. 词源拆解", "such 来自 Old English swylc / swilc，由 swa “so” + -lic “like” 构成。"),
    section("2. 最好记的中文理解", "such a problem 是这样一个问题；such as 是例如这类；such that 是以至于/使得。"),
    section("3. such 和 so", "so 更偏程度或方式；such 更偏类别/性质加名词。so difficult；such a difficult problem。"),
    section("4. 阅读里的真实作用", "such often points back. such changes, such claims, such evidence 都要回前文找是哪类。"),
    section("5. 一句话记住", null, [bilingual("Such means of this so-like kind or degree.", "such 表示这种如此样子的类别或程度。"), item("最核心记忆", "such = so-like。")]),
    sources("such"),
  ]),
});

patch("mean", {
  core_en: "mean = to intend, signify, or have something as sense or purpose",
  core_cn: "mean 的核心是指向心中的意图或符号背后的意义：想表达、意味着。",
  etymology_en: "From Old English mænan, to mean, intend, signify, tell, complain, from Proto-West Germanic *mainijan.",
  etymology_cn: "mean 来自古英语 mænan = 意指、打算、表示、诉说；更早来自西日耳曼语 *mainijan。另一个 mean“卑鄙/平均/中间”有不同来源或分支，需分开。",
  memory_cn: "记 mean 就想一句话背后有箭头：它指向说话人的意图或事物的含义。",
  extension_cn: "mean 可表示意思是、意味着、打算、重要；另可作形容词表示吝啬/卑鄙，作名词表示平均值。",
  example_en: "A word means more when you know what image it originally pointed to.",
  example_cn: "当你知道一个词最初指向什么画面时，它的意义就更多。",
  components: [{ part: "Old English mænan", en: "to mean, intend, signify", cn: "意指、打算、表示" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "mean = point to intention/sense。它把语言、行为或事实连接到背后的意义。"),
    section("1. 词源拆解", "mean 来自 Old English mænan，意思包括 mean、intend、signify、tell。它的核心是心中意图或表达指向。"),
    section("2. 最好记的中文理解", "What does it mean? 是它指向什么意义；I mean it 是我是认真的；This means trouble 是这意味着麻烦。"),
    section("3. mean 的多义提醒", "mean = 意味着；mean = 卑鄙/吝啬；mean = 平均数/中间。这些要按语境分开，不要混成一个中文。"),
    section("4. 阅读里的真实作用", "mean that、mean by、means of 都常见。by means of 是通过某种手段，来自 means“手段”。"),
    section("5. 一句话记住", null, [bilingual("To mean is to point from words or facts toward sense or intention.", "mean 是从词语或事实指向意义或意图。"), item("最核心记忆", "mean = intend/signify。")]),
    sources("mean"),
  ]),
});

patch("letter", {
  core_en: "letter = a written symbol, or a written message sent to someone",
  core_cn: "letter 的核心是文字记录：一个字母符号，或由文字组成的一封信。",
  etymology_en: "From Old French lettre, from Latin littera/litera, letter of the alphabet, writing, document, literature.",
  etymology_cn: "letter 来自古法语 lettre，源头拉丁 littera / litera = 字母、文字、文件、文学。它从单个书写符号扩展到书信和文学。",
  memory_cn: "记 letter 就想写下来的符号：单个是字母，连成消息就是信。",
  extension_cn: "letter 可表示字母、信件、文字、法律文书、精确字面。",
  example_en: "One letter can preserve a trace of an older pronunciation.",
  example_cn: "一个字母可能保存旧发音的一点痕迹。",
  components: [{ part: "Latin littera", en: "letter, writing, document", cn: "字母、文字、文件" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "letter = written sign/message。它先是书写系统里的符号，再是用文字传递的消息。"),
    section("1. 词源拆解", "letter 来自 Latin littera，经 Old French lettre。littera 可指 alphabetic letter、writing、document、literature。"),
    section("2. 最好记的中文理解", "a letter A 是字母 A；write a letter 是写信；the letter of the law 是法律字面条文。"),
    section("3. letter 和 character", "letter 是字母表中的字母；character 更宽，可指字符、汉字、人物、性格。"),
    section("4. 阅读里的真实作用", "letters 可指文学、人文学问，如 a man of letters。不要只按“许多信件”理解。"),
    section("5. 一句话记住", null, [bilingual("A letter is a written sign or a message made of written signs.", "letter 是书写符号，或由书写符号构成的信息。"), item("最核心记忆", "letter = written sign/message。")]),
    sources("letter"),
  ]),
});

patch("see", {
  core_en: "see = to perceive with the eyes, then understand or witness",
  core_cn: "see 的核心是看见；从视觉看见引申为明白、经历、见证。",
  etymology_en: "From Old English seon, to see, look, perceive, from Proto-Germanic *sehwanan.",
  etymology_cn: "see 来自古英语 seon = 看见、看、感知；更早来自日耳曼语 *sehwanan。视觉感知很早就引申为理解。",
  memory_cn: "记 see 就想眼睛接收画面，大脑说：我明白了。",
  extension_cn: "see 可表示看见、理解、会见、经历、确保、查看。",
  example_en: "When you see the old image, the modern meaning becomes easier.",
  example_cn: "当你看见旧画面时，现代意思就更容易了。",
  components: [{ part: "Old English seon", en: "to see, perceive", cn: "看见、感知" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "see = visual perception -> understanding。看见常变成明白。"),
    section("1. 词源拆解", "see 来自 Old English seon，更早是 Proto-Germanic *sehwanan。它是基础视觉动词。"),
    section("2. 最好记的中文理解", "see a bird 是看见鸟；see the point 是明白要点；see a doctor 是看医生/就诊。"),
    section("3. see 和 look", "look 是主动看；see 是看见结果。Look carefully and you may see the difference。"),
    section("4. 阅读里的真实作用", "see often means understand or observe in research: We see that... = 我们看到/可知。"),
    section("5. 一句话记住", null, [bilingual("To see is to perceive with the eyes and often understand with the mind.", "see 是用眼睛感知，并常常用头脑理解。"), item("最核心记忆", "see = perceive/understand。")]),
    sources("see"),
  ]),
});

patch("three", {
  core_en: "three = the number after two; a small complete set beyond a pair",
  core_cn: "three 的核心是数字三，也常给人“三点成组、超过两者对立”的小完整感。",
  etymology_en: "From Old English þrie/þreo, from Proto-Germanic *thrijiz, from PIE *treyes, three.",
  etymology_cn: "three 来自古英语 þrie / þreo，源于日耳曼语 *thrijiz，最终来自印欧语 *treyes “三”。",
  memory_cn: "记 three 就想两点之外加入第三点，关系从对立变成结构。",
  extension_cn: "three 是基础数字，也出现在 third、thrice、threefold 等词中。",
  example_en: "Three examples can show a pattern more clearly than one.",
  example_cn: "三个例子比一个例子更能清楚显示模式。",
  components: [{ part: "Old English þrie/þreo", en: "three", cn: "三" }, { part: "PIE *treyes", en: "three", cn: "印欧语三" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "three = one plus two。它是古老基础数字，常构成小组和结构。"),
    section("1. 词源拆解", "three 来自 Old English þrie / þreo，更早 Proto-Germanic *thrijiz，最终 PIE *treyes。"),
    section("2. 最好记的中文理解", "three sides make a triangle；three stages make a process；third 是第三。"),
    section("3. 词族联想", null, [item("third", "第三。"), item("thrice", "三次，较古雅。"), item("threefold", "三倍、三重。")]),
    section("4. 一句话记住", null, [bilingual("Three is the first number that can form a small structure beyond a pair.", "three 是超过一对之后能形成小结构的数字。"), item("最核心记忆", "three = small structured set。")]),
    sources("three"),
  ]),
});

patch("those", {
  core_en: "those = the plural of that; the farther or previously mentioned things or people",
  core_cn: "those 的核心是 that 的复数：那些较远、非当前近处，或前文提到的人/物。",
  etymology_en: "From Old English þas/þa plural demonstrative forms, later shaped as those in Middle English; related to that, the, this.",
  etymology_cn: "those 来自古英语指示代词复数系统，和 that、the、this 同属古老指示词家族；中古英语逐渐形成 those。",
  memory_cn: "记 those 就想手指向远处一组：那些，不是这些。",
  extension_cn: "those 可指远处复数，也可回指前文较远的一组人或事。",
  example_en: "Those meanings are easier to remember once the root is clear.",
  example_cn: "一旦词根清楚，那些意思就更容易记。",
  components: [{ part: "that-family", en: "far demonstrative plural", cn: "远指示代词复数" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "those = that group。它指向离说话人或当前焦点较远的一组。"),
    section("1. 词源拆解", "those 来自英语古老指示代词系统，和 that/the/these 有亲缘关系。它是功能词，不能按现代字母硬拆。"),
    section("2. 最好记的中文理解", "those people 是那些人；those days 是那些日子；those who... 是那些……的人。"),
    section("3. those 和 these", "these 近，those 远。近远可以是空间远，也可以是话题距离远。"),
    section("4. 阅读里的真实作用", "those who 是考试高频结构，等于 people who。看到 those 要找它指哪一组。"),
    section("5. 一句话记住", null, [bilingual("Those points to that farther group of people or things.", "those 指向较远的那一组人或物。"), item("最核心记忆", "those = that group。")]),
    sources("those"),
  ]),
});

patch("end", {
  core_en: "end = the final point, boundary, purpose, or conclusion",
  core_cn: "end 的核心是终点/边界：某物到这里停止，也可指目的这个最终指向。",
  etymology_en: "From Old English ende, end, conclusion, boundary, death, from Proto-Germanic *andja.",
  etymology_cn: "end 来自古英语 ende = 末端、结论、边界、死亡；更早来自日耳曼语 *andja。核心是到头的边界点。",
  memory_cn: "记 end 就想线走到尽头：故事结束、路到边界、行动达到目的。",
  extension_cn: "end 可指末端、结束、死亡、目的、结果；作动词表示结束。",
  example_en: "The end of a word story should leave one clear memory image.",
  example_cn: "一个词源故事的结尾应留下一个清楚的记忆画面。",
  components: [{ part: "Old English ende", en: "end, boundary, conclusion", cn: "末端、边界、结论" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "end = boundary/final point。它是过程、空间或目的的尽头。"),
    section("1. 词源拆解", "end 来自 Old English ende，意思包括 end、conclusion、boundary、death。更早是 Proto-Germanic *andja。"),
    section("2. 最好记的中文理解", "the end of the road 是路尽头；end a debate 是结束争论；to this end 是为了这个目的。"),
    section("3. end 和 finish", "finish 更强调把事情做完；end 更强调终点或停止。The meeting ended; I finished my work。"),
    section("4. 阅读里的真实作用", "to this end / toward that end 表示为了这个目的，end 在这里是 goal，不是结束。"),
    section("5. 一句话记住", null, [bilingual("An end is the point where a line, action, or purpose reaches its limit.", "end 是线、行动或目的到达边界的点。"), item("最核心记忆", "end = final boundary/goal。")]),
    sources("end"),
  ]),
});

patch("once", {
  core_en: "once = one time, formerly, or as soon as a condition is met",
  core_cn: "once 的核心是“一次/某一时刻”：一次发生、曾经某时、条件一旦成立。",
  etymology_en: "From Middle English ones, genitive/adverbial form of one, meaning one time.",
  etymology_cn: "once 来自中古英语 ones，是 one 的副词/属格形式，原义是一回、一次。后来发展出“曾经”和“一旦”。",
  memory_cn: "记 once 就抓住 one time：一次、曾有一次、到某一次条件成立时。",
  extension_cn: "once 可表示一次、曾经、一旦、同时；once in a while 表示偶尔。",
  example_en: "Once the core image is clear, the word becomes much easier.",
  example_cn: "一旦核心画面清楚，这个词就容易多了。",
  components: [{ part: "one", en: "one", cn: "一" }, { part: "-s", en: "adverbial/genitive ending", cn: "副词/属格旧后缀" }],
  deep_dive: deep([
    section("Core meaning / 核心义", "once = one time。所有义项都能回到某一次、某一时刻。"),
    section("1. 词源拆解", "once 来自 Middle English ones，由 one 加旧的副词/属格 -s 形成，最初就是 at one time。"),
    section("2. 最好记的中文理解", "once a week 是每周一次；I once lived there 是我曾经住那；once you know it 是一旦你知道。"),
    section("3. once 和 one", "one 是数词/代词；once 是次数或时间副词。one chance，一次机会；try once，试一次。"),
    section("4. 阅读里的真实作用", "once 引导条件时常等于 as soon as。Once established, the rule spread quickly = 一旦建立。"),
    section("5. 一句话记住", null, [bilingual("Once means at one time, one time, or once a condition becomes true.", "once 表示在某一时刻、一次，或一旦条件成立。"), item("最核心记忆", "once = one time。")]),
    sources("once"),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("Patched deep batch 0014: also, come, such, mean, letter, see, three, those, end, once");
