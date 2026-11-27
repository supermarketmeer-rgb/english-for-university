import React, { useState } from 'react';
import { Award, Printer } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { useAcademy } from '../context/AcademyContext';
import { AssessmentService } from '../services/AssessmentService';
import { CourseContentService } from '../services/CourseContentService';
import { ExerciseItem } from '../types/academy';

const FINAL_COURSE_ASSESSMENT: ExerciseItem[] = [
  {
    id: 'final-q1',
    type: 'mcq',
    questionEn: 'Which sentence demonstrates appropriate academic hedging and formal register?',
    questionAr: 'أي جملة تحقق أسلوب التحفظ العلمي والرصانة الأكاديمية؟',
    options: [
      'Preliminary survey findings suggest that weekly peer review may enhance report clarity.',
      "This proves 100% that peer review fixes everyone's terrible essays.",
      "You can't deny that peer review is super amazing stuff for students.",
      'Obviously, peer review always solves all university writing problems.',
    ],
    correctIndex: 0,
    explanationAr: 'استخدام Preliminary, suggest, may يعبر عن استنتاج علمي متزن خالٍ من الاختصارات.',
    explanationEn: 'Hedging markers ("suggest", "may") maintain objective academic caution.',
  },
  {
    id: 'final-q2',
    type: 'mcq',
    questionEn: 'When citing a paraphrased idea in APA 7th edition, which element is mandatory?',
    questionAr: 'عند إعادة صياغة فكرة باحث وفق نظام APA 7th، ما العنصر الإلزامي داخل المتن؟',
    options: [
      'Author surname and publication year (e.g., Kareem, 2024)',
      'Only the university city without the author name',
      'The publisher’s street address',
      'No citation is needed if you change three words',
    ],
    correctIndex: 0,
    explanationAr: 'إعادة الصياغة تتطلب توثيق اسم المؤلف وسنة النشر داخل المتن وقائمة المراجع.',
    explanationEn: 'Paraphrased scholarly ideas still require author and year attribution.',
  },
  {
    id: 'final-q3',
    type: 'mcq',
    questionEn: 'In a research paper, which section objectively presents data without speculative interpretation?',
    questionAr: 'في الورقة البحثية، أي قسم يعرض البيانات موضوعياً قبل تفسيرها؟',
    options: ['Results', 'Problem Statement', 'Recommendations', 'Cover Page'],
    correctIndex: 0,
    explanationAr: 'قسم Results يعرض البيانات والجداول موضوعياً، بينما يتم التفسير في Discussion.',
    explanationEn: 'Results report data objectively; Discussion interprets their implications.',
  },
  {
    id: 'final-q4',
    type: 'mcq',
    questionEn: 'Which transition is punctuated correctly between two independent clauses?',
    questionAr: 'أي أداة ربط مرقّمة بشكل سليم بين جملتين تامتين؟',
    options: [
      'Enrollment rose sharply; however, laboratory capacity remained unchanged.',
      'Enrollment rose sharply, however, laboratory capacity remained unchanged.',
      'Enrollment rose sharply however laboratory capacity remained unchanged.',
      'Enrollment rose sharply; however laboratory capacity remained unchanged.',
    ],
    correctIndex: 0,
    explanationAr: 'نضع فاصلة منقوطة قبل however وفاصلة بعدها.',
    explanationEn: 'Semicolon before and comma after "however" avoids comma splices.',
  },
];

