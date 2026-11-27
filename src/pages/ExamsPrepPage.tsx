import React, { useEffect, useState } from 'react';
import { AlertTriangle, Clock, Play, RotateCcw } from 'lucide-react';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { AssessmentService } from '../services/AssessmentService';
import { CourseContentService } from '../services/CourseContentService';

export const ExamsPrepPage: React.FC = () => {
  const { language, refreshAll } = useAcademy();
  const exams = CourseContentService.getExamsConfig();
  const [selectedId, setSelectedId] = useState(exams[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [writingDraft, setWritingDraft] = useState('');

  // Time management practice timer (seconds)
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);

  const activeExam = exams.find((e) => e.id === selectedId) ?? exams[0];

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctCount = activeExam.practiceQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSubmitPractice = async () => {
    setSubmitted(true);
    setTimerRunning(false);
    await AssessmentService.saveAttempt({
      id: `exam-${activeExam.id}-${Date.now()}`,
      type: 'exam',
      referenceId: activeExam.id,
      titleAr: activeExam.nameAr,
      titleEn: activeExam.nameEn,
      score: correctCount,
      totalQuestions: activeExam.practiceQuestions.length,
      percentage: Math.round(
        (correctCount / Math.max(1, activeExam.practiceQuestions.length)) * 100
      ),
      estimatedCEFR: activeExam.targetCEFR,
      skillScores: {
        examPractice: {
          correct: correctCount,
          total: activeExam.practiceQuestions.length,
        },
      },
      weakAreas:
        correctCount < activeExam.practiceQuestions.length
          ? [activeExam.nameAr]
          : [],
      recommendedRevisionIds: [],
      completedAt: new Date().toISOString(),
    });
    await refreshAll();
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          IELTS Academic · TOEFL iBT · Cambridge B2 First · Cambridge C1 Advanced
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الاستعداد للاختبارات الدولية للغة الإنجليزية'
            : 'International Exam Preparation'}
        </h1>
      </div>

      {/* Exam Switcher */}
      <div className="flex flex-wrap gap-2">
        {exams.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => {
              setSelectedId(ex.id);
              setAnswers({});
              setSubmitted(false);
              setTimerRunning(false);
              setSecondsLeft(180);
              setWritingDraft('');
            }}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors min-h-[44px] ${
              ex.id === activeExam.id
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-blue-500'
            }`}
          >
            {language === 'ar' ? ex.nameAr : ex.nameEn}
          </button>
        ))}
      </div>

      {/* Official Non-Accreditation Disclaimer */}
      <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 flex items-start gap-3 text-xs text-amber-950 dark:text-amber-200">
        <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <span>
          {language === 'ar' ? activeExam.disclaimerAr : activeExam.disclaimerEn}
        </span>
      </div>

      {/* Configurable Format & Time Management Table */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar'
              ? 'هيكل الاختبار وإدارة الوقت'
              : 'Exam Structure & Time Management'}
          </h2>
          <span className="font-mono-data text-xs text-slate-500 dark:text-slate-400">
            Target CEFR {activeExam.targetCEFR}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeExam.formatSections.map((sec) => (
            <div
              key={sec.skill}
              className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? sec.skillAr : sec.skill}
                </span>
                <span className="font-mono-data text-blue-700 dark:text-blue-400 font-semibold">
                  {sec.durationMinutes} min
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {sec.descriptionAr}
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">
                {sec.timeStrategyAr}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timed Original Practice Assessment */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar'
                ? 'تدريب تفاعلي مؤقّت (أسئلة أصلية)'
                : 'Timed Original Practice Set'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'ar'
                ? 'شغّل مؤقت الـ 3 دقائق للتدرب على سرعة القراءة والتحليل.'
                : 'Start the 3-minute timer to practice pacing.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 font-mono-data text-sm font-bold tabular-nums">
              <Clock className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px]"
            >
              <Play className="w-3.5 h-3.5" />
              <span>
                {timerRunning
                  ? language === 'ar'
                    ? 'إيقاف'
                    : 'Pause'
                  : language === 'ar'
                    ? 'تشغيل المؤقت'
                    : 'Start Timer'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(180);
              }}
              aria-label="Reset timer"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 p-2 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] min-w-[40px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {activeExam.practiceQuestions.map((q, idx) => (
            <div key={q.id} className="space-y-3">
              {q.passageEn && (
                <div
                  dir="ltr"
                  className="font-latin text-left rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-800 dark:text-slate-200"
                >
                  {q.passageEn}
                </div>
              )}
              <div className="text-xs font-semibold text-slate-500">
                {language === 'ar' ? `سؤال ${idx + 1}` : `Item ${idx + 1}`}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{q.promptAr}</p>
              <p dir="ltr" className="font-latin text-left text-sm font-semibold">
                {q.promptEn}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" dir="ltr">
                {q.options.map((opt, oIdx) => {
                  const picked = answers[q.id] === oIdx;
                  const isAns = q.correctIndex === oIdx;
                  let cls =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
                  if (submitted) {
                    if (isAns) {
                      cls =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                    } else if (picked) {
                      cls = 'border-rose-600 bg-rose-50 dark:bg-rose-950/40';
                    }
                  } else if (picked) {
                    cls =
                      'border-blue-700 bg-blue-50 dark:bg-blue-950/50 font-semibold';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                      }
                      className={`font-latin text-left px-4 py-3 rounded-lg border text-sm min-h-[44px] ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 text-xs text-slate-700 dark:text-slate-300">
                  {language === 'ar' ? q.explanationAr : q.explanationEn}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          {submitted ? (
            <div className="text-sm font-bold text-blue-700 dark:text-blue-400 tabular-nums">
              {language === 'ar'
                ? `نتيجة التدريب: ${correctCount} / ${activeExam.practiceQuestions.length}`
                : `Practice Score: ${correctCount} / ${activeExam.practiceQuestions.length}`}
            </div>
          ) : (
            <div />
          )}
          {!submitted && (
            <button
              type="button"
              disabled={
                Object.keys(answers).length < activeExam.practiceQuestions.length
              }
              onClick={handleSubmitPractice}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-45 min-h-[44px]"
            >
              {language === 'ar' ? 'تصحيح وحفظ التمرين' : 'Check & Save Practice'}
            </button>
          )}
        </div>
      </section>

      {/* Writing & Speaking Practice Prompts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar' ? 'مهمة تدريب الكتابة' : 'Writing Task Practice'}
          </h3>
          <p dir="ltr" className="font-latin text-left text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {activeExam.writingTaskPromptEn}
          </p>
          <ul className="space-y-1 text-xs text-blue-700 dark:text-blue-400 list-disc list-inside">
            {activeExam.writingTaskTipsAr.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <textarea
            dir="ltr"
            rows={4}
            value={writingDraft}
            onChange={(e) => setWritingDraft(e.target.value)}
            placeholder="Practice your essay or report response here..."
            className="font-latin text-left w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs"
          />
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar' ? 'مهمة تدريب التحدث' : 'Speaking Task Practice'}
          </h3>
          <p dir="ltr" className="font-latin text-left text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {activeExam.speakingPromptEn}
          </p>
          <SpeechPlayer text={activeExam.speakingPromptEn} language={language} labelAr="سماع السؤال" labelEn="Listen to Prompt" />
        </div>
      </section>
    </div>
  );
};
