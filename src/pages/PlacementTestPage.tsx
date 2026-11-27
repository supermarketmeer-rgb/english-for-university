import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, RotateCcw } from 'lucide-react';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { AnalyticsService } from '../services/AnalyticsService';
import { AssessmentService } from '../services/AssessmentService';
import { CourseContentService } from '../services/CourseContentService';
import { StudentProfileService } from '../services/StudentProfileService';
import { PlacementResult } from '../types/academy';

export const PlacementTestPage: React.FC = () => {
  const { language, placementHistory, refreshAll } = useAcademy();
  const questions = CourseContentService.getPlacementQuestions();
  const cefrDescriptors = CourseContentService.getCEFRDescriptors();

  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writingSample, setWritingSample] = useState('');
  const [latestResult, setLatestResult] = useState<PlacementResult | null>(
    placementHistory[0] ?? null
  );

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const evaluation = AssessmentService.evaluatePlacementTest(
      questions,
      answers,
      writingSample
    );
    await AssessmentService.savePlacementResult(evaluation);
    await AssessmentService.saveAttempt({
      id: `attempt-${Date.now()}`,
      type: 'placement',
      referenceId: evaluation.id,
      titleAr: 'اختبار تحديد المستوى الشامل (CEFR)',
      titleEn: 'Comprehensive CEFR Placement Test',
      score: Math.round((evaluation.overallPercentage / 100) * questions.length),
      totalQuestions: questions.length,
      percentage: evaluation.overallPercentage,
      estimatedCEFR: evaluation.generalCEFR,
      skillScores: Object.fromEntries(
        Object.entries(evaluation.skillBreakdown).map(([k, v]) => [
          k,
          { correct: v.correct, total: v.total },
        ])
      ),
      weakAreas: evaluation.weaknessesAr,
      recommendedRevisionIds: evaluation.personalizedPath
        .slice(0, 3)
        .map((s) => s.moduleId),
      completedAt: evaluation.completedAt,
    });

    await StudentProfileService.updateProficiency({
      generalCEFR: evaluation.generalCEFR,
      academicCEFR: evaluation.academicCEFR,
    });

    AnalyticsService.trackEvent('assessment_completed', {
      cefrLevel: evaluation.generalCEFR,
    });

    await refreshAll();
    setLatestResult(evaluation);
    setStarted(false);
  };

  const handleStartNew = () => {
    setAnswers({});
    setWritingSample('');
    setStarted(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            CEFR A1 – C1 ·{' '}
            {language === 'ar' ? 'تقييم تشخيصي شامل' : 'Comprehensive Diagnostic'}
          </div>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar'
              ? 'اختبار تحديد المستوى الأكاديمي والعام'
              : 'General & Academic English Placement Test'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {language === 'ar'
              ? 'يقيس الاختبار المفردات، القواعد، بناء الجملة، القراءة، الاستماع، الكتابة، والإنجليزية الأكاديمية لتوليد خطة تعلم شخصية. لا يعتمد التقييم على سنتك الدراسية أو تخصصك.'
              : 'Evaluates vocabulary, grammar, sentence construction, reading, listening, academic English, and writing to generate a personalized learning path regardless of university year.'}
          </p>
        </div>

        {!started && (
          <button
            type="button"
            onClick={handleStartNew}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {latestResult ? (
              <>
                <RotateCcw className="w-4 h-4" />
                <span>
                  {language === 'ar' ? 'إعادة اختبار تحديد المستوى' : 'Retake Placement Test'}
                </span>
              </>
            ) : (
              <>
                <Compass className="w-4 h-4" />
                <span>
                  {language === 'ar' ? 'بدء اختبار تحديد المستوى' : 'Start Placement Test'}
                </span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Active Test Form */}
      {started && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-4 sticky top-16 z-20">
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
              {language === 'ar'
                ? `تمت الإجابة على ${answeredCount} من ${questions.length} سؤالاً`
                : `Answered ${answeredCount} of ${questions.length} questions`}
            </div>
            <div className="w-40 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all"
                style={{
                  width: `${Math.round((answeredCount / questions.length) * 100)}%`,
                }}
              />
            </div>
          </div>

          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold tabular-nums">
                  {language === 'ar' ? `السؤال ${idx + 1}` : `Question ${idx + 1}`}
                </span>
                <span className="font-mono-data">
                  {q.skill} · {q.cefrLevel}
                </span>
              </div>

              {q.passageEn && (
                <div
                  dir="ltr"
                  className="font-latin text-left rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                >
                  {q.passageEn}
                </div>
              )}

              {q.audioScriptEn && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {language === 'ar'
                      ? 'اضغط للاستماع للمقطع الصوتي ثم أجب عن السؤال:'
                      : 'Play the audio excerpt and answer below:'}
                  </div>
                  <SpeechPlayer text={q.audioScriptEn} language={language} />
                </div>
              )}

              <p className="text-sm text-slate-700 dark:text-slate-300">{q.promptAr}</p>
              <p
                dir="ltr"
                className="font-latin text-left text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                {q.promptEn}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" dir="ltr">
                {q.options.map((opt, optIdx) => {
                  const isSelected = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`font-latin text-left px-4 py-3 rounded-lg border text-sm transition-colors min-h-[44px] ${
                        isSelected
                          ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-100 font-semibold'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Writing Diagnostic Section */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {language === 'ar'
                ? 'قسم الكتابة الأكاديمية (اختياري ولكنه يحسّن دقة الخطة)'
                : 'Academic Writing Prompt (Optional for richer placement)'}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {language === 'ar'
                ? 'اكتب فقرة قصيرة (35–80 كلمة) بالإنجليزية حول: لماذا يُعد إتقان الإنجليزية الأكاديمية مهماً في تخصصك الجامعي؟'
                : 'Write a short paragraph (35–80 words) explaining why academic English is valuable in your university major.'}
            </p>
            <textarea
              dir="ltr"
              rows={4}
              value={writingSample}
              onChange={(e) => setWritingSample(e.target.value)}
              placeholder="Write your short academic paragraph in English here..."
              className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm text-slate-900 dark:text-slate-100 text-left"
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setStarted(false)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
            >
              {language === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={!allAnswered}
              className="rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors min-h-[44px]"
            >
              {language === 'ar'
                ? 'إنهاء الاختبار وعرض النتيجة التفصيلية'
                : 'Submit & View Detailed Results'}
            </button>
          </div>
        </form>
      )}

      {/* Results View */}
      {!started && latestResult && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'الكفاءة العامة (CEFR)' : 'General English CEFR'}
              </div>
              <div className="mt-2 font-mono-data text-3xl font-bold text-blue-700 dark:text-blue-400">
                {latestResult.generalCEFR}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {cefrDescriptors[latestResult.generalCEFR].labelAr}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'الكفاءة الأكاديمية' : 'Academic English CEFR'}
              </div>
              <div className="mt-2 font-mono-data text-3xl font-bold text-amber-700 dark:text-amber-400">
                {latestResult.academicCEFR}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {language === 'ar'
                  ? `البدء الموصى به: ${latestResult.recommendedStartLevel}`
                  : `Recommended Start: ${latestResult.recommendedStartLevel}`}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? 'الدرجة الإجمالية' : 'Overall Score'}
              </div>
              <div className="mt-2 font-mono-data text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {latestResult.overallPercentage}%
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {new Date(latestResult.completedAt).toLocaleDateString('ar-EG')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {language === 'ar' ? 'نقاط القوة' : 'Strengths'}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                {latestResult.strengthsAr.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400">
                {language === 'ar' ? 'جوانب تحتاج تقوية' : 'Areas to Strengthen'}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                {latestResult.weaknessesAr.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-sm font-bold text-blue-700 dark:text-blue-400">
                {language === 'ar' ? 'فجوات الإنجليزية الأكاديمية' : 'Academic English Gaps'}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                {latestResult.academicGapsAr.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
              {latestResult.writingFeedbackAr && (
                <p className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  {latestResult.writingFeedbackAr}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar'
                    ? 'تم توليد مسار التعلم المخصص وحفظه في ملفك'
                    : 'Personalized Learning Path Generated & Saved'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {cefrDescriptors[latestResult.recommendedStartLevel].languageModeAr}
                </p>
              </div>
            </div>
            <Link
              to="/path"
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'فتح المسار الشخصي' : 'Open Learning Path'}
            </Link>
          </div>
        </div>
      )}

      {/* Previous Attempts History */}
      {!started && placementHistory.length > 1 && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
            {language === 'ar' ? 'سجل اختبارات تحديد المستوى السابقة' : 'Previous Placement Attempts'}
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {placementHistory.map((item) => (
              <div
                key={item.id}
                className="py-2.5 flex items-center justify-between gap-4"
              >
                <span className="text-slate-600 dark:text-slate-300">
                  {new Date(item.completedAt).toLocaleString('ar-EG')}
                </span>
                <span className="font-mono-data font-semibold text-slate-900 dark:text-slate-100">
                  {item.generalCEFR} / {item.academicCEFR} · {item.overallPercentage}%
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
