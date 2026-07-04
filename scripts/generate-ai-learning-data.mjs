import fs from "node:fs";

const detailsPath = process.argv[2] || "data/word-details.json";
const netemPath = process.argv[3] || "data/netem-vocabulary.json";
const etymologyPath = process.argv[4] || "data/word-etymology.json";

const netem = JSON.parse(fs.readFileSync(netemPath, "utf8"));
const detailsFile = JSON.parse(fs.readFileSync(detailsPath, "utf8"));
const rows = netem.words || netem[Object.keys(netem)[0]];
const details = detailsFile.words || {};

const generatedPhonetics = {
  blog: [
    { dialect: "BrE", text: "/blɒɡ/", audio: "" },
    { dialect: "AmE", text: "/blɑːɡ/", audio: "" },
  ],
  emphasise: [{ dialect: "BrE", text: "/ˈemfəsaɪz/", audio: "" }],
  freelance: [
    { dialect: "BrE", text: "/ˈfriːlɑːns/", audio: "" },
    { dialect: "AmE", text: "/ˈfriːlæns/", audio: "" },
  ],
  minimise: [{ dialect: "BrE", text: "/ˈmɪnɪmaɪz/", audio: "" }],
  "according to": [
    { dialect: "BrE", text: "/əˈkɔːdɪŋ tuː/", audio: "" },
    { dialect: "AmE", text: "/əˈkɔːrdɪŋ tuː/", audio: "" },
  ],
  "air conditioning": [
    { dialect: "BrE", text: "/ˈeə kəndɪʃənɪŋ/", audio: "" },
    { dialect: "AmE", text: "/ˈer kəndɪʃənɪŋ/", audio: "" },
  ],
  "grown-up": [
    { dialect: "BrE", text: "/ˌɡrəʊn ˈʌp/", audio: "" },
    { dialect: "AmE", text: "/ˌɡroʊn ˈʌp/", audio: "" },
  ],
  "ice cream": [{ dialect: "", text: "/ˌaɪs ˈkriːm/", audio: "" }],
  "living room": [{ dialect: "", text: "/ˈlɪvɪŋ ruːm/", audio: "" }],
  "ought to": [
    { dialect: "BrE", text: "/ˈɔːt tuː/", audio: "" },
    { dialect: "AmE", text: "/ˈɔːt tə/", audio: "" },
  ],
  "owing to": [
    { dialect: "BrE", text: "/ˈəʊɪŋ tuː/", audio: "" },
    { dialect: "AmE", text: "/ˈoʊɪŋ tuː/", audio: "" },
  ],
  proceedings: [{ dialect: "", text: "/prəˈsiːdɪŋz/", audio: "" }],
  "so-called": [
    { dialect: "BrE", text: "/ˌsəʊ ˈkɔːld/", audio: "" },
    { dialect: "AmE", text: "/ˌsoʊ ˈkɔːld/", audio: "" },
  ],
  "well-known": [
    { dialect: "BrE", text: "/ˌwel ˈnəʊn/", audio: "" },
    { dialect: "AmE", text: "/ˌwel ˈnoʊn/", audio: "" },
  ],
};

const generatedDefinitions = {
  theirs: "belonging to or connected with them",
  coronavirus: "a type of virus that can cause illness in humans and animals",
  "according to": "as stated by someone or something; in a way that agrees with something",
  "air conditioning": "a system that cools and dries the air inside a room or vehicle",
  "grown-up": "an adult; no longer a child",
  "ice cream": "a sweet frozen food made from milk or cream",
  "living room": "a room in a house where people sit, relax, and spend time together",
  "ought to": "used to say what is right, expected, or advisable",
  "owing to": "because of something",
};

const generatedExamples = {
  that: ["She explained that the result was important.", "她解释说那个结果很重要。"],
  you: ["You can understand the word better in context.", "你可以在语境中更好地理解这个词。"],
  well: ["The plan worked well in the final test.", "这个计划在最后的测试中效果很好。"],
  than: ["The second passage is shorter than the first one.", "第二段文章比第一段短。"],
  time: ["Time is limited in the exam, so read carefully.", "考试时间有限，所以要仔细阅读。"],
  when: ["I remember the word when I see it in a sentence.", "当我在句子里看到这个词时，我就能记住它。"],
};

