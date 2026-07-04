const DATA_URL = "./data/netem-vocabulary.json";
const DETAIL_URL = "./data/word-details.json";
const ETYMOLOGY_URL = "./data/word-etymology.json";
const PROGRESS_URL = "./api/progress";
const AUDIO_URL = "./api/audio";
const PROGRESS_KEY = "oxywords-app-progress-v1";
const LEGACY_PROGRESS_KEY = "oxywords-progress-v1";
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
  views: {
    study: document.querySelector("#studyView"),
    quiz: document.querySelector("#quizView"),
    browse: document.querySelector("#browseView"),
  },
  search: document.querySelector("#searchInput"),
  category: document.querySelector("#categorySelect"),
  range: document.querySelector("#rangeSelect"),
  statusFilter: document.querySelector("#statusSelect"),
  displayRule: document.querySelector("#displayRuleSelect"),
  rankBadge: document.querySelector("#rankBadge"),
  categoryBadge: document.querySelector("#categoryBadge"),
  wordCard: document.querySelector(".word-card"),
  word: document.querySelector("#wordText"),
  variant: document.querySelector("#variantText"),
  phonetics: document.querySelector("#phoneticList"),
  meaning: document.querySelector("#meaningText"),
  partOfSpeech: document.querySelector("#partOfSpeechText"),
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
  known: document.querySelector("#knownBtn"),
  review: document.querySelector("#reviewBtn"),
  hard: document.querySelector("#hardBtn"),
  prev: document.querySelector("#prevBtn"),
  next: document.querySelector("#nextBtn"),
  speak: document.querySelector("#speakBtn"),
  audio: document.querySelector("#audioBtn"),
  status: document.querySelector("#statusNote"),
  knownCount: document.querySelector("#knownCount"),
  reviewCount: document.querySelector("#reviewCount"),
  hardCount: document.querySelector("#hardCount"),
  table: document.querySelector("#wordTable"),
  tableCount: document.querySelector("#tableCountText"),
  reset: document.querySelector("#resetBtn"),
  quizWord: document.querySelector("#quizWord"),
  quizOptions: document.querySelector("#quizOptions"),
  quizScore: document.querySelector("#quizScore"),
  quizFeedback: document.querySelector("#quizFeedback"),
  nextQuiz: document.querySelector("#nextQuizBtn"),
};

async function loadProgress() {
  try {
    const saved = await readProgress();
    state.progress = saved.words || {};
    state.currentIndex = saved.currentIndex || 0;
  } catch (error) {
    console.error(error);
    state.progress = {};
    state.currentIndex = 0;
  }
}

async function saveProgress() {
  try {
    await writeProgress({
      words: state.progress,
      currentIndex: state.currentIndex,
    });
  } catch (error) {
    console.error(error);
    el.status.textContent = "记忆保存失败，请稍后重试。";
  }
}

async function resetProgress() {
  try {
    const saved = await clearProgress();
    state.progress = saved.words || {};
    state.currentIndex = saved.currentIndex || 0;
    el.status.textContent = "记忆已重置。";
    filterWords();
    scrollToWordTop();
  } catch (error) {
    console.error(error);
    el.status.textContent = "重置失败，请稍后重试。";
  }
}

function hasPlusStorage() {
  return Boolean(window.plus?.storage);
}

function isLocalServer() {
  return ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
}

function emptyProgress() {
  return { words: {}, currentIndex: 0 };
}

function normalizeProgress(progress) {
  return {
    words: progress?.words && typeof progress.words === "object" ? progress.words : {},
    currentIndex: Number.isFinite(progress?.currentIndex) ? progress.currentIndex : 0,
  };
}

function readBrowserProgress() {
  const raw =
    localStorage.getItem(PROGRESS_KEY) || localStorage.getItem(LEGACY_PROGRESS_KEY);
  return raw ? normalizeProgress(JSON.parse(raw)) : emptyProgress();
}

function writeBrowserProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(normalizeProgress(progress)));
}

function waitForPlusReady(timeout = /Html5Plus|HBuilder|DCloud/i.test(navigator.userAgent) ? 3000 : 0) {
  if (hasPlusStorage()) return Promise.resolve();
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      document.removeEventListener("plusready", finish);
      resolve();
    };
    document.addEventListener("plusready", finish, { once: true });
    setTimeout(finish, timeout);
  });
}

