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

patch("popular", {
  core_en: "popular = belonging to or liked by the people",
  core_cn: "popular 的核心是“属于大众，或被大众喜欢”。",
  etymology_en: "From Latin popularis, belonging to the people, from populus, people.",
  etymology_cn: "popular 来自 Latin populus = people 人民、大众。最初是“人民的、大众的”，后来发展成“受大众欢迎的”。",
  memory_cn: "记 popular，就想广场上很多人都围过去：它属于大众，也被大众喜欢。",
  extension_cn: "population 是人口；populous 是人口多的；pop culture 是流行文化。",
  example_en: "Popular means connected with many people or liked by many people.",
  example_cn: "popular 表示和大众有关，或被很多人喜欢。",
  components: [{ part: "populus", en: "people", cn: "人民、大众" }],
  core: "popular = of the people / liked by people。核心是“大众”。",
  ety: "populus 的人民感解释两义：popular vote 是民众投票，popular song 是大众喜欢的歌。",
  mem: "popular culture 是大众文化；popular with students 是受学生欢迎；popular belief 是普遍看法。",
  cmp: "popular 和 common：common 强调常见或共同；popular 强调受人喜欢或属于大众。",
  read: "popular 可是“受欢迎”，也可能是“民众的/大众的”。注意 popular opinion 不一定是正确意见。",
  one_en: "Popular means of the people or liked by many people.",
  one_cn: "popular 表示属于大众，或受到很多人喜欢。",
  hook: "popular = populus = people.",
});

patch("argue", {
  core_en: "argue = to make reasons clear in support or dispute of a point",
  core_cn: "argue 的核心是“拿理由把观点弄清或争出来”。",
  etymology_en: "From Latin arguere, to make clear, prove, accuse.",
  etymology_cn: "argue 来自 Latin arguere，意思是使清楚、证明、指控。它不只是吵架，学术里的 argue 是用理由把一个观点证明出来。",
  memory_cn: "记 argue，就想把证据摆到桌上，让观点变清楚；如果双方都摆，就成争论。",
  extension_cn: "argument 是论证或争吵；arguable 是可争论的；counterargument 是反论证。",
  example_en: "To argue is to reason for or against a claim.",
  example_cn: "argue 是为某个主张提出支持或反对理由。",
  components: [{ part: "arguere", en: "make clear, prove, accuse", cn: "弄清、证明、指控" }],
  core: "argue = reason a claim clear。核心是“用理由说明”。",
  ety: "arguere 的 make clear 很关键：argue 在阅读写作里首先是论证，不是情绪化争吵。",
  mem: "argue that... 是论证说；argue with someone 是和某人争吵；strong argument 是有力论证。",
  cmp: "argue 和 quarrel：quarrel 偏吵架；argue 可正式表示论证。",
  read: "考研阅读里 the author argues that 是作者主张，后面通常是核心观点。",
  one_en: "Argue means to use reasons to make a claim clear or contested.",
  one_cn: "argue 表示用理由把主张说明清楚或进行争辩。",
  hook: "argue = make clear by reasons.",
});

patch("physical", {
  core_en: "physical = related to nature, matter, body, or measurable reality",
  core_cn: "physical 的核心是“与自然物质和身体实体有关”。",
  etymology_en: "From Greek physikos, natural, from physis, nature, from phyein, to bring forth, grow.",
  etymology_cn: "physical 来自 Greek physis = nature 自然，源头 phyein = grow/bring forth 生长、产生。physical 指自然界、物质身体、可测实体。",
  memory_cn: "记 physical，就想能被自然生成、身体感受、仪器测量的东西。",
  extension_cn: "physics 是物理学；physician 原与自然科学/医学传统相关；physique 是体格。",
  example_en: "Physical means belonging to nature, matter, or the body.",
  example_cn: "physical 表示属于自然、物质或身体。",
  components: [{ part: "physis", en: "nature", cn: "自然" }, { part: "phyein", en: "to grow, bring forth", cn: "生长、产生" }],
  core: "physical = nature/body/matter。核心是“实体自然”。",
  ety: "physis 是自然。physical 从自然界扩展到物质实体和身体状态。",
  mem: "physical health 是身体健康；physical world 是物质世界；physical evidence 是实物证据。",
  cmp: "physical 和 mental：physical 指身体/物质；mental 指心理/认知。",
  read: "physical 在阅读中常和 mental、social、digital 对比，判断作者区分的是哪种层面。",
  one_en: "Physical means connected with nature, matter, the body, or measurable reality.",
  one_cn: "physical 表示与自然、物质、身体或可测现实有关。",
  hook: "physical = physis = nature.",
});

