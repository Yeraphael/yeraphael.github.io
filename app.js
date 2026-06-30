const DATA_URL = "./data/netem-vocabulary.json";
const DETAIL_URL = "./data/word-details.json";
const ETYMOLOGY_URL = "./data/AI词源.json";
const STORE_KEY = "oxywords-progress-v1";
const DAILY_GOAL = 40;

const state = {
  data: [],
  categories: [],
  details: {},
  etymology: {},
  filtered: [],
  currentIndex: 0,
  view: "study",
  progress: {},
  quiz: {
    current: null,
    answered: false,
    correct: 0,
    total: 0,
  },
};

const el = {
  tabs: document.querySelectorAll(".tab"),
  navItems: document.querySelectorAll(".side-nav .nav-item"),
  views: {
    study: document.querySelector("#studyView"),
    quiz: document.querySelector("#quizView"),
    browse: document.querySelector("#browseView"),
  },
  search: document.querySelector("#searchInput"),
  category: document.querySelector("#categorySelect"),
  range: document.querySelector("#rangeSelect"),
  rankBadge: document.querySelector("#rankBadge"),
  categoryBadge: document.querySelector("#categoryBadge"),
  word: document.querySelector("#wordText"),
  variant: document.querySelector("#variantText"),
  phonetics: document.querySelector("#phoneticList"),
  meaning: document.querySelector("#meaningText"),
  partOfSpeech: document.querySelector("#partOfSpeechText"),
  definitionCount: document.querySelector("#definitionCount"),
  definitionList: document.querySelector("#definitionList"),
  translationCount: document.querySelector("#translationCount"),
  translationList: document.querySelector("#translationList"),
  exampleCount: document.querySelector("#exampleCount"),
  exampleList: document.querySelector("#exampleList"),
  etymologySource: document.querySelector("#etymologySource"),
  coreMeaningEn: document.querySelector("#coreMeaningEn"),
  coreMeaningZh: document.querySelector("#coreMeaningZh"),
  morphemeList: document.querySelector("#morphemeList"),
  etymologyText: document.querySelector("#etymologyText"),
  backgroundText: document.querySelector("#backgroundText"),
  memoryHookText: document.querySelector("#memoryHookText"),
  deepDiveSections: document.querySelector("#deepDiveSections"),
  etymologyCaution: document.querySelector("#etymologyCaution"),
  dictionaryStatus: document.querySelector("#dictionaryStatus"),
  meta: document.querySelector("#metaText"),
  dictionary: document.querySelector("#dictionaryLink"),
  known: document.querySelector("#knownBtn"),
  review: document.querySelector("#reviewBtn"),
  hard: document.querySelector("#hardBtn"),
  prev: document.querySelector("#prevBtn"),
  next: document.querySelector("#nextBtn"),
  speak: document.querySelector("#speakBtn"),
  audio: document.querySelector("#audioBtn"),
  star: document.querySelector("#starBtn"),
  status: document.querySelector("#statusNote"),
  knownCount: document.querySelector("#knownCount"),
  reviewCount: document.querySelector("#reviewCount"),
  hardCount: document.querySelector("#hardCount"),
  visibleCount: document.querySelector("#visibleCount"),
  goalText: document.querySelector("#todayGoalText"),
  goalBar: document.querySelector("#todayGoalBar"),
  goalPercent: document.querySelector("#todayGoalPercent"),
  table: document.querySelector("#wordTable"),
  tableCount: document.querySelector("#tableCountText"),
  reset: document.querySelector("#resetBtn"),
  quizWord: document.querySelector("#quizWord"),
  quizOptions: document.querySelector("#quizOptions"),
  quizScore: document.querySelector("#quizScore"),
  quizFeedback: document.querySelector("#quizFeedback"),
  nextQuiz: document.querySelector("#nextQuizBtn"),
  quizProgressText: document.querySelector("#quizProgressText"),
  quizAccuracy: document.querySelector("#quizAccuracy"),
  quizRangeText: document.querySelector("#quizRangeText"),
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    state.progress = saved.words || {};
    state.currentIndex = saved.currentIndex || 0;
  } catch {
    state.progress = {};
  }
}

function saveProgress() {
  localStorage.setItem(
    STORE_KEY,
    JSON.stringify({
      words: state.progress,
      currentIndex: state.currentIndex,
      updatedAt: new Date().toISOString(),
    })
  );
}