async function readProgress() {
  await waitForPlusReady();
  if (hasPlusStorage()) {
    const raw = window.plus.storage.getItem(PROGRESS_KEY);
    return raw ? normalizeProgress(JSON.parse(raw)) : emptyProgress();
  }

  if (!isLocalServer()) return readBrowserProgress();

  try {
    const res = await fetch(PROGRESS_URL);
    if (!res.ok) throw new Error(`Cannot load ${PROGRESS_URL}: ${res.status}`);
    const progress = normalizeProgress(await res.json());
    writeBrowserProgress(progress);
    return progress;
  } catch (error) {
    console.warn("Falling back to browser progress storage.", error);
    return readBrowserProgress();
  }
}

async function writeProgress(progress) {
  const normalized = normalizeProgress(progress);
  await waitForPlusReady();
  if (hasPlusStorage()) {
    window.plus.storage.setItem(PROGRESS_KEY, JSON.stringify(normalized));
    return;
  }

  writeBrowserProgress(normalized);

  if (!isLocalServer()) return;

  try {
    const res = await fetch(PROGRESS_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(normalized),
    });
    if (!res.ok) throw new Error(`Cannot save ${PROGRESS_URL}: ${res.status}`);
  } catch (error) {
    console.warn("Progress saved in browser storage only.", error);
  }
}

