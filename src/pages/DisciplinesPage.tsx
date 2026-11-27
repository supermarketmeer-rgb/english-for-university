import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';
import { StudentProfileService } from '../services/StudentProfileService';

export const DisciplinesPage: React.FC = () => {
  const { language, profile, progress, recordLessonProgress, refreshAll } =
    useAcademy();
  const disciplines = CourseContentService.getDisciplines();
  const [selectedId, setSelectedId] = useState(
    profile?.discipline ?? disciplines[0].id
  );

  const active =
    disciplines.find((d) => d.id === selectedId) ?? disciplines[0];
  const isUserMajor = profile?.discipline === active.id;
  const isCompleted = progress.some(
    (p) => p.lessonId === `disc-${active.id}` && p.completed
  );

  const handleSetAsMyMajor = async () => {
    await StudentProfileService.updateDiscipline(active.id);
    await refreshAll();
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module K · 14 {language === 'ar' ? 'تخصصاً جامعياً' : 'University Disciplines'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة K: الإنجليزية التخصصية حسب الكلية'
            : 'Module K: Discipline-Specific Academic English'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          {language === 'ar'
            ? 'اختر تخصصك الجامعي لدراسة المصطلحات المتخصصة، النصوص العلمية، دراسات الحالة، ومقتطفات التقارير. تُبيّن كل بطاقة حالة اكتمال المحتوى بشفافية.'
            : 'Select your academic discipline for specialized terminology, readings, case studies, and report excerpts. Content depth is transparently labeled per discipline.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2 max-h-[680px] overflow-y-auto pe-1">
          {disciplines.map((d) => {
            const done = progress.some(
              (p) => p.lessonId === `disc-${d.id}` && p.completed
            );
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`w-full text-start rounded-xl border p-3.5 transition-colors ${
                  d.id === active.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    {d.status === 'complete'
                      ? language === 'ar'
                        ? 'مكتمل'
                        : 'Complete'
                      : language === 'ar'
                        ? 'حزمة تأسيسية · توسع مجدول'
                        : 'Foundational · Expansion Scheduled'}
                  </span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? d.nameAr : d.nameEn}
                </div>
                <div dir="ltr" className="font-latin text-left text-xs text-slate-500 dark:text-slate-400">
                  {d.nameEn}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'ar' ? active.statusNoteAr : active.statusNoteEn}
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? active.nameAr : active.nameEn}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {language === 'ar' ? active.overviewAr : active.overviewEn}
                </p>
              </div>

              {profile && !isUserMajor && (
                <button
                  type="button"
                  onClick={handleSetAsMyMajor}
                  className="rounded-lg border border-blue-700 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 whitespace-nowrap shrink-0"
                >
                  {language === 'ar' ? 'اعتماده كتخصصي' : 'Set as My Major'}
                </button>
              )}
              {isUserMajor && (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {language === 'ar' ? 'تخصصك المختار حالياً' : 'Current Selected Major'}
                </span>
              )}
            </div>

            {/* Specialized Vocabulary */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'مصطلحات التخصص الأساسية' : 'Core Discipline Terminology'}
              </h3>
              <div className="space-y-3">
                {active.vocabulary.map((v) => (
                  <div
                    key={v.term}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span dir="ltr" className="font-latin font-bold text-base">
                          {v.term}
                        </span>
                        <span className="font-mono-data text-xs text-slate-500">
                          {v.phonetic}
                        </span>
                        <span className="text-sm font-bold text-blue-700 dark:text-blue-400">
                          {v.arabic}
                        </span>
                      </div>
                      <SpeechPlayer text={v.term} language={language} compact />
                    </div>
                    <p dir="ltr" className="font-latin text-left text-xs text-slate-600 dark:text-slate-300">
                      {v.definitionEn}
                    </p>
                    <p dir="ltr" className="font-latin text-left text-xs text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded">
                      {v.exampleEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Expressions */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'تعبيرات أكاديمية في التخصص' : 'Discipline Expressions'}
              </h3>
              <div className="space-y-2">
                {active.academicExpressions.map((exp, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span dir="ltr" className="font-latin font-semibold">
                      {exp.phraseEn}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">{exp.meaningAr}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialized Reading & Case Study */}
            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div>
                <h3 dir="ltr" className="font-latin text-left text-base font-bold text-slate-900 dark:text-slate-100">
                  {active.readingTitleEn}
                </h3>
                <div dir="ltr" className="font-latin text-left mt-2 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {active.readingPassageEn.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <div dir="ltr" className="font-latin text-left text-xs font-bold text-blue-700 dark:text-blue-400">
                  {active.caseStudyTitleEn}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {active.caseStudySummaryAr}
                </p>
                <div
                  dir="ltr"
                  className="font-latin text-left text-xs bg-slate-50 dark:bg-slate-800/40 p-3 rounded text-slate-800 dark:text-slate-200"
                >
                  {active.sampleReportExcerptEn}
                </div>
              </div>
            </div>
          </div>

          <ExerciseRunner
            key={active.id}
            items={active.exercises}
            language={language}
            titleAr={`اختبار مصطلحات ${active.nameAr}`}
            titleEn={`${active.nameEn} Assessment`}
            onComplete={async (score, maxScore) => {
              await recordLessonProgress({
                lessonId: `disc-${active.id}`,
                moduleId: 'K',
                completed: true,
                score,
                maxScore,
                timeSpentMinutes: 15,
              });
              if (score === maxScore) {
                await StudentProfileService.updateProficiency({
                  disciplineCEFR: 'B2',
                });
                await refreshAll();
              }
            }}
          />

          {isCompleted && (
            <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
              {language === 'ar'
                ? 'تم تسجيل إتمام وحدة هذا التخصص في ملفك المحلي.'
                : 'Discipline unit completion recorded locally.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
