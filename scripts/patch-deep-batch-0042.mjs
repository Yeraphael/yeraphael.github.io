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

const deep = (word, sections) => ({ sections: [...sections, sources(word)] });

patch("though", {
  core_en: "though = even if this is true, the main point still stands",
  core_cn: "though 的核心是“承认一个让步条件，但主句仍然成立”。",
  etymology_en: "From Old English theah, nevertheless, although, from a Germanic concessive particle.",
  etymology_cn: "though 来自 Old English þeah，意思接近 nevertheless、although。它是很古老的日耳曼功能词，主要作用不是提供实物意义，而是在逻辑上做“让步”：即使前面是真的，后面仍然成立。",
  memory_cn: "记 though，就想作者先点头承认：‘你说得有道理，不过我的主结论还在。’",
  extension_cn: "though 可作连词“尽管”，也可句末作副词“不过”；although 更正式，even though 让步更强。",
  example_en: "Though the evidence is limited, the pattern is still important.",
  example_cn: "尽管证据有限，这个模式仍然重要。",
  components: [{ part: "þeah", en: "although, nevertheless", cn: "尽管、然而、即便如此" }],
  deep_dive: deep("though", [
    section("Core meaning / 核心义", "though = concession。它的真实功能是“让步”，不是简单中文替换。"),
    section("1. 词源拆解", "Old English þeah 是古老连接词，和现代英语 though 的逻辑功能一致：承认一个相反或不利条件，然后转回主判断。"),
    section("2. 最好记的中文理解", "Though A, B = A 虽然成立，但 B 仍然成立。比如 Though costly, the plan works. 虽然贵，但方案有效。"),
    section("3. though 和 although / however", "although 更书面，常放句首；though 更灵活，可句首也可句末；however 是副词，通常连接两个句子层面的转折。"),
    section("4. 阅读里的真实作用", "though 是让步信号。看到它，要判断作者真正强调的是 though 后的从句，还是主句。通常主句更关键。"),
    section("5. 一句话记住", null, [
      bilingual("Though admits one fact but keeps another claim alive.", "though 承认一个事实，但保留另一个主判断。"),
      item("最核心记忆", "though = yes, but still."),
    ]),
  ]),
});

patch("next", {
  core_en: "next = nearest in order, time, place, or sequence",
  core_cn: "next 的核心是“序列中最近挨着的那个”，所以是下一个、旁边的、接下来。",
  etymology_en: "From Old English niehsta/nehsta, nearest, superlative of neah, near.",
  etymology_cn: "next 来自 Old English niehsta/nehsta，原义是 nearest 最近的，是 neah = near 的最高级形式。也就是说 next 最初不是“下”，而是“最靠近的那个”；放在时间和顺序里，就成了“下一个”。",
  memory_cn: "记 next，就想队伍里紧挨着你的那个人：空间上最近，顺序上就是下一个。",
  extension_cn: "next 可指下一个、接下来、隔壁；next to 是紧挨着；next week 是下周；the next best thing 是次优选择。",
  example_en: "The next item is the nearest one in a sequence.",
  example_cn: "next item 是序列里最近挨着的下一个项目。",
  components: [{ part: "near/nehsta", en: "nearest", cn: "最近的、最接近的" }],
  deep_dive: deep("next", [
    section("Core meaning / 核心义", "next = nearest in sequence。核心是“挨得最近”。"),
    section("1. 词源拆解", "next 来自 near 的古英语最高级，相当于 nearest。后来它从空间最近扩展到时间最近、顺序最近。"),
    section("2. 最好记的中文理解", "next door 是隔壁；next year 是下一年；next question 是下一个问题。它们都表示紧邻当前点。"),
    section("3. next 和 following", "next 更口语、直接，强调紧挨着；following 更书面，强调随后出现。the following chapter 可以是后文某章，the next chapter 通常就是下一章。"),
    section("4. 阅读里的真实作用", "next 常组织文章顺序：next, the author argues... 它提示论证进入相邻的下一步。"),
    section("5. 一句话记住", null, [
      bilingual("Next means the nearest one after this in space, time, or order.", "next 表示在空间、时间或顺序上紧接当前的那个。"),
      item("最核心记忆", "next = nearest neighbor in a sequence."),
    ]),
  ]),
});