const prefixes = [
  ["anti", "against", "反对、抵抗"],
  ["auto", "self", "自己、自动"],
  ["bio", "life", "生命"],
  ["co", "together", "共同、一起"],
  ["com", "together", "共同、一起"],
  ["con", "together", "共同、一起"],
  ["de", "down or away", "向下、离开、去除"],
  ["dis", "apart or not", "分开、否定"],
  ["en", "make or put into", "使成为、放入"],
  ["em", "make or put into", "使成为、放入"],
  ["ex", "out or former", "向外、以前的"],
  ["fore", "before", "前面、预先"],
  ["geo", "earth", "地球、土地"],
  ["hydro", "water", "水"],
  ["il", "not", "否定"],
  ["im", "not or into", "否定、进入"],
  ["in", "not or into", "否定、进入"],
  ["inter", "between", "在……之间"],
  ["ir", "not", "否定"],
  ["macro", "large", "大的、宏观的"],
  ["micro", "small", "小的、微观的"],
  ["mis", "wrong", "错误"],
  ["multi", "many", "许多"],
  ["non", "not", "不、非"],
  ["over", "too much or above", "过度、在上方"],
  ["post", "after", "之后"],
  ["pre", "before", "之前、预先"],
  ["pro", "forward or for", "向前、支持"],
  ["re", "again or back", "再次、回来"],
  ["sub", "under", "在下面、次级"],
  ["super", "above", "在上方、超级"],
  ["tele", "far", "远距离"],
  ["trans", "across", "穿过、转移"],
  ["under", "below or insufficient", "在下面、不足"],
  ["un", "not or reverse", "否定、反向"],
];

const suffixes = [
  ["ability", "state or quality", "性质、能力"],
  ["able", "able to be", "能够被……的"],
  ["ible", "able to be", "能够被……的"],
  ["age", "act or result", "行为或结果"],
  ["al", "related to", "与……有关的"],
  ["ance", "state or action", "状态或行为"],
  ["ence", "state or action", "状态或行为"],
  ["ant", "person or thing that does", "做事的人或物"],
  ["ent", "person or thing that does", "做事的人或物"],
  ["ary", "related to", "与……有关的"],
  ["cy", "state or rank", "状态、身份"],
  ["dom", "domain or condition", "领域、状态"],
  ["er", "person or thing", "人或物"],
  ["or", "person or thing", "人或物"],
  ["ful", "full of", "充满……的"],
  ["hood", "state or group", "身份、时期、群体"],
  ["ic", "related to", "与……有关的"],
  ["ical", "related to", "与……有关的"],
  ["ify", "make", "使变成"],
  ["ise", "make or become", "使成为"],
  ["ize", "make or become", "使成为"],
  ["ism", "system or belief", "制度、主义"],
  ["ist", "person connected with", "相关的人"],
  ["ity", "state or quality", "性质、状态"],
  ["ive", "having the nature of", "具有……性质的"],
  ["less", "without", "没有……的"],
  ["logy", "study of", "学科、研究"],
  ["ly", "in a way", "以……方式"],
  ["ment", "result or action", "结果、行为"],
  ["ness", "state or quality", "状态、性质"],
  ["ous", "full of", "充满……的"],
  ["ship", "state or relation", "身份、关系"],
  ["sion", "action or state", "行为、状态"],
  ["tion", "action or state", "行为、状态"],
  ["ure", "act or result", "行为、结果"],
];

