import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Check,
  Copy,
  FileCheck2,
  Mic,
  Pause,
  Play,
  Quote,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Timer,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  ACADEMIC_PHRASEBANK,
  AcademicToolkitService,
  CitationStyle,
  PhrasebankEntry,
  SavedCitationItem,
  SourceKind,
} from '../services/AcademicToolkitService';
import { SpeechService } from '../services/SpeechService';

type ToolTabId =
  | 'style-analyzer'
  | 'phrasebank'
  | 'citation-builder'
  | 'morphology'
  | 'study-studio';

const SAMPLE_DRAFT =
  "I think a lot of university students don't find out how to write formal reports early enough. In my opinion, it's very important to look into academic sources because kids and beginners get confused by difficult stuff in textbooks.";

const SAMPLE_READ_TEXT =
  'Although preliminary data indicate a positive correlation between spaced repetition and academic retention, further longitudinal research is warranted.';

export const AcademicToolsPage: React.FC = () => {
  const { language } = useAcademy();
  const isAr = language === 'ar';

  const [activeTab, setActiveTab] = useState<ToolTabId>('style-analyzer');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 1. Style Analyzer State
  const [draftText, setDraftText] = useState<string>(SAMPLE_DRAFT);
  const styleResult = useMemo(
    () => AcademicToolkitService.analyzeAcademicStyle(draftText),
    [draftText]
  );

  // 2. Phrasebank State
  const [phraseStage, setPhraseStage] = useState<
    'all' | PhrasebankEntry['stage']
  >('all');
  const [phraseQuery, setPhraseQuery] = useState('');

  const filteredPhrases = useMemo(() => {
    const q = phraseQuery.trim().toLowerCase();
    return ACADEMIC_PHRASEBANK.filter((entry) => {
      if (phraseStage !== 'all' && entry.stage !== phraseStage) return false;
      if (!q) return true;
      return (
        entry.phraseEn.toLowerCase().includes(q) ||
        entry.functionAr.toLowerCase().includes(q) ||
        entry.functionEn.toLowerCase().includes(q) ||
        entry.arabicExplanation.toLowerCase().includes(q)
      );
    });
  }, [phraseStage, phraseQuery]);

  // 3. Citation Builder State
  const [citationStyle, setCitationStyle] = useState<CitationStyle>('APA7');
  const [sourceKind, setSourceKind] = useState<SourceKind>('journal');
  const [authorLast, setAuthorLast] = useState('Al-Mansoor');
  const [authorFirst, setAuthorFirst] = useState('Sami');
  const [citYear, setCitYear] = useState('2025');
  const [citTitle, setCitTitle] = useState(
    'Spaced repetition and academic vocabulary acquisition in undergraduate cohorts'
  );
  const [containerTitle, setContainerTitle] = useState(
    'Journal of English for Academic Purposes'
  );
  const [volume, setVolume] = useState('18');
  const [issue, setIssue] = useState('2');
  const [pages, setPages] = useState('44-59');
  const [doiOrUrl, setDoiOrUrl] = useState('https://doi.org/10.1016/j.jeap.2025.02.004');
  const [savedCitations, setSavedCitations] = useState<SavedCitationItem[]>(() =>
    AcademicToolkitService.loadSavedCitations()
  );

  const generatedCitation = useMemo(
    () =>
      AcademicToolkitService.formatCitation({
        style: citationStyle,
        sourceKind,
        authorLast,
        authorFirst,
        year: citYear,
        title: citTitle,
        containerTitle,
        volume,
        issue,
        pages,
        doiOrUrl,
      }),
    [
      citationStyle,
      sourceKind,
      authorLast,
      authorFirst,
      citYear,
      citTitle,
      containerTitle,
      volume,
      issue,
      pages,
      doiOrUrl,
    ]
  );

  // 4. Morphology Analyzer State
  const [wordInput, setWordInput] = useState('interdisciplinary');
  const morphologyResult = useMemo(
    () => AcademicToolkitService.analyzeWordMorphology(wordInput),
    [wordInput]
  );
  const affixRef = useMemo(() => AcademicToolkitService.getAffixReference(), []);

  // 5. Study Timer & Pronunciation Lab State
  const [timerPresetMinutes, setTimerPresetMinutes] = useState<25 | 50 | 5>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(() =>
    AcademicToolkitService.getCompletedPomodoroSessions()
  );

  const [readAloudText, setReadAloudText] = useState(SAMPLE_READ_TEXT);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [micTranscript, setMicTranscript] = useState('');
  const [micError, setMicError] = useState('');
  const [listeningMic, setListeningMic] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (timerPresetMinutes >= 25) {
            setCompletedSessions(AcademicToolkitService.incrementPomodoroSessions());
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerPresetMinutes]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSpeak = (text: string, rate = 1.0) => {
    setIsSpeaking(true);
    const ok = SpeechService.speak(text, {
      rate,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const handleStopSpeech = () => {
    SpeechService.stop();
    setIsSpeaking(false);
  };

  const handlePracticeMic = () => {
    setMicError('');
    setMicTranscript('');
    setListeningMic(true);
    const handle = SpeechService.startRecognition(
      (transcript) => {
        setMicTranscript(transcript);
        setListeningMic(false);
      },
      (err) => {
        setMicError(err);
        setListeningMic(false);
      }
    );
    if (!handle) {
      setListeningMic(false);
    }
  };

  const micMatchStats = useMemo(() => {
    if (!micTranscript.trim()) return null;
    const targetTokens = readAloudText
      .toLowerCase()
      .replace(/[^a-z\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
    const spokenTokens = new Set(
      micTranscript
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .split(/\s+/)
        .filter(Boolean)
    );
    if (targetTokens.length === 0) return null;
    const matched = targetTokens.filter((t) => spokenTokens.has(t)).length;
    return Math.round((matched / targetTokens.length) * 100);
  }, [micTranscript, readAloudText]);

  const selectPreset = (mins: 25 | 50 | 5) => {
    setTimerRunning(false);
    setTimerPresetMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const formatClock = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const tabs: Array<{
    id: ToolTabId;
    labelAr: string;
    labelEn: string;
    icon: React.FC<{ className?: string }>;
  }> = [
    {
      id: 'style-analyzer',
      labelAr: 'محلل الأسلوب الأكاديمي',
      labelEn: 'Register Analyzer',
      icon: FileCheck2,
    },
    {
      id: 'phrasebank',
      labelAr: 'بنك العبارات البحثية',
      labelEn: 'Phrasebank',
      icon: BookMarked,
    },
    {
      id: 'citation-builder',
      labelAr: 'مولّد التوثيق (APA/MLA/IEEE)',
      labelEn: 'Citation Builder',
      icon: Quote,
    },
    {
      id: 'morphology',
      labelAr: 'مفكّك الكلمات واللواحق',
      labelEn: 'Word Morphology',
      icon: Sparkles,
    },
    {
      id: 'study-studio',
      labelAr: 'مؤقت الدراسة ومختبر النطق',
      labelEn: 'Timer & Speech Lab',
      icon: Timer,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          {isAr
            ? 'أدوات مساعدة مجانية · تعمل دون إنترنت'
            : 'Offline-Ready Academic Study Toolkit'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 text-balance">
          {isAr
            ? 'مختبر الأدوات المساعدة لتعلّم الإنجليزية الأكاديمية'
            : 'Academic English Helper Tools'}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'حزمة أدوات عملية مدمجة داخل المتصفح لدعم طلاب البكالوريوس في تحسين رسمية الكتابة، انتقاء العبارات البحثية، توثيق المراجع، تحليل البنية الصرفية للمصطلحات، وتنظيم جلسات الدراسة والنطق.'
            : 'Built-in client-side academic utilities supporting formal register polishing, scholarly phrase selection, APA/MLA/IEEE referencing, word morphology decoding, and focused pronunciation practice.'}
        </p>
      </div>

      {/* Segmented Tool Switcher */}
      <div
        role="tablist"
        aria-label={isAr ? 'أدوات التعلم المساعدة' : 'Academic Tools'}
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                active
                  ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Academic Register & Style Analyzer */}
      {activeTab === 'style-analyzer' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {isAr
                    ? 'محرر وفاحص الأسلوب الأكاديمي'
                    : 'Academic Prose Inspector'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr
                    ? 'الصق فقرتك الإنجليزية لرصد العبارات الدارجة واستبدالها فوراً بصيغ أكاديمية.'
                    : 'Paste an English draft to detect informal phrasing and apply academic upgrades.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDraftText(SAMPLE_DRAFT)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  {isAr ? 'تحميل نص تجريبي' : 'Load Sample'}
                </button>
                <button
                  type="button"
                  onClick={() => setDraftText('')}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  {isAr ? 'مسح' : 'Clear'}
                </button>
              </div>
            </div>

            <textarea
              dir="ltr"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              rows={9}
              placeholder="Write or paste your academic paragraph here..."
              className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {isAr
                  ? `الكلمات: ${styleResult.wordCount} · الجمل: ${styleResult.sentenceCount} · التنوع المعجمي: ${styleResult.lexicalDiversityPercent}%`
                  : `Words: ${styleResult.wordCount} · Sentences: ${styleResult.sentenceCount} · Lexical Diversity: ${styleResult.lexicalDiversityPercent}%`}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSpeak(draftText, 0.95)}
                  disabled={!draftText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'استماع للنص' : 'Read Aloud'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy('draft-copy', draftText)}
                  disabled={!draftText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  {copiedId === 'draft-copy' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedId === 'draft-copy'
                      ? isAr
                        ? 'تم النسخ'
                        : 'Copied'
                      : isAr
                        ? 'نسخ النص'
                        : 'Copy Draft'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? 'مؤشر الرسمية الأكاديمية' : 'Academic Register Index'}
                </div>
                <div className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? styleResult.summaryAr : styleResult.summaryEn}
                </div>
              </div>
              <div className="font-mono-data text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums shrink-0">
                {styleResult.academicScore}%
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'الروابط' : 'Connectors'}
                </div>
                <div className="mt-1 font-mono-data text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {styleResult.connectorsFound.length}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'التحفظ العلمي' : 'Hedging'}
                </div>
                <div className="mt-1 font-mono-data text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {styleResult.hedgingFound.length}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'كلمات AWL' : 'AWL Terms'}
                </div>
                <div className="mt-1 font-mono-data text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {styleResult.awlFound.length}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {isAr
                    ? `ترقيات مقترحة (${styleResult.suggestions.length})`
                    : `Suggested Upgrades (${styleResult.suggestions.length})`}
                </h3>
                {styleResult.suggestions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      let updated = draftText;
                      for (const s of styleResult.suggestions) {
                        updated = AcademicToolkitService.applySuggestionToText(
                          updated,
                          s.id
                        );
                      }
                      setDraftText(updated);
                    }}
                    className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    {isAr ? 'تطبيق الكل' : 'Apply All'}
                  </button>
                )}
              </div>

              {styleResult.suggestions.length === 0 ? (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr
                    ? 'لم تُرصد تعبيرات عامية أو اختصارات غير رسمية في النص الحالي.'
                    : 'No colloquial expressions or informal contractions detected in this text.'}
                </div>
              ) : (
                <div className="space-y-2.5 max-h-80 overflow-y-auto pe-1">
                  {styleResult.suggestions.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div dir="ltr" className="font-latin text-xs flex items-center gap-2 flex-wrap">
                          <span className="line-through text-rose-700 dark:text-rose-400 font-medium">
                            {item.matchedText}
                          </span>
                          <span className="text-slate-400" aria-hidden="true">
                            →
                          </span>
                          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                            {item.formalReplacement}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setDraftText((prev) =>
                              AcademicToolkitService.applySuggestionToText(
                                prev,
                                item.id
                              )
                            )
                          }
                          className="rounded-md bg-blue-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                        >
                          {isAr ? 'استبدال' : 'Apply'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {isAr ? item.reasonAr : item.reasonEn}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Academic Phrasebank Explorer */}
      {activeTab === 'phrasebank' && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isAr
                  ? 'بنك العبارات الأكاديمية والتراكيب البحثية'
                  : 'Academic Writing Phrasebank'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr
                  ? 'تراكيب جاهزة مصنّفة حسب أقسام الورقة البحثية ومشروع التخرج مع النطق والنسخ.'
                  : 'Ready-to-adapt scholarly templates organized by research paper section.'}
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                type="text"
                value={phraseQuery}
                onChange={(e) => setPhraseQuery(e.target.value)}
                placeholder={
                  isAr ? 'ابحث بالعربية أو الإنجليزية...' : 'Search phrases...'
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 ps-9 pe-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/70 rounded-lg">
            {(
              [
                { id: 'all', ar: 'الكل', en: 'All' },
                { id: 'introduction', ar: 'المقدمة والفجوة', en: 'Introduction' },
                { id: 'literature', ar: 'الدراسات السابقة', en: 'Literature' },
                { id: 'methodology', ar: 'المنهجية', en: 'Methodology' },
                { id: 'results', ar: 'النتائج', en: 'Results' },
                { id: 'discussion', ar: 'المناقشة والتحفظ', en: 'Discussion' },
                { id: 'conclusion', ar: 'الخاتمة', en: 'Conclusion' },
              ] as const
            ).map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => setPhraseStage(stage.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  phraseStage === stage.id
                    ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isAr ? stage.ar : stage.en}
              </button>
            ))}
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredPhrases.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'لا توجد عبارات مطابقة لبحثك.'
                  : 'No phrases match your current search.'}
              </div>
            ) : (
              filteredPhrases.map((entry) => (
                <div
                  key={entry.id}
                  className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span>{isAr ? entry.stageAr : entry.stageEn}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {isAr ? entry.functionAr : entry.functionEn}
                      </span>
                    </div>
                    <p
                      dir="ltr"
                      className="font-latin text-left text-sm md:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed"
                    >
                      {entry.phraseEn}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {entry.arabicExplanation}
                    </p>
                    {entry.cautionAr && (
                      <p className="text-xs text-amber-700 dark:text-amber-400">
                        {entry.cautionAr}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(entry.phraseEn, 0.95)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'نطق' : 'Listen'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(entry.id, entry.phraseEn)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      {copiedId === entry.id ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedId === entry.id
                          ? isAr
                            ? 'نُسخت'
                            : 'Copied'
                          : isAr
                            ? 'نسخ'
                            : 'Copy'}
                      </span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* TAB 3: Citation Builder (APA7 / MLA9 / IEEE) */}
      {activeTab === 'citation-builder' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {isAr
                    ? 'منشئ التوثيق العلمي الفوري'
                    : 'Academic Citation Generator'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr
                    ? 'كوّن الاقتباس داخل النص وقائمة المراجع بأنظمة APA 7 و MLA 9 و IEEE.'
                    : 'Generate in-text and bibliography entries in APA 7, MLA 9, and IEEE.'}
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                {(['APA7', 'MLA9', 'IEEE'] as CitationStyle[]).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setCitationStyle(style)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      citationStyle === style
                        ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'نوع المرجع' : 'Source Type'}
                </span>
                <select
                  value={sourceKind}
                  onChange={(e) => setSourceKind(e.target.value as SourceKind)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                >
                  <option value="journal">
                    {isAr ? 'مقال في مجلة علمية' : 'Journal Article'}
                  </option>
                  <option value="book">
                    {isAr ? 'كتاب أكاديمي' : 'Academic Book'}
                  </option>
                  <option value="conference">
                    {isAr ? 'ورقة مؤتمر' : 'Conference Paper'}
                  </option>
                  <option value="website">
                    {isAr ? 'تقرير أو موقع رسمي' : 'Institutional Website'}
                  </option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'سنة النشر' : 'Publication Year'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={citYear}
                  onChange={(e) => setCitYear(e.target.value)}
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'اسم العائلة للمؤلف' : 'Author Last Name'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={authorLast}
                  onChange={(e) => setAuthorLast(e.target.value)}
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'الاسم الأول للمؤلف' : 'Author First Name'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={authorFirst}
                  onChange={(e) => setAuthorFirst(e.target.value)}
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'عنوان البحث أو الكتاب' : 'Article / Book Title'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={citTitle}
                  onChange={(e) => setCitTitle(e.target.value)}
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr
                    ? 'اسم المجلة العلمية أو دار النشر'
                    : 'Journal Name or Publisher'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={containerTitle}
                  onChange={(e) => setContainerTitle(e.target.value)}
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'المجلد / العدد' : 'Volume / Issue'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    dir="ltr"
                    type="text"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder="Vol."
                    className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                  />
                  <input
                    dir="ltr"
                    type="text"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    placeholder="Issue"
                    className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                  />
                </div>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'الصفحات' : 'Pages'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={pages}
                  onChange={(e) => setPages(e.target.value)}
                  placeholder="44-59"
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {isAr ? 'معرّف DOI أو الرابط' : 'DOI or URL (Optional)'}
                </span>
                <input
                  dir="ltr"
                  type="text"
                  value={doiOrUrl}
                  onChange={(e) => setDoiOrUrl(e.target.value)}
                  className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 min-h-[40px]"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'الاقتباس داخل المتن' : 'In-Text Citation'}
              </div>
              <div className="mt-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 flex items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className="font-latin text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  {generatedCitation.inText}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('cit-intext', generatedCitation.inText)}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                >
                  {copiedId === 'cit-intext'
                    ? isAr
                      ? 'تم النسخ'
                      : 'Copied'
                    : isAr
                      ? 'نسخ'
                      : 'Copy'}
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'المرجع في قائمة المصادر' : 'Bibliography Entry'}
              </div>
              <p
                dir="ltr"
                className="font-latin text-left mt-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed break-words"
              >
                {generatedCitation.bibliography}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('cit-bib', generatedCitation.bibliography)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  {copiedId === 'cit-bib' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedId === 'cit-bib'
                      ? isAr
                        ? 'تم النسخ'
                        : 'Copied'
                      : isAr
                        ? 'نسخ المرجع'
                        : 'Copy Reference'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSavedCitations(
                      AcademicToolkitService.saveCitation({
                        style: citationStyle,
                        inText: generatedCitation.inText,
                        bibliography: generatedCitation.bibliography,
                      })
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  {isAr ? 'حفظ في قائمتي' : 'Save to List'}
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {isAr
                    ? `قائمة مراجعي المحفوظة (${savedCitations.length})`
                    : `Saved References (${savedCitations.length})`}
                </h3>
                {savedCitations.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'all-cits',
                        savedCitations.map((c) => c.bibliography).join('\n\n')
                      )
                    }
                    className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    {copiedId === 'all-cits'
                      ? isAr
                        ? 'تم نسخ القائمة'
                        : 'Copied All'
                      : isAr
                        ? 'نسخ القائمة كاملة'
                        : 'Copy All'}
                  </button>
                )}
              </div>

              {savedCitations.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'احفظ مراجع بحثك هنا لنسخها دفعة واحدة لاحقاً.'
                    : 'Save formatted entries here to export them together later.'}
                </p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {savedCitations.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                          {item.style} · <span dir="ltr">{item.inText}</span>
                        </div>
                        <p
                          dir="ltr"
                          className="font-latin text-left text-xs text-slate-700 dark:text-slate-300 mt-1 break-words"
                        >
                          {item.bibliography}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={isAr ? 'حذف المرجع' : 'Delete citation'}
                        onClick={() =>
                          setSavedCitations(
                            AcademicToolkitService.deleteCitation(item.id)
                          )
                        }
                        className="p-1.5 text-slate-400 hover:text-rose-600 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: Academic Word & Morphology Analyzer */}
      {activeTab === 'morphology' && (
        <section className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex-1 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {isAr
                    ? 'مفكّك البادئات والجذور واللواحق الأكاديمية'
                    : 'Academic Word Morphology Decoder'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'اكتب أي مصطلح إنجليزي طويل لتحليله إلى مكوناته الصرفية وفهم معناه وتصنيفه النحوي.'
                    : 'Enter an academic English word to inspect its prefix, Latin/Greek root, and suffix.'}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <input
                    dir="ltr"
                    type="text"
                    value={wordInput}
                    onChange={(e) => setWordInput(e.target.value)}
                    placeholder="e.g. interdisciplinary"
                    className="font-latin flex-1 min-w-[220px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 min-h-[44px]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSpeak(wordInput, 0.9)}
                    disabled={!wordInput.trim()}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-40 whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isAr ? 'نطق الكلمة' : 'Pronounce'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  'interdisciplinary',
                  'reproducibility',
                  'unsustainable',
                  'misconception',
                  'counterbalance',
                  'methodology',
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    dir="ltr"
                    onClick={() => setWordInput(sample)}
                    className={`font-latin rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                      wordInput.toLowerCase() === sample
                        ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-400'
                    }`}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {morphologyResult.normalized && (
              <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">
                      {isAr ? 'التصنيف المتوقع: ' : 'Inferred Word Class: '}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {isAr
                        ? morphologyResult.inferredPartOfSpeechAr
                        : morphologyResult.inferredPartOfSpeechEn}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {morphologyResult.parts.map((part, idx) => (
                    <div
                      key={`${part.part}-${idx}`}
                      className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 space-y-2"
                    >
                      <div className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                        {part.roleAr}
                      </div>
                      <div
                        dir="ltr"
                        className="font-mono-data text-xl font-bold text-slate-900 dark:text-slate-100"
                      >
                        {part.part}
                      </div>
                      <div className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                        {isAr ? part.meaningAr : part.meaningEn}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {isAr ? 'أمثلة: ' : 'Examples: '}
                        <span dir="ltr" className="font-latin">
                          {part.examples.join(' · ')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {morphologyResult.studyTipAr}
                </p>
              </div>
            )}
          </div>

          {/* Quick Affix Reference Table */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isAr
                ? 'مرجع سريع لأشهر البادئات واللواحق الجامعية'
                : 'High-Frequency Academic Prefixes & Suffixes'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div>
                <div className="font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  {isAr ? 'أهم البادئات (Prefixes)' : 'Core Prefixes'}
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {affixRef.prefixes.slice(0, 8).map((p) => (
                    <div
                      key={p.affix}
                      className="py-2 flex items-center justify-between gap-3"
                    >
                      <span dir="ltr" className="font-mono-data font-bold text-blue-700 dark:text-blue-400">
                        {p.affix}-
                      </span>
                      <span className="text-slate-700 dark:text-slate-300 flex-1">
                        {isAr ? p.meaningAr : p.meaningEn}
                      </span>
                      <span dir="ltr" className="font-latin text-slate-500 dark:text-slate-400">
                        {p.examples[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  {isAr ? 'أهم اللواحق (Suffixes)' : 'Core Suffixes'}
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {affixRef.suffixes.slice(0, 8).map((s) => (
                    <div
                      key={s.affix}
                      className="py-2 flex items-center justify-between gap-3"
                    >
                      <span dir="ltr" className="font-mono-data font-bold text-amber-700 dark:text-amber-400">
                        -{s.affix}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300 flex-1">
                        {isAr ? `${s.posAr} · ${s.meaningAr}` : `${s.posEn} · ${s.meaningEn}`}
                      </span>
                      <span dir="ltr" className="font-latin text-slate-500 dark:text-slate-400">
                        {s.examples[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: Pomodoro Study Timer & Pronunciation Lab */}
      {activeTab === 'study-studio' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Study Focus Timer */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isAr ? 'مؤقت التركيز الدراسي (Pomodoro)' : 'Academic Focus Timer'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr
                  ? 'نظّم جلسات القراءة والمراجعة اليومية دون تشتيت.'
                  : 'Structure reading and spaced-repetition sessions locally.'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              {(
                [
                  { mins: 25, ar: '25 د تركيز', en: '25m Focus' },
                  { mins: 50, ar: '50 د بحث عميق', en: '50m Deep Study' },
                  { mins: 5, ar: '5 د استراحة', en: '5m Break' },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.mins}
                  type="button"
                  onClick={() => selectPreset(preset.mins)}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    timerPresetMinutes === preset.mins
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {isAr ? preset.ar : preset.en}
                </button>
              ))}
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 py-8 text-center">
              <div className="font-mono-data text-5xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {formatClock(secondsLeft)}
              </div>
              <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {isAr
                  ? `الجلسات المكتملة على هذا الجهاز: ${completedSessions}`
                  : `Completed sessions on this device: ${completedSessions}`}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {timerRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{isAr ? 'بدء الجلسة' : 'Start Session'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => selectPreset(timerPresetMinutes)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>
          </div>

          {/* Read-Aloud & Pronunciation Practice Studio */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isAr
                  ? 'مختبر القراءة الصوتية والتدرب على النطق'
                  : 'Academic Read-Aloud & Pronunciation Studio'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr
                  ? 'استمع لأي فقرة بالسرعة المناسبة لمستواك ثم تدرّب على نطقها عبر الميكروفون.'
                  : 'Listen to any academic passage at adjustable speed, then shadow-read via microphone.'}
              </p>
            </div>

            <textarea
              dir="ltr"
              value={readAloudText}
              onChange={(e) => setReadAloudText(e.target.value)}
              rows={4}
              className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-3.5 text-sm text-slate-900 dark:text-slate-100 leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-600 dark:text-slate-300">
                  {isAr ? 'السرعة:' : 'Speed:'}
                </span>
                {[0.75, 0.95, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSpeechRate(r)}
                    className={`font-mono-data rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums border ${
                      speechRate === r
                        ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {isSpeaking ? (
                  <button
                    type="button"
                    onClick={handleStopSpeech}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-800 whitespace-nowrap shrink-0"
                  >
                    <Square className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إيقاف الصوت' : 'Stop Audio'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSpeak(readAloudText, speechRate)}
                    disabled={!readAloudText.trim()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تشغيل القراءة' : 'Speak Passage'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handlePracticeMic}
                  disabled={listeningMic || !SpeechService.isSpeechRecognitionSupported()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>
                    {listeningMic
                      ? isAr
                        ? 'يستمع الآن...'
                        : 'Listening...'
                      : isAr
                        ? 'اختبر نطقك'
                        : 'Test Pronunciation'}
                  </span>
                </button>
              </div>
            </div>

            {!SpeechService.isSpeechRecognitionSupported() && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'ميزة التقاط النطق بالميكروفون غير مدعومة في هذا المتصفح، بينما يعمل الاستماع الصوتي بالكامل.'
                  : 'Browser microphone recognition is unavailable here; text-to-speech playback works normally.'}
              </p>
            )}

            {micError && (
              <div className="rounded-lg bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300">
                {micError}
              </div>
            )}

            {micTranscript && (
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {isAr ? 'ما التقطه المتصفح من نطقك:' : 'Captured Speech:'}
                  </span>
                  {micMatchStats !== null && (
                    <span className="font-mono-data font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                      {isAr ? `نسبة التطابق: ${micMatchStats}%` : `Match: ${micMatchStats}%`}
                    </span>
                  )}
                </div>
                <p dir="ltr" className="font-latin text-left text-sm text-slate-800 dark:text-slate-200">
                  {micTranscript}
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
