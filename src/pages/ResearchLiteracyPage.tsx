import React, { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { useAcademy } from '../context/AcademyContext';
import { AcademicResourcesService } from '../services/AcademicResourcesService';
import { CourseContentService } from '../services/CourseContentService';

export const ResearchLiteracyPage: React.FC = () => {
  const { language, progress, recordLessonProgress } = useAcademy();
  const units = CourseContentService.getModuleIUnits();
  const [activeId, setActiveId] = useState(units[0]?.id ?? '');

  // Interactive Source Credibility Tool state
  const [hasAuthorCredentials, setHasAuthorCredentials] = useState(true);
  const [isPeerReviewed, setIsPeerReviewed] = useState(false);
  const [publishedWithinFiveYears, setPublishedWithinFiveYears] = useState(true);
  const [citesPrimaryData, setCitesPrimaryData] = useState(false);
  const [freeOfCommercialBias, setFreeOfCommercialBias] = useState(true);

  const active = units.find((u) => u.id === activeId) ?? units[0];
  if (!active) return null;

  const evalResult = AcademicResourcesService.evaluateSourceCredibility({
    hasAuthorCredentials,
    isPeerReviewed,
    publishedWithinFiveYears,
    citesPrimaryData,
    freeOfCommercialBias,
  });

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module I · {language === 'ar' ? 'البحث العلمي ومحو الأمية المعلوماتية' : 'Research & Information Literacy'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة I: التعامل مع المصادر الأكاديمية وتقييم الموثوقية'
            : 'Module I: Academic Sources & Information Literacy'}
        </h1>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 p-4 flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
        <Info className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
        <span>
          {language === 'ar'
            ? 'توضيح: يشرح هذا التطبيق مهارات استخدام قواعد البيانات الأكاديمية المجانية والجامعية، ولا يوفر اشتراكاً مباشراً في قواعد البيانات التجارية المدفوعة.'
            : 'Clarification: This application teaches scholarly search and source appraisal skills and does not provide subscription access to commercial academic databases.'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {units.map((u) => {
            const done = progress.some((p) => p.lessonId === u.id && p.completed);
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setActiveId(u.id)}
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
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {active.summaryAr}
            </p>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'القواعد العملية للباحث الجامعي' : 'Core Research Guidelines'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {(language === 'ar' ? active.keyPrinciplesAr : active.keyPrinciplesEn).map(
                  (p, i) => (
                    <li key={i}>{p}</li>
                  )
                )}
              </ul>
            </div>

            {active.comparisonPoints && (
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-xs border-collapse border border-slate-200 dark:border-slate-800">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/60">
                      <th className="p-3 text-start border border-slate-200 dark:border-slate-800">
                        {language === 'ar' ? 'المعيار' : 'Criterion'}
                      </th>
                      <th className="p-3 text-start border border-slate-200 dark:border-slate-800 text-emerald-700 dark:text-emerald-400">
                        {language === 'ar' ? 'مصدر موثوق' : 'Credible Source'}
                      </th>
                      <th className="p-3 text-start border border-slate-200 dark:border-slate-800 text-rose-700 dark:text-rose-400">
                        {language === 'ar' ? 'مصدر ضعيف/مضلل' : 'Unreliable Source'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.comparisonPoints.map((row, idx) => (
                      <tr key={idx}>
                        <td className="p-3 border border-slate-200 dark:border-slate-800 font-semibold">
                          {row.criterionAr}
                        </td>
                        <td dir="ltr" className="font-latin text-left p-3 border border-slate-200 dark:border-slate-800">
                          {row.credibleEn}
                        </td>
                        <td dir="ltr" className="font-latin text-left p-3 border border-slate-200 dark:border-slate-800">
                          {row.unreliableEn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Interactive Source Credibility Evaluator */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar'
                ? 'أداة تقييم موثوقية المصدر قبل الاستشهاد به'
                : 'Interactive Source Credibility Evaluator'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                {
                  checked: hasAuthorCredentials,
                  set: setHasAuthorCredentials,
                  ar: 'اسم المؤلف وانتماؤه الأكاديمي واضحان',
                  en: 'Named author with academic credentials',
                },
                {
                  checked: isPeerReviewed,
                  set: setIsPeerReviewed,
                  ar: 'منشور في مجلة علمية محكمة (Peer-reviewed)',
                  en: 'Published in a peer-reviewed journal',
                },
                {
                  checked: publishedWithinFiveYears,
                  set: setPublishedWithinFiveYears,
                  ar: 'تاريخ النشر حديث ومناسب لموضوع البحث',
                  en: 'Recent publication date',
                },
                {
                  checked: citesPrimaryData,
                  set: setCitesPrimaryData,
                  ar: 'يستند إلى بيانات أولية أو مراجع موثقة (DOI)',
                  en: 'Cites primary data or verifiable references',
                },
                {
                  checked: freeOfCommercialBias,
                  set: setFreeOfCommercialBias,
                  ar: 'خالي من الدعاية التجارية أو التحيز الصارخ',
                  en: 'Free from commercial/promotional bias',
                },
              ].map((item, idx) => (
                <label key={idx} className="flex items-center gap-2.5 cursor-pointer p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.set(e.target.checked)}
                    className="rounded border-slate-300 text-blue-700"
                  />
                  <span>{language === 'ar' ? item.ar : item.en}</span>
                </label>
              ))}
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? evalResult.verdictAr : evalResult.verdictEn}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {evalResult.guidanceAr}
                </div>
              </div>
              <div className="font-mono-data text-lg font-bold text-blue-700 dark:text-blue-400 shrink-0 tabular-nums">
                {evalResult.scoreOutOfFive} / 5
              </div>
            </div>
          </div>

          <ExerciseRunner
            key={active.id}
            items={active.exercises}
            language={language}
            titleAr="اختبار مهارات البحث العلمي"
            titleEn="Information Literacy Check"
            onComplete={(score, maxScore) =>
              recordLessonProgress({
                lessonId: active.id,
                moduleId: 'I',
                completed: true,
                score,
                maxScore,
                timeSpentMinutes: 12,
              })
            }
          />
        </div>
      </div>
    </div>
  );
};
