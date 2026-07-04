import { patchBatch } from "./deep-batch-utils.mjs";

patchBatch([
  {
    word: "fatigue",
    core_en: "fatigue = deep tiredness after effort, pressure, or long use",
    core_cn: "fatigue 的核心不是普通“累”，而是“长期用力、承压或消耗后出现的深层疲乏”。",
    etymology_en: "fatigue comes through French fatigue from Latin fatigare, to tire out or weary. The deeper origin is uncertain, but the useful historical core is being worn down by repeated effort, strain, or duty.",
    etymology_cn: "fatigue 经由法语 fatigue 来自拉丁语 fatigare，意思是“使疲惫、使劳累”。更深来源不完全确定，不要硬拆；学习时抓住它的历史核心：被持续的用力、压力、任务一点点磨到疲乏。",
    memory_cn: "记 fatigue，不要只想 tired。tired 可以是睡一觉就好，fatigue 更像身体和精神被长期消耗：士兵行军后的疲劳、医生长班后的疲劳、材料反复受力后的金属疲劳，都是“被磨损到承受力下降”。",
    extension_cn: "mental fatigue 是精神疲劳；muscle fatigue 是肌肉疲劳；metal fatigue 是金属疲劳；compassion fatigue 是同情疲劳，指长期接触痛苦后共情能力被耗尽。",
    example_en: "After weeks of night shifts, she began to suffer from serious fatigue.",
    example_cn: "连续几周上夜班后，她开始出现严重疲劳。",
    components: [
      { part: "fatigare", en: "to tire out, weary", cn: "使疲惫、使劳累" }
    ],
    core: "worn-down tiredness",
    ety: "French fatigue < Latin fatigare = tire out, weary; deeper origin uncertain.",
    mem: "fatigue 是长期消耗后的磨损感：人会疲劳，肌肉会疲劳，金属也会疲劳。",
    cmp: "fatigue is deeper and more prolonged than tiredness; exhaustion is an extreme state; weariness can be physical or emotional.",
    read: "fatigue 常出现在医学、心理、工程材料语境里，不只是日常犯困。",
    one_en: "Fatigue is tiredness that comes from being worn down over time.",
    one_cn: "fatigue 是被长期消耗和磨损后的深层疲乏。",
    hook: "不是困一下，是被磨到没劲。"
  },
  {
    word: "wheat",
    core_en: "wheat = a cereal grain used especially for flour and bread",
    core_cn: "wheat 的核心不是只背“小麦”，而是“能磨成面粉、做成面包的谷物”。",
    etymology_en: "wheat comes from Old English hwaete, from a Germanic base often linked with whiteness, probably because wheat flour is comparatively light or white. The deeper Indo-European connection is debated, so keep the memory around grain and whitened flour.",
    etymology_cn: "wheat 来自古英语 hwaete，日耳曼语族中有相关形式，常被联系到“白、浅色”的概念，可能因为小麦磨出的面粉较白。更深的印欧关系有争议，所以记忆上抓住“谷粒变成白面粉”。",
    memory_cn: "记 wheat，可以想象金色麦田和磨出的白色面粉：田里是麦穗，磨坊里变成 flour，厨房里变成 bread、noodles、cake。wheat 的文化背景也很强，在欧洲和北美饮食里，它是面包文明的核心谷物。",
    extension_cn: "wheat flour 是小麦粉；whole wheat 是全麦；wheat field 是麦田；wheat bread 是小麦面包。",
    example_en: "The farmer grows wheat that is later milled into flour.",
    example_cn: "这位农民种植小麦，之后这些小麦会被磨成面粉。",
    components: [
      { part: "hwaete", en: "wheat; possibly linked with white/light color", cn: "小麦；可能与白色、浅色有关" }
    ],
    core: "bread-making grain",
    ety: "Old English hwaete; Germanic relatives; often linked to whiteness of flour, though deeper origin is debated.",
    mem: "wheat 是从金色麦田到白色面粉，再到面包和面条的谷物。",
    cmp: "wheat is used for flour and bread; rice is a staple grain often eaten whole; barley is common in beer and feed; corn/maize is another cereal.",
    read: "whole wheat = 全麦，强调保留麸皮和胚芽，不只是白面粉。",
    one_en: "Wheat is the grain that becomes flour and bread.",
    one_cn: "wheat 是从麦穗磨成面粉、做成面食的谷物。",
    hook: "金麦穗，白面粉。"
  },
  {
    word: "formation",
    core_en: "formation = the act, process, or result of forming something into a shape, group, or structure",
    core_cn: "formation 的核心是“从散到成形，从无组织到有结构”。",
    etymology_en: "formation comes from Latin formatio, from formare, to form or shape, based on forma, shape or form. The suffix -tion marks the action or result, so formation is the process or product of shaping.",
    etymology_cn: "formation 来自拉丁语 formatio，源自动词 formare“形成、塑造”，根在 forma“形状、形式”。-tion 把动作变成名词，所以 formation 就是“成形的过程”或“形成后的结构”。",
    memory_cn: "记 formation，可以想象一团散沙被压成砖，一群人排成队，一片云形成风暴，一个国家形成制度。formation 不是单个点，而是结构慢慢出现。",
    extension_cn: "the formation of a habit 是习惯形成；rock formation 是岩层/岩石结构；military formation 是军事队形；formation of a company 是公司成立。",
    example_en: "The formation of good study habits takes time.",
    example_cn: "良好学习习惯的形成需要时间。",
    components: [
      { part: "forma", en: "shape, form", cn: "形状、形式" },
      { part: "-tion", en: "act, process, result", cn: "行为、过程、结果" }
    ],
    core: "process/result of taking form",
    ety: "Latin formatio < formare = shape/form < forma = shape.",
    mem: "formation 是东西开始有形：习惯成形、队伍成形、岩层成形、制度成形。",
    cmp: "formation stresses coming into shape/structure; creation stresses bringing into existence; structure is the formed arrangement.",
    read: "formation 既可抽象也可具体：habit formation 和 rock formation 都很常见。",
    one_en: "Formation is the moment or process by which something takes shape.",
    one_cn: "formation 是某物逐渐成形、成结构的过程或结果。",
    hook: "form 变成形，formation 是成形。"
  },
  {
    word: "draft",
    core_en: "draft = something drawn: a preliminary text, a current of air, or selection for service",
    core_cn: "draft 的核心不是一个中文能包住的词，而是“draw 拉、牵引、抽取”产生的一系列意思。",
    etymology_en: "draft is a variant of draught, from Old English dragan, to draw or drag. The base image is pulling. From that came a drawn plan or written version, a drawing of air through a space, and drawing people into military service.",
    etymology_cn: "draft 是 draught 的变体，源头是古英语 dragan“拉、拖、牵引”。它的底层画面是 draw/pull：把文字先拉出一个版本，是草稿；空气被拉过缝隙，是穿堂风；把人抽调入伍，是征兵。",
    memory_cn: "记 draft，一定抓住“拉出来”。写作时先把想法拉成初稿；房间里冷空气被拉进来形成 draft；政府从人群中抽出一批人服役，也是 draft。",
    extension_cn: "first draft 是初稿；draft a law 是起草法律；military draft 是征兵；draft beer 是散装/桶装啤酒，原义是从桶里拉出来的酒；drafty room 是有穿堂风的房间。",
    example_en: "He wrote a first draft of the speech in a cold, drafty room.",
    example_cn: "他在一间有冷风穿过的房间里写出了演讲稿初稿。",
    components: [
      { part: "dragan/draw", en: "to draw, drag, pull", cn: "拉、拖、牵引" }
    ],
    core: "drawn out / pulled through / selected",
    ety: "Variant of draught < Old English dragan = draw, drag.",
    mem: "draft 是 draw 的家族：拉出草稿、拉进冷风、抽调人手。",
    cmp: "draft as text is preliminary; outline is a plan; breeze is moving air generally; conscription is formal military draft.",
    read: "draft 的多义都能回到 draw/pull，不要把草稿、风、征兵分裂背。",
    one_en: "A draft is something drawn out, whether words, air, drink, or people.",
    one_cn: "draft 是被拉出来的东西：文字、气流、啤酒或人。",
    hook: "draw 拉出来，就是 draft。"
  },
  {
    word: "dominant",
    core_en: "dominant = having the most power, control, influence, or visible presence",
    core_cn: "dominant 的核心不是普通“重要”，而是“像主人一样占据支配地位”。",
    etymology_en: "dominant comes from Latin dominans, from dominari, to rule or govern, based on dominus, lord or master. The word carries the image of something acting like the master in a system.",
    etymology_cn: "dominant 来自拉丁语 dominans，源自动词 dominari“统治、支配”，根在 dominus“主人、领主”。所以 dominant 的底层是 master/lord 的画面：在系统里说了算、压过其他因素。",
    memory_cn: "记 dominant，可以想象一个房间里声音最大、位置最高、最能决定方向的人。dominant culture 是主导文化，dominant gene 是显性基因，dominant player 是占支配地位的玩家。",
    extension_cn: "dominant position 是支配地位；dominant gene 是显性基因；dominant color 是主色调；market-dominant firm 是市场主导企业。",
    example_en: "The company became the dominant force in the smartphone market.",
    example_cn: "这家公司成了智能手机市场的主导力量。",
    components: [
      { part: "dominus", en: "lord, master", cn: "主人、领主" },
      { part: "-ant", en: "doing, having the quality of", cn: "具有……性质的" }
    ],
    core: "ruling / controlling / most influential",
    ety: "Latin dominans < dominari = rule < dominus = lord, master.",
    mem: "dominant 是系统里的“主人位”：最有权、最显眼、最能决定走势。",
    cmp: "dominant stresses control or prevalence; important may not control; major means large/significant; leading stresses being ahead.",
    read: "dominant 不一定是人，颜色、文化、基因、企业都可以 dominant。",
    one_en: "Dominant means holding the master position in a system.",
    one_cn: "dominant 是在某个系统里占据主人般的支配位置。",
    hook: "dominus 主人，dominant 主导。"
  },
  {
    word: "verb",
    core_en: "verb = a word that expresses action, being, or a state",
    core_cn: "verb 的核心不是只背“动词”，而是“句子里说发生了什么、存在什么、处于什么状态的词”。",
    etymology_en: "verb comes from Latin verbum, meaning word. In grammar it became the name for the word class that says what the subject does, is, or experiences. The deeper Indo-European source is uncertain.",
    etymology_cn: "verb 来自拉丁语 verbum，意思是“词、话语”。在语法中，它专门用来指那类说明主语做什么、是什么、处于什么状态的词。更深来源不完全确定，不要硬拆。",
    memory_cn: "记 verb，可以想成句子的发动机。名词像人物和物体，verb 让它们动起来或成立起来：She runs，He is tired，They became friends。没有 verb，句子常常没有动作和判断。",
    extension_cn: "main verb 是主要动词；auxiliary verb 是助动词；phrasal verb 是短语动词；verbal 可表示“语言的、口头的”。",
    example_en: "In the sentence 'Birds fly,' the word 'fly' is a verb.",
    example_cn: "在句子 Birds fly 中，fly 是动词。",
    components: [
      { part: "verbum", en: "word", cn: "词、话语" }
    ],
    core: "sentence action/state word",
    ety: "Latin verbum = word; specialized in grammar as action/being/state word.",
    mem: "verb 是句子的发动机：让主语行动、存在、变化或处在某种状态。",
    cmp: "verb expresses action/state; noun names things; adjective describes qualities; adverb modifies verbs/adjectives.",
    read: "be, become, seem 也是 verb，因为它们表达存在、变化或状态，不只是动作。",
    one_en: "A verb is the word that makes a sentence act, be, or change.",
    one_cn: "verb 是让句子发生动作、存在或变化的词。",
    hook: "verbum 是词，verb 是句子的发动词。"
  },
  {
    word: "epidemic",
    core_en: "epidemic = a disease or phenomenon spreading among a population at a particular time",
    core_cn: "epidemic 的核心不是只背“流行病”，而是“落在人群之上并在人群中扩散”。",
    etymology_en: "epidemic comes from Greek epidemios, among the people or prevalent, from epi- meaning upon/among and demos meaning people. It first described diseases affecting a people, then broadened to anything spreading widely.",
    etymology_cn: "epidemic 来自希腊语 epidemios，意思是“在人群中流行的、属于人民之间的”。epi- 是 upon/among“在……之上/之中”，demos 是 people“人民”。所以它的词源画面是某种东西落在人群中并扩散开。",
    memory_cn: "记 epidemic，可以想象一个城市的人群像一张网，疾病从一个点传到许多点。后来 epidemic 也可说 obesity epidemic、loneliness epidemic，表示某种社会现象像病一样大范围蔓延。",
    extension_cn: "an epidemic disease 是流行病；epidemic spread 是流行性传播；epidemic of violence 是暴力现象蔓延；epidemiology 是流行病学。",
    example_en: "Public health officials worked quickly to control the epidemic.",
    example_cn: "公共卫生官员迅速采取行动控制这场流行病。",
    components: [
      { part: "epi-", en: "upon, among", cn: "在……之上/之中" },
      { part: "demos", en: "people", cn: "人民、人群" }
    ],
    core: "spreading among people",
    ety: "Greek epidemios = among the people; epi- upon/among + demos people.",
    mem: "epidemic 是落在人群中的扩散：病在人群中传，社会问题也会像病一样蔓延。",
    cmp: "epidemic is widespread in a population; pandemic crosses countries/continents; endemic is regularly present in a region.",
    read: "epi + demos 帮你区分 epidemic, pandemic, endemic 的公共卫生语境。",
    one_en: "An epidemic is something spreading among a people.",
    one_cn: "epidemic 是在人群中扩散开来的病或现象。",
    hook: "epi 在上，demos 人群：落在人群中的流行。"
  },
  {
    word: "impulse",
    core_en: "impulse = a sudden push from inside that makes action or movement happen",
    core_cn: "impulse 的核心不是普通“想法”，而是“内外某股力量突然一推，让你想动或真的动”。",
    etymology_en: "impulse comes from Latin impulsus, a push or shock, from impellere, to drive or push into, built from in- into and pellere to drive or push. The physical push became a mental urge.",
    etymology_cn: "impulse 来自拉丁语 impulsus“推动、冲击”，源自动词 impellere“推入、驱动”。in- 是 into“进入”，pellere 是“推动、驱赶”。所以 impulse 的底层是突然被一股力推了一下。",
    memory_cn: "记 impulse，可以想象背后突然有人推你，你还没来得及思考身体已经往前。心理上的 impulse 也是这样：突然想买、突然想说、突然想逃，是理性之前的一股推力。",
    extension_cn: "on impulse 是一时冲动；impulse buying 是冲动购物；electrical impulse 是电脉冲；impulsive 是冲动的。",
    example_en: "She bought the expensive coat on impulse and regretted it later.",
    example_cn: "她一时冲动买下了那件昂贵外套，后来后悔了。",
    components: [
      { part: "in-/im-", en: "into", cn: "进入、向内" },
      { part: "pellere", en: "to drive, push", cn: "推动、驱赶" }
    ],
    core: "sudden inner push",
    ety: "Latin impulsus < impellere = drive/push into; in- into + pellere push.",
    mem: "impulse 是突然一推：身体被推，电信号被推，心里的行动欲也被推出来。",
    cmp: "impulse is sudden urge/push; instinct is inborn pattern; desire may last longer; motivation is broader reason to act.",
    read: "on impulse 是固定搭配，表示没有计划、凭一时冲动。",
    one_en: "An impulse is a sudden push that moves action before reflection.",
    one_cn: "impulse 是思考之前突然把人推向行动的力量。",
    hook: "im + pulse：一股推力冲进来。"
  },
  {
    word: "shelter",
    core_en: "shelter = protection or a place that covers someone from danger, weather, or harm",
    core_cn: "shelter 的核心不是只背“庇护所”，而是“把人遮住、护住，使其免受伤害的地方或行为”。",
    etymology_en: "shelter probably comes from Middle English forms related to shield, with the sense of protection or cover, though the exact development is not fully secure. The useful core is a protective covering against danger or weather.",
    etymology_cn: "shelter 可能来自中古英语中和 shield“盾、保护”相关的形式，核心是 protection/cover“保护、遮蔽”，但具体演变并不完全确定。不要硬拆；记住它是挡住风雨和危险的保护层。",
    memory_cn: "记 shelter，可以想象暴雨中一个屋檐、战争中的避难所、动物保护站里的笼舍。它既可以是名词“庇护所”，也可以是动词“庇护、保护”。核心都是让脆弱者不直接暴露在危险里。",
    extension_cn: "take shelter 是避难；animal shelter 是动物收容所；bomb shelter 是防空洞；shelter someone from danger 是保护某人免受危险。",
    example_en: "The family took shelter in a school after the flood destroyed their home.",
    example_cn: "洪水毁掉家园后，这家人在一所学校里避难。",
    components: [
      { part: "shelter", en: "protective cover; exact origin not fully secure", cn: "保护性遮蔽；具体来源不完全确定" }
    ],
    core: "protective cover/place",
    ety: "Probably related to shield/protective cover in Middle English; exact development uncertain.",
    mem: "shelter 是危险和人之间的一层保护：屋檐挡雨，避难所挡灾，收容所护住弱者。",
    cmp: "shelter is protective cover/place; refuge stresses escape from danger; home stresses living place; shield is a protective object.",
    read: "shelter from + danger/weather；take shelter 是常用短语。",
    one_en: "Shelter is cover that stands between weakness and harm.",
    one_cn: "shelter 是挡在脆弱者和伤害之间的保护层。",
    hook: "像 shield 一样挡住危险。"
  },
  {
    word: "subtle",
    core_en: "subtle = fine, delicate, not obvious, and requiring careful attention",
    core_cn: "subtle 的核心不是“聪明”或“微小”这么单一，而是“细到不容易看见，需要细心分辨”。",
    etymology_en: "subtle comes through Old French subtil from Latin subtilis, fine, delicate, precise. It is often explained as sub- under plus tela, web or fabric, suggesting something finely woven, though the exact ancient formation is debated. The memory image of fine threads is useful.",
    etymology_cn: "subtle 经由古法语 subtil 来自拉丁语 subtilis，意思是“精细的、细腻的、精密的”。常见解释把它联系为 sub- “在下面”和 tela“织物、网”，像非常细密的织线；这个古代构词并非所有细节都绝对确定，但“细密织物”的记忆图像非常有用。",
    memory_cn: "记 subtle，可以想象一块织得极细的布：纹理不是一眼看见，需要靠近观察。subtle difference 是细微差别；subtle humor 是不直白的幽默；subtle influence 是悄悄起作用的影响。",
    extension_cn: "subtle difference 是细微差别；subtle change 是微妙变化；subtle irony 是含蓄讽刺；subtle flavor 是细腻味道；subtlety 是微妙之处。",
    example_en: "There is a subtle difference between confidence and arrogance.",
    example_cn: "自信和傲慢之间有一种微妙差别。",
    components: [
      { part: "subtilis", en: "fine, delicate, precise", cn: "精细的、细腻的、精密的" },
      { part: "tela", en: "web, fabric; traditional explanation", cn: "网、织物；传统解释" }
    ],
    core: "finely woven / not obvious",
    ety: "Old French subtil < Latin subtilis = fine, delicate; often linked to sub- + tela web/fabric, though details are debated.",
    mem: "subtle 像细密织纹：不是没有，而是太细，需要认真看。",
    cmp: "subtle is delicate and hard to notice; slight is small; vague is unclear; clever stresses intelligence.",
    read: "subtle 常和 difference, change, influence, irony, flavor 搭配，强调不明显但重要。",
    one_en: "Subtle means so finely made or expressed that careless eyes may miss it.",
    one_cn: "subtle 是细到粗心看不出来、但认真看很重要。",
    hook: "细密织线里的微妙差别。"
  }
]);