function normalizeWord(word) {
  return String(word || "").toLowerCase().trim();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getDictionaryUrl(word) {
  const clean = normalizeWord(word).replace(/[^a-z-]/g, "");
  return `https://www.thefreedictionary.com/${clean}`;
}

function getDetail(word) {
  return state.details[normalizeWord(word.word)] || null;
}

function getEtymology(word) {
  return state.etymology[normalizeWord(word.word)] || null;
}

function normalizeEtymologyEntry(entry) {
  if (!entry) return null;
  const ai = entry.ai_etymology || entry;
  const word = normalizeWord(entry.word || ai.word || "");
  const components = ai.components || ai.morphemes || [];

  return {
    word,
    coreMeaningEn: ai.conciseEn || ai.core_en || ai.coreMeaningEn || "",
    coreMeaningZh: ai.conciseZh || ai.core_cn || ai.coreMeaningZh || "",
    morphemes: components.map((item) => ({
      text: item.part || item.text || "",
      meaningEn: item.en || item.meaningEn || "",
      meaningZh: item.cn || item.meaningZh || "",
    })),
    etymologyZh: ai.etymology_cn || ai.etymologyZh || "",
    backgroundZh: ai.extension_cn || ai.backgroundZh || ai.etymology_en || "",
    memoryHookZh: ai.memory_cn || ai.memoryHookZh || "",
    deepDive: ai.deep_dive || ai.deepDive || null,
    exampleEn: ai.example_en || "",
    exampleCn: ai.example_cn || "",
    confidence: ai.confidence || "",
  };
}

function normalizeEtymologyPayload(payload) {
  const sourceWords = payload.words || payload;
  const items = Array.isArray(sourceWords) ? sourceWords : Object.values(sourceWords);
  return items.reduce((map, item) => {
    const normalized = normalizeEtymologyEntry(item);
    if (normalized?.word) map[normalized.word] = normalized;
    return map;
  }, {});
}

function formatPhonetic(item) {
  const dialect = item.dialect ? `${item.dialect} ` : "";
  return `${dialect}${item.text || ""}`.trim();
}

async function loadLocalDetails() {
  try {
    const res = await fetch(DETAIL_URL);
    if (!res.ok) return;
    const payload = await res.json();
    state.details = payload.words || {};
  } catch {
    state.details = {};
  }
}

async function loadLocalEtymology() {
  try {
    const res = await fetch(ETYMOLOGY_URL);
    if (!res.ok) return;
    const payload = await res.json();
    state.etymology = normalizeEtymologyPayload(payload);
  } catch {
    state.etymology = {};
  }
}

function filterWords() {
  const query = el.search.value.trim().toLowerCase();
  const category = el.category.value;
  const limit = el.range.value === "all" ? Number.POSITIVE_INFINITY : Number(el.range.value);

  state.filtered = state.data.filter((item) => {
    const inRange = item.rank <= limit;
    const inCategory = category === "all" || item.category === category;
    const inQuery =
      !query ||
      item.word.toLowerCase().includes(query) ||
      item.meaning.toLowerCase().includes(query);
    return inRange && inCategory && inQuery;
  });

  if (state.currentIndex >= state.filtered.length) state.currentIndex = 0;
  if (state.view === "quiz") state.quiz.current = null;
  renderAll();
}

function currentWord() {
  return state.filtered[state.currentIndex] || state.data[0];
}

function statusLabel(word) {
  const value = state.progress[word.word]?.status;
  if (value === "known") return "已掌握";
  if (value === "review") return "待复习";
  if (value === "hard") return "难词";
  return "未学习";
}

function mark(status) {
  const word = currentWord();
  if (!word) return;
  state.progress[word.word] = {
    status,
    rank: word.rank,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  el.status.textContent =
    status === "known"
      ? "已标记为认识，继续保持。"
      : status === "review"
        ? "已加入待复习，稍后再巩固。"
        : "已加入难词，会在统计中单独显示。";
  nextWord();
}

function nextWord() {
  if (!state.filtered.length) return;
  state.currentIndex = (state.currentIndex + 1) % state.filtered.length;
  saveProgress();
  renderAll();
}

function prevWord() {
  if (!state.filtered.length) return;
  state.currentIndex =
    (state.currentIndex - 1 + state.filtered.length) % state.filtered.length;
  saveProgress();
  renderAll();
}

function speakWord(retry = true) {
  const word = currentWord()?.word;
  if (!word || !window.speechSynthesis) {
    el.status.textContent = "当前浏览器不支持语音朗读。";
    return;
  }

  window.speechSynthesis.cancel();
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length && retry) {
    el.status.textContent = "正在准备浏览器语音，请稍等。";
    setTimeout(() => speakWord(false), 180);
    return;
  }

  const englishVoice =
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("en-us")) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("en-gb")) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("en"));

  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  if (englishVoice) utterance.voice = englishVoice;
  utterance.onstart = () => {
    el.status.textContent = `正在朗读：${word}`;
  };
  utterance.onerror = () => {
    el.status.textContent = "朗读失败，浏览器语音服务没有响应。";
  };
  utterance.onend = () => {
    el.status.textContent = "朗读完成。";
  };
  window.speechSynthesis.speak(utterance);
}

