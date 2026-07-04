import { patchBatch } from "./deep-batch-utils.mjs";

patchBatch([
  {
    word: "plain",
    core_en: "plain = flat, clear, simple, or without decoration",
    core_cn: "plain 的核心不是只背“平的/朴素的”，而是“摊开、无遮掩、没有复杂修饰”。",
    etymology_en: "plain comes through Old French plain from Latin planus, meaning flat, level, clear, or evident. The same Latin base is related to plan and plane. The meaning moved from physically level ground to mentally clear meaning and socially simple style.",
    etymology_cn: "plain 经由古法语 plain 来自拉丁语 planus，意思是“平坦的、水平的、清楚的、明显的”。plan、plane 也和这条词源线有关。它从“地面平坦”引申到“意思明白”“样式朴素”。",
    memory_cn: "记 plain，可以想象一片没有山丘、没有遮挡、没有装饰的平原：看得清、走得直、没有花样。所以 plain English 是明白英语，plain clothes 是便服，plain truth 是直白事实。",
    extension_cn: "plain as an adjective 可指平坦、清楚、朴素；as a noun 指平原；plainly 表示清楚地、显然地。plain-looking 是相貌普通，不是丑，而是没有特别装饰感。",
    example_en: "She gave a plain answer in plain English.",
    example_cn: "她用明白的英语给出了一个直截了当的回答。",
    components: [
      { part: "planus", en: "flat, level, clear", cn: "平坦的、水平的、清楚的" }
    ],
    core: "flat / clear / simple",
    ety: "Old French plain < Latin planus = flat, level, clear, evident.",
    mem: "plain 是一片摊开的平地：没有遮挡，所以清楚；没有装饰，所以朴素。",
    cmp: "plain stresses simple or clear; simple stresses not complex; flat stresses physical levelness; obvious stresses easily seen.",
    read: "plain English, plain truth, plain clothes, plain food 都围绕“无修饰、直接明白”。",
    one_en: "Plain means flat or clear because nothing gets in the way.",
    one_cn: "plain 是没有遮挡和花样，所以平、明白、朴素。",
    hook: "planus：平地摊开，一眼看清。"
  },
  {
    word: "anger",
    core_en: "anger = strong displeasure that feels tight, painful, or ready to strike back",
    core_cn: "anger 的核心不是轻微不爽，而是“被压痛、被冒犯后升起的强烈怒气”。",
    etymology_en: "anger comes from Old Norse angr, meaning grief, sorrow, affliction, or distress. Related Germanic forms suggest a sense of tightness, pain, or trouble. Its English meaning narrowed toward strong displeasure and rage.",
    etymology_cn: "anger 来自古诺尔斯语 angr，原意包括“悲伤、痛苦、折磨、困扰”。相关日耳曼词里有“紧、痛、压迫”的感觉。后来英语里它更集中地表示被冒犯、受压后爆出的怒气。",
    memory_cn: "记 anger，不要只想“生气”两个字，要想胸口被压住、被刺痛，然后热气往上冲。很多 anger 背后其实有 hurt、fear、shame 或 injustice，所以它常常是痛感变成攻击性。",
    extension_cn: "anger 可作名词“怒气”，也可作动词“使发怒”。anger management 是情绪管理；righteous anger 是义愤；bottle up anger 是压抑怒火。",
    example_en: "His anger came less from pride than from years of being ignored.",
    example_cn: "他的怒气与其说来自骄傲，不如说来自多年被忽视的痛感。",
    components: [
      { part: "angr", en: "grief, distress, affliction", cn: "悲伤、痛苦、困扰" }
    ],
    core: "painful strong displeasure",
    ety: "Old Norse angr = grief, sorrow, affliction, distress; later strong displeasure.",
    mem: "anger 是痛感被压到发热：伤害、羞辱、不公，最后变成怒火。",
    cmp: "anger is broad strong displeasure; rage is hotter and less controlled; annoyance is milder; resentment lasts longer.",
    read: "anger 的底层常有 pain/distress，所以阅读中要看它因什么被触发。",
    one_en: "Anger is pain or offense heated into strong displeasure.",
    one_cn: "anger 是痛感或冒犯被加热后形成的怒气。",
    hook: "angr：痛苦压住，怒气冒出。"
  },
  {
    word: "tiger",
    core_en: "tiger = a large striped wild cat associated with speed, force, and danger",
    core_cn: "tiger 的核心不是只背“老虎”，而是“带条纹、速度快、力量强、危险感很高的大型猫科动物”。",
    etymology_en: "tiger comes through Old French tigre and Latin tigris from Greek tigris. The Greek word is often linked with an Iranian source meaning arrow or sharp/fast, probably because the animal was imagined as swift and deadly, though the deeper chain is not fully secure.",
    etymology_cn: "tiger 经由古法语 tigre、拉丁语 tigris 来自希腊语 tigris。希腊词常被认为和伊朗语源中“箭、迅疾之物”有关，可能因为老虎被想象成像箭一样迅猛致命；但更深来源不是百分百确定，要保留谨慎。",
    memory_cn: "记 tiger，可以抓住两个画面：条纹和箭。条纹让它在草木中隐藏，箭一样的速度让它突然扑出。中文说“猛虎”，英文 tiger 也常带有强势、危险、攻击性的联想。",
    extension_cn: "a paper tiger 是纸老虎，外强中干；tiger economy 指增长迅猛的经济体；fight like a tiger 表示像老虎一样拼命。",
    example_en: "The tiger moved silently through the grass before it rushed forward.",
    example_cn: "老虎先无声地穿过草丛，然后猛地向前扑去。",
    components: [
      { part: "tigris", en: "tiger; possibly linked to arrow/swiftness", cn: "虎；可能与箭或迅疾有关" }
    ],
    core: "striped swift predator",
    ety: "Greek tigris < Latin tigris < Old French tigre; possible Iranian link to arrow/swiftness, not fully secure.",
    mem: "tiger = 条纹隐藏 + 箭一样扑出：危险来自速度和力量。",
    cmp: "tiger is striped and solitary; lion is mane/pride/king image; leopard is spotted and agile.",
    read: "paper tiger 是重要比喻：看似凶猛，实际没有真正力量。",
    one_en: "A tiger is a striped predator imagined as swift as an arrow.",
    one_cn: "tiger 是条纹隐藏、箭般扑出的猛兽。",
    hook: "条纹里的箭。"
  },
  {
    word: "menu",
    core_en: "menu = a small detailed list of choices, especially food or commands",
    core_cn: "menu 的核心不是只背“菜单”，而是“把可选项细细列出来的一张清单”。",
    etymology_en: "menu comes from French menu, meaning small, detailed, or minute, from Latin minutus, small. It first suggested a detailed list, then became the list of dishes at a meal, and later any list of options in software.",
    etymology_cn: "menu 来自法语 menu，意思是“小的、细的、详细的”，源头是拉丁语 minutus“小的”。它先有“细目、详细清单”的感觉，后来专指饭菜清单，再进入电脑界面表示选项菜单。",
    memory_cn: "记 menu，把它和 minute“小的、细小的”联系起来：菜单不是一大段文章，而是一项一项的小条目。餐厅 menu 列菜，软件 menu 列命令，本质都是可选择的小项目清单。",
    extension_cn: "restaurant menu 是餐厅菜单；drop-down menu 是下拉菜单；main menu 是主菜单；menu item 是菜单项。",
    example_en: "The app hides advanced settings in a small menu at the top.",
    example_cn: "这个应用把高级设置藏在顶部的一个小菜单里。",
    components: [
      { part: "menu", en: "small, detailed", cn: "小的、细的、详细的" },
      { part: "minutus", en: "small", cn: "小的" }
    ],
    core: "detailed list of options",
    ety: "French menu = small, detailed < Latin minutus = small.",
    mem: "menu 是细小条目排成的清单：菜品一项项列，软件命令一项项选。",
    cmp: "menu is a list of choices; catalog is larger and systematic; list is general; option is one item in the menu.",
    read: "现代英语里 menu 不只餐厅，也大量用于软件和设备界面。",
    one_en: "A menu is a detailed list of small choices.",
    one_cn: "menu 是把一个个可选小项列出来的清单。",
    hook: "minute 的小，变成 menu 的小条目。"
  },
  {
    word: "pilot",
    core_en: "pilot = a person or thing that guides a ship, aircraft, or first trial",
    core_cn: "pilot 的核心不是只背“飞行员”，而是“负责引路、操控方向的人或试运行”。",
    etymology_en: "pilot comes through French pilote and Italian piloto from a Mediterranean word connected with steering a ship; the deeper source is debated, often linked to Greek pedon, oar or steering blade. The oldest image is nautical guidance before the modern aircraft sense.",
    etymology_cn: "pilot 经由法语 pilote、意大利语 piloto 进入英语，源自地中海航海词汇，和操船、引航有关；更深来源有争议，常被联系到希腊语 pedon“桨、舵桨”。最早的画面是给船引路的人，不是飞机。",
    memory_cn: "记 pilot，先想港口引航员：大船进陌生港口，本地 pilot 上船，知道暗礁、水道和方向，带船安全进入。后来飞机驾驶员也叫 pilot；试播集、试点项目叫 pilot，因为它们先探路。",
    extension_cn: "pilot a plane 是驾驶飞机；harbor pilot 是港口引航员；pilot project 是试点项目；pilot episode 是电视剧试播集。",
    example_en: "The city launched a pilot program before expanding the policy nationwide.",
    example_cn: "这座城市先启动了一个试点项目，然后才把政策推广到全国。",
    components: [
      { part: "pilote/piloto", en: "one who steers or guides a vessel", cn: "操舵或引导航船的人" }
    ],
    core: "guide/control the course",
    ety: "French pilote/Italian piloto, nautical guide; deeper Mediterranean source debated, possibly linked to Greek pedon = oar/steering blade.",
    mem: "pilot 是先知道路线的人：引船入港，驾驶飞机，或让项目先试着探路。",
    cmp: "pilot guides or controls a course; driver drives vehicles on roads; captain commands; guide may not control the machine.",
    read: "pilot project/program 是考研常见引申：先小规模试行。",
    one_en: "A pilot guides the course before others can safely follow.",
    one_cn: "pilot 是掌握方向、先行引路的人或试点。",
    hook: "先引船，再开飞机，再做试点。"
  },
  {
    word: "violent",
    core_en: "violent = using, showing, or caused by intense physical force",
    core_cn: "violent 的核心是“力量过猛，造成伤害、破坏或剧烈冲击”。",
    etymology_en: "violent comes from Old French violent and Latin violentus, forceful or vehement, from vis, force. The core is not only human aggression but strong force that exceeds ordinary limits.",
    etymology_cn: "violent 经由古法语 violent 来自拉丁语 violentus，意思是“猛烈的、强力的”，根在 vis“力量”。所以 violent 不只指人打人，也可以指 violent storm、violent reaction，核心是力太猛、冲击太强。",
    memory_cn: "记 violent，抓住 vis = force。平常的 force 是力，violent 是力冲过边界：暴力行为伤人，猛烈风暴破坏，剧烈反应让系统失控。",
    extension_cn: "violent crime 是暴力犯罪；violent storm 是猛烈风暴；violent contrast 是强烈对比；violent reaction 是剧烈反应。",
    example_en: "A violent storm tore roofs from several houses.",
    example_cn: "一场猛烈的风暴掀掉了几座房子的屋顶。",
    components: [
      { part: "vis", en: "force", cn: "力量" },
      { part: "-ent", en: "having the quality of", cn: "具有……性质的" }
    ],
    core: "forceful beyond limits",
    ety: "Latin violentus = forceful, vehement < vis = force.",
    mem: "violent 是 force 过界：太猛、太冲、会伤害或破坏。",
    cmp: "violent stresses intense force; aggressive stresses attacking attitude; fierce stresses intensity; brutal stresses cruelty.",
    read: "violent 可以修饰人、行为、天气、变化、反应，不要只限定为“打架”。",
    one_en: "Violent means force so intense that it can injure, break, or shock.",
    one_cn: "violent 是强到会伤害、破坏或震动的力量。",
    hook: "vis 力量，violent 是力量过猛。"
  },
  {
    word: "bore",
    core_en: "bore = to drill a hole; or to make someone feel dull and uninterested",
    core_cn: "bore 有两条常用线：一是“钻孔”，二是“让人无聊到像被慢慢钻空”。",
    etymology_en: "bore meaning drill comes from Old English borian, to pierce or make a hole. Bore meaning make weary or dull is later and its origin is uncertain, possibly related to the tedious, wearing sense of repeated pressure rather than the drilling word, so keep the two senses separate.",
    etymology_cn: "bore 表示“钻孔”来自古英语 borian，意思是“刺穿、打洞”。bore 表示“使厌烦”出现较晚，来源不完全确定，可能和持续消磨、令人疲惫的感觉有关；不要把两个意思硬说成一定同源，但可以用画面辅助记忆。",
    memory_cn: "记 bore，可以分开但用同一画面：钻孔的 bore 是工具一点点钻进去；无聊的 bore 是话题一点点把人的兴趣钻空、磨掉。一个钻材料，一个磨耐心。",
    extension_cn: "bore a hole 是钻孔；a boring lecture 是无聊讲座；a bore 可指令人厌烦的人；bored 是感到无聊，boring 是令人无聊。",
    example_en: "The worker bored a hole in the wall, while the long speech bored everyone in the room.",
    example_cn: "工人在墙上钻了一个孔，而冗长的演讲让屋里每个人都感到厌烦。",
    components: [
      { part: "borian", en: "to pierce, make a hole", cn: "刺穿、打洞" },
      { part: "bore (dull)", en: "later origin uncertain", cn: "“使厌烦”义来源较晚且不完全确定" }
    ],
    core: "drill / wear down interest",
    ety: "Old English borian = pierce, drill. The 'make weary' sense is later and not fully secure in origin.",
    mem: "bore 钻墙，也钻空人的兴趣：一个打洞，一个消磨耐心。",
    cmp: "boring causes boredom; bored describes the person feeling it; dull is flat/uninteresting; tedious is long and tiring.",
    read: "注意 bored 和 boring：I am bored because the lecture is boring.",
    one_en: "To bore is to make a hole, or to wear a person's interest away.",
    one_cn: "bore 是钻出洞，也可以把人的兴趣慢慢磨空。",
    hook: "钻孔钻墙，废话钻空耐心。"
  },
  {
    word: "update",
    core_en: "update = to bring something up to the present date, state, or newest information",
    core_cn: "update 的核心是“把东西带到现在这个时间点”。",
    etymology_en: "update is formed from up plus date. Date comes through French from Latin data, meaning given things, later a point of time. To update is literally to move information, software, or records up to the current date.",
    etymology_cn: "update = up + date。date 经由法语来自拉丁语 data“被给出的东西”，后来表示日期、时间点。update 的字面逻辑就是：把记录、信息、软件提升到当前日期/当前状态。",
    memory_cn: "记 update，可以想象一张旧表格停在过去。你把最新数据填进去，让它“升到今天”。所以 update news 是更新消息，update software 是更新软件，update someone 是把最新情况告诉某人。",
    extension_cn: "software update 是软件更新；status update 是状态更新；keep someone updated 是让某人持续知道最新情况；up-to-date 是最新的。",
    example_en: "Please update the report with the latest figures.",
    example_cn: "请用最新数据更新这份报告。",
    components: [
      { part: "up", en: "toward a newer or higher state", cn: "向更新、更高状态" },
      { part: "date", en: "time point; current information", cn: "日期、时间点、当前信息" }
    ],
    core: "bring to current state",
    ety: "up + date; date ultimately from Latin data, later a point in time.",
    mem: "update 是把旧东西拉到今天：数据到今天，软件到新版，人知道最新情况。",
    cmp: "update refreshes to current state; upgrade improves level/version; revise changes content; renew makes valid again.",
    read: "update someone on something = 向某人通报某事最新情况。",
    one_en: "To update is to bring old information up to the present.",
    one_cn: "update 是把旧信息带到现在。",
    hook: "up to date = update."
  },
  {
    word: "cream",
    core_en: "cream = the rich fatty part of milk; the best or smoothest part of something",
    core_cn: "cream 的核心是“浮在上面、最浓最滑最精华的部分”。",
    etymology_en: "cream comes through Old French cresme or craime from Late Latin crama, probably of Gaulish or Celtic origin. It first meant the fatty layer that rises to the top of milk, then extended to smooth products and the best part of a group.",
    etymology_cn: "cream 经由古法语 cresme / craime 来自晚期拉丁语 crama，可能有高卢语或凯尔特语来源。最早指牛奶上浮起的脂肪层，也就是奶油。后来引申为顺滑膏状物，以及一群东西里的精华。",
    memory_cn: "记 cream，想象新鲜牛奶放一会儿，最浓、最滑、最肥的部分浮到上面。这个“浮上来的精华”就是 cream，所以 the cream of society 是社会精英，cream 也可指面霜、奶油色。",
    extension_cn: "ice cream 是冰淇淋；face cream 是面霜；cream-colored 是奶油色；the cream of the crop 是精英中的精英。",
    example_en: "Only the cream of the crop were selected for the final team.",
    example_cn: "只有最优秀的人才被选入最终团队。",
    components: [
      { part: "cream", en: "fatty top layer of milk", cn: "牛奶上层的脂肪精华" }
    ],
    core: "rich top essence",
    ety: "Old French cresme/craime < Late Latin crama, probably Gaulish/Celtic origin.",
    mem: "cream 是牛奶上浮的浓滑精华：从奶油到面霜，再到人群中的精英。",
    cmp: "cream is rich milk fat or smooth paste; butter is churned from cream; lotion is usually thinner; elite is the social abstract equivalent.",
    read: "the cream of the crop 是高频习语，意思是最优秀的一批。",
    one_en: "Cream is the rich part that rises to the top.",
    one_cn: "cream 是浮到上面的浓滑精华。",
    hook: "牛奶上浮的精华。"
  },
  {
    word: "ton",
    core_en: "ton = a very large unit of weight; by extension, a great amount",
    core_cn: "ton 的核心是“大重量”，引申为“大量”。",
    etymology_en: "ton comes from Old English tunne, a large cask or barrel, from a Germanic word also behind tun. Because such a cask held a large quantity and had a heavy standard weight when full, the word developed into a unit of weight and later a general expression for a lot.",
    etymology_cn: "ton 来自古英语 tunne，原指大桶、大酒桶，和 tun 同源。大桶能装很多东西，装满后非常重，于是这个词逐渐变成重量单位“吨”，再引申为口语里的“大量”。",
    memory_cn: "记 ton，先想一个巨大的酒桶，不是一个小杯子。桶越大，装得越多，重量越大。所以 a ton of books 不一定真是一吨书，而是“好多书”。",
    extension_cn: "a ton of work 是大量工作；tons of people 是很多人；metric ton 是公吨；short ton 和 long ton 是不同英美重量单位。",
    example_en: "I have a ton of work to finish before Friday.",
    example_cn: "周五前我有一大堆工作要完成。",
    components: [
      { part: "tunne", en: "large cask, barrel", cn: "大桶、大酒桶" }
    ],
    core: "large weight / great amount",
    ety: "Old English tunne = large cask/barrel; later a heavy unit, then 'a lot'.",
    mem: "ton 原来像一个大桶：能装很多，所以很重；很重，所以表示很多。",
    cmp: "ton is a weight unit or informal large amount; tonne is metric ton spelling; lots is informal amount without weight image.",
    read: "口语 a ton of = a lot of，很常见，不必按真实重量理解。",
    one_en: "A ton began as the weight of a huge container and became a word for a lot.",
    one_cn: "ton 从大桶的重量变成“大量”的感觉。",
    hook: "一大桶，重到一吨。"
  }
]);
