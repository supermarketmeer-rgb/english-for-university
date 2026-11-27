import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, CalendarClock, Layers, Search } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';
import { SpacedRepetitionEngine } from '../services/SpacedRepetitionEngine';
import { SRSDifficulty, VocabCategory } from '../types/academy';

export const VocabularyBuilderPage: React.FC = () => {
  const {
    language,
    vocabRecords,
    toggleVocabNotebook,
    rateVocabDifficulty,
    recordLessonProgress,
  } = useAcademy();

  const allVocab = CourseContentService.getModuleBVocabulary();
  const categories = CourseContentService.getVocabCategories();

  const [tab, setTab] = useState<'browse' | 'srs' | 'notebook'>('browse');
  const [selectedCategory, setSelectedCategory] = useState<'all' | VocabCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSrsAnswer, setShowSrsAnswer] = useState(false);

  const recordMap = useMemo(
    () => new Map(vocabRecords.map((r) => [r.termId, r])),
    [vocabRecords]
  );

  const vocabById = useMemo(
    () => new Map(allVocab.map((t) => [t.id, t])),
    [allVocab]
  );

  const dailyQueue = useMemo(() => {
    return SpacedRepetitionEngine.buildDailyQueue(
      allVocab.map((v) => v.id),
      vocabRecords
    );
  }, [allVocab, vocabRecords]);

  const activeSrsTerm = useMemo(() => {
    const nextId = dailyQueue.dueTermIds[0];
    return nextId ? vocabById.get(nextId) ?? null : null;
  }, [dailyQueue.dueTermIds, vocabById]);

  const activeRecord = activeSrsTerm
    ? recordMap.get(activeSrsTerm.id) ?? null
    : null;
  const intervalPreview = SpacedRepetitionEngine.previewIntervals(activeRecord);

  const filteredTerms = useMemo(() => {
    return allVocab.filter((item) => {
      if (tab === 'notebook' && !recordMap.get(item.id)?.inNotebook) {
        return false;
      }
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.word.toLowerCase().includes(q) ||
          item.arabicMeaning.includes(searchQuery.trim()) ||
          item.englishDefinition.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allVocab, tab, selectedCategory, searchQuery, recordMap]);

  const handleSrsDifficulty = async (difficulty: SRSDifficulty) => {
    if (!activeSrsTerm) return;
    await rateVocabDifficulty(activeSrsTerm.id, difficulty);
    await recordLessonProgress({
      lessonId: activeSrsTerm.id,
      moduleId: 'B',
      completed: difficulty !== 'hard',
      score: difficulty === 'easy' ? 3 : difficulty === 'medium' ? 2 : 1,
      maxScore: 3,
      timeSpentMinutes: 2,
    });
    setShowSrsAnswer(false);
  };

  const formatScheduleDays = (days: number) => {
    if (language === 'ar') {
      return days === 1 ? 'غداً (1 يوم)' : `بعد ${days} أيام`;
    }
    return days === 1 ? 'Tomorrow (1d)' : `In ${days}d`;
  };

  const difficultyLabel = (d?: SRSDifficulty) => {
    if (d === 'hard') return language === 'ar' ? 'صعبة' : 'Hard';
    if (d === 'medium') return language === 'ar' ? 'متوسطة' : 'Medium';
    if (d === 'easy') return language === 'ar' ? 'سهلة' : 'Easy';
    return '—';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Module B · 14 {language === 'ar' ? 'مجالاً جامعياً' : 'Academic Domains'} · SRS
          </div>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar'
              ? 'بناء المفردات الأكاديمية والتكرار المتباعد'
              : 'Academic Vocabulary Builder & Spaced Repetition'}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 self-start">
          <button
            type="button"
            onClick={() => setTab('browse')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'browse'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'ar' ? `المعجم (${allVocab.length})` : `Dictionary (${allVocab.length})`}
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('srs');
              setShowSrsAnswer(false);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'srs'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'ar'
              ? `قائمة المراجعة اليومية (${dailyQueue.stats.dueCount})`
              : `Daily Queue (${dailyQueue.stats.dueCount})`}
          </button>
          <button
            type="button"
            onClick={() => setTab('notebook')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'notebook'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'ar'
              ? `دفتري (${vocabRecords.filter((v) => v.inNotebook).length})`
              : `Notebook (${vocabRecords.filter((v) => v.inNotebook).length})`}
          </button>
        </div>
      </div>

      {/* Daily SRS Review Queue Mode */}
      {tab === 'srs' && (
        <div className="space-y-6">
          {/* Queue Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'مستحق اليوم' : 'Due Today'}
              </div>
              <div className="mt-1 font-mono-data text-xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                {dailyQueue.stats.dueCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'مراجعات اليوم' : 'Reviewed Today'}
              </div>
              <div className="mt-1 font-mono-data text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {dailyQueue.stats.reviewedTodayCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'كلمات متقنة' : 'Mastered'}
              </div>
              <div className="mt-1 font-mono-data text-xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {dailyQueue.stats.masteredCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'تحتاج تركيز (صعبة)' : 'Marked Hard'}
              </div>
              <div className="mt-1 font-mono-data text-xl font-bold text-rose-700 dark:text-rose-400 tabular-nums">
                {dailyQueue.stats.hardCount}
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 space-y-6">
            {!activeSrsTerm ? (
              <div className="text-center py-8 space-y-2">
                <Layers className="w-8 h-8 text-emerald-600 mx-auto" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar'
                    ? 'أكملت جميع مراجعات اليوم!'
                    : 'All due flashcards reviewed for today!'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'ar'
                    ? 'ستعود الكلمات تلقائياً إلى قائمة المراجعة اليومية حسب صعوبتها المحددة.'
                    : 'Words will reappear automatically in your daily queue based on your difficulty ratings.'}
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-data">
                    {activeSrsTerm.cefrLevel} · {activeSrsTerm.partOfSpeech}
                  </span>
                  <span className="tabular-nums">
                    {language === 'ar'
                      ? `المتبقي في قائمة اليوم: ${dailyQueue.stats.dueCount}`
                      : `Remaining today: ${dailyQueue.stats.dueCount}`}
                  </span>
                </div>

                <div className="text-center py-4 space-y-3">
                  <div
                    dir="ltr"
                    className="font-latin text-3xl font-bold text-slate-900 dark:text-slate-100"
                  >
                    {activeSrsTerm.word}
                  </div>
                  <div className="font-mono-data text-sm text-slate-500 dark:text-slate-400">
                    {activeSrsTerm.phonetic}
                  </div>
                  <div className="pt-1">
                    <SpeechPlayer text={activeSrsTerm.word} language={language} compact />
                  </div>
                </div>

                {!showSrsAnswer ? (
                  <button
                    type="button"
                    onClick={() => setShowSrsAnswer(true)}
                    className="w-full rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
                  >
                    {language === 'ar' ? 'إظهار المعنى والمثال' : 'Reveal Meaning & Example'}
                  </button>
                ) : (
                  <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-center text-lg font-bold text-blue-700 dark:text-blue-400">
                      {activeSrsTerm.arabicMeaning}
                    </div>
                    <p
                      dir="ltr"
                      className="font-latin text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      {activeSrsTerm.englishDefinition}
                    </p>
                    <div
                      dir="ltr"
                      className="font-latin text-left rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3.5 text-sm text-slate-800 dark:text-slate-200"
                    >
                      {activeSrsTerm.academicExample}
                    </div>

                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 text-center">
                      {language === 'ar'
                        ? 'قيّم مستوى صعوبة الكلمة لجدولة ظهورها القادم:'
                        : 'Rate word difficulty to schedule its next review:'}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleSrsDifficulty('hard')}
                        className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3 py-2.5 text-xs font-semibold text-rose-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-950/70 transition-colors min-h-[48px] flex flex-col items-center justify-center gap-0.5"
                      >
                        <span>{language === 'ar' ? 'صعبة (Hard)' : 'Hard'}</span>
                        <span className="text-[11px] font-normal opacity-80">
                          {formatScheduleDays(intervalPreview.hardDays)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSrsDifficulty('medium')}
                        className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-2.5 text-xs font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-950/70 transition-colors min-h-[48px] flex flex-col items-center justify-center gap-0.5"
                      >
                        <span>{language === 'ar' ? 'متوسطة (Medium)' : 'Medium'}</span>
                        <span className="text-[11px] font-normal opacity-80">
                          {formatScheduleDays(intervalPreview.mediumDays)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSrsDifficulty('easy')}
                        className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition-colors min-h-[48px] flex flex-col items-center justify-center gap-0.5"
                      >
                        <span>{language === 'ar' ? 'سهلة (Easy)' : 'Easy'}</span>
                        <span className="text-[11px] font-normal opacity-80">
                          {formatScheduleDays(intervalPreview.easyDays)}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Scheduled Reappearance Queue */}
          {dailyQueue.upcomingRecords.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <CalendarClock className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                <span>
                  {language === 'ar'
                    ? 'جدول إعادة ظهور الكلمات المراجعة'
                    : 'Scheduled Vocabulary Reappearance Queue'}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <th className="py-2 text-start font-semibold">
                        {language === 'ar' ? 'الكلمة' : 'Term'}
                      </th>
                      <th className="py-2 text-start font-semibold">
                        {language === 'ar' ? 'التقييم الأخير' : 'Rating'}
                      </th>
                      <th className="py-2 text-end font-semibold">
                        {language === 'ar' ? 'الفاصل الزمني' : 'Interval'}
                      </th>
                      <th className="py-2 text-end font-semibold">
                        {language === 'ar' ? 'موعد المراجعة القادم' : 'Next Review'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {dailyQueue.upcomingRecords.slice(0, 8).map((rec) => {
                      const term = vocabById.get(rec.termId);
                      if (!term) return null;
                      return (
                        <tr key={rec.termId}>
                          <td className="py-2.5 font-latin font-semibold text-slate-900 dark:text-slate-100">
                            {term.word}{' '}
                            <span className="font-normal text-slate-500 ms-1">
                              ({term.arabicMeaning})
                            </span>
                          </td>
                          <td className="py-2.5 text-slate-700 dark:text-slate-300">
                            {difficultyLabel(rec.lastDifficulty)}
                          </td>
                          <td className="py-2.5 text-end font-mono-data tabular-nums">
                            {rec.intervalDays}d
                          </td>
                          <td className="py-2.5 text-end font-mono-data text-slate-500 tabular-nums">
                            {new Date(rec.nextReviewAt).toLocaleDateString(
                              language === 'ar' ? 'ar-EG' : 'en-US'
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dictionary & Notebook Browse Mode */}
      {tab !== 'srs' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute top-3.5 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'ابحث عن كلمة إنجليزية أو معنى عربي...'
                    : 'Search English term or Arabic meaning...'
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 ps-10 pe-3.5 py-2.5 text-sm min-h-[44px]"
              />
            </div>

            <div className="md:col-span-7">
              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value as 'all' | VocabCategory)
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm min-h-[44px]"
              >
                <option value="all">
                  {language === 'ar'
                    ? 'جميع المجالات الأكاديمية (14 مجالاً)'
                    : 'All 14 Academic Categories'}
                </option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {language === 'ar' ? `${cat.labelAr} (${cat.labelEn})` : cat.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredTerms.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {tab === 'notebook'
                ? language === 'ar'
                  ? 'دفترك الشخصي فارغ حالياً. احفظ الكلمات الصعبة من المعجم بالضغط على أيقونة الحفظ.'
                  : 'Your vocabulary notebook is empty. Bookmark difficult terms from the dictionary.'
                : language === 'ar'
                  ? 'لا توجد مفردات مطابقة للبحث الحالي.'
                  : 'No vocabulary items match your filter.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTerms.map((term) => {
                const rec = recordMap.get(term.id);
                const saved = rec?.inNotebook ?? false;
                const catMeta = categories.find((c) => c.id === term.category);

                return (
                  <article
                    key={term.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {language === 'ar' ? catMeta?.labelAr : catMeta?.labelEn} ·{' '}
                          <span className="font-mono-data">{term.cefrLevel}</span> ·{' '}
                          <span className="font-latin">{term.partOfSpeech}</span>
                          {rec?.lastDifficulty && (
                            <>
                              {' '}
                              ·{' '}
                              <span className="font-semibold text-blue-700 dark:text-blue-400">
                                {language === 'ar'
                                  ? `التصنيف: ${difficultyLabel(rec.lastDifficulty)}`
                                  : `Rated: ${difficultyLabel(rec.lastDifficulty)}`}
                              </span>
                            </>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-baseline gap-3">
                          <h2
                            dir="ltr"
                            className="font-latin text-xl font-bold text-slate-900 dark:text-slate-100"
                          >
                            {term.word}
                          </h2>
                          <span className="font-mono-data text-xs text-slate-500 dark:text-slate-400">
                            {term.phonetic}
                          </span>
                          <span className="text-base font-bold text-blue-700 dark:text-blue-400">
                            {term.arabicMeaning}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <SpeechPlayer text={term.word} language={language} compact />
                        <button
                          type="button"
                          onClick={() => toggleVocabNotebook(term.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors min-h-[36px] ${
                            saved
                              ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                              : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {saved ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {saved
                              ? language === 'ar'
                                ? 'محفوظ في الدفتر'
                                : 'Saved'
                              : language === 'ar'
                                ? 'حفظ للدراسة'
                                : 'Save to Notebook'}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <p
                          dir="ltr"
                          className="font-latin text-left text-slate-700 dark:text-slate-300"
                        >
                          <strong className="text-slate-900 dark:text-slate-100">
                            Definition:{' '}
                          </strong>
                          {term.englishDefinition}
                        </p>
                        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 flex items-start justify-between gap-2">
                          <p
                            dir="ltr"
                            className="font-latin text-left text-xs text-slate-800 dark:text-slate-200 leading-relaxed"
                          >
                            {term.academicExample}
                          </p>
                          <SpeechPlayer
                            text={term.academicExample}
                            language={language}
                            compact
                          />
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {language === 'ar' ? 'المتلازمات الشائعة: ' : 'Collocations: '}
                          </span>
                          <span
                            dir="ltr"
                            className="font-latin text-slate-600 dark:text-slate-400"
                          >
                            {term.collocations.join(' · ')}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {language === 'ar' ? 'مصطلحات مرتبطة: ' : 'Related Terms: '}
                          </span>
                          <span
                            dir="ltr"
                            className="font-latin text-slate-600 dark:text-slate-400"
                          >
                            {term.relatedTerms.join(' · ')}
                          </span>
                        </div>

                        {/* Quick inline SRS Difficulty Tagging */}
                        <div className="pt-2 flex flex-wrap items-center gap-1.5">
                          <span className="text-slate-500 dark:text-slate-400">
                            {language === 'ar' ? 'تصنيف للمراجعة:' : 'Schedule SRS:'}
                          </span>
                          {(['hard', 'medium', 'easy'] as SRSDifficulty[]).map((lvl) => {
                            const activeLvl = rec?.lastDifficulty === lvl;
                            return (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => rateVocabDifficulty(term.id, lvl)}
                                className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors ${
                                  activeLvl
                                    ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 font-semibold'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-500'
                                }`}
                              >
                                {difficultyLabel(lvl)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <details className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <summary className="cursor-pointer text-xs font-semibold text-blue-700 dark:text-blue-400">
                        {language === 'ar'
                          ? 'سؤال تطبيقي سريع على المفردة'
                          : 'Quick Practice Question'}
                      </summary>
                      <div className="mt-3">
                        <ExerciseRunner
                          items={[term.practiceQuestion]}
                          language={language}
                          titleAr="اختبر فهمك للمصطلح"
                          titleEn="Term Check"
                          onComplete={(s, m) =>
                            recordLessonProgress({
                              lessonId: term.id,
                              moduleId: 'B',
                              completed: s === m,
                              score: s,
                              maxScore: m,
                              timeSpentMinutes: 2,
                            })
                          }
                        />
                      </div>
                    </details>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