patch("design", {
  core_en: "design = to mark out a plan or purpose before making something",
  core_cn: "design 的核心是“先标出意图和方案，再去制作或安排”。",
  etymology_en: "From Latin designare, to mark out, point out, devise, from de- + signare, to mark, from signum, mark or sign.",
  etymology_cn: "design 来自 Latin designare，意思是标出、指出、策划。核心是 signum = mark/sign 标记。设计不是随便画得好看，而是把目的、结构、路径先“标出来”。",
  memory_cn: "记 design，就想建筑师在图纸上先画线、标记、安排功能：还没建，意图已经被标出来了。",
  extension_cn: "design 可作设计、图案、意图；designer 是设计师；designation 是指定、名称；sign 和 signal 同属标记意义场。",
  example_en: "Design turns purpose into a marked plan.",
  example_cn: "design 把目的变成可看见、可执行的方案。",
  components: [
    { part: "de-", en: "out, down, fully", cn: "向下、标出、加强" },
    { part: "signare", en: "to mark", cn: "标记" },
    { part: "signum", en: "mark, sign", cn: "标志、记号" },
  ],
  deep_dive: deep("design", [
    section("Core meaning / 核心义", "design = marked plan with purpose。核心是“有意图地标出方案”。"),
    section("1. 词源拆解", "Latin designare 是 mark out。设计本质上是把脑中的意图变成线条、结构、步骤或系统安排。"),
    section("2. 最好记的中文理解", "design a building 是设计建筑；experimental design 是实验设计；by design 是故意地，因为背后有意图。"),
    section("3. design 和 plan", "plan 强调计划步骤；design 更强调结构、功能、形式和目的之间的安排。一个 plan 告诉你怎么做，一个 design 告诉你东西应如何构成。"),
    section("4. 阅读里的真实作用", "design 常出现在科技、教育、制度、实验语境里。它通常暗示某物不是自然发生，而是被有目的地安排。"),
    section("5. 一句话记住", null, [
      bilingual("Design is a purpose marked out into a plan, structure, or form.", "design 是把目的标成方案、结构或形式。"),
      item("最核心记忆", "design = de-sign = mark out a purpose."),
    ]),
  ]),
});

patch("history", {
  core_en: "history = knowledge or narrative gained by inquiry into the past",
  core_cn: "history 的核心不是死的“过去”，而是“通过调查得到的过去知识和叙述”。",
  etymology_en: "From Greek historia, inquiry, knowledge acquired by investigation, from histor, learned person or judge; related ultimately to seeing and knowing.",
  etymology_cn: "history 来自 Greek historia，原义是 inquiry 调查、通过调查获得的知识。古希腊 Herodotus 的《历史》本质上也是探问和记录人类事件。所以 history 不是过去本身，而是人们追问、整理、讲述过去。",
  memory_cn: "记 history，就想历史学家拿着问题去查证据：发生了什么？为什么发生？谁在叙述？",
  extension_cn: "historic 是有历史意义的；historical 是历史相关的；story 和 history 在形式和叙事上有亲缘关系，但现代意义不同。",
  example_en: "History is the investigated story of the past.",
  example_cn: "history 是经过调查和整理的过去故事。",
  components: [{ part: "historia", en: "inquiry, investigated knowledge", cn: "调查、探究得到的知识" }],
  deep_dive: deep("history", [
    section("Core meaning / 核心义", "history = inquiry into the past。核心是“调查后的过去叙述”。"),
    section("1. 词源拆解", "Greek historia 原来不是简单 past，而是 investigation。历史来自证据、追问、选择和叙述。"),
    section("2. 最好记的中文理解", "a history of science 是科学史；medical history 是病史；history repeats itself 是历史重演。共同点是过去记录被拿来理解现在。"),
    section("3. history 和 past", "past 是已经发生的时间；history 是关于过去的知识、记录和叙述。The past happened; history is how we investigate and tell it."),
    section("4. 背景：希罗多德和探问传统", "Herodotus 常被称为历史之父，他的写作不是单纯列年份，而是收集故事、比较证词、解释战争和文化。history 的词源正是这种 inquiry 精神。"),
    section("5. 一句话记住", null, [
      bilingual("History is not just the past; it is the past investigated and told.", "history 不只是过去，而是被调查、整理并讲述出来的过去。"),
      item("最核心记忆", "history = inquiry + past narrative."),
    ]),
  ]),
});

