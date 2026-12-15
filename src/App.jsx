import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_CHAPTERS,
  ALL_KPS,
  CHAPTER_BY_ID,
  FORMULA_CARDS,
  FORMULA_CATEGORIES,
  KNOWLEDGE_BY_ID,
  PLAN_DAYS,
  QUESTION_TEMPLATES,
  QUIZ_CARDS,
  SUBJECTS,
  pick
} from './data.js';
import { MathBlock, MixText } from './MathText.jsx';

const STORAGE_KEY = 'sta4003-cram-v1';
const FONT_STEPS = [0.92, 1, 1.12];

const EMPTY_PROGRESS = {
  completed: {},
  bookmarked: {},
  plan: {},
  templates: {},
  formulas: {},
  quiz: {},
  lastKp: 'kp4-1',
  lastView: 'overview'
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { theme: 'light', fontScale: 1, langs: {}, progress: { ...EMPTY_PROGRESS } };
    }
    const parsed = JSON.parse(raw);
    const p = parsed.progress || {};
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      fontScale:
        typeof parsed.fontScale === 'number' && parsed.fontScale >= 0.85 && parsed.fontScale <= 1.25
          ? parsed.fontScale
          : 1,
      langs: parsed.langs && typeof parsed.langs === 'object' ? parsed.langs : {},
      progress: {
        ...EMPTY_PROGRESS,
        ...p,
        completed: p.completed || {},
        bookmarked: p.bookmarked || {},
        plan: p.plan || {},
        templates: p.templates || {},
        formulas: p.formulas || {},
        quiz: p.quiz || {}
      }
    };
  } catch {
    return { theme: 'light', fontScale: 1, langs: {}, progress: { ...EMPTY_PROGRESS } };
  }
}

function pct(done, total) {
  if (!total) return 0;
  return Math.round((done / total) * 100);
}

function seededScore(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 1000003;
  }
  return hash;
}

function searchable(value) {
  if (value == null) return '';
  if (typeof value === 'object' && ('zh' in value || 'en' in value)) {
    return `${value.zh || ''} ${value.en || ''}`;
  }
  return String(value);
}

const ICONS = {
  overview: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
    </>
  ),
  plan: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
      <path d="M8 15h3M8 18h6" />
    </>
  ),
  knowledge: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M4 21.5V5.5" />
      <path d="M8 7h8M8 11h6" />
    </>
  ),
  templates: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17.5 9 5 9-5" />
    </>
  ),
  formula: (
    <>
      <path d="M18.5 5H6.5l5.5 7-5.5 7h12" />
    </>
  ),
  quiz: (
    <>
      <rect x="4" y="3" width="14" height="18" rx="2" />
      <path d="M8 8h6M8 12h6M8 16h3" />
      <path d="M20 7v11a2 2 0 0 1-2 2H7" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" />
    </>
  ),
  moon: (
    <>
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z" />
    </>
  ),
  star: (
    <>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" />
    </>
  ),
  bookmark: (
    <>
      <path d="M6 4h12v17l-6-4-6 4z" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4.2 4.2L19 6.5" />
    </>
  ),
  chevronDown: (
    <>
      <path d="m6 9 6 6 6-6" />
    </>
  ),
  chevronRight: (
    <>
      <path d="m9 6 6 6-6 6" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  settings: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  shuffle: (
    <>
      <path d="M4 7h3c5 0 5 10 10 10h3" />
      <path d="M4 17h3c2.3 0 3.6-2 4.6-4M14 7h6" />
      <path d="m17 4 3 3-3 3M17 14l3 3-3 3" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  flame: (
    <>
      <path d="M12 22c4 0 6.5-2.7 6.5-6.4 0-2.6-1.4-4.6-3.1-6.1-.4 1.3-1.1 2.3-2 2.8.2-3.2-1-6.2-3.4-8.3.1 2.7-1.1 4.5-2.6 6.1C6 11.7 5.5 13.4 5.5 15.6 5.5 19.3 8 22 12 22z" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
    </>
  )
};

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name] || null}
    </svg>
  );
}