function playDictionaryAudio() {
  const word = currentWord();
  const detail = getDetail(word);
  const audioUrl = detail?.audio?.[0]?.url;
  if (!audioUrl) {
    el.status.textContent = "当前词没有真人音频，已切换为浏览器朗读。";
    speakWord();
    return;
  }

  const audio = new Audio(audioUrl);
  audio.onplay = () => {
    el.status.textContent = `正在播放音频：${word.word}`;
  };
  audio.onerror = () => {
    el.status.textContent = "音频播放失败，已切换为浏览器朗读。";
    speakWord();
  };
  audio.play().catch(() => {
    el.status.textContent = "音频播放被浏览器拦截，已切换为浏览器朗读。";
    speakWord();
  });
}

function renderDetailList(node, items, renderer) {
  if (!items?.length) {
    node.innerHTML = `<li class="empty-detail">暂无详情数据</li>`;
    return;
  }
  node.innerHTML = items.map((item) => `<li>${renderer(item)}</li>`).join("");
}

function renderDeepDive(deepDive) {
  if (!deepDive?.sections?.length) return "";
  return deepDive.sections
    .map((section) => {
      const items = (section.items || [])
        .map((item) => {
          if (typeof item === "string") return `<li>${escapeHtml(item)}</li>`;
          const head = item.head ? `<strong>${escapeHtml(item.head)}</strong>` : "";
          const body = item.body ? `<p>${escapeHtml(item.body)}</p>` : "";
          const en = item.en ? `<p class="deep-en">${escapeHtml(item.en)}</p>` : "";
          const cn = item.cn ? `<p class="deep-cn">${escapeHtml(item.cn)}</p>` : "";
          return `<li>${head}${body}${en}${cn}</li>`;
        })
        .join("");
      const body = section.body ? `<p>${escapeHtml(section.body)}</p>` : "";
      return `<section class="deep-section">
        <h3>${escapeHtml(section.title)}</h3>
        ${body}
        ${items ? `<ul>${items}</ul>` : ""}
      </section>`;
    })
    .join("");
}

function renderEtymology(note) {
  if (!note) {
    el.etymologySource.textContent = "待补";
    el.coreMeaningEn.textContent = "No memory note available yet.";
    el.coreMeaningZh.textContent = "暂无词源记忆数据。";
    el.morphemeList.innerHTML = "";
    el.etymologyText.textContent = "";
    el.backgroundText.textContent = "";
    el.memoryHookText.textContent = "";
    el.deepDiveSections.innerHTML = "";
    el.etymologyCaution.textContent = "";
    return;
  }

  el.etymologySource.textContent = "AI";
  el.coreMeaningEn.textContent = note.coreMeaningEn || "";
  el.coreMeaningZh.textContent = note.coreMeaningZh || "";
  el.morphemeList.innerHTML = note.morphemes.length
    ? note.morphemes
        .map(
          (piece) =>
            `<span><strong>${escapeHtml(piece.text)}</strong>${escapeHtml(piece.meaningZh)}<small>${escapeHtml(piece.meaningEn)}</small></span>`
        )
        .join("")
    : `<span><strong>context</strong>语境记忆<small>context memory</small></span>`;
  el.etymologyText.textContent = note.etymologyZh || "";
  el.backgroundText.textContent = note.backgroundZh || "";
  el.memoryHookText.textContent = note.memoryHookZh || "";
  el.deepDiveSections.innerHTML = renderDeepDive(note.deepDive);
  el.etymologyCaution.textContent = [
    note.exampleEn && note.exampleCn ? `例句：${note.exampleEn} / ${note.exampleCn}` : "",
    note.confidence ? `可信度：${note.confidence}` : "",
    "AI 内容仅供记忆辅助，请以权威词典释义为准。",
  ]
    .filter(Boolean)
    .join(" ");
}

