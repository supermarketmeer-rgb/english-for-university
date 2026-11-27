import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';

export const PresentationSkillsPage: React.FC = () => {
  const { language, progress, recordLessonProgress } = useAcademy();
  const units = CourseContentService.getModuleHPresentations();
  const [activeId, setActiveId] = useState(units[0]?.id ?? '');
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});

  const active = units.find((u) => u.id === activeId) ?? units[0];
  if (!active) return null;

  const isCompleted = progress.some(
    (p) => p.lessonId === active.id && p.completed
  );

  const handleComplete = async () => {
    const score = Math.max(1, Object.values(checklist).filter(Boolean).length);
    await recordLessonProgress({
      lessonId: active.id,
      moduleId: 'H',
      completed: true,
      score,
      maxScore: active.selfChecklistAr.length,
      timeSpentMinutes: 15,
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module H · {language === 'ar' ? 'العروض التقديمية الأكاديمية' : 'Presentation Skills'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة H: مهارات إعداد وإلقاء العروض التقديمية'
            : 'Module H: Academic & Research Presentations'}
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
                  setChecklist({});
                }}
                className={`w-full text-start rounded-xl border p-4 transition-colors ${
                  u.id === active.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {language === 'ar' ? u.disciplineLabelAr : u.disciplineLabelEn}
                  </span>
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
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono-data text-blue-700 dark:text-blue-400">
                  CEFR {active.cefrLevel} · {active.disciplineLabelEn}
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? active.titleAr : active.titleEn}
                </h2>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'ar' ? 'مكتمل' : 'Completed'}</span>
                </span>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'أهداف التدريب' : 'Training Objectives'}
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                {active.objectivesAr.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>

            {/* Model Slide Deck Outline */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'نموذج الشرائح ونص الإلقاء' : 'Model Slides & Speaker Script'}
              </h3>
              {active.slideOutline.map((slide) => (
                <div
                  key={slide.slideNumber}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div dir="ltr" className="font-latin text-left font-bold text-sm text-slate-900 dark:text-slate-100">
                      Slide {slide.slideNumber}: {slide.slideTitleEn}
                    </div>
                    <SpeechPlayer text={slide.speakerScriptEn} language={language} compact />
                  </div>
                  <ul dir="ltr" className="font-latin text-left text-xs text-slate-700 dark:text-slate-300 list-disc list-inside space-y-1">
                    {slide.conciseBulletsEn.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="rounded-md bg-slate-50 dark:bg-slate-800/50 p-3 text-xs space-y-1">
                    <div dir="ltr" className="font-latin text-left text-slate-800 dark:text-slate-200">
                      <strong>Script: </strong>
                      {slide.speakerScriptEn}
                    </div>
                    <div className="text-blue-700 dark:text-blue-400">
                      {slide.deliveryTipAr}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Useful Expressions & Q&A */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? 'عبارات العرض والانتقال' : 'Presentation Phrases'}
                </h3>
                {active.usefulExpressions.map((ex, i) => (
                  <div key={i} className="text-xs space-y-0.5 pb-2 border-b border-slate-100 dark:border-slate-800 last:border-b-0">
                    <div dir="ltr" className="font-latin text-left font-semibold text-slate-800 dark:text-slate-200">
                      {ex.phraseEn}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">{ex.functionAr}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? 'إدارة أسئلة لجنة المناقشة' : 'Q&A Handling'}
                </h3>
                {active.qaPractice.map((qa, i) => (
                  <div key={i} className="text-xs space-y-1.5" dir="ltr">
                    <div className="font-latin text-left font-semibold text-amber-800 dark:text-amber-300">
                      Q: {qa.questionEn}
                    </div>
                    <div className="font-latin text-left text-slate-700 dark:text-slate-300">
                      A: {qa.modelAnswerEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Self-Evaluation Checklist */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'قائمة التقييم الذاتي للعرض:' : 'Self-Evaluation Checklist:'}
              </div>
              {active.selfChecklistAr.map((c, i) => (
                <label key={i} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(checklist[i])}
                    onChange={(e) =>
                      setChecklist((prev) => ({ ...prev, [i]: e.target.checked }))
                    }
                    className="rounded border-slate-300 text-blue-700"
                  />
                  <span>{c}</span>
                </label>
              ))}
              <button
                type="button"
                onClick={handleComplete}
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 min-h-[44px]"
              >
                {language === 'ar' ? 'حفظ إتمام وحدة العرض' : 'Save Presentation Progress'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