patch("nation", {
  core_en: "nation = a people born into a shared identity, later a political country",
  core_cn: "nation 的核心先是“出生和共同身份形成的人群”，后来才是现代民族国家。",
  etymology_en: "From Latin natio, birth, breed, race, people, from nasci, to be born.",
  etymology_cn: "nation 来自 Latin natio，原义包括出生、族群、人民，源头是 nasci = to be born。它的底层是“由共同出生、血缘、地域或身份想象出来的人群”。现代 nation 才进一步指民族、国家。",
  memory_cn: "记 nation，就想很多人觉得自己“同根同源、属于同一个共同体”，于是形成民族或国家身份。",
  extension_cn: "national 是国家的、民族的；native 是本地出生的；nature/natural 也和 nasci 的出生词根场有关。",
  example_en: "A nation is a people joined by shared identity, history, and often political organization.",
  example_cn: "nation 是由共同身份、历史，常常还有政治组织连接起来的人群。",
  components: [{ part: "nasci/natio", en: "to be born; birth, people", cn: "出生；由出生关联的人群" }],
  deep_dive: deep("nation", [
    section("Core meaning / 核心义", "nation = people of shared birth/identity。核心是“共同体”，不只是地图上的国家。"),
    section("1. 词源拆解", "Latin natio 来自 nasci 出生。原先强调出生和族群，后来与政治边界、国家制度结合，形成现代 nation。"),
    section("2. 最好记的中文理解", "the Chinese nation 可指中华民族；a nation-state 是民族国家；national policy 是国家政策。"),
    section("3. nation 和 country / state", "country 偏土地和国家日常说法；state 偏政治机器和主权制度；nation 偏人民共同体和身份认同。"),
    section("4. 历史背景：民族国家", "现代世界很多政治冲突都围绕 nation：谁属于这个共同体，谁有自决权，文化身份和国家边界是否重合。阅读里 nation 往往不只是地理概念。"),
    section("5. 一句话记住", null, [
      bilingual("A nation is a people imagined as sharing origin, identity, history, and often a state.", "nation 是被认为共享起源、身份、历史，并常拥有国家组织的人群。"),
      item("最核心记忆", "nation = born/shared people."),
    ]),
  ]),
});

patch("real", {
  core_en: "real = existing as a thing, not merely imagined, false, or apparent",
  core_cn: "real 的核心是“像一个真实事物那样存在”，不是想象、伪装或表面。",
  etymology_en: "From Old French reel, from Late Latin realis, actual, from Latin res, thing.",
  etymology_cn: "real 来自 Late Latin realis，源头是 Latin res = thing 事物。也就是说 real 的底层是“thing-like，作为一个东西真实存在”。所以 real 反对 fake、imaginary、apparent。",
  memory_cn: "记 real，就想你能把它当成一个真正存在的 thing 来处理，而不是脑补、假货或表象。",
  extension_cn: "reality 是现实；realize 原本有“使成为现实/意识到现实”的方向；really 是确实、真的。",
  example_en: "Real means existing as an actual thing, not just an idea or appearance.",
  example_cn: "real 表示作为实际事物存在，而不只是想法或表象。",
  components: [{ part: "res/realis", en: "thing; actual", cn: "事物；实际的" }],
  deep_dive: deep("real", [
    section("Core meaning / 核心义", "real = actual thing。核心是“真实存在的东西”。"),
    section("1. 词源拆解", "Latin res 是事物，realis 是与事物有关、实际的。real 不是情绪上的“真诚”优先，而是存在论上的“实际存在”。"),
    section("2. 最好记的中文理解", "real problem 是真实问题；real name 是真名；real world 是现实世界；real value 是实际价值。"),
    section("3. real 和 true", "real 反对 fake/imaginary，强调是否实际存在；true 反对 false，强调陈述是否正确。A real diamond can be truly expensive."),
    section("4. 阅读里的真实作用", "real 常用来把表面和实际分开：real cause、real impact、real-world evidence。看到它要问：作者在反驳什么表象？"),
    section("5. 一句话记住", null, [
      bilingual("Real means existing as an actual thing, not a false appearance or mere idea.", "real 表示作为实际事物存在，不是假象，也不只是想法。"),
      item("最核心记忆", "real = res = actual thing."),
    ]),
  ]),
});