function ProgressBar({ value, className = '' }) {
  return (
    <div className={`progress-track ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

function LangToggle({ lang, onToggle, small = false }) {
  const isZh = lang === 'zh';
  return (
    <button
      type="button"
      className={`lang-toggle ${small ? 'small' : ''}`}
      onClick={onToggle}
      aria-label="切换此卡片语言 / Toggle language for this card"
      title="切换此卡片语言 / Toggle language for this card"
    >
      <span className={!isZh ? 'active' : ''}>EN</span>
      <span className={isZh ? 'active' : ''}>中</span>
    </button>
  );
}

function App() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState(state.progress.lastView || 'overview');

  const initialKp = KNOWLEDGE_BY_ID[state.progress.lastKp] || ALL_KPS[0];
  const [selectedKpId, setSelectedKpId] = useState(initialKp.id);
  const [openChapters, setOpenChapters] = useState([initialKp.chapterId]);
  const [kpFilter, setKpFilter] = useState('all');
  const [mobileTreeOpen, setMobileTreeOpen] = useState(false);

  const [selectedDayId, setSelectedDayId] = useState(() => {
    const firstIncomplete = PLAN_DAYS.find((day) => day.tasks.some((task) => !state.progress.plan[task.id]));
    return (firstIncomplete || PLAN_DAYS[0]).id;
  });

  const [selectedTemplateId, setSelectedTemplateId] = useState(QUESTION_TEMPLATES[0].id);
  const [formulaCategory, setFormulaCategory] = useState('all');
  const [formulaQuery, setFormulaQuery] = useState('');
  const [highlightFormulaId, setHighlightFormulaId] = useState(null);

  const [quizChapter, setQuizChapter] = useState('all');
  const [quizOnlyWeak, setQuizOnlyWeak] = useState(false);
  const [quizRevealed, setQuizRevealed] = useState(false);
  const [quizCurrentId, setQuizCurrentId] = useState(QUIZ_CARDS[0].id);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 本地存储不可用时仍可正常使用（仅不持久化）
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.style.fontSize = `${(16 * state.fontScale).toFixed(2)}px`;
  }, [state.theme, state.fontScale]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (event.key === '/' && !typing) {
        event.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setSettingsOpen(false);
        setMobileTreeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  useEffect(() => {
    if (view !== 'formulas' || !highlightFormulaId) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(`formula-${highlightFormulaId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [view, highlightFormulaId]);

  const langOf = (key) => (state.langs[key] === 'zh' ? 'zh' : 'en');
  const toggleLang = (key) => {
    setState((prev) => ({
      ...prev,
      langs: {
        ...prev.langs,
        [key]: (prev.langs[key] || 'en') === 'en' ? 'zh' : 'en'
      }
    }));
  };

  const navigate = (nextView) => {
    setView(nextView);
    setState((prev) => ({
      ...prev,
      progress: { ...prev.progress, lastView: nextView }
    }));
    setMobileTreeOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectKp = (id) => {
    const kp = KNOWLEDGE_BY_ID[id];
    if (!kp) return;
    setSelectedKpId(id);
    setOpenChapters((prev) => (prev.includes(kp.chapterId) ? prev : [...prev, kp.chapterId]));
    setState((prev) => ({
      ...prev,
      progress: { ...prev.progress, lastKp: id, lastView: 'knowledge' }
    }));
    setView('knowledge');
    setMobileTreeOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMap = (mapName, id) => {
    setState((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        [mapName]: {
          ...prev.progress[mapName],
          [id]: !prev.progress[mapName][id]
        }
      }
    }));
  };

  const toggleKpComplete = (id) => toggleMap('completed', id);
  const toggleBookmark = (id) => toggleMap('bookmarked', id);
  const togglePlanTask = (id) => toggleMap('plan', id);
  const toggleTemplate = (id) => toggleMap('templates', id);
  const toggleFormula = (id) => toggleMap('formulas', id);

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const cycleFontScale = () => {
    setState((prev) => {
      const currentIndex = FONT_STEPS.findIndex((step) => Math.abs(step - prev.fontScale) < 0.02);
      const nextIndex = currentIndex === -1 ? 1 : (currentIndex + 1) % FONT_STEPS.length;
      return { ...prev, fontScale: FONT_STEPS[nextIndex] };
    });
  };

  const totalKps = ALL_KPS.length;
  const doneKps = ALL_KPS.filter((kp) => state.progress.completed[kp.id]).length;
  const bookmarkedKps = ALL_KPS.filter((kp) => state.progress.bookmarked[kp.id]).length;
  const totalTasks = PLAN_DAYS.reduce((sum, day) => sum + day.tasks.length, 0);
  const doneTasks = PLAN_DAYS.reduce(
    (sum, day) => sum + day.tasks.filter((task) => state.progress.plan[task.id]).length,
    0
  );
  const totalTemplates = QUESTION_TEMPLATES.length;
  const doneTemplates = QUESTION_TEMPLATES.filter((tpl) => state.progress.templates[tpl.id]).length;
  const totalQuiz = QUIZ_CARDS.length;
  const doneQuiz = QUIZ_CARDS.filter((card) => state.progress.quiz[card.id]).length;
  const totalFormulas = FORMULA_CARDS.length;
  const doneFormulas = FORMULA_CARDS.filter((card) => state.progress.formulas[card.id]).length;

  const overallPct = Math.round(
    ((doneKps / totalKps) * 100 +
      (doneTasks / totalTasks) * 100 +
      (doneQuiz / totalQuiz) * 100 +
      (doneTemplates / totalTemplates) * 100) /
      4
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const hit = (value) => searchable(value).toLowerCase().includes(q);
    const kps = ALL_KPS.filter(
      (kp) =>
        hit(kp.title) ||
        hit(kp.summary) ||
        hit(kp.chapterTitle) ||
        kp.tags.some(hit) ||
        kp.corePoints.some(hit)
    ).slice(0, 6);
    const templates = QUESTION_TEMPLATES.filter(
      (tpl) => hit(tpl.title) || hit(tpl.when) || hit(tpl.match) || tpl.steps.some(hit)
    ).slice(0, 4);
    const formulas = FORMULA_CARDS.filter(
      (card) => hit(card.title) || hit(card.note) || hit(card.category) || hit(card.latex)
    ).slice(0, 5);
    return { kps, templates, formulas, total: kps.length + templates.length + formulas.length };
  }, [searchQuery]);

  const selectSearchKp = (id) => selectKp(id);
  const selectSearchTemplate = (id) => {
    setSelectedTemplateId(id);
    navigate('templates');
    setSearchQuery('');
  };
  const selectSearchFormula = (id) => {
    setFormulaCategory('all');
    setFormulaQuery('');
    setHighlightFormulaId(id);
    navigate('formulas');
    setSearchQuery('');
  };

  const quizList = useMemo(() => {
    let list = QUIZ_CARDS.filter((card) => quizChapter === 'all' || card.chapterId === quizChapter);
    if (quizOnlyWeak) list = list.filter((card) => !state.progress.quiz[card.id]);
    if (shuffleSeed > 0) {
      list = [...list].sort(
        (a, b) => seededScore(`${a.id}-${shuffleSeed}`) - seededScore(`${b.id}-${shuffleSeed}`)
      );
    }
    return list;
  }, [quizChapter, quizOnlyWeak, shuffleSeed, state.progress.quiz]);

  const currentQuizCard = QUIZ_CARDS.find((card) => card.id === quizCurrentId) || null;

  useEffect(() => {
    if (!quizList.some((card) => card.id === quizCurrentId)) {
      setQuizCurrentId(quizList[0]?.id || null);
      setQuizRevealed(false);
    }
  }, [quizList, quizCurrentId]);

  const markQuiz = (mastered) => {
    if (!quizCurrentId) return;
    setState((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        quiz: { ...prev.progress.quiz, [quizCurrentId]: mastered }
      }
    }));
    const currentIndex = quizList.findIndex((card) => card.id === quizCurrentId);
    if (quizOnlyWeak && mastered) {
      const remaining = quizList.filter((card) => card.id !== quizCurrentId);
      setQuizCurrentId(remaining[0]?.id || null);
    } else {
      const next = quizList[currentIndex + 1] || quizList[0];
      setQuizCurrentId(next?.id || null);
    }
    setQuizRevealed(false);
  };

  const resetQuizFilters = () => {
    setQuizChapter('all');
    setQuizOnlyWeak(false);
    setShuffleSeed((seed) => seed + 1);
    setQuizCurrentId(null);
    setQuizRevealed(false);
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sta4003-cram-progress.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const resetProgress = () => {
    setState((prev) => ({
      theme: prev.theme,
      fontScale: prev.fontScale,
      langs: prev.langs,
      progress: { ...EMPTY_PROGRESS, lastView: 'overview', lastKp: 'kp4-1' }
    }));
    setSelectedKpId('kp4-1');
    setOpenChapters(['ch4']);
    setKpFilter('all');
    setSelectedDayId('day0');
    setSelectedTemplateId(QUESTION_TEMPLATES[0].id);
    setFormulaCategory('all');
    setFormulaQuery('');
    setQuizChapter('all');
    setQuizOnlyWeak(false);
    setQuizCurrentId(QUIZ_CARDS[0].id);
    setQuizRevealed(false);
    setConfirmReset(false);
    setSettingsOpen(false);
  };

  const navItems = [
    { id: 'overview', label: '总览', sub: '进度与路线', icon: 'overview' },
    { id: 'plan', label: '冲刺计划', sub: '5 天任务打卡', icon: 'plan' },
    { id: 'knowledge', label: '知识点', sub: '章节知识框架', icon: 'knowledge' },
    { id: 'templates', label: '题型模板', sub: 'PPT/HW 答题套路', icon: 'templates' },
    { id: 'formulas', label: '公式速查', sub: '高频公式卡片', icon: 'formula' },
    { id: 'quiz', label: '默写自测', sub: '抽认卡主动回忆', icon: 'quiz' }
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <button type="button" className="brand" onClick={() => navigate('overview')} aria-label="返回总览">
            <span className="brand-mark">4003</span>
            <span className="brand-copy">
              <span className="brand-title">期末突击台</span>
              <span className="brand-sub">Time Series · Final Sprint</span>
            </span>
          </button>

          <div className="search-box" ref={searchRef}>
            <span className="search-icon">
              <Icon name="search" size={18} />
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder="搜索知识点 / 公式 / 题型（中英均可）…"
              aria-label="搜索知识点、公式或题型"
            />
            <kbd className="search-kbd">/</kbd>
            {searchOpen && searchQuery.trim() && (
              <div className="search-dropdown">
                {searchResults && searchResults.total > 0 ? (
                  <>
                    {searchResults.kps.length > 0 && (
                      <div className="search-group">
                        <div className="search-group-label">知识点 · Knowledge</div>
                        {searchResults.kps.map((kp) => (
                          <button
                            type="button"
                            className="search-result"
                            key={kp.id}
                            onClick={() => selectSearchKp(kp.id)}
                          >
                            <span className="search-result-icon">
                              <Icon name="knowledge" size={16} />
                            </span>
                            <span className="search-result-main">
                              <span className="search-result-title">{pick(kp.title, 'en')}</span>
                              <span className="search-result-sub">
                                {pick(kp.title, 'zh')} · Ch.{kp.chapterNumber}
                              </span>
                            </span>
                            {kp.core && <span className="mini-badge">重点</span>}
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.formulas.length > 0 && (
                      <div className="search-group">
                        <div className="search-group-label">公式卡片 · Formulas</div>
                        {searchResults.formulas.map((card) => (
                          <button
                            type="button"
                            className="search-result"
                            key={card.id}
                            onClick={() => selectSearchFormula(card.id)}
                          >
                            <span className="search-result-icon">
                              <Icon name="formula" size={16} />
                            </span>
                            <span className="search-result-main">
                              <span className="search-result-title">{pick(card.title, 'en')}</span>
                              <span className="search-result-sub">
                                {pick(card.title, 'zh')} · {pick(card.category, 'en')}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.templates.length > 0 && (
                      <div className="search-group">
                        <div className="search-group-label">题型模板 · Templates</div>
                        {searchResults.templates.map((tpl) => (
                          <button
                            type="button"
                            className="search-result"
                            key={tpl.id}
                            onClick={() => selectSearchTemplate(tpl.id)}
                          >
                            <span className="search-result-icon">
                              <Icon name="templates" size={16} />
                            </span>
                            <span className="search-result-main">
                              <span className="search-result-title">
                                {tpl.number}. {pick(tpl.title, 'en')}
                              </span>
                              <span className="search-result-sub">{pick(tpl.title, 'zh')}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="search-empty">
                    <Icon name="search" size={22} />
                    <p>没有找到匹配内容，换个关键词试试。</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="topbar-actions">
            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="切换深色模式" title="切换深色模式">
              <Icon name={state.theme === 'dark' ? 'sun' : 'moon'} size={19} />
            </button>
            <button
              type="button"
              className="icon-btn text-btn"
              onClick={cycleFontScale}
              aria-label="调节字体大小"
              title="调节字体大小"
            >
              Aa
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setSettingsOpen(true);
                setConfirmReset(false);
              }}
              aria-label="打开设置"
              title="设置"
            >
              <Icon name="settings" size={19} />
            </button>
          </div>
        </div>
      </header>

      <div className="shell">
        <aside className="sidebar">
          <nav className="side-nav" aria-label="主导航">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`side-link ${view === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
                aria-current={view === item.id ? 'page' : undefined}
              >
                <span className="side-icon">
                  <Icon name={item.icon} size={19} />
                </span>
                <span className="side-copy">
                  <span className="side-label">{item.label}</span>
                  <span className="side-sub">{item.sub}</span>
                </span>
                {view === item.id && <span className="side-active-dot" />}
              </button>
            ))}
          </nav>

          <div className="side-card">
            <div className="side-card-head">
              <span className="kicker">OVERALL</span>
              <span className="side-card-pct">{overallPct}%</span>
            </div>
            <ProgressBar value={overallPct} />
            <p>
              知识点 {doneKps}/{totalKps} · 任务 {doneTasks}/{totalTasks}
            </p>
            <p className="side-card-note">英文考试 · 每个知识卡片可独立切换 EN / 中。</p>
          </div>
        </aside>

        <main className="main">
          <div key={view} className="view-enter">
            {view === 'overview' && (
              <OverviewView
                overallPct={overallPct}
                doneKps={doneKps}
                totalKps={totalKps}
                doneTasks={doneTasks}
                totalTasks={totalTasks}
                doneTemplates={doneTemplates}
                totalTemplates={totalTemplates}
                doneQuiz={doneQuiz}
                totalQuiz={totalQuiz}
                doneFormulas={doneFormulas}
                totalFormulas={totalFormulas}
                bookmarkedKps={bookmarkedKps}
                state={state}
                navigate={navigate}
                selectKp={selectKp}
                selectedKpId={selectedKpId}
                langOf={langOf}
              />
            )}
            {view === 'plan' && (
              <PlanView
                state={state}
                togglePlanTask={togglePlanTask}
                selectedDayId={selectedDayId}
                setSelectedDayId={setSelectedDayId}
                langOf={langOf}
                toggleLang={toggleLang}
              />
            )}
            {view === 'knowledge' && (
              <KnowledgeView
                state={state}
                selectedKpId={selectedKpId}
                openChapters={openChapters}
                setOpenChapters={setOpenChapters}
                kpFilter={kpFilter}
                setKpFilter={setKpFilter}
                mobileTreeOpen={mobileTreeOpen}
                setMobileTreeOpen={setMobileTreeOpen}
                selectKp={selectKp}
                toggleKpComplete={toggleKpComplete}
                toggleBookmark={toggleBookmark}
                langOf={langOf}
                toggleLang={toggleLang}
              />
            )}
            {view === 'templates' && (
              <TemplatesView
                state={state}
                selectedTemplateId={selectedTemplateId}
                setSelectedTemplateId={setSelectedTemplateId}
                toggleTemplate={toggleTemplate}
                selectKp={selectKp}
                langOf={langOf}
                toggleLang={toggleLang}
              />
            )}
            {view === 'formulas' && (
              <FormulasView
                state={state}
                formulaCategory={formulaCategory}
                setFormulaCategory={setFormulaCategory}
                formulaQuery={formulaQuery}
                setFormulaQuery={setFormulaQuery}
                toggleFormula={toggleFormula}
                highlightFormulaId={highlightFormulaId}
                langOf={langOf}
                toggleLang={toggleLang}
              />
            )}
            {view === 'quiz' && (
              <QuizView
                state={state}
                quizChapter={quizChapter}
                setQuizChapter={setQuizChapter}
                quizOnlyWeak={quizOnlyWeak}
                setQuizOnlyWeak={setQuizOnlyWeak}
                quizList={quizList}
                currentCard={currentQuizCard}
                quizRevealed={quizRevealed}
                setQuizRevealed={setQuizRevealed}
                markQuiz={markQuiz}
                reshuffle={() => {
                  setShuffleSeed((seed) => seed + 1);
                  setQuizCurrentId(null);
                  setQuizRevealed(false);
                }}
                resetFilters={resetQuizFilters}
                doneQuiz={doneQuiz}
                totalQuiz={totalQuiz}
                langOf={langOf}
                toggleLang={toggleLang}
              />
            )}
          </div>
        </main>
      </div>

      <nav className="bottom-nav" aria-label="移动端主导航">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            className={`bottom-link ${view === item.id ? 'active' : ''}`}
            onClick={() => navigate(item.id)}
            aria-label={item.label}
          >
            <Icon name={item.icon} size={19} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {settingsOpen && (
        <SettingsModal
          state={state}
          overallPct={overallPct}
          doneKps={doneKps}
          totalKps={totalKps}
          doneTasks={doneTasks}
          totalTasks={totalTasks}
          doneQuiz={doneQuiz}
          totalQuiz={totalQuiz}
          onClose={() => setSettingsOpen(false)}
          onTheme={(theme) => setState((prev) => ({ ...prev, theme }))}
          onFontScale={(fontScale) => setState((prev) => ({ ...prev, fontScale }))}
          onExport={exportProgress}
          confirmReset={confirmReset}
          onResetClick={() => {
            if (confirmReset) resetProgress();
            else setConfirmReset(true);
          }}
        />
      )}
    </div>
  );
}

function OverviewView({
  overallPct,
  doneKps,
  totalKps,
  doneTasks,
  totalTasks,
  doneTemplates,
  totalTemplates,
  doneQuiz,
  totalQuiz,
  doneFormulas,
  totalFormulas,
  bookmarkedKps,
  state,
  navigate,
  selectKp,
  selectedKpId,
  langOf
}) {
  const coreKps = ALL_KPS.filter((kp) => kp.core).slice(0, 6);
  const nextTasks = PLAN_DAYS.flatMap((day) =>
    day.tasks.map((task) => ({ ...task, day }))
  )
    .filter((task) => !state.progress.plan[task.id])
    .slice(0, 4);

  const ringRadius = 50;
  const circumference = 2 * Math.PI * ringRadius;
  const ringOffset = circumference * (1 - overallPct / 100);

  return (
    <div className="overview">
      <section className="hero-card">
        <div className="hero-copy">
          <div className="kicker">FINAL SPRINT · 12.20–12.27</div>
          <h1>
            把 8 个章节，<em>压缩</em>成 5 天能带进考场的结构。
          </h1>
          <p>
            以 <strong>PPT 例题</strong> 和 <strong>HW1/HW2</strong> 为主线，Slides 1–8 全覆盖；2025 真题只做参考模考，不作押题。英文考试，每个知识卡片可独立切换 EN / 中对照。
          </p>
          <div className="hero-actions">
            <button type="button" className="btn primary" onClick={() => selectKp(selectedKpId)}>
              继续学习 <Icon name="arrowRight" size={17} />
            </button>
            <button type="button" className="btn ghost" onClick={() => navigate('plan')}>
              查看冲刺计划
            </button>
          </div>
          <div className="hero-meta">
            <span>
              <Icon name="flame" size={15} /> 考前 5 天路线
            </span>
            <span>
              <Icon name="target" size={15} /> 全部章节 + 作业题型
            </span>
            <span>
              <Icon name="spark" size={15} /> English exam · 每卡独立 EN/中
            </span>
          </div>
        </div>
        <div className="hero-ring-wrap">
          <svg className="ring" viewBox="0 0 120 120" aria-label={`总体备考进度 ${overallPct}%`}>
            <circle className="ring-bg" cx="60" cy="60" r={ringRadius} />
            <circle
              className="ring-fg"
              cx="60"
              cy="60"
              r={ringRadius}
              strokeDasharray={circumference}
              strokeDashoffset={ringOffset}
            />
          </svg>
          <div className="ring-label">
            <strong>{overallPct}%</strong>
            <span>总体进度</span>
          </div>
          <div className="hero-stamp">STUDY HARD</div>
        </div>
      </section>

      <section className="stats-grid" aria-label="学习数据">
        {[
          { label: '知识点', done: doneKps, total: totalKps, icon: 'knowledge', view: 'knowledge', sub: `收藏 ${bookmarkedKps}` },
          { label: '冲刺任务', done: doneTasks, total: totalTasks, icon: 'plan', view: 'plan', sub: '5 天打卡' },
          { label: '题型模板', done: doneTemplates, total: totalTemplates, icon: 'templates', view: 'templates', sub: 'PPT/HW 套路' },
          { label: '自测卡片', done: doneQuiz, total: totalQuiz, icon: 'quiz', view: 'quiz', sub: `公式已背 ${doneFormulas}/${totalFormulas}` }
        ].map((item, index) => (
          <button
            type="button"
            className="stat-card"
            key={item.label}
            onClick={() => navigate(item.view)}
            style={{ '--i': index }}
          >
            <div className="stat-head">
              <span className="stat-icon">
                <Icon name={item.icon} size={18} />
              </span>
              <span className="stat-label">{item.label}</span>
            </div>
            <div className="stat-number">
              {item.done}
              <span>/{item.total}</span>
            </div>
            <ProgressBar value={pct(item.done, item.total)} />
            <div className="stat-sub">{item.sub}</div>
          </button>
        ))}
      </section>

      <div className="overview-grid">
        <section className="panel paper-card">
          <div className="panel-head">
            <div>
              <div className="kicker">QUICK START</div>
              <h2>现在从哪里开始？</h2>
            </div>
          </div>
          <div className="quick-grid">
            {[
              { view: 'knowledge', icon: 'knowledge', title: '知识框架', desc: '按章节展开、搜索、跳转关联知识点', accent: 'red' },
              { view: 'plan', icon: 'plan', title: '今日任务', desc: '5 天冲刺打卡，自动保存进度', accent: 'gold' },
              { view: 'templates', icon: 'templates', title: '题型模板', desc: '7 类 PPT/HW 题型的固定套路', accent: 'teal' },
              { view: 'formulas', icon: 'formula', title: '公式速查', desc: '24 张高频公式卡，考前 1 小时看', accent: 'ink' },
              { view: 'quiz', icon: 'quiz', title: '默写自测', desc: '抽认卡主动回忆，标记已掌握', accent: 'red' }
            ].map((item, index) => (
              <button
                type="button"
                className={`quick-card accent-${item.accent}`}
                key={item.view}
                onClick={() => navigate(item.view)}
                style={{ '--i': index }}
              >
                <span className="quick-icon">
                  <Icon name={item.icon} size={20} />
                </span>
                <span className="quick-copy">
                  <strong>{item.title}</strong>
                  <small>{item.desc}</small>
                </span>
                <Icon name="arrowRight" size={16} />
              </button>
            ))}
          </div>
        </section>

        <section className="panel paper-card">
          <div className="panel-head">
            <div>
              <div className="kicker">NEXT UP</div>
              <h2>接下来要做的 4 件事</h2>
            </div>
            <button type="button" className="text-link" onClick={() => navigate('plan')}>
              全部计划 <Icon name="arrowRight" size={14} />
            </button>
          </div>
          {nextTasks.length > 0 ? (
            <ul className="next-list">
              {nextTasks.map((task) => {
                const taskLang = langOf(`task:${task.id}`);
                const dayLang = langOf(`day:${task.day.id}`);
                return (
                  <li key={task.id}>
                    <span className="next-dot" />
                    <div className="next-copy">
                      <span className="next-task">
                        <MixText text={pick(task.text, taskLang)} />
                      </span>
                      <span className="next-meta">
                        {task.day.label} · {dayLang === 'zh' ? task.day.date : task.day.dateEn} · {task.minutes} min · {pick(task.tag, taskLang)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="empty-state compact">
              <Icon name="check" size={26} />
              <p>5 天任务已全部打卡。去看错题和公式，保持状态。</p>
            </div>
          )}
        </section>
      </div>

      <div className="overview-grid">
        <section className="panel paper-card">
          <div className="panel-head">
            <div>
              <div className="kicker">HIGH-YIELD</div>
              <h2>高频核心考点</h2>
            </div>
            <button type="button" className="text-link" onClick={() => navigate('knowledge')}>
              全部知识点 <Icon name="arrowRight" size={14} />
            </button>
          </div>
          <div className="core-list">
            {coreKps.map((kp) => (
              <button type="button" className="core-item" key={kp.id} onClick={() => selectKp(kp.id)}>
                <span className="core-chapter">Ch.{kp.chapterNumber}</span>
                <span className="core-title">{pick(kp.title, langOf(`kp:${kp.id}`))}</span>
                <span className={`status-dot ${state.progress.completed[kp.id] ? 'done' : ''}`}>
                  {state.progress.completed[kp.id] && <Icon name="check" size={12} />}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="panel paper-card route-card">
          <div className="panel-head">
            <div>
              <div className="kicker">5-DAY ROUTE</div>
              <h2>冲刺路线</h2>
            </div>
          </div>
          <div className="route-list">
            {PLAN_DAYS.map((day) => {
              const done = day.tasks.filter((task) => state.progress.plan[task.id]).length;
              const dayLang = langOf(`day:${day.id}`);
              return (
                <button type="button" className="route-item" key={day.id} onClick={() => navigate('plan')}>
                  <span className="route-day">{day.label}</span>
                  <span className="route-main">
                    <strong>{pick(day.title, dayLang)}</strong>
                    <small>
                      {dayLang === 'zh' ? day.date : day.dateEn} · {done}/{day.tasks.length}
                    </small>
                  </span>
                  <span className="route-pct">{pct(done, day.tasks.length)}%</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function PlanView({ state, togglePlanTask, selectedDayId, setSelectedDayId, langOf, toggleLang }) {
  const activeDay = PLAN_DAYS.find((day) => day.id === selectedDayId) || PLAN_DAYS[0];
  const dayLang = langOf(`day:${activeDay.id}`);
  const dayIsZh = dayLang === 'zh';
  const totalTasks = PLAN_DAYS.reduce((sum, day) => sum + day.tasks.length, 0);
  const doneTasks = PLAN_DAYS.reduce(
    (sum, day) => sum + day.tasks.filter((task) => state.progress.plan[task.id]).length,
    0
  );
  const activeDone = activeDay.tasks.filter((task) => state.progress.plan[task.id]).length;

  return (
    <div className="view-stack">
      <header className="page-head">
        <div>
          <div className="kicker">STUDY PLAN</div>
          <h1>5 天冲刺计划</h1>
          <p>以 PPT 例题和作业题型为主线；已完成 {doneTasks}/{totalTasks} 项，进度自动保存在本地。任务内容默认英文，可逐卡切换中文参考。</p>
        </div>
        <div className="head-progress">
          <span>{pct(doneTasks, totalTasks)}%</span>
          <ProgressBar value={pct(doneTasks, totalTasks)} />
        </div>
      </header>

      <div className="day-tabs" role="tablist" aria-label="冲刺日">
        {PLAN_DAYS.map((day) => {
          const done = day.tasks.filter((task) => state.progress.plan[task.id]).length;
          const dLang = langOf(`day:${day.id}`);
          return (
            <button
              type="button"
              key={day.id}
              role="tab"
              aria-selected={activeDay.id === day.id}
              className={`day-tab ${activeDay.id === day.id ? 'active' : ''}`}
              onClick={() => setSelectedDayId(day.id)}
            >
              <span className="day-tab-label">{day.label}</span>
              <span className="day-tab-date">{dLang === 'zh' ? day.date : day.dateEn}</span>
              <span className="day-tab-count">
                {done}/{day.tasks.length}
              </span>
            </button>
          );
        })}
      </div>

      <section className="panel paper-card plan-panel">
        <div className="plan-head">
          <div>
            <div className="plan-kicker-row">
              <div className="kicker">{activeDay.label} · {dayIsZh ? activeDay.date : activeDay.dateEn}</div>
              <LangToggle lang={dayLang} onToggle={() => toggleLang(`day:${activeDay.id}`)} small />
            </div>
            <h2>{pick(activeDay.title, dayLang)}</h2>
            <p>{pick(activeDay.focus, dayLang)}</p>
          </div>
          <div className="day-progress">
            <strong>{pct(activeDone, activeDay.tasks.length)}%</strong>
            <ProgressBar value={pct(activeDone, activeDay.tasks.length)} />
          </div>
        </div>

        <ul className="task-list">
          {activeDay.tasks.map((task) => {
            const done = !!state.progress.plan[task.id];
            const taskLang = langOf(`task:${task.id}`);
            return (
              <li key={task.id} className={`task-item ${done ? 'done' : ''}`}>
                <button
                  type="button"
                  className="task-check"
                  onClick={() => togglePlanTask(task.id)}
                  aria-label={done ? `取消完成：${pick(task.text, taskLang)}` : `标记完成：${pick(task.text, taskLang)}`}
                  aria-pressed={done}
                >
                  {done && <Icon name="check" size={15} />}
                </button>
                <div className="task-body">
                  <button type="button" className="task-text-btn" onClick={() => togglePlanTask(task.id)}>
                    <span className="task-text">
                      <MixText text={pick(task.text, taskLang)} />
                    </span>
                  </button>
                  <span className="task-meta">
                    <span className="chip">{pick(task.tag, taskLang)}</span>
                    <span className="task-time">
                      <Icon name="clock" size={13} /> {task.minutes} min
                    </span>
                    <LangToggle lang={taskLang} onToggle={() => toggleLang(`task:${task.id}`)} small />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="panel paper-card soft-card">
        <div className="kicker">BUFFER DAYS</div>
        <h3>如果考试在 12/20 之后</h3>
        <p>
          12/20 做 2–3 小时轻量复习：错题本 + 公式默写；12/21 可选一套 HW/PPT 混合小测，严格限时。
          考前 1 天只默写公式、看错题本和答题模板；考前 48 小时不碰新难题。
        </p>
      </section>
    </div>
  );
}

function KnowledgeView({
  state,
  selectedKpId,
  openChapters,
  setOpenChapters,
  kpFilter,
  setKpFilter,
  mobileTreeOpen,
  setMobileTreeOpen,
  selectKp,
  toggleKpComplete,
  toggleBookmark,
  langOf,
  toggleLang
}) {
  const kp = KNOWLEDGE_BY_ID[selectedKpId] || ALL_KPS[0];
  const chapter = CHAPTER_BY_ID[kp.chapterId];
  const kpKey = `kp:${kp.id}`;
  const lang = langOf(kpKey);
  const isZh = lang === 'zh';
  const otherLang = isZh ? 'en' : 'zh';
  const kpIndex = ALL_KPS.findIndex((item) => item.id === kp.id);
  const prevKp = kpIndex > 0 ? ALL_KPS[kpIndex - 1] : null;
  const nextKp = kpIndex < ALL_KPS.length - 1 ? ALL_KPS[kpIndex + 1] : null;

  const matchesFilter = (item) => {
    if (kpFilter === 'all') return true;
    if (kpFilter === 'core') return item.core;
    if (kpFilter === 'bookmarked') return !!state.progress.bookmarked[item.id];
    return true;
  };

  const toggleChapter = (chapterId) => {
    setOpenChapters((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const expandAll = () => setOpenChapters(ALL_CHAPTERS.map((item) => item.id));
  const collapseAll = () => setOpenChapters([kp.chapterId]);

  return (
    <div className="view-stack knowledge-view">
      <header className="page-head knowledge-head">
        <div>
          <div className="kicker">KNOWLEDGE MAP</div>
          <h1>知识点体系</h1>
          <p>
            {SUBJECTS[0].name} · 共 {ALL_CHAPTERS.length} 章 / {ALL_KPS.length} 个知识点 · 已掌握{' '}
            {ALL_KPS.filter((item) => state.progress.completed[item.id]).length} · 内容默认英文，每张卡片可独立切换中文
          </p>
        </div>
        <button type="button" className="btn ghost mobile-tree-btn" onClick={() => setMobileTreeOpen(true)}>
          <Icon name="menu" size={17} /> 章节目录
        </button>
      </header>

      <div className="knowledge-layout">
        <div className={`tree-backdrop ${mobileTreeOpen ? 'show' : ''}`} onClick={() => setMobileTreeOpen(false)} />
        <aside className={`knowledge-side paper-card ${mobileTreeOpen ? 'mobile-open' : ''}`}>
          <div className="tree-head">
            <div>
              <div className="kicker">CHAPTERS</div>
              <h2>知识框架</h2>
            </div>
            <button
              type="button"
              className="icon-btn small mobile-close"
              onClick={() => setMobileTreeOpen(false)}
              aria-label="关闭章节目录"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className="filter-row">
            {[
              { id: 'all', label: '全部' },
              { id: 'core', label: '核心考点' },
              { id: 'bookmarked', label: '我的收藏' }
            ].map((filter) => (
              <button
                type="button"
                key={filter.id}
                className={`filter-chip ${kpFilter === filter.id ? 'active' : ''}`}
                onClick={() => setKpFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="tree-actions">
            <button type="button" className="text-link" onClick={expandAll}>
              展开全部
            </button>
            <span>·</span>
            <button type="button" className="text-link" onClick={collapseAll}>
              折叠全部
            </button>
          </div>

          <div className="chapter-tree">
            {ALL_CHAPTERS.map((ch) => {
              const filteredKps = ch.knowledge.filter(matchesFilter);
              if (kpFilter !== 'all' && filteredKps.length === 0) return null;
              const isOpen = kpFilter !== 'all' ? true : openChapters.includes(ch.id);
              const doneCount = ch.knowledge.filter((item) => state.progress.completed[item.id]).length;
              const active = ch.id === kp.chapterId;
              return (
                <div className={`chapter-group ${active ? 'active' : ''}`} key={ch.id}>
                  <button
                    type="button"
                    className="chapter-row"
                    onClick={() => toggleChapter(ch.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="chapter-num">{ch.number}</span>
                    <span className="chapter-copy">
                      <span className="chapter-title">{pick(ch.title, 'en')}</span>
                      <span className="chapter-en">{pick(ch.title, 'zh')}</span>
                    </span>
                    <span className="chapter-count">
                      {doneCount}/{ch.knowledge.length}
                    </span>
                    <span className={`chevron ${isOpen ? 'open' : ''}`}>
                      <Icon name="chevronDown" size={16} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="kp-list">
                      {filteredKps.map((item) => {
                        const done = !!state.progress.completed[item.id];
                        const bookmarked = !!state.progress.bookmarked[item.id];
                        const itemLang = langOf(`kp:${item.id}`);
                        return (
                          <button
                            type="button"
                            key={item.id}
                            className={`kp-link ${item.id === kp.id ? 'active' : ''}`}
                            onClick={() => selectKp(item.id)}
                          >
                            <span className={`status-dot ${done ? 'done' : ''}`}>
                              {done && <Icon name="check" size={11} />}
                            </span>
                            <span className="kp-link-title">{pick(item.title, itemLang)}</span>
                            {item.core && <span className="core-dot" title="Core exam point" />}
                            {bookmarked && (
                              <span className="bookmark-mini" title="Bookmarked">
                                <Icon name="star" size={12} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <article className="kp-detail paper-card" key={kp.id}>
          <div className="kp-topline">
            <span className="chapter-badge">
              Ch.{chapter.number} · {pick(chapter.title, lang)}
            </span>
            <div className="kp-topline-right">
              <span className="source-pill">{kp.source}</span>
              <LangToggle lang={lang} onToggle={() => toggleLang(kpKey)} />
            </div>
          </div>

          <div className="kp-title-row">
            <div>
              <h1>{pick(kp.title, lang)}</h1>
              <p className="kp-en">{pick(kp.title, otherLang)}</p>
            </div>
            <div className="kp-actions">
              <button
                type="button"
                className={`icon-btn bordered ${state.progress.bookmarked[kp.id] ? 'active-bookmark' : ''}`}
                onClick={() => toggleBookmark(kp.id)}
                aria-label={state.progress.bookmarked[kp.id] ? '取消收藏' : '收藏重点'}
                title={state.progress.bookmarked[kp.id] ? '取消收藏' : '收藏重点'}
              >
                <Icon name="star" size={18} />
              </button>
              <button
                type="button"
                className={`btn small-btn ${state.progress.completed[kp.id] ? 'done-btn' : 'ghost'}`}
                onClick={() => toggleKpComplete(kp.id)}
              >
                <Icon name="check" size={16} />
                {state.progress.completed[kp.id]
                  ? isZh ? '已掌握' : 'Mastered'
                  : isZh ? '标记已掌握' : 'Mark mastered'}
              </button>
            </div>
          </div>

          <div className="tag-row">
            {kp.tags.map((tag, index) => (
              <span className="chip" key={index}>
                {pick(tag, lang)}
              </span>
            ))}
            {kp.core && <span className="chip core-chip">{isZh ? '核心考点' : 'Core exam point'}</span>}
          </div>

          <p className="kp-summary">
            <MixText text={pick(kp.summary, lang)} />
          </p>

          {kp.corePoints.length > 0 && (
            <section className="core-callout">
              <div className="callout-label">
                <Icon name="target" size={16} /> {isZh ? '核心考点 · 必背' : 'Core Exam Points · Must Recall'}
              </div>
              <ul className="core-points">
                {kp.corePoints.map((point, index) => (
                  <li key={index}>
                    <span className="highlight-text">
                      <MixText text={pick(point, lang)} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="detail-body">
            {kp.details.map((paragraph, index) => (
              <p key={index}>
                <MixText text={pick(paragraph, lang)} />
              </p>
            ))}
          </div>

          {kp.formulas.length > 0 && (
            <section className="formula-block">
              <h3>
                <Icon name="formula" size={18} /> {isZh ? '公式与表达' : 'Formulas & Expressions'}
              </h3>
              <div className="kp-formula-grid">
                {kp.formulas.map((formula, index) => (
                  <div className="kp-formula-card" key={index}>
                    <div className="formula-label">{pick(formula.label, lang)}</div>
                    <MathBlock latex={formula.latex} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {kp.related.length > 0 && (
            <section className="related-block">
              <h3>
                <Icon name="spark" size={17} /> {isZh ? '关联知识点' : 'Related Knowledge'}
              </h3>
              <div className="related-chips">
                {kp.related.map((relatedId) => {
                  const related = KNOWLEDGE_BY_ID[relatedId];
                  if (!related) return null;
                  return (
                    <button
                      type="button"
                      className="related-chip"
                      key={relatedId}
                      onClick={() => selectKp(relatedId)}
                    >
                      <span className="related-chapter">Ch.{related.chapterNumber}</span>
                      {pick(related.title, lang)}
                      <Icon name="arrowRight" size={13} />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          <div className="kp-footer">
            <button
              type="button"
              className="btn ghost"
              disabled={!prevKp}
              onClick={() => prevKp && selectKp(prevKp.id)}
            >
              <Icon name="arrowLeft" size={16} /> {isZh ? '上一个' : 'Previous'}
            </button>
            <span className="kp-footer-hint">用顶部搜索可直接跳到任意知识点</span>
            <button
              type="button"
              className="btn primary"
              disabled={!nextKp}
              onClick={() => nextKp && selectKp(nextKp.id)}
            >
              {isZh ? '下一个' : 'Next'} <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

function TemplatesView({ state, selectedTemplateId, setSelectedTemplateId, toggleTemplate, selectKp, langOf, toggleLang }) {
  const active = QUESTION_TEMPLATES.find((tpl) => tpl.id === selectedTemplateId) || QUESTION_TEMPLATES[0];
  const doneCount = QUESTION_TEMPLATES.filter((tpl) => state.progress.templates[tpl.id]).length;
  const tplKey = `template:${active.id}`;
  const lang = langOf(tplKey);
  const isZh = lang === 'zh';

  return (
    <div className="view-stack">
      <header className="page-head">
        <div>
          <div className="kicker">ANSWER PLAYBOOK</div>
          <h1>题型模板</h1>
          <p>把 PPT 例题和作业题归纳成 7 套固定答题步骤；已掌握 {doneCount}/{QUESTION_TEMPLATES.length}。默认英文，可逐卡切换中文。</p>
        </div>
        <div className="head-progress">
          <span>{pct(doneCount, QUESTION_TEMPLATES.length)}%</span>
          <ProgressBar value={pct(doneCount, QUESTION_TEMPLATES.length)} />
        </div>
      </header>

      <div className="templates-layout">
        <div className="tpl-list paper-card" role="tablist" aria-label="题型模板列表">
          {QUESTION_TEMPLATES.map((tpl) => {
            const done = !!state.progress.templates[tpl.id];
            const itemLang = langOf(`template:${tpl.id}`);
            return (
              <button
                type="button"
                key={tpl.id}
                role="tab"
                aria-selected={active.id === tpl.id}
                className={`tpl-item ${active.id === tpl.id ? 'active' : ''}`}
                onClick={() => setSelectedTemplateId(tpl.id)}
              >
                <span className="tpl-letter">{tpl.number}</span>
                <span className="tpl-item-copy">
                  <strong>{pick(tpl.title, itemLang)}</strong>
                  <small>{pick(tpl.match, itemLang)}</small>
                </span>
                {done && (
                  <span className="tpl-done">
                    <Icon name="check" size={13} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <article className="tpl-detail paper-card" key={active.id}>
          <div className="tpl-detail-head">
            <div className="tpl-number">{active.number}</div>
            <div>
              <div className="kicker">{active.kicker}</div>
              <h1>{pick(active.title, lang)}</h1>
              <p className="tpl-match">
                <Icon name="target" size={15} /> {isZh ? '对应：' : 'Match: '}
                {pick(active.match, lang)}
              </p>
            </div>
            <LangToggle lang={lang} onToggle={() => toggleLang(tplKey)} />
          </div>

          <section className="tpl-when">
            <h3>{isZh ? '什么时候用' : 'When to use'}</h3>
            <p>
              <MixText text={pick(active.when, lang)} />
            </p>
          </section>

          <div className="chapter-links">
            {active.chapters.map((chapterId) => {
              const chapter = CHAPTER_BY_ID[chapterId];
              if (!chapter) return null;
              return (
                <button
                  type="button"
                  className="chapter-link-chip"
                  key={chapterId}
                  onClick={() => selectKp(chapter.knowledge[0].id)}
                >
                  Ch.{chapter.number} · {pick(chapter.short, lang)} <Icon name="arrowRight" size={13} />
                </button>
              );
            })}
          </div>

          <section className="tpl-steps">
            <h3>{isZh ? '答题步骤' : 'Answer Steps'}</h3>
            <ol>
              {active.steps.map((step, index) => (
                <li key={index}>
                  <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <MixText text={pick(step, lang)} />
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="tpl-pitfalls">
            <h3>{isZh ? '常见扣分点' : 'Common Pitfalls'}</h3>
            <ul>
              {active.pitfalls.map((pitfall, index) => (
                <li key={index}>
                  <MixText text={pick(pitfall, lang)} />
                </li>
              ))}
            </ul>
          </section>

          <div className="tpl-footer">
            <button
              type="button"
              className={`btn ${state.progress.templates[active.id] ? 'done-btn' : 'primary'}`}
              onClick={() => toggleTemplate(active.id)}
            >
              <Icon name="check" size={17} />
              {state.progress.templates[active.id]
                ? isZh ? '已掌握该题型' : 'Mastered'
                : isZh ? '标记为已掌握' : 'Mark as mastered'}
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

function FormulasView({
  state,
  formulaCategory,
  setFormulaCategory,
  formulaQuery,
  setFormulaQuery,
  toggleFormula,
  highlightFormulaId,
  langOf,
  toggleLang
}) {
  const q = formulaQuery.trim().toLowerCase();
  const filtered = FORMULA_CARDS.filter((card) => {
    const matchesCategory = formulaCategory === 'all' || card.categoryKey === formulaCategory;
    const haystack = `${searchable(card.title)} ${searchable(card.note)} ${searchable(card.category)} ${card.latex}`.toLowerCase();
    return matchesCategory && (!q || haystack.includes(q));
  });
  const doneCount = FORMULA_CARDS.filter((card) => state.progress.formulas[card.id]).length;

  return (
    <div className="view-stack">
      <header className="page-head">
        <div>
          <div className="kicker">FORMULA DECK</div>
          <h1>公式速查</h1>
          <p>Slides 1–8 高频公式卡片（KaTeX 排版）；已背 {doneCount}/{FORMULA_CARDS.length}。默认英文，可逐卡切换中文。</p>
        </div>
        <div className="head-progress">
          <span>{pct(doneCount, FORMULA_CARDS.length)}%</span>
          <ProgressBar value={pct(doneCount, FORMULA_CARDS.length)} />
        </div>
      </header>

      <div className="formula-toolbar paper-card">
        <div className="formula-search">
          <Icon name="search" size={17} />
          <input
            type="search"
            value={formulaQuery}
            onChange={(event) => setFormulaQuery(event.target.value)}
            placeholder="在本页筛选公式（中英均可）…"
            aria-label="筛选公式"
          />
        </div>
        <div className="category-chips">
          <button
            type="button"
            className={`filter-chip ${formulaCategory === 'all' ? 'active' : ''}`}
            onClick={() => setFormulaCategory('all')}
          >
            全部
          </button>
          {FORMULA_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={`filter-chip ${formulaCategory === cat.key ? 'active' : ''}`}
              onClick={() => setFormulaCategory(cat.key)}
            >
              {pick(cat.label, 'en')}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="formula-grid">
          {filtered.map((card, index) => {
            const reviewed = !!state.progress.formulas[card.id];
            const cardKey = `formula:${card.id}`;
            const lang = langOf(cardKey);
            const isZh = lang === 'zh';
            return (
              <article
                className={`formula-card paper-card ${reviewed ? 'reviewed' : ''} ${
                  highlightFormulaId === card.id ? 'highlight' : ''
                }`}
                id={`formula-${card.id}`}
                key={card.id}
                style={{ '--i': index }}
              >
                <div className="formula-card-head">
                  <span className="formula-category">{pick(card.category, lang)}</span>
                  <div className="formula-card-actions">
                    <LangToggle lang={lang} onToggle={() => toggleLang(cardKey)} small />
                    <button
                      type="button"
                      className={`mini-check ${reviewed ? 'on' : ''}`}
                      onClick={() => toggleFormula(card.id)}
                      aria-pressed={reviewed}
                    >
                      <Icon name="check" size={13} />{' '}
                      {isZh ? (reviewed ? '已背' : '标记已背') : reviewed ? 'Reviewed' : 'Mark reviewed'}
                    </button>
                  </div>
                </div>
                <h2>{pick(card.title, lang)}</h2>
                <div className="formula-expr">
                  <MathBlock latex={card.latex} />
                </div>
                <p className="formula-note">
                  <MixText text={pick(card.note, lang)} />
                </p>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state paper-card">
          <Icon name="formula" size={28} />
          <p>没有匹配的公式，试试清空搜索或切换分类。</p>
        </div>
      )}
    </div>
  );
}

function QuizView({
  state,
  quizChapter,
  setQuizChapter,
  quizOnlyWeak,
  setQuizOnlyWeak,
  quizList,
  currentCard,
  quizRevealed,
  setQuizRevealed,
  markQuiz,
  reshuffle,
  resetFilters,
  doneQuiz,
  totalQuiz,
  langOf,
  toggleLang
}) {
  const masteredCurrent = currentCard ? !!state.progress.quiz[currentCard.id] : false;
  const currentChapter = currentCard ? CHAPTER_BY_ID[currentCard.chapterId] : null;
  const currentIndex = currentCard ? quizList.findIndex((card) => card.id === currentCard.id) + 1 : 0;
  const cardKey = currentCard ? `quiz:${currentCard.id}` : '';
  const lang = langOf(cardKey);
  const isZh = lang === 'zh';

  return (
    <div className="view-stack">
      <header className="page-head">
        <div>
          <div className="kicker">ACTIVE RECALL</div>
          <h1>默写自测</h1>
          <p>先在心里默写，再显示答案；已掌握 {doneQuiz}/{totalQuiz}。题目与答案默认英文，可逐卡切换中文参考。</p>
        </div>
        <div className="head-progress">
          <span>{pct(doneQuiz, totalQuiz)}%</span>
          <ProgressBar value={pct(doneQuiz, totalQuiz)} />
        </div>
      </header>

      <div className="quiz-toolbar paper-card">
        <label className="select-wrap">
          <span>章节</span>
          <select value={quizChapter} onChange={(event) => setQuizChapter(event.target.value)}>
            <option value="all">全部章节</option>
            {ALL_CHAPTERS.map((chapter) => (
              <option value={chapter.id} key={chapter.id}>
                {chapter.number} · {pick(chapter.title, 'en')}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className={`toggle-btn ${quizOnlyWeak ? 'active' : ''}`}
          onClick={() => setQuizOnlyWeak((value) => !value)}
          aria-pressed={quizOnlyWeak}
        >
          <span className="toggle-dot" />
          只测未掌握
        </button>
        <button type="button" className="btn ghost small-btn" onClick={reshuffle}>
          <Icon name="shuffle" size={15} /> 换一组
        </button>
        <span className="quiz-count">当前组 {quizList.length} 张</span>
      </div>

      {currentCard ? (
        <div className="quiz-stage">
          <div className="quiz-progress-row">
            <span>
              {currentIndex > 0 ? `${currentIndex} / ${quizList.length}` : ''} · {pick(currentChapter?.title, lang)}
            </span>
            <span className={masteredCurrent ? 'mastered-chip' : 'weak-chip'}>
              {masteredCurrent ? (isZh ? '已掌握' : 'Mastered') : isZh ? '待复习' : 'Review'}
            </span>
          </div>

          <article className={`flashcard paper-card ${quizRevealed ? 'revealed' : ''}`} key={currentCard.id}>
            <div className="flashcard-kicker">
              <span className="chapter-badge">
                Ch.{currentChapter?.number} · {pick(currentChapter?.short, lang)}
              </span>
              <div className="flashcard-controls">
                <span className="flashcard-hint">
                  {isZh ? '主动回忆：先默写，再翻面' : 'Active recall: write first, then reveal'}
                </span>
                <LangToggle lang={lang} onToggle={() => toggleLang(cardKey)} small />
              </div>
            </div>
            <h2 className="flashcard-prompt">
              <MixText text={pick(currentCard.prompt, lang)} />
            </h2>

            {!quizRevealed ? (
              <div className="reveal-zone">
                <button type="button" className="btn primary big-btn" onClick={() => setQuizRevealed(true)}>
                  {isZh ? '显示答案' : 'Show Answer'} <Icon name="arrowRight" size={18} />
                </button>
                <p>{isZh ? '提示：先说公式/条件，再想结论与例子。' : 'Tip: state the formula/condition first, then conclusion and example.'}</p>
              </div>
            ) : (
              <div className="answer-panel">
                <div className="answer-label">
                  <Icon name="spark" size={15} /> {isZh ? '参考答案' : 'Reference Answer'}
                </div>
                <p className="answer-text">
                  <MixText text={pick(currentCard.answer, lang)} />
                </p>
                <div className="quiz-actions">
                  <button type="button" className="btn ghost" onClick={() => markQuiz(false)}>
                    {isZh ? '还没记住' : 'Not Yet'}
                  </button>
                  <button type="button" className="btn primary" onClick={() => markQuiz(true)}>
                    <Icon name="check" size={17} /> {isZh ? '已掌握' : 'Mastered'}
                  </button>
                </div>
              </div>
            )}
          </article>

          <div className="quiz-tip">
            <Icon name="flame" size={15} /> 想不起来就点“还没记住”，它会留在下一轮；不要假装会。
          </div>
        </div>
      ) : (
        <div className="quiz-empty paper-card">
          <div className="empty-badge">
            <Icon name="check" size={26} />
          </div>
          <h2>{quizOnlyWeak ? '这一组未掌握卡片已清空' : '当前筛选没有卡片'}</h2>
          <p>切换章节或关闭“只测未掌握”，继续过一遍全部卡片。</p>
          <button type="button" className="btn primary" onClick={resetFilters}>
            查看全部卡片
          </button>
        </div>
      )}
    </div>
  );
}

function SettingsModal({
  state,
  overallPct,
  doneKps,
  totalKps,
  doneTasks,
  totalTasks,
  doneQuiz,
  totalQuiz,
  onClose,
  onTheme,
  onFontScale,
  onExport,
  confirmReset,
  onResetClick
}) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="设置" onClick={onClose}>
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="kicker">PREFERENCES</div>
            <h2>显示与数据</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭设置">
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="setting-row">
          <div>
            <h3>主题</h3>
            <p>浅色为纸面手账风，深色适合夜间长时间复习。</p>
          </div>
          <div className="segmented">
            <button
              type="button"
              className={state.theme === 'light' ? 'active' : ''}
              onClick={() => onTheme('light')}
            >
              <Icon name="sun" size={15} /> 浅色
            </button>
            <button
              type="button"
              className={state.theme === 'dark' ? 'active' : ''}
              onClick={() => onTheme('dark')}
            >
              <Icon name="moon" size={15} /> 深色
            </button>
          </div>
        </div>

        <div className="setting-row">
          <div>
            <h3>字体大小</h3>
            <p>当前 {Math.round(state.fontScale * 100)}%；也可点顶栏 Aa 快速切换。</p>
          </div>
          <div className="range-wrap">
            <span className="range-end">A-</span>
            <input
              type="range"
              min="0.9"
              max="1.2"
              step="0.05"
              value={state.fontScale}
              onChange={(event) => onFontScale(Number(event.target.value))}
              aria-label="字体大小"
            />
            <span className="range-end">A+</span>
          </div>
        </div>

        <div className="setting-row">
          <div>
            <h3>卡片语言</h3>
            <p>课程内容默认 English；每张知识卡片右上角可独立切换 EN / 中，用于对照参考。</p>
          </div>
          <span className="chip">EN / 中 独立切换</span>
        </div>

        <div className="setting-stats">
          <div>
            <span>总体进度</span>
            <strong>{overallPct}%</strong>
          </div>
          <div>
            <span>知识点</span>
            <strong>
              {doneKps}/{totalKps}
            </strong>
          </div>
          <div>
            <span>计划任务</span>
            <strong>
              {doneTasks}/{totalTasks}
            </strong>
          </div>
          <div>
            <span>自测掌握</span>
            <strong>
              {doneQuiz}/{totalQuiz}
            </strong>
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onExport}>
            <Icon name="download" size={16} /> 导出进度
          </button>
          <button type="button" className={`btn ${confirmReset ? 'danger' : 'ghost'}`} onClick={onResetClick}>
            {confirmReset ? '再次点击确认重置' : '重置全部进度'}
          </button>
        </div>
        <p className="modal-footnote">所有进度与语言偏好仅保存在本机浏览器 localStorage，不上传任何数据。</p>
      </div>
    </div>
  );
}

export default App;