export const AssessmentsPage: React.FC = () => {
  const { language, profile, progress, assessments, writingDrafts, refreshAll } =
    useAcademy();
  const [showFinalExam, setShowFinalExam] = useState(false);

  const disciplines = CourseContentService.getDisciplines();
  const activeDiscipline = disciplines.find((d) => d.id === profile?.discipline);
  const completedCount = progress.filter((p) => p.completed).length;
  const totalCount = CourseContentService.getTotalTrackableUnitsCount();
  const completionPct = Math.min(
    100,
    Math.round((completedCount / Math.max(1, totalCount)) * 100)
  );

  const handleCompleteFinal = async (score: number, maxScore: number) => {
    const pct = Math.round((score / Math.max(1, maxScore)) * 100);
    await AssessmentService.saveAttempt({
      id: `final-${Date.now()}`,
      type: 'final',
      referenceId: 'final-course-assessment',
      titleAr: 'التقييم النهائي الشامل للأكاديمية',
      titleEn: 'Final Comprehensive Course Assessment',
      score,
      totalQuestions: maxScore,
      percentage: pct,
      estimatedCEFR: pct >= 75 ? 'B2' : 'B1',
      skillScores: { overall: { correct: score, total: maxScore } },
      weakAreas: pct < 75 ? ['مراجعة الكتابة الأكاديمية والقواعد (Modules C & G)'] : [],
      recommendedRevisionIds: pct < 75 ? ['C', 'G'] : [],
      completedAt: new Date().toISOString(),
    });
    await refreshAll();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            {language === 'ar'
              ? 'القياس الأكاديمي وتقرير الإنجاز'
              : 'Academic Assessment & Completion Report'}
          </div>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar'
              ? 'نظام التقييمات وشهادة إتمام التعلم'
              : 'Assessments & Learning Completion Certificate'}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowFinalExam((v) => !v)}
          className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 min-h-[44px]"
        >
          {showFinalExam
            ? language === 'ar'
              ? 'إخفاء التقييم النهائي'
              : 'Hide Final Assessment'
            : language === 'ar'
              ? 'بدء التقييم النهائي الشامل'
              : 'Take Final Course Assessment'}
        </button>
      </div>

      {showFinalExam && (
        <ExerciseRunner
          items={FINAL_COURSE_ASSESSMENT}
          language={language}
          titleAr="التقييم النهائي الشامل لمساق ENGLISH FOR UNIVERSITY"
          titleEn="Final Comprehensive Academy Assessment"
          onComplete={handleCompleteFinal}
        />
      )}

      {/* Printable Application-Issued Completion Certificate Report */}
      <section className="rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 md:p-8 space-y-6 print:border-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-900 text-white shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="font-latin text-xs font-bold tracking-wide text-blue-700 dark:text-blue-400">
                ENGLISH FOR UNIVERSITY — LEARNING COMPLETION REPORT
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar'
                  ? 'شهادة وتقرير إتمام التعلم الصادر عن التطبيق'
                  : 'Application-Issued Learning Completion Certificate'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 print:hidden min-h-[40px]"
          >
            <Printer className="w-4 h-4" />
            <span>{language === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'اسم الطالب (المستعار)' : 'Student Nickname'}
            </div>
            <div className="mt-1 font-bold text-slate-900 dark:text-slate-100">
              {profile?.nickname ?? (language === 'ar' ? 'طالب غير مسجل بعد' : 'Guest Learner')}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'التخصص الأكاديمي' : 'Academic Discipline'}
            </div>
            <div className="mt-1 font-bold text-slate-900 dark:text-slate-100">
              {activeDiscipline
                ? language === 'ar'
                  ? activeDiscipline.nameAr
                  : activeDiscipline.nameEn
                : '—'}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'المستوى المقدر (عام / أكاديمي)' : 'Estimated CEFR (Gen / Acad)'}
            </div>
            <div className="mt-1 font-mono-data font-bold text-blue-700 dark:text-blue-400">
              {profile?.proficiency.generalCEFR ?? '—'} / {profile?.proficiency.academicCEFR ?? '—'}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'نسبة الإنجاز الكلية' : 'Overall Completion'}
            </div>
            <div className="mt-1 font-mono-data font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {completionPct}% ({completedCount}/{totalCount}) · {writingDrafts.length}{' '}
              {language === 'ar' ? 'مسودات' : 'drafts'}
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong>
            {language === 'ar' ? 'تنبيه قانوني وأكاديمي مهم: ' : 'Important Notice: '}
          </strong>
          {language === 'ar'
            ? 'هذا التقرير شهادة إتمام تعليمي صادرة تلقائياً من تطبيق ENGLISH FOR UNIVERSITY لتوثيق تقدمك الذاتي محلياً، وليست شهادة جامعية معتمدة رسمياً ولا بديلاً عن اختبارات IELTS أو TOEFL أو Cambridge.'
            : 'This document is an application-issued learning completion report reflecting local study records in ENGLISH FOR UNIVERSITY. It is NOT an officially accredited university degree or official examination certificate.'}
        </div>
      </section>

      {/* Assessment History */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar' ? 'سجل نتائج التقييمات المحلية' : 'Saved Assessment History'}
        </h3>

        {assessments.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {language === 'ar'
              ? 'لم يتم حفظ تقييمات بعد. أكمل اختبار تحديد المستوى أو تقييم أي درس لتظهر النتائج هنا.'
              : 'No assessments recorded yet. Complete the placement test or any module assessment.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 text-start font-semibold">
                    {language === 'ar' ? 'التقييم' : 'Assessment'}
                  </th>
                  <th className="py-2.5 text-start font-semibold">
                    {language === 'ar' ? 'النوع' : 'Type'}
                  </th>
                  <th className="py-2.5 text-end font-semibold">
                    {language === 'ar' ? 'الدرجة' : 'Score'}
                  </th>
                  <th className="py-2.5 text-end font-semibold">
                    {language === 'ar' ? 'التاريخ' : 'Date'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {assessments.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 font-medium text-slate-900 dark:text-slate-100">
                      {language === 'ar' ? a.titleAr : a.titleEn}
                      {a.weakAreas.length > 0 && (
                        <div className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                          {language === 'ar' ? 'مراجعة مقترحة: ' : 'Revision: '}
                          {a.weakAreas.join(' · ')}
                        </div>
                      )}
                    </td>
                    <td className="py-3 font-mono-data text-slate-500">{a.type}</td>
                    <td className="py-3 text-end font-mono-data font-bold tabular-nums">
                      {a.score}/{a.totalQuestions} ({a.percentage}%)
                    </td>
                    <td className="py-3 text-end font-mono-data text-slate-500">
                      {new Date(a.completedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
