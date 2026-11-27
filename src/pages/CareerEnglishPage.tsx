import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';

export const CareerEnglishPage: React.FC = () => {
  const { language, progress, recordLessonProgress } = useAcademy();
  const units = CourseContentService.getModuleJUnits();
  const [activeId, setActiveId] = useState(units[0]?.id ?? '');
  const [customDraft, setCustomDraft] = useState('');

  const active = units.find((u) => u.id === activeId) ?? units[0];
  if (!active) return null;

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module J · {language === 'ar' ? 'الإنجليزية المهنية والتوظيف' : 'Professional & Career English'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة J: الإنجليزية المهنية والجاهزية لسوق العمل'
            : 'Module J: Career English & Workplace Communication'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {units.map((u) => {
            const done = progress.some((p) => p.lessonId === u.id && p.completed);
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setActiveId(u.id);
                  setCustomDraft('');
                }}
                className={`w-full text-start rounded-xl border p-4 transition-colors ${
                  u.id === active.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-data">CEFR {u.cefrLevel}</span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? u.titleAr : u.titleEn}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar' ? active.titleAr : active.titleEn}
            </h2>

            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
              {active.guidanceAr.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'ar' ? 'نموذج مهني تطبيقي' : 'Professional Template'}
                </span>
                <button
                  type="button"
                  onClick={() => setCustomDraft(active.templateEn)}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                >
                  {language === 'ar'
                    ? 'نسخ النموذج للتعديل أدناه'
                    : 'Copy template to editor'}
                </button>
              </div>
              <pre
                dir="ltr"
                className="font-latin text-left whitespace-pre-wrap rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 text-xs leading-relaxed text-slate-800 dark:text-slate-200"
              >
                {active.templateEn}
              </pre>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'تعبيرات مهنية أساسية' : 'Key Career Expressions'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {active.keyPhrases.map((kp, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div dir="ltr" className="font-latin text-left text-xs font-semibold">
                        {kp.phraseEn}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {kp.meaningAr}
                      </div>
                    </div>
                    <SpeechPlayer text={kp.phraseEn} language={language} compact />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {language === 'ar'
                  ? 'مسودتك المهنية الخاصة (للتدريب العملي)'
                  : 'Your Personal Career Draft'}
              </label>
              <textarea
                dir="ltr"
                rows={5}
                value={customDraft}
                onChange={(e) => setCustomDraft(e.target.value)}
                placeholder="Customize your CV section, email, or STAR interview response..."
                className="font-latin text-left w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs leading-relaxed"
              />
            </div>
          </div>

          <ExerciseRunner
            key={active.id}
            items={active.exercises}
            language={language}
            titleAr="تقييم المهارة المهنية"
            titleEn="Career Communication Check"
            onComplete={(score, maxScore) =>
              recordLessonProgress({
                lessonId: active.id,
                moduleId: 'J',
                completed: true,
                score,
                maxScore,
                timeSpentMinutes: 15,
              })
            }
          />
        </div>
      </div>
    </div>
  );
};