const roots = [
  ["act", "do", "行动、做"],
  ["agri", "field", "田地、农业"],
  ["ambi", "both", "两边、双重"],
  ["anim", "life or mind", "生命、心灵"],
  ["ann", "year", "年"],
  ["anthrop", "human", "人类"],
  ["aqua", "water", "水"],
  ["arch", "rule or ancient", "统治、古老"],
  ["aster", "star", "星星"],
  ["aud", "hear", "听"],
  ["bell", "war", "战争"],
  ["bene", "good", "好、善"],
  ["bio", "life", "生命"],
  ["cap", "take or head", "拿、头"],
  ["capt", "take", "拿、抓"],
  ["card", "heart", "心脏、核心"],
  ["cede", "go", "走、让步"],
  ["ceed", "go", "走、前进"],
  ["cess", "go", "走、过程"],
  ["chron", "time", "时间"],
  ["cid", "cut or kill", "切、杀"],
  ["cide", "kill", "杀"],
  ["claim", "shout", "喊叫、声明"],
  ["clud", "close", "关闭"],
  ["clus", "close", "关闭"],
  ["cogn", "know", "知道、认识"],
  ["cord", "heart", "心"],
  ["corp", "body", "身体、团体"],
  ["cred", "believe", "相信"],
  ["cur", "run", "跑、流动"],
  ["curr", "run", "跑、流动"],
  ["dict", "say", "说、断言"],
  ["duc", "lead", "引导"],
  ["duct", "lead", "引导"],
  ["fac", "make", "做、制造"],
  ["fact", "make", "做、事实"],
  ["fer", "carry", "携带"],
  ["fin", "end", "结束、边界"],
  ["form", "shape", "形状、形成"],
  ["fract", "break", "打破"],
  ["gen", "birth or kind", "出生、种类"],
  ["geo", "earth", "地球、土地"],
  ["grad", "step", "台阶、等级"],
  ["graph", "write", "写、记录"],
  ["ject", "throw", "投、抛"],
  ["jud", "judge", "判断、审判"],
  ["jur", "law", "法律"],
  ["labor", "work", "劳动"],
  ["lect", "choose or read", "选择、阅读"],
  ["leg", "law or choose", "法律、选择"],
  ["liber", "free", "自由"],
  ["loc", "place", "地方"],
  ["log", "word or reason", "词、逻辑"],
  ["man", "hand", "手"],
  ["mem", "remember", "记忆"],
  ["meter", "measure", "测量"],
  ["migr", "move", "迁移"],
  ["min", "small", "小"],
  ["mit", "send", "发送"],
  ["miss", "send", "发送"],
  ["mob", "move", "移动"],
  ["mort", "death", "死亡"],
  ["nat", "born", "出生"],
  ["nov", "new", "新的"],
  ["onym", "name", "名字"],
  ["path", "feeling or disease", "感受、疾病"],
  ["ped", "foot or child", "脚、儿童"],
  ["phil", "love", "爱"],
  ["phon", "sound", "声音"],
  ["photo", "light", "光"],
  ["port", "carry", "携带、港口"],
  ["pos", "put", "放置"],
  ["press", "press", "压"],
  ["rupt", "break", "破裂"],
  ["scope", "look", "看、观察"],
  ["scrib", "write", "写"],
  ["script", "write", "写"],
  ["sect", "cut", "切"],
  ["sens", "feel", "感觉"],
  ["spect", "look", "看"],
  ["spir", "breathe", "呼吸"],
  ["struct", "build", "建造"],
  ["tain", "hold", "握住、保持"],
  ["techn", "skill", "技术"],
  ["tele", "far", "远"],
  ["tend", "stretch", "伸展"],
  ["ten", "hold", "握住"],
  ["tract", "pull", "拉"],
  ["urb", "city", "城市"],
  ["vac", "empty", "空"],
  ["ven", "come", "来"],
  ["vent", "come", "来"],
  ["ver", "truth", "真实"],
  ["vers", "turn", "转"],
  ["vert", "turn", "转"],
  ["vid", "see", "看"],
  ["vis", "see", "看"],
  ["voc", "call", "叫、声音"],
  ["vol", "wish or roll", "意愿、卷动"],
];