patch("almost", {
  core_en: "almost = very nearly, but not completely",
  core_cn: "almost 的核心是“几乎到达，但还差一点没有完全到”。",
  etymology_en: "From Old English eall maest, literally all most, meaning nearly all or very nearly.",
  etymology_cn: "almost 来自 Old English eall mæst，也就是 all + most。字面画面是“差不多全部、最大程度地接近”。所以 almost 永远带一个关键尾巴：not quite，还没完全到。",
  memory_cn: "记 almost，就想进度条到了 99%，很接近 full，但还不是 100%。",
  extension_cn: "almost all 是几乎所有；almost never 是几乎从不；almost impossible 是几乎不可能。",
  example_en: "Almost means close to complete, but still not complete.",
  example_cn: "almost 表示接近完成，但仍然没有完全完成。",
  components: [
    { part: "all", en: "whole, complete", cn: "全部、整体" },
    { part: "most", en: "greatest amount", cn: "最大程度" },
  ],
  deep_dive: deep("almost", [
    section("Core meaning / 核心义", "almost = nearly but not fully。核心是“接近完成但未完成”。"),
    section("1. 词源拆解", "almost 字面来自 all + most，表示非常接近全部。它和完全完成之间总有一点距离。"),
    section("2. 最好记的中文理解", "almost finished 是快完成但没完成；almost everyone 是几乎每个人但不是所有人；almost died 是差点死但没死。"),
    section("3. almost 和 nearly", "两者很接近。almost 更常用于极限状态和强烈程度；nearly 更中性。almost impossible 比 nearly impossible 语气常更强。"),
    section("4. 阅读里的真实作用", "almost 很容易影响判断题。almost all 不等于 all；almost impossible 不等于 impossible。它是细节题里的边界词。"),
    section("5. 一句话记住", null, [
      bilingual("Almost means all but a little short of complete.", "almost 表示离完全只差一点点。"),
      item("最核心记忆", "almost = 99%, not 100%."),
    ]),
  ]),
});

patch("customer", {
  core_en: "customer = a person who regularly deals with or buys from a business",
  core_cn: "customer 的核心是“按习惯与某商家交易的人”，也就是顾客。",
  etymology_en: "From custom + -er; custom comes through Old French from Latin consuetudo, habit, usage, practice, and also developed trade/tax senses.",
  etymology_cn: "customer 来自 custom + -er。custom 的源头是 Latin consuetudo = 习惯、惯例、通常做法。早期 customer 和固定交易、关税、惯例性往来有关；现代主要指经常或实际购买商品服务的人。",
  memory_cn: "记 customer，就想一个人按惯例来你店里买东西：他不是路过的 object，而是和商家形成交易关系的人。",
  extension_cn: "custom 是习惯、风俗、海关；customize 是定制；customer service 是客户服务。",
  example_en: "A customer is someone who has a buying relationship with a seller.",
  example_cn: "customer 是和卖方发生购买关系的人。",
  components: [
    { part: "custom", en: "habit, usual practice, trade usage", cn: "习惯、惯例、交易习惯" },
    { part: "-er", en: "person connected with an action", cn: "从事或关联某行为的人" },
  ],
  deep_dive: deep("customer", [
    section("Core meaning / 核心义", "customer = person in a buying custom/relationship。核心是“交易关系中的购买者”。"),
    section("1. 词源拆解", "custom 来自“习惯、惯例”。一个 customer 原本带有经常往来、按惯例交易的感觉。后来在商业英语里稳定为顾客、客户。"),
    section("2. 最好记的中文理解", "a regular customer 是常客；customer needs 是客户需求；customer service 是客户服务。"),
    section("3. customer 和 consumer / client", "consumer 强调消费使用者；customer 强调购买交易关系；client 常指接受专业服务的人，如律师、顾问、设计师的客户。"),
    section("4. 商业背景：从交易习惯到客户关系", "现代商业特别重视 customer loyalty、customer experience，因为顾客不是一次性数字，而是一种可持续交易关系。"),
    section("5. 一句话记住", null, [
      bilingual("A customer is a buyer connected to a business by repeated or actual dealings.", "customer 是通过实际或反复交易与商家连接起来的购买者。"),
      item("最核心记忆", "customer = custom + buyer relationship."),
    ]),
  ]),
});