async function clearProgress() {
  await waitForPlusReady();
  if (hasPlusStorage()) {
    window.plus.storage.removeItem(PROGRESS_KEY);
    return emptyProgress();
  }

  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(LEGACY_PROGRESS_KEY);

  if (!isLocalServer()) return emptyProgress();

  try {
    const res = await fetch(PROGRESS_URL, { method: "DELETE" });
    if (!res.ok) throw new Error(`Cannot reset ${PROGRESS_URL}: ${res.status}`);
  } catch (error) {
    console.warn("Browser progress reset; server progress was not available.", error);
  }

  return emptyProgress();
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

function getDetail(word) {
  return state.details[normalizeWord(word.word)] || null;
}

function getEtymology(word) {
  return state.etymology[normalizeWord(word.word)] || null;
}

async function loadJsonAsset(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Cannot load ${url}: ${res.status}`);
    return await res.json();
  } catch (fetchError) {
    return new Promise((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.overrideMimeType?.("application/json");
      request.open("GET", url, true);
      request.onload = () => {
        if (request.status && request.status >= 400) {
          reject(fetchError);
          return;
        }
        try {
          resolve(JSON.parse(request.responseText));
        } catch (parseError) {
          reject(parseError);
        }
      };
      request.onerror = () => reject(fetchError);
      request.send();
    });
  }
}

function normalizeEtymologyEntry(entry) {
  if (!entry) return null;
  const ai = entry.ai_etymology || entry;
  const word = normalizeWord(entry.word || ai.word || "");
  const components = ai.components || ai.morphemes || [];

  return {
    word,
    coreMeaningEn: ai.core_en || ai.coreMeaningEn || ai.conciseEn || "",
    coreMeaningZh: ai.core_cn || ai.coreMeaningZh || ai.conciseZh || "",
    morphemes: components.map((item) => ({
      text: item.part || item.text || "",
      meaningEn: item.en || item.meaningEn || "",
      meaningZh: item.cn || item.meaningZh || "",
    })),
    etymologyZh: ai.etymology_cn || ai.etymologyZh || ai.etymologyZhCn || "",
    backgroundZh: ai.extension_cn || ai.backgroundZh || ai.etymology_en || "",
    memoryHookZh: ai.memory_cn || ai.memoryHookZh || ai.memoryHookCn || "",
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
    const payload = await loadJsonAsset(DETAIL_URL);
    const words = payload.words || payload;
    const items = Array.isArray(words) ? words : Object.values(words);
    state.details = items.reduce((map, item) => {
      const key = normalizeWord(item?.word);
      if (key) map[key] = item;
      return map;
    }, {});
  } catch (error) {
    console.error(error);
    state.details = {};
  }
}

async function loadLocalEtymology() {
  try {
    const payload = await loadJsonAsset(ETYMOLOGY_URL);
    state.etymology = normalizeEtymologyPayload(payload);
  } catch (error) {
    console.error(error);
    state.etymology = {};
  }
}

function filterWords() {
  const query = el.search.value.trim().toLowerCase();
  const category = el.category.value;
  const limit = el.range.value === "all" ? Number.POSITIVE_INFINITY : Number(el.range.value);
  const status = el.statusFilter.value;
  const displayRule = el.displayRule.value;

  state.filtered = state.data.filter((item) => {
    const inRange = item.rank <= limit;
    const inCategory = category === "all" || item.category === category;
    const itemStatus = state.progress[item.word]?.status || "unlearned";
    const inStatus = status === "all" || itemStatus === status;
    const inQuery =
      !query ||
      item.word.toLowerCase().includes(query) ||
      item.meaning.toLowerCase().includes(query);
    return inRange && inCategory && inStatus && inQuery;
  });

  if (displayRule === "random") {
    state.filtered = shuffleWords(state.filtered);
    state.currentIndex = 0;
  }

  if (state.currentIndex >= state.filtered.length) state.currentIndex = 0;
  if (state.view === "quiz") state.quiz.current = null;
  renderAll();
}

function shuffleWords(words) {
  const output = [...words];
  for (let i = output.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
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

async function mark(status) {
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
  await nextWord();
}

function scrollToWordTop() {
  requestAnimationFrame(() => {
    el.wordCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

async function nextWord() {
  if (!state.filtered.length) return;
  state.currentIndex = (state.currentIndex + 1) % state.filtered.length;
  await saveProgress();
  renderAll();
  scrollToWordTop();
}

async function prevWord() {
  if (!state.filtered.length) return;
  state.currentIndex =
    (state.currentIndex - 1 + state.filtered.length) % state.filtered.length;
  await saveProgress();
  renderAll();
  scrollToWordTop();
}

async function ensureVoices(retry = true) {
  if (!window.speechSynthesis) return [];
  let voices = window.speechSynthesis.getVoices();
  if (voices.length || !retry) return voices;

  await new Promise((resolve) => {
    const done = () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", done);
      resolve();
    };
    window.speechSynthesis.addEventListener?.("voiceschanged", done, { once: true });
    setTimeout(done, 500);
  });
  return window.speechSynthesis.getVoices();
}

function getAudioUrls(detail, word) {
  return [findAudioUrl(detail), ...getOnlineAudioUrls(word)].filter(Boolean);
}

async function playPronunciationAudio(word, detail) {
  const urls = getAudioUrls(detail, word);
  for (const audioUrl of urls) {
    const played = await playAudioUrl(audioUrl, word);
    if (played) return true;
  }
  return false;
}

async function speakWord({ allowAudioFallback = true } = {}) {
  const word = currentWord()?.word;
  if (!word || !window.speechSynthesis) {
    el.status.textContent = "当前浏览器不支持语音朗读。";
    if (allowAudioFallback) {
      const played = await playPronunciationAudio(word, getDetail(currentWord()));
      if (played) return true;
    }
    return false;
  }

  if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
    window.speechSynthesis.cancel();
    await new Promise((resolve) => setTimeout(resolve, 80));
  }

  const voices = await ensureVoices();
  const englishVoice =
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("en-us")) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("en-gb")) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("en"));

  return new Promise((resolve) => {
    let started = false;
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = englishVoice?.lang || "en-US";
    utterance.rate = 0.82;
    if (englishVoice) utterance.voice = englishVoice;
    utterance.onstart = () => {
      started = true;
      el.status.textContent = `正在朗读：${word}`;
    };
    utterance.onerror = async () => {
      el.status.textContent = "浏览器朗读失败，正在切换在线音频。";
      finish(allowAudioFallback ? await playPronunciationAudio(word, getDetail(currentWord())) : false);
    };
    utterance.onend = () => {
      el.status.textContent = "朗读完成。";
      finish(true);
    };
    setTimeout(async () => {
      if (started || settled) return;
      window.speechSynthesis.cancel();
      el.status.textContent = "浏览器朗读未启动，正在切换在线音频。";
      finish(allowAudioFallback ? await playPronunciationAudio(word, getDetail(currentWord())) : false);
    }, 1200);
    window.speechSynthesis.speak(utterance);
  });
}

function findAudioUrl(detail) {
  return (
    detail?.audio?.find((item) => item?.url)?.url ||
    detail?.phonetics?.find((item) => item?.audio)?.audio ||
    ""
  );
}

function getOnlineAudioUrls(word) {
  const clean = normalizeWord(word).replace(/[^a-z-]/g, "");
  if (!clean) return [];
  const urls = [
    `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`,
    `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=1`,
  ];
  if (location.protocol.startsWith("http") && /^(127\.0\.0\.1|localhost)$/.test(location.hostname)) {
    urls.unshift(`${AUDIO_URL}?word=${encodeURIComponent(clean)}`);
  }
  return urls;
}

function playAudioUrl(url, word) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.preload = "auto";
    audio.onplay = () => {
      el.status.textContent = `正在播放音频：${word}`;
    };
    audio.onended = () => {
      el.status.textContent = "音频播放完成。";
      resolve(true);
    };
    audio.onerror = () => resolve(false);
    audio.play().catch(() => resolve(false));
  });
}

async function playDictionaryAudio() {
  const word = currentWord();
  if (!word?.word) return;
  const detail = getDetail(word);
  const played = await playPronunciationAudio(word.word, detail);
  if (played) return;

  el.status.textContent = "在线音频不可用，已切换为浏览器朗读。";
  await speakWord({ allowAudioFallback: false });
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
    .filter((section) => !/交叉验证来源/i.test(section.title || ""))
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
}

function buildExampleItems(detail, etymology) {
  const items = [];
  if (etymology?.exampleEn || etymology?.exampleCn) {
    items.push({
      text: etymology.exampleEn || "",
      translation: etymology.exampleCn || "",
    });
  }
  if (detail?.examples?.length) items.push(...detail.examples);
  return items;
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
  el.translationCount.textContent = detail?.translations?.length || 0;
  const exampleItems = buildExampleItems(detail, etymology);
  el.exampleCount.textContent = exampleItems.length;
  el.phonetics.innerHTML = detail?.phonetics?.length
    ? detail.phonetics
        .map((item) => `<span>${escapeHtml(formatPhonetic(item))}</span>`)
        .join("")
    : `<span>音标待补全</span>`;
  el.audio.disabled = !word?.word && !window.speechSynthesis;
  el.speak.disabled = !window.speechSynthesis;

  renderDetailList(el.translationList, detail?.translations, (item) => {
    return `<p>${escapeHtml(item)}</p>`;
  });
  renderDetailList(el.exampleList, exampleItems, (item) => {
    const translation = item.translation
      ? `<p class="detail-translation">${escapeHtml(item.translation)}</p>`
      : "";
    return `<p>${escapeHtml(item.text)}</p>${translation}`;
  });

  renderEtymology(etymology);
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

async function answerQuiz(button) {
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
  await saveProgress();
  renderStats();
  renderQuizStats();
}

function renderQuizStats() {
  el.quizScore.textContent = `${state.quiz.correct} / ${state.quiz.total}`;
}

function switchView(view) {
  state.view = view;
  el.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  Object.entries(el.views).forEach(([name, node]) => {
    node.classList.toggle("active", name === view);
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
  el.search.addEventListener("input", filterWords);
  el.category.addEventListener("change", filterWords);
  el.range.addEventListener("change", filterWords);
  el.statusFilter.addEventListener("change", filterWords);
  el.displayRule.addEventListener("change", filterWords);
  el.known.addEventListener("click", () => mark("known"));
  el.review.addEventListener("click", () => mark("review"));
  el.hard.addEventListener("click", () => mark("hard"));
  el.prev.addEventListener("click", prevWord);
  el.next.addEventListener("click", nextWord);
  el.speak.addEventListener("click", speakWord);
  el.audio.addEventListener("click", playDictionaryAudio);
  el.nextQuiz.addEventListener("click", newQuiz);
  el.reset.addEventListener("click", async () => {
    if (!confirm("确定重置应用记忆吗？词表和词典数据不会被删除。")) return;
    await resetProgress();
  });
}

async function init() {
  bindEvents();
  const [payload] = await Promise.all([
    loadJsonAsset(DATA_URL),
    loadProgress(),
    loadLocalDetails(),
    loadLocalEtymology(),
  ]);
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