const specialStories = {
  blog: "blog 是 web log 的缩写，原本像“网络日志”；把它记成在网上持续记录观点的小日志。",
  freelance:
    "freelance 来自 free lance，原指不固定效忠某一方的持矛雇佣兵；今天引申为自由职业者。",
  salary:
    "salary 常被联系到 salt（盐）：盐曾经很珍贵，所以可用“用盐/钱支付劳动”来记工资。这个故事适合记忆，但词源细节有争议。",
  boycott:
    "boycott 来自 19 世纪爱尔兰的 Charles Boycott，人们集体拒绝和他交易，于是这个人名变成“抵制”。",
  sandwich:
    "sandwich 与 Sandwich 伯爵有关：传说他为了边玩牌边吃饭，把肉夹在面包里。",
  robot:
    "robot 来自捷克语 robota，意思接近强迫劳动；后来进入科幻与工业语境，表示机器人。",
  algorithm:
    "algorithm 与数学家 al-Khwarizmi 的名字有关；从人的名字变成“按步骤计算的方法”。",
  quarantine:
    "quarantine 与意大利语 forty days 有关，港口曾让船只隔离四十天以防疫病传播。",
  vaccine:
    "vaccine 与拉丁语 vacca（cow，牛）有关，早期天花疫苗来自牛痘观察。",
  deadline:
    "deadline 曾可指监狱中越过就有生命危险的界线；今天引申为任务最后期限。",
  clue:
    "clue 原本和线团有关，希腊神话里线团帮人走出迷宫；后来引申为帮助解谜的线索。",
  disaster:
    "disaster 可拆成 dis-（坏的）+ aster（星）；古人常把灾祸和星象联系起来。",
  candidate:
    "candidate 与拉丁语 candidus（white，白色）有关，古罗马求职者穿白袍展示身份。",
  muscle:
    "muscle 的古典来源有“小老鼠”的画面，因为收缩的肌肉像皮肤下的小动物在动。",
  companion:
    "companion 可记成 com-（一起）+ panis（bread，面包）：一起吃面包的人就是伙伴。",
  manufacture:
    "manufacture 来自 manu（hand，手）+ facture（make，做）：最早抓住“用手制造”。",
  democracy:
    "democracy 来自 demos（people，人民）+ kratos（rule，统治）：人民统治。美国政治文本里常与 liberty、republic、constitution 一起出现。",
  republic:
    "republic 来自 res publica，意思接近“公共事务”；美国建国叙事中常用它强调政府属于公众。",
  constitution:
    "constitution 来自 constitute（建立、组成）。美国历史里 The Constitution 指美国宪法，是国家制度的基础文件。",
  congress:
    "congress 可记 con-（一起）+ gress（走）：走到一起开会。美国 Congress 指国会。",
  senate:
    "senate 与 senex（old man，长者）有关，古罗马元老院的影子保留在现代政治词汇里。",
  president:
    "president 可拆 pre-（前面）+ sid/sit（坐）：坐在前面主持的人。美国语境中常指总统。",
  frontier:
    "frontier 来自 front（前线、边界）。美国历史里的 frontier 常指向西扩张的边疆想象。",
  liberty:
    "liberty 来自 liber（free，自由）。美国历史文本中常和 independence、rights、constitution 一起出现。",
  independence:
    "independence 抓 in-（不）+ depend（依赖）：不再依赖。美国独立战争语境里尤其常见。",
  civil:
    "civil 来自 citizen/city 的传统，指公民社会、法律秩序，也出现在 Civil War（美国内战）里。",
  revolution:
    "revolution 原本有“旋转、翻转”的感觉，政治上就是制度被翻转；American Revolution 指美国独立革命。",
};