patch("subject", {
  core_en: "subject = something placed under authority, study, discussion, or action",
  core_cn: "subject 的核心是“被放在下面”，所以可以是臣民、主题、科目、实验对象。",
  etymology_en: "From Latin subjectus, lying under, past participle of subicere, to place under, from sub- under + iacere throw.",
  etymology_cn: "subject 来自 Latin subicere：sub- = under 在下面，iacere = throw 投放。字面是“放到下面”。人被放在权力之下是臣民；问题被放在讨论之下是主题；知识被放在学习之下是科目；实验中被研究的是 subject。",
  memory_cn: "记 subject，就想某物被放到一张灯下的桌子上：它被权力管、被讨论、被学习、被研究。",
  extension_cn: "subject 可作名词、形容词、动词；subjective 是主观的；subjection 是服从、受支配。",
  example_en: "A subject is what is put under control, study, or discussion.",
  example_cn: "subject 是被置于控制、学习或讨论之下的对象。",
  components: [
    { part: "sub-", en: "under", cn: "在下面" },
    { part: "iacere/ject", en: "to throw, place", cn: "投、放置" },
  ],
  deep_dive: deep("subject", [
    section("Core meaning / 核心义", "subject = put under。核心是“被置于某种关系之下”。"),
    section("1. 词源拆解", "sub- under + ject from iacere throw/place。subject 的多义都从“放在下面”展开：权力之下、目光之下、研究之下、课程体系之下。"),
    section("2. 最好记的中文理解", "school subject 是科目；research subject 是研究对象；subject to change 是可能受变化支配；subject of a sentence 是句子主语。"),
    section("3. subject 和 topic", "topic 是谈论的话题；subject 更宽，可指学科、对象、主语、受支配者。topic 常是 discussion 的内容，subject 可以是整个 study 的对象。"),
    section("4. 阅读里的真实作用", "subject 常在教育、研究、法律、语法里出现。看到 subject to 尤其要注意：它不是“主题”，而是“受……约束/可能发生”。"),
    section("5. 一句话记住", null, [
      bilingual("Subject means something put under authority, attention, study, or discussion.", "subject 表示被置于权力、注意、学习或讨论之下的东西。"),
      item("最核心记忆", "subject = sub + ject = thrown under."),
    ]),
  ]),
});

patch("ago", {
  core_en: "ago = gone by from the present point in time",
  core_cn: "ago 的核心是“从现在回看，已经走过去的时间”。",
  etymology_en: "From an old past participle meaning gone by, from Old English agan, to pass away, go forth, from a- + gan, go.",
  etymology_cn: "ago 来自古英语里表示 gone by、passed 的形式，和 go 的古老动词 gan 有关。它的底层画面是时间已经“走过去”了，所以 three years ago 是从现在往回看，三年前那段时间已经过去。",
  memory_cn: "记 ago，就想时间像人一样往前走，留下你站在现在回头看：那件事已经 gone by。",
  extension_cn: "ago 通常放在时间短语后：two days ago；long ago 是很久以前；注意它以现在为参照点。",
  example_en: "Two years ago means two years have gone by between then and now.",
  example_cn: "two years ago 表示从那时到现在已经过去两年。",
  components: [
    { part: "a-", en: "away, forth", cn: "离开、向前" },
    { part: "go/gan", en: "go, pass", cn: "走、经过" },
  ],
  deep_dive: deep("ago", [
    section("Core meaning / 核心义", "ago = gone by before now。核心是“相对现在已经过去”。"),
    section("1. 词源拆解", "ago 和 go 的古老形式有关，本来表达 passed/gone by。时间被想象成走掉了，于是 ago 标记现在之前的距离。"),
    section("2. 最好记的中文理解", "ten minutes ago 是十分钟前；years ago 是很多年前；not long ago 是不久前。它总是从 now 往回量。"),
    section("3. ago 和 before", "ago 以现在为参照：three days ago。before 可参照过去某个时间点：three days before the exam。"),
    section("4. 阅读里的真实作用", "ago 常用于时间定位。细节题里要注意参照点：ago 通常从作者叙述的现在算，不等于任意过去之前。"),
    section("5. 一句话记住", null, [
      bilingual("Ago means a period of time has gone by before now.", "ago 表示某段时间从现在往前已经过去。"),
      item("最核心记忆", "ago = gone by from now."),
    ]),
  ]),
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0042: though, next, design, history, nation, real, almost, customer, subject, ago");