patch("team", {
  core_en: "team = people or animals harnessed together to work toward one task",
  core_cn: "team 的核心是“被套在一起、朝同一任务用力的一组”。",
  etymology_en: "From Old English team, offspring, lineage, set of draft animals harnessed together.",
  etymology_cn: "team 来自古英语，早期可指后代、族群，也指套在一起拉车的一组牲畜。现代团队保留了“共同拉一个目标”的画面。",
  memory_cn: "记 team，就想几匹马套在同一辆车前，一起往一个方向拉。",
  extension_cn: "teammate 是队友；teamwork 是团队合作；team up 是组队。",
  example_en: "A team is a group harnessed together for shared work or competition.",
  example_cn: "team 是为共同工作或竞争而绑在一起的一组人。",
  components: [{ part: "team", en: "harnessed group, lineage", cn: "套在一起的一组、族群" }],
  core: "team = harnessed group。核心是“共同用力的一组”。",
  ety: "拉车队的画面比抽象“团队”更好记：方向一致，力量叠加，责任相连。",
  mem: "football team 是足球队；research team 是研究团队；team spirit 是团队精神。",
  cmp: "team 和 group：group 只是集合；team 有共同目标和协作关系。",
  read: "team 常用于组织和管理，重点是协作、角色和共同目标。",
  one_en: "A team is a group working together as if harnessed to one task.",
  one_cn: "team 是像被套在同一任务上一样共同工作的群体。",
  hook: "team = harnessed together.",
});

patch("action", {
  core_en: "action = the process or thing done, not merely thought",
  core_cn: "action 的核心是“做出来的行动”。",
  etymology_en: "From Latin actio, a doing, performance, from agere, to do, drive.",
  etymology_cn: "action 来自 Latin agere = do/drive 做、推动。action 是想法进入现实后的动作过程或行为结果。",
  memory_cn: "记 action，就想计划从纸上站起来，开始动。",
  extension_cn: "act 是行动；active 是活跃的；reaction 是反应；interaction 是互动。",
  example_en: "Action is what is actually done.",
  example_cn: "action 是实际做出来的事。",
  components: [{ part: "agere/act", en: "to do, drive", cn: "做、推动" }, { part: "-ion", en: "process/result", cn: "过程或结果" }],
  core: "action = doing in motion。核心是“行动过程”。",
  ety: "agere 的推动感说明 action 是使现实变化的活动，而不是停在脑子里的想法。",
  mem: "take action 是采取行动；legal action 是法律行动；action movie 是动作片。",
  cmp: "action 和 activity：activity 是活动状态；action 更强调具体行动和效果。",
  read: "take action 是政策建议高频表达，通常意味着从认识转向执行。",
  one_en: "Action is the doing that moves something from thought into reality.",
  one_cn: "action 是把事情从想法推入现实的做法。",
  hook: "action = agere = do/drive.",
});

patch("material", {
  core_en: "material = the substance something is made of; also important because it matters",
  core_cn: "material 的核心是“构成事物的材料”，也可指有实质重要性。",
  etymology_en: "From Latin materialis, of matter, from materia, matter, timber, substance.",
  etymology_cn: "material 来自 Latin materia = matter/substance 材料、物质，早期也可指木材。材料是做成东西的实体基础，所以 material fact 是有实质影响的事实。",
  memory_cn: "记 material，就想桌子不是抽象想法，而是木头、金属等做成的实料。",
  extension_cn: "matter 同源意义相近；materialism 是唯物主义；raw material 是原材料。",
  example_en: "Material is the substance from which something is made.",
  example_cn: "material 是某物由之做成的物质。",
  components: [{ part: "materia", en: "matter, substance, timber", cn: "物质、材料、木材" }],
  core: "material = substance that makes things。核心是“实料”。",
  ety: "materia 的物质感解释 material 的抽象义：有 material importance，就是有实质分量。",
  mem: "building material 是建筑材料；teaching materials 是教学材料；material evidence 是实质证据。",
  cmp: "material 和 substance：substance 更偏物质本体；material 更偏可用来制造或构成的材料。",
  read: "material 在法律和论证中常表示“重要的、实质性的”，不是材料。",
  one_en: "Material is the matter that makes something, or a fact that materially matters.",
  one_cn: "material 是构成某物的物质，或有实质影响的东西。",
  hook: "material = materia = matter/substance.",
});

patch("prove", {
  core_en: "prove = to test and show that something is true or valid",
  core_cn: "prove 的核心是“经过检验后显示为真”。",
  etymology_en: "From Latin probare, to test, approve, show to be good, from probus, good, worthy.",
  etymology_cn: "prove 来自 Latin probare，意思是测试、认可、证明其好，源头 probus = good/worthy。证明不是单说，而是经检验后让人认可。",
  memory_cn: "记 prove，就想把金属放进火里验成色：经得住测试，才证明是真的。",
  extension_cn: "proof 是证据；approve 是批准；probable 是可能的，也在 probare 判断意义场中。",
  example_en: "To prove is to test and make truth acceptable.",
  example_cn: "prove 是通过检验让真相被承认。",
  components: [{ part: "probare/prove", en: "to test, approve, prove", cn: "测试、认可、证明" }],
  core: "prove = tested truth。核心是“验真”。",
  ety: "probare 的 test/approve 双重感说明 prove 的过程：先检验，再让结论站住。",
  mem: "prove a theory 是证明理论；prove useful 是证明有用；proof of identity 是身份证明。",
  cmp: "prove 和 show：show 可展示；prove 要达到证据足以支持结论。",
  read: "prove 是论证强词。作者是否真的 proved，要看证据是否足够。",
  one_en: "Prove means to test something until its truth or value is shown.",
  one_cn: "prove 表示通过检验显示某事为真或有价值。",
  hook: "prove = probare = test and approve.",
});

