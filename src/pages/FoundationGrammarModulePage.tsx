import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { AnalyticsService } from '../services/AnalyticsService';
import { AssessmentService } from '../services/AssessmentService';
import { CourseContentService } from '../services/CourseContentService';

export const FoundationGrammarModulePage: React.FC<{ moduleId: 'A' | 'C' }> = ({
  moduleId,
}) => {
  const { language, progress, recordLessonProgress, refreshAll } = useAcademy();
  const lessons =
    moduleId === 'A'
      ? CourseContentService.getModuleALessons()
      : CourseContentService.getModuleCLessons();

  const [activeId, setActiveId] = useState(lessons[0]?.id ?? '');
  const activeLesson = lessons.find((l) => l.id === activeId) ?? lessons[0];

  if (!activeLesson) return null;

  const isCompleted = progress.some(
    (p) => p.lessonId === activeLesson.id && p.completed
  );

  const handleCompleteAssessment = async (score: number, maxScore: number) => {
    await recordLessonProgress({
      lessonId: activeLesson.id,
      moduleId,
      completed: true,
      score,
      maxScore,
      timeSpentMinutes: activeLesson.estimatedMinutes,
    });
    await AssessmentService.saveAttempt({
      id: `assm-${activeLesson.id}-${Date.now()}`,
      type: 'lesson',
      referenceId: activeLesson.id,
      titleAr: activeLesson.titleAr,
      titleEn: activeLesson.titleEn,
      score,
      totalQuestions: maxScore,
      percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 100,
      estimatedCEFR: activeLesson.cefrLevel,
      skillScores: { grammar: { correct: score, total: maxScore } },
      weakAreas: score < maxScore ? [activeLesson.titleAr] : [],
      recommendedRevisionIds: score < maxScore ? [activeLesson.id] : [],
      completedAt: new Date().toISOString(),
    });
    AnalyticsService.trackEvent('assessment_completed', {
      moduleId,
      cefrLevel: activeLesson.cefrLevel,
    });
    await refreshAll();
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module {moduleId} ·{' '}
          {moduleId === 'A'
            ? language === 'ar'
              ? 'التأسيس العام في الإنجليزية'
              : 'General English Foundation'
            : language === 'ar'
              ? 'القواعد الأكاديمية المتقدمة'
              : 'Academic Grammar'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {moduleId === 'A'
            ? language === 'ar'
              ? 'الوحدة A: تأسيس اللغة الإنجليزية الجامعية'
              : 'Module A: General English Foundation'
            : language === 'ar'
              ? 'الوحدة C: منهج القواعد الأكاديمية'
              : 'Module C: Academic Grammar Curriculum'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson Selector */}
        <aside className="lg:col-span-4 space-y-2">
          {lessons.map((lesson) => {
            const done = progress.some(
              (p) => p.lessonId === lesson.id && p.completed
            );
            const active = lesson.id === activeLesson.id;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setActiveId(lesson.id)}
                className={`w-full text-start rounded-xl border p-4 transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-data">
                    Lesson {String(lesson.order).padStart(2, '0')} · {lesson.cefrLevel}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? lesson.titleAr : lesson.titleEn}
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 font-latin text-left" dir="ltr">
                  {lesson.topicTag}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Lesson Content */}
        <div className="lg:col-span-8 space-y-6">
          <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-data">
                  CEFR {activeLesson.cefrLevel} · {activeLesson.estimatedMinutes} min
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {activeLesson.titleAr}
                </h2>
                <div
                  dir="ltr"
                  className="font-latin text-left text-sm font-semibold text-blue-700 dark:text-blue-400 mt-0.5"
                >
                  {activeLesson.titleEn}
                </div>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'ar' ? 'درس مكتمل' : 'Completed'}</span>
                </span>
              )}
            </div>

            {/* Learning Objectives */}
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'الأهداف التعليمية' : 'Learning Objectives'}
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {(language === 'ar'
                  ? activeLesson.objectivesAr
                  : activeLesson.objectivesEn
                ).map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>

            {/* Explanation */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'الشرح الأكاديمي' : 'Core Explanation'}
              </h3>
              {(language === 'ar'
                ? activeLesson.explanationAr
                : activeLesson.explanationEn
              ).map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Examples with Speech Synthesis */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'أمثلة جامعية تطبيقية' : 'Academic Examples'}
              </h3>
              <div className="space-y-3">
                {activeLesson.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        dir="ltr"
                        className="font-latin text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
                      >
                        {ex.english}
                      </p>
                      <SpeechPlayer text={ex.english} language={language} compact />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {ex.arabic}
                    </p>
                    {ex.noteAr && (
                      <p className="text-xs text-blue-700 dark:text-blue-400">
                        {ex.noteAr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Common Mistakes */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'أخطاء شائعة وتصحيحها' : 'Common Mistakes'}
              </h3>
              <div className="space-y-2.5">
                {activeLesson.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-1.5"
                  >
                    <div dir="ltr" className="font-latin text-left text-rose-700 dark:text-rose-400">
                      ✗ {m.incorrect}
                    </div>
                    <div dir="ltr" className="font-latin text-left text-emerald-700 dark:text-emerald-400 font-semibold">
                      ✓ {m.correct}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 pt-1">
                      {m.reasonAr}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <ExerciseRunner
            key={`${activeLesson.id}-ex`}
            items={activeLesson.exercises}
            language={language}
            titleAr="تدريبات تفاعلية على الدرس"
            titleEn="Interactive Lesson Practice"
            onComplete={(s, m) =>
              recordLessonProgress({
                lessonId: activeLesson.id,
                moduleId,
                completed: false,
                score: s,
                maxScore: m,
                timeSpentMinutes: 5,
              })
            }
          />

          <ExerciseRunner
            key={`${activeLesson.id}-as`}
            items={activeLesson.assessment}
            language={language}
            titleAr="التقييم القصير لاعتماد إتمام الدرس"
            titleEn="Short Lesson Completion Check"
            onComplete={handleCompleteAssessment}
          />
        </div>
      </div>
    </div>
  );
};