function renderCard() {
  const word = currentWord();
  if (!word) return;

  const detail = getDetail(word);
  const etymology = getEtymology(word);
  el.rankBadge.textContent = `#${word.rank}`;
  el.categoryBadge.textContent = word.subcategory || word.category;
  el.word.textContent = word.word;
  el.variant.textContent = word.variants ? `variants: ${word.variants}` : "";
  el.meaning.textContent = word.meaning;
  el.partOfSpeech.textContent = detail?.partOfSpeech?.join(" / ") || "--";
  el.definitionCount.textContent = detail?.definitions?.length || 0;
  el.translationCount.textContent = detail?.translations?.length || 0;
  el.exampleCount.textContent = detail?.examples?.length || 0;
  el.phonetics.innerHTML = detail?.phonetics?.length
    ? detail.phonetics
        .map((item) => `<span>${escapeHtml(formatPhonetic(item))}</span>`)
        .join("")
    : `<span>音标待补全</span>`;

  renderDetailList(el.definitionList, detail?.definitions, (item) => {
    return `<p>${escapeHtml(item.text)}</p>`;
  });
  renderDetailList(el.translationList, detail?.translations, (item) => {
    return `<p>${escapeHtml(item)}</p>`;
  });
  renderDetailList(el.exampleList, detail?.examples, (item) => {
    const translation = item.translation
      ? `<p class="detail-translation">${escapeHtml(item.translation)}</p>`
      : "";
    return `<p>${escapeHtml(item.text)}</p>${translation}`;
  });

  renderEtymology(etymology);
  el.dictionaryStatus.textContent = detail?.source
    ? `词典数据来源：${detail.source}`
    : "暂无本地词典详情。请重新生成开放词库，或导入 data/word-details.json。";
  el.meta.textContent = `词频 ${word.frequency.toLocaleString()} · ${word.category}`;
  el.dictionary.href = getDictionaryUrl(word.word);
  el.star.textContent = state.progress[word.word]?.status === "hard" ? "已标难" : "标记难词";
}

function renderStats() {
  const values = Object.values(state.progress);
  const known = values.filter((item) => item.status === "known").length;
  const review = values.filter((item) => item.status === "review").length;
  const hard = values.filter((item) => item.status === "hard").length;
  const today = new Date().toISOString().slice(0, 10);
  const todayDone = values.filter((item) => item.updatedAt === today).length;
  const goalDone = Math.min(todayDone, DAILY_GOAL);
  const percent = Math.min((todayDone / DAILY_GOAL) * 100, 100);

  el.knownCount.textContent = known;
  el.reviewCount.textContent = review;
  el.hardCount.textContent = hard;
  el.visibleCount.textContent = state.filtered.length;
  el.goalText.textContent = `${goalDone} / ${DAILY_GOAL}`;
  el.goalBar.style.width = `${percent}%`;
  el.goalPercent.textContent = `${Math.round(percent)}%`;
}

function renderTable() {
  el.table.innerHTML = state.filtered
    .map(
      (word) => `<tr data-word="${escapeHtml(word.word)}">
        <td>${word.rank}</td>
        <td><strong>${escapeHtml(word.word)}</strong></td>
        <td>${escapeHtml(word.meaning)}</td>
        <td>${word.frequency.toLocaleString()}</td>
        <td>${escapeHtml(word.subcategory || word.category)}</td>
        <td><span class="state-pill">${statusLabel(word)}</span></td>
      </tr>`
    )
    .join("");
  el.tableCount.textContent = `当前显示 ${state.filtered.length} 条词汇`;
  el.table.querySelectorAll("tr").forEach((row) => {
    row.addEventListener("click", () => {
      const index = state.filtered.findIndex((item) => item.word === row.dataset.word);
      if (index >= 0) {
        state.currentIndex = index;
        switchView("study");
        renderAll();
      }
    });
  });
}

function sampleOptions(correct) {
  const pool = state.filtered.length > 12 ? state.filtered : state.data;
  const options = [correct];
  while (options.length < 4 && pool.length > options.length) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!options.some((item) => item.word === pick.word)) options.push(pick);
  }
  return options.sort(() => Math.random() - 0.5);
}

function newQuiz() {
  const pool = state.filtered.length ? state.filtered : state.data;
  if (!pool.length) return;
  state.quiz.current = pool[Math.floor(Math.random() * pool.length)];
  state.quiz.answered = false;
  el.quizFeedback.textContent = "";
  renderQuiz();
}