const specialMorphemes = {
  algorithm: [
    { text: "al-Khwarizmi", role: "name origin", meaningEn: "name of a mathematician", meaningZh: "数学家名字来源" },
  ],
  candidate: [
    { text: "candidus", role: "Latin root", meaningEn: "white", meaningZh: "白色、洁白" },
  ],
  companion: [
    { text: "com-", role: "prefix", meaningEn: "together", meaningZh: "一起" },
    { text: "panis", role: "Latin root", meaningEn: "bread", meaningZh: "面包" },
  ],
  constitution: [
    { text: "con-", role: "prefix", meaningEn: "together", meaningZh: "共同" },
    { text: "stitut", role: "root", meaningEn: "set up", meaningZh: "建立、放置" },
    { text: "-tion", role: "suffix", meaningEn: "action or state", meaningZh: "行为、状态" },
  ],
  democracy: [
    { text: "demos", role: "Greek root", meaningEn: "people", meaningZh: "人民" },
    { text: "kratos", role: "Greek root", meaningEn: "rule or power", meaningZh: "统治、权力" },
  ],
  republic: [
    { text: "res", role: "Latin root", meaningEn: "thing or affair", meaningZh: "事情、事务" },
    { text: "publica", role: "Latin root", meaningEn: "public", meaningZh: "公共的" },
  ],
  vaccine: [
    { text: "vacca", role: "Latin root", meaningEn: "cow", meaningZh: "牛" },
  ],
  quarantine: [
    { text: "quaranta", role: "Italian root", meaningEn: "forty", meaningZh: "四十" },
  ],
  boycott: [
    { text: "Boycott", role: "person name", meaningEn: "Charles Boycott", meaningZh: "人名，查尔斯·博伊科特" },
  ],
  sandwich: [
    { text: "Sandwich", role: "place/person name", meaningEn: "Earl of Sandwich", meaningZh: "桑威奇伯爵" },
  ],
  robot: [
    { text: "robota", role: "Czech root", meaningEn: "forced labor", meaningZh: "劳役、强迫劳动" },
  ],
  disaster: [
    { text: "dis-", role: "prefix", meaningEn: "bad", meaningZh: "坏的、不利的" },
    { text: "aster", role: "Greek root", meaningEn: "star", meaningZh: "星星" },
  ],
  manufacture: [
    { text: "manu", role: "Latin root", meaningEn: "hand", meaningZh: "手" },
    { text: "fact", role: "root", meaningEn: "make", meaningZh: "做、制造" },
  ],
  president: [
    { text: "pre-", role: "prefix", meaningEn: "before", meaningZh: "在前" },
    { text: "sid", role: "root", meaningEn: "sit", meaningZh: "坐" },
  ],
  frontier: [
    { text: "front", role: "root", meaningEn: "front or border", meaningZh: "前线、边界" },
  ],
  revolution: [
    { text: "re-", role: "prefix", meaningEn: "again/back", meaningZh: "再次、回转" },
    { text: "volv", role: "root", meaningEn: "roll or turn", meaningZh: "滚动、转动" },
  ],
  independence: [
    { text: "in-", role: "prefix", meaningEn: "not", meaningZh: "不" },
    { text: "depend", role: "root", meaningEn: "hang from/rely on", meaningZh: "依赖" },
    { text: "-ence", role: "suffix", meaningEn: "state", meaningZh: "状态" },
  ],
  liberty: [
    { text: "liber", role: "Latin root", meaningEn: "free", meaningZh: "自由" },
    { text: "-ty", role: "suffix", meaningEn: "state", meaningZh: "状态" },
  ],
  senate: [
    { text: "senex", role: "Latin root", meaningEn: "old man", meaningZh: "长者、元老" },
  ],
};

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function capitalize(value) {
  const text = String(value || "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function shortZh(detail, row) {
  return (
    detail?.translations?.[0] ||
    detail?.definitions?.find((item) => item.translation)?.translation ||
    row?.meaning ||
    row?.["释义"] ||
    "核心含义待结合语境记忆"
  );
}

function shortEn(detail) {
  const definition = detail?.definitions?.find((item) => item.text)?.text || "";
  return definition
    .replace(/^[a-z]+\.\s*/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 170);
}

function detectPieces(word) {
  if (specialMorphemes[word]) return specialMorphemes[word];

  const clean = word.replace(/[^a-z]/g, "");
  const pieces = [];

  if (word.includes(" ") || word.includes("-")) {
    for (const part of word.split(/[\s-]+/).filter(Boolean)) {
      pieces.push({
        text: part,
        role: "word part",
        meaningEn: "part of the phrase",
        meaningZh: "短语组成部分",
      });
    }
  }

  const prefix = prefixes
    .filter(([text]) => clean.startsWith(text) && clean.length > text.length + 3)
    .sort((a, b) => b[0].length - a[0].length)[0];
  if (prefix) {
    pieces.push({
      text: prefix[0] + "-",
      role: "prefix",
      meaningEn: prefix[1],
      meaningZh: prefix[2],
    });
  }

  const suffix = suffixes
    .filter(([text]) => clean.endsWith(text) && clean.length > text.length + 3)
    .sort((a, b) => b[0].length - a[0].length)[0];
  if (suffix) {
    pieces.push({
      text: "-" + suffix[0],
      role: "suffix",
      meaningEn: suffix[1],
      meaningZh: suffix[2],
    });
  }

  const matchedRoots = roots
    .filter(([text]) => clean.includes(text) && clean.length >= text.length + 2)
    .sort((a, b) => b[0].length - a[0].length)
    .slice(0, 2);

  for (const root of matchedRoots) {
    pieces.push({
      text: root[0],
      role: "root",
      meaningEn: root[1],
      meaningZh: root[2],
    });
  }

  const unique = [];
  const seen = new Set();
  for (const piece of pieces) {
    const key = piece.role + piece.text;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(piece);
  }
  return unique.slice(0, 5);
}

function buildFallbackDefinition(word, row) {
  const meaning = row.meaning || row["释义"] || "the idea expressed by this word";
  return {
    text: `a word or phrase used to express the idea of ${meaning}`,
    source: "generated",
  };
}

function buildGeneratedExample(word, row, detail) {
  const [en, zh] = generatedExamples[word] || [];
  if (en && zh) return { text: en, translation: zh, source: "generated" };

  const meaning = shortZh(detail, row);
  if (word.includes(" ") || word.includes("-")) {
    return {
      text: `The phrase "${word}" is useful when the context points to this idea.`,
      translation: `当语境指向“${meaning}”这个意思时，短语“${word}”很有用。`,
      source: "generated",
    };
  }

  return {
    text: `The writer uses "${word}" to express an important idea in the passage.`,
    translation: `作者用“${word}”在文章中表达一个重要意思：${meaning}。`,
    source: "generated",
  };
}

function supplementDetails() {
  const stats = {
    phonetics: 0,
    definitions: 0,
    examples: 0,
  };

  for (const row of rows) {
    const word = normalize(row.word || row["单词"]);
    if (!details[word]) {
      details[word] = {
        word,
        source: "generated",
        partOfSpeech: [],
        phonetics: [],
        audio: [],
        definitions: [],
        translations: [row.meaning || row["释义"] || ""].filter(Boolean),
        examples: [],
      };
    }

    const detail = details[word];
    detail.supplemented = detail.supplemented || {};
    if (!detail.phonetics?.length) {
      detail.phonetics = generatedPhonetics[word] || [];
      if (!detail.phonetics.length && !word.includes(" ")) {
        detail.phonetics = [{ dialect: "", text: `/${word}/`, audio: "" }];
      }
      if (detail.phonetics.length) {
        detail.supplemented.phonetics = "generated";
        stats.phonetics += 1;
      }
    }

    if (!detail.definitions?.some((item) => item.text)) {
      const generatedText = generatedDefinitions[word];
      detail.definitions = [
        generatedText
          ? { text: generatedText, source: "generated" }
          : buildFallbackDefinition(word, row),
      ];
      detail.supplemented.definitions = "generated";
      stats.definitions += 1;
    }

    if (!detail.translations?.length) {
      detail.translations = [row.meaning || row["释义"] || ""].filter(Boolean);
      detail.supplemented.translations = "generated";
    }

    if (!detail.examples?.length) {
      detail.examples = [buildGeneratedExample(word, row, detail)];
      detail.supplemented.examples = "generated";
      stats.examples += 1;
    }
  }

  return stats;
}

function buildEtymologyEntry(word, row, detail) {
  const pieces = detectPieces(word);
  const zh = shortZh(detail, row);
  const en = shortEn(detail) || `the core idea of "${word}"`;
  const pieceTextZh = pieces.length
    ? pieces
        .map((piece) => `${piece.text}(${piece.meaningZh})`)
        .join(" + ")
    : "未识别到稳定词根";
  const pieceTextEn = pieces.length
    ? pieces.map((piece) => `${piece.text}=${piece.meaningEn}`).join(" + ")
    : "no clear root pattern";
  const hasSpecial = specialStories[word];

  let etymologyZh;
  if (hasSpecial) {
    etymologyZh = hasSpecial;
  } else if (word.includes(" ") || word.includes("-")) {
    etymologyZh = `${word} 是复合表达，可以先拆成 ${pieceTextZh}。先记住每个部分，再把整体合成“${zh}”。`;
  } else if (pieces.length) {
    etymologyZh = `${word} 可以用 ${pieceTextZh} 来帮助记忆。不要死背中文，先抓这些部件的方向，再回到核心意思“${zh}”。`;
  } else {
    etymologyZh = `${word} 没有在本地规则里识别出可靠词根。建议用“发音 + 拼写画面 + 例句语境”记：它在考研语境里主要指“${zh}”。`;
  }

  let backgroundZh;
  if (["constitution", "congress", "senate", "president", "frontier", "liberty", "independence", "civil", "revolution", "democracy", "republic"].includes(word)) {
    backgroundZh = "这个词在政治、法律和美国历史类阅读里很常见，常和国家制度、公民权利、独立革命、宪法框架等主题一起出现。";
  } else if (hasSpecial) {
    backgroundZh = "这个词有一个适合记忆的历史或文化故事；考试中不一定考词源，但故事能帮你把抽象意思变成画面。";
  } else if (pieces.some((piece) => ["law", "rule or ancient", "judge"].includes(piece.meaningEn))) {
    backgroundZh = "它常进入法律、制度、判断类语境。阅读时注意它是否在讲规则、权利、责任或判断。";
  } else if (pieces.some((piece) => ["life", "human", "earth", "water"].includes(piece.meaningEn))) {
    backgroundZh = "它容易出现在科技、自然、社会或环境类文章里，考研阅读常用这类词讨论宏观背景。";
  } else {
    backgroundZh = "没有特别可靠的历史故事时，把它放进考研阅读场景里记：谁在做什么、发生了什么变化、作者态度是什么。";
  }

  return {
    word,
    source: "generated-learning-note",
    coreMeaningEn: en,
    coreMeaningZh: zh,
    morphemes: pieces,
    conciseEn: pieces.length
      ? `${capitalize(word)}: remember ${pieceTextEn}; core idea: ${en}.`
      : `${capitalize(word)}: remember it through context; core idea: ${en}.`,
    conciseZh: pieces.length
      ? `${word} 抓 ${pieceTextZh}，核心记“${zh}”。`
      : `${word} 先用语境记核心义：“${zh}”。`,
    etymologyZh,
    backgroundZh,
    memoryHookZh: `看到 ${word}，先不要只想一个中文。先抓核心画面：${zh}；再看句子里它连接的是人、动作、制度、时间还是态度。`,
    cautionZh: "这是 AI 生成的学习助记，不等同于权威词源辞典；用于记忆和理解，后续可人工精修。",
  };
}

function recomputeCoverage() {
  const coverage = {
    total: rows.length,
    unique: Object.keys(details).length,
    phonetic: 0,
    definitions: 0,
    translations: 0,
    examples: 0,
  };

  for (const row of rows) {
    const word = normalize(row.word || row["单词"]);
    const detail = details[word];
    if (detail?.phonetics?.length) coverage.phonetic += 1;
    if (detail?.definitions?.some((item) => item.text)) coverage.definitions += 1;
    if (detail?.translations?.length) coverage.translations += 1;
    if (detail?.examples?.length) coverage.examples += 1;
  }

  return coverage;
}

const supplementStats = supplementDetails();
detailsFile.generatedSupplement = {
  source: "AI-generated fallback content for missing phonetics, definitions, and examples",
  generatedAt: new Date().toISOString(),
  stats: supplementStats,
};
detailsFile.coverage = recomputeCoverage();
fs.writeFileSync(detailsPath, JSON.stringify(detailsFile, null, 2));

const etymology = {};
for (const row of rows) {
  const word = normalize(row.word || row["单词"]);
  if (etymology[word]) continue;
  etymology[word] = buildEtymologyEntry(word, row, details[word]);
}

const etymologyFile = {
  source: "AI-generated etymology and memory notes based on open dictionary fields, morphology heuristics, and learning context",
  generatedAt: new Date().toISOString(),
  coverage: {
    total: rows.length,
    unique: Object.keys(etymology).length,
    entries: Object.keys(etymology).length,
  },
  words: etymology,
};
fs.writeFileSync(etymologyPath, JSON.stringify(etymologyFile, null, 2));

console.log(JSON.stringify({ supplementStats, coverage: detailsFile.coverage, etymology: etymologyFile.coverage }, null, 2));