patch("compare", {
  core_en: "compare = to set things together to see likeness and difference",
  core_cn: "compare 的核心是“并排放在一起看同异”。",
  etymology_en: "From Latin comparare, to pair, match, compare, from com- together + par equal.",
  etymology_cn: "compare 来自 Latin comparare：com- 一起，par = equal 相等、成对。比较就是把两个东西放到一起，看哪里相同、哪里不同、是否相当。",
  memory_cn: "记 compare，就想把两张照片并排放，看差异和相似。",
  extension_cn: "comparison 是比较；comparable 是可比较的；peer/pari 与平等成对意义相近。",
  example_en: "To compare is to place things together for likeness and difference.",
  example_cn: "compare 是把事物放在一起看相同和不同。",
  components: [{ part: "com-", en: "together", cn: "一起" }, { part: "par", en: "equal, pair", cn: "相等、成对" }],
  core: "compare = pair together。核心是“放一起比”。",
  ety: "par 的相等/成对感很关键：只有放在同一尺度上，比较才有意义。",
  mem: "compare A with B 是把 A 和 B 比较；compared with 是与……相比。",
  cmp: "compare 和 contrast：compare 可看相同和不同；contrast 更强调差异对照。",
  read: "compare 是比较题核心词，要找比较维度和作者评价。",
  one_en: "Compare means to pair things together and examine similarities or differences.",
  one_cn: "compare 表示把事物配在一起考察相同或差异。",
  hook: "compare = com + par = pair together.",
});

patch("competition", {
  core_en: "competition = people or groups seeking the same goal together against one another",
  core_cn: "competition 的核心是“多人同时追求同一个目标而相互竞争”。",
  etymology_en: "From Latin competitionem, rivalry, from competere, to strive together, seek in common, from com- together + petere seek.",
  etymology_cn: "competition 来自 Latin competere：com- 一起，petere = seek/aim at 追求。竞争不是各走各路，而是很多人朝同一个资源、奖项、市场目标冲过去。",
  memory_cn: "记 competition，就想多人同时冲向同一条终点线。",
  extension_cn: "compete 是竞争；competitive 是有竞争力的；competitor 是竞争者。",
  example_en: "Competition is shared striving for the same prize or goal.",
  example_cn: "competition 是对同一奖品或目标的共同争夺。",
  components: [{ part: "com-", en: "together", cn: "一起" }, { part: "petere/pete", en: "to seek, aim at", cn: "寻求、瞄准" }],
  core: "competition = seek together。核心是“共同争同一目标”。",
  ety: "competere 的 seek together 解释竞争：大家都在同一赛道上追求同一东西。",
  mem: "market competition 是市场竞争；sports competition 是体育比赛；competition for jobs 是职位竞争。",
  cmp: "competition 和 contest：contest 常是一场具体比赛；competition 可指长期竞争状态或机制。",
  read: "competition 常用于经济、教育、生态。要看争夺的资源是什么、规则是否公平。",
  one_en: "Competition is people striving together for the same limited goal.",
  one_cn: "competition 是人们共同争夺同一个有限目标。",
  hook: "competition = com + petere = seek together.",
});

patch("perhaps", {
  core_en: "perhaps = by chance; maybe",
  core_cn: "perhaps 的核心是“也许，事情可能碰巧如此”。",
  etymology_en: "From per + hap; hap means chance, fortune, occurrence.",
  etymology_cn: "perhaps 来自 per + hap。hap 是 chance/fortune 偶然、运气。perhaps 原本像“by chance”，所以表示也许、可能。",
  memory_cn: "记 perhaps，就想事情还没定，只是命运的骰子可能落在那一面。",
  extension_cn: "happen 来自 hap 的发生/偶然意义；happy 原本也和 fortune 好运有关。",
  example_en: "Perhaps means it may happen that way, but it is not certain.",
  example_cn: "perhaps 表示事情也许会那样，但并不确定。",
  components: [{ part: "hap", en: "chance, fortune", cn: "偶然、运气" }],
  core: "perhaps = by chance maybe。核心是“可能”。",
  ety: "hap 的偶然感解释 perhaps 的不确定性：不是事实断言，只是可能落点。",
  mem: "Perhaps he is right 是也许他是对的；perhaps not 是也许不。",
  cmp: "perhaps 和 maybe：maybe 更口语；perhaps 略正式、书面。",
  read: "perhaps 是不确定标记。作者用它时通常降低断言强度。",
  one_en: "Perhaps means by chance it may be so.",
  one_cn: "perhaps 表示事情也许碰巧如此。",
  hook: "perhaps = per hap = by chance.",
});

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log("patched deep batch 0061: popular, argue, physical, team, action, material, prove, compare, competition, perhaps");