function renderQuiz() {
  const word = state.quiz.current;
  if (!word) return;

  el.quizWord.textContent = word.word;
  el.quizScore.textContent = `${state.quiz.correct} / ${state.quiz.total}`;
  el.quizOptions.innerHTML = sampleOptions(word)
    .map((item, index) => {
      const letter = String.fromCharCode(65 + index);
      return `<button data-word="${escapeHtml(item.word)}"><span>${letter}</span>${escapeHtml(item.meaning)}</button>`;
    })
    .join("");
  el.quizOptions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => answerQuiz(button));
  });
  renderQuizStats();
}

function answerQuiz(button) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;
  state.quiz.total += 1;
  const correct = button.dataset.word === state.quiz.current.word;

  if (correct) {
    state.quiz.correct += 1;
    state.progress[state.quiz.current.word] = {
      status: "known",
      rank: state.quiz.current.rank,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    el.quizFeedback.textContent = "答对了，这个词已标记为已掌握。";
  } else {
    state.progress[state.quiz.current.word] = {
      status: "review",
      rank: state.quiz.current.rank,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    el.quizFeedback.textContent = `回答错误，正确释义：${state.quiz.current.meaning}`;
  }

  el.quizOptions.querySelectorAll("button").forEach((option) => {
    if (option.dataset.word === state.quiz.current.word) option.classList.add("correct");
  });
  if (!correct) button.classList.add("wrong");
  saveProgress();
  renderStats();
  renderQuizStats();
}

function renderQuizStats() {
  const accuracy = state.quiz.total
    ? Math.round((state.quiz.correct / state.quiz.total) * 1000) / 10
    : 0;
  el.quizScore.textContent = `${state.quiz.correct} / ${state.quiz.total}`;
  el.quizProgressText.innerHTML = `${state.quiz.total}<br />已完成`;
  el.quizAccuracy.textContent = `${accuracy}%`;
  el.quizRangeText.textContent = state.filtered.length ? `${state.filtered.length} 词` : "全部词表";
}

function switchView(view) {
  state.view = view;
  el.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  Object.entries(el.views).forEach(([name, node]) => {
    node.classList.toggle("active", name === view);
  });
  el.navItems.forEach((item) => {
    const text = item.textContent.trim();
    item.classList.toggle(
      "active",
      (view === "study" && text.includes("背词")) ||
        (view === "quiz" && text.includes("测验")) ||
        (view === "browse" && text.includes("词表"))
    );
  });
  if (view === "quiz" && !state.quiz.current) newQuiz();
  if (view === "browse") renderTable();
}

function renderAll() {
  renderCard();
  renderStats();
  if (state.view === "quiz") renderQuizStats();
  if (state.view === "browse") renderTable();
}

function bindEvents() {
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.getVoices();
  }
  el.tabs.forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));
  el.navItems.forEach((item) => {
    const text = item.textContent.trim();
    if (text.includes("背词")) item.addEventListener("click", () => switchView("study"));
    if (text.includes("测验")) item.addEventListener("click", () => switchView("quiz"));
    if (text.includes("词表")) item.addEventListener("click", () => switchView("browse"));
  });
  el.search.addEventListener("input", filterWords);
  el.category.addEventListener("change", filterWords);
  el.range.addEventListener("change", filterWords);
  el.known.addEventListener("click", () => mark("known"));
  el.review.addEventListener("click", () => mark("review"));
  el.hard.addEventListener("click", () => mark("hard"));
  el.star.addEventListener("click", () => mark("hard"));
  el.prev.addEventListener("click", prevWord);
  el.next.addEventListener("click", nextWord);
  el.speak.addEventListener("click", speakWord);
  el.audio.addEventListener("click", playDictionaryAudio);
  el.nextQuiz.addEventListener("click", newQuiz);
  el.reset.addEventListener("click", () => {
    if (!confirm("确定清空本机学习进度吗？词表和词典数据不会被删除。")) return;
    state.progress = {};
    saveProgress();
    renderAll();
  });
}

async function init() {
  loadProgress();
  bindEvents();
  const [res] = await Promise.all([
    fetch(DATA_URL),
    loadLocalDetails(),
    loadLocalEtymology(),
  ]);
  const payload = await res.json();
  state.data = payload.words;
  state.categories = payload.categories;
  state.categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    el.category.appendChild(option);
  });
  filterWords();
}

init().catch((error) => {
  console.error(error);
  el.meaning.textContent = "词表加载失败，请确认 data/netem-vocabulary.json 存在。";
});
