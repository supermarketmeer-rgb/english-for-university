import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';

export const AcademicReadingPage: React.FC = () => {
  const { language, progress, recordLessonProgress } = useAcademy();
  const readings = CourseContentService.getModuleDReadings();
  const [activeId, setActiveId] = useState(readings[0]?.id ?? '');
  const [studentSummary, setStudentSummary] = useState('');
  const [showModelSummary, setShowModelSummary] = useState(false);

  const active = readings.find((r) => r.id === activeId) ?? readings[0];
  if (!active) return null;

  const isCompleted = progress.some(
    (p) => p.lessonId === active.id && p.completed
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module D · {language === 'ar' ? 'القراءة الأكاديمية النقدية' : 'Academic Reading'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة D: نصوص القراءة الأكاديمية والتحليل النقدي'
            : 'Module D: Critical Academic Reading'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {readings.map((r) => {
            const done = progress.some((p) => p.lessonId === r.id && p.completed);
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setActiveId(r.id);
                  setStudentSummary('');
                  setShowModelSummary(false);
                }}
                className={`w-full text-start rounded-xl border p-4 transition-colors ${
                  r.id === active.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {language === 'ar' ? r.categoryAr : r.category} · {r.cefrLevel}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? r.titleAr : r.titleEn}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-data">
                  {active.category} · CEFR {active.cefrLevel}
                </div>
                <h2
                  dir="ltr"
                  className="font-latin text-left mt-1 text-xl font-bold text-slate-900 dark:text-slate-100"
                >
                  {active.titleEn}
                </h2>
                <div className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {active.titleAr}
                </div>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'ar' ? 'مكتمل' : 'Completed'}</span>
                </span>
              )}
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'تمهيد بالعربية: ' : 'Arabic Context: '}
              </strong>
              {active.arabicIntro}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'النص الإنجليزي الأصلي' : 'Original English Passage'}
              </span>
              <SpeechPlayer
                text={active.passageEn.join(' ')}
                language={language}
                labelAr="استماع للنص كاملاً"
                labelEn="Listen to Passage"
              />
            </div>

            <div dir="ltr" className="font-latin text-left space-y-4 text-base leading-7 text-slate-800 dark:text-slate-200">
              {active.passageEn.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Key Vocabulary */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
                {language === 'ar' ? 'المفردات المفتاحية في النص' : 'Key Academic Vocabulary'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {active.keyVocabulary.map((kv) => (
                  <div
                    key={kv.term}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1"
                  >
                    <div dir="ltr" className="font-latin text-left font-bold text-sm text-slate-900 dark:text-slate-100">
                      {kv.term}
                    </div>
                    <div className="font-mono-data text-[11px] text-slate-500">{kv.phonetic}</div>
                    <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {kv.meaningAr}
                    </div>
                    <div dir="ltr" className="font-latin text-left text-xs text-slate-600 dark:text-slate-400">
                      {kv.definitionEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Reading Breakdown */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? 'حجة المؤلف الرئيسية (Claim)' : 'Author Claim'}
                </div>
                <p dir="ltr" className="font-latin text-left text-slate-700 dark:text-slate-300">
                  {active.authorClaimEn}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? 'الدليل وموثوقية المصدر' : 'Evidence & Reliability'}
                </div>
                <p dir="ltr" className="font-latin text-left text-slate-700 dark:text-slate-300">
                  {active.evidenceExampleEn}
                </p>
                <p className="text-blue-700 dark:text-blue-400 pt-1">
                  {active.sourceReliabilityNoteAr}
                </p>
              </div>
            </div>
          </article>

          <ExerciseRunner
            key={active.id}
            items={active.comprehensionQuestions}
            language={language}
            titleAr="أسئلة الفهم والاستنتاج والقراءة النقدية"
            titleEn="Comprehension, Inference & Critical Reading"
            onComplete={(score, maxScore) =>
              recordLessonProgress({
                lessonId: active.id,
                moduleId: 'D',
                completed: true,
                score,
                maxScore,
                timeSpentMinutes: 15,
              })
            }
          />

          {/* Summary Exercise */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar' ? 'تمرين التلخيص والتفكير النقدي' : 'Summary & Critical Response'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {active.criticalThinkingPromptAr}
            </p>
            <textarea
              dir="ltr"
              rows={3}
              value={studentSummary}
              onChange={(e) => setStudentSummary(e.target.value)}
              placeholder="Write your concise summary in English..."
              className="font-latin text-left w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
            />
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowModelSummary((v) => !v)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {showModelSummary
                  ? language === 'ar'
                    ? 'إخفاء الملخص النموذجي'
                    : 'Hide Model Summary'
                  : language === 'ar'
                    ? 'مقارنة مع الملخص النموذجي'
                    : 'Compare with Model Summary'}
              </button>
            </div>
            {showModelSummary && (
              <div
                dir="ltr"
                className="font-latin text-left rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-4 text-xs text-emerald-950 dark:text-emerald-200"
              >
                <strong>Model Summary: </strong>
                {active.modelSummaryEn}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
