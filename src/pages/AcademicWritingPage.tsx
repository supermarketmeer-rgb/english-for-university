import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { AcademicResourcesService } from '../services/AcademicResourcesService';
import { CourseContentService } from '../services/CourseContentService';
import { WritingAssessmentService } from '../services/WritingAssessmentService';
import { WritingDraft } from '../types/academy';

export const AcademicWritingPage: React.FC = () => {
  const { language, progress, recordLessonProgress, refreshAll } = useAcademy();
  const units = CourseContentService.getModuleGUnits();
  const thesisSections = CourseContentService.getGraduationProjectStructure();

  const [activeId, setActiveId] = useState(units[0]?.id ?? '');
  const activeUnit = units.find((u) => u.id === activeId) ?? units[0];

  const [draftText, setDraftText] = useState('');
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  const [savedDraft, setSavedDraft] = useState<WritingDraft | null>(null);
  const [saving, setSaving] = useState(false);

  // APA Citation Helper state
  const [apaAuthor, setApaAuthor] = useState('Al-Mansoor');
  const [apaInit, setApaInit] = useState('S.');
  const [apaYear, setApaYear] = useState('2025');
  const [apaTitle, setApaTitle] = useState('Bilingual Academic Scaffolding in Undergraduate Engineering');
  const [apaSource, setApaSource] = useState('Journal of University Teaching, 14(2), 41–56');
  const [apaDoi, setApaDoi] = useState('https://doi.org/10.0000/example');

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!activeUnit) return;
      const existing = await WritingAssessmentService.getDraftByUnit(activeUnit.id);
      if (!mounted) return;
      if (existing) {
        setDraftText(existing.content);
        setChecklist(existing.selfChecklist);
        setSavedDraft(existing);
      } else {
        setDraftText('');
        setChecklist({});
        setSavedDraft(null);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [activeUnit]);

  if (!activeUnit) return null;

  const liveChecks = WritingAssessmentService.evaluateText(
    draftText,
    activeUnit.minWords
  );
  const wordCount = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;
  const isCompleted = progress.some(
    (p) => p.lessonId === activeUnit.id && p.completed
  );

  const handleSaveAndEvaluate = async () => {
    setSaving(true);
    const saved = await WritingAssessmentService.saveDraft({
      unitId: activeUnit.id,
      title: activeUnit.titleEn,
      content: draftText,
      minWords: activeUnit.minWords,
      selfChecklist: checklist,
    });
    setSavedDraft(saved);

    await recordLessonProgress({
      lessonId: activeUnit.id,
      moduleId: 'G',
      completed: saved.automatedChecks.estimatedScore >= 60,
      score: saved.automatedChecks.estimatedScore,
      maxScore: 100,
      timeSpentMinutes: 25,
    });
    await refreshAll();
    setSaving(false);
  };

  const generatedApa = AcademicResourcesService.buildApaCitation({
    authorLast: apaAuthor,
    authorInitials: apaInit,
    year: apaYear,
    title: apaTitle,
    journalOrPublisher: apaSource,
    doiOrUrl: apaDoi,
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module G · {language === 'ar' ? '5 مستويات للكتابة الأكاديمية ومشروع التخرج' : '5-Level Writing & Thesis Curriculum'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة G: الكتابة الأكاديمية والأبحاث ومشروع التخرج'
            : 'Module G: Academic Writing & Graduation Project Studio'}
        </h1>
      </div>

      {/* Integrity Banner */}
      <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed text-amber-950 dark:text-amber-200">
          <strong>
            {language === 'ar' ? 'ميثاق الأمانة العلمية: ' : 'Academic Integrity Standard: '}
          </strong>
          {language === 'ar'
            ? 'تُدرّس هذه الوحدة كتابة البحوث الأصلية وإعادة الصياغة والتوثيق الدقيق. يُحظر تماماً تلفيق المراجع أو البيانات أو تقديم نصوص مولّدة بالذكاء الاصطناعي كعمل شخصي.'
            : 'This curriculum teaches original academic authorship, paraphrasing, and accurate citation. Fabricating references/results or submitting AI-generated prose as one’s own violates academic integrity.'}
        </div>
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
                  u.id === activeUnit.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-data">
                    Level {u.level} · CEFR {u.cefrLevel}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? u.levelTitleAr : u.levelTitleEn}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {language === 'ar' ? u.titleAr : u.titleEn}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          {/* Unit Guide */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono-data text-blue-700 dark:text-blue-400">
                  Level {activeUnit.level} · CEFR {activeUnit.cefrLevel}
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? activeUnit.titleAr : activeUnit.titleEn}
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
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                {language === 'ar' ? 'الموضوعات المغطاة:' : 'Topics Covered:'}
              </h3>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                {activeUnit.topicsCoveredAr.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'إرشادات الصياغة الأكاديمية' : 'Writing Guidelines'}
              </h3>
              {(language === 'ar' ? activeUnit.guidanceAr : activeUnit.guidanceEn).map(
                (g, i) => (
                  <p key={i} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {g}
                  </p>
                )
              )}
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 p-4 space-y-1.5">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'ar' ? 'نموذج تطبيقي باللغة الإنجليزية' : 'Model Academic Excerpt'}
              </div>
              <p dir="ltr" className="font-latin text-left text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeUnit.modelExcerptEn}
              </p>
            </div>
          </div>

          {/* Level 5 Full 14-Section Graduation Project Blueprint */}
          {activeUnit.level === 5 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar'
                  ? 'الهيكلة الكاملة لمشروع تخرج البكالوريوس (14 قسماً)'
                  : 'Complete 14-Section Bachelor Graduation Project Blueprint'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {thesisSections.map((sec) => (
                  <div
                    key={sec.number}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-data font-bold text-blue-700 dark:text-blue-400">
                        {String(sec.number).padStart(2, '0')}. {sec.titleEn}
                      </span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {sec.titleAr}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {sec.purposeAr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Level 4 APA 7th Interactive Citation Builder */}
          {activeUnit.level === 4 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar'
                  ? 'منشئ التوثيق العلمي بنظام APA (الإصدار السابع)'
                  : 'APA 7th Edition Reference Builder'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" dir="ltr">
                <input
                  value={apaAuthor}
                  onChange={(e) => setApaAuthor(e.target.value)}
                  placeholder="Last Name"
                  className="font-latin rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
                />
                <input
                  value={apaInit}
                  onChange={(e) => setApaInit(e.target.value)}
                  placeholder="Initials (e.g., S.)"
                  className="font-latin rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
                />
                <input
                  value={apaYear}
                  onChange={(e) => setApaYear(e.target.value)}
                  placeholder="Year"
                  className="font-latin rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" dir="ltr">
                <input
                  value={apaTitle}
                  onChange={(e) => setApaTitle(e.target.value)}
                  placeholder="Article Title"
                  className="font-latin rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
                />
                <input
                  value={apaSource}
                  onChange={(e) => setApaSource(e.target.value)}
                  placeholder="Journal Name, Vol(Issue), Pages"
                  className="font-latin rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
                />
              </div>
              <input
                dir="ltr"
                value={apaDoi}
                onChange={(e) => setApaDoi(e.target.value)}
                placeholder="DOI URL"
                className="font-latin w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
              />
              <div
                dir="ltr"
                className="font-latin text-left rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-3.5 text-xs text-slate-900 dark:text-slate-100"
              >
                {generatedApa}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar'
                  ? 'ملاحظة: يمكن للطلاب في التخصصات الهندسية أو القانونية استخدام أنظمة أخرى مثل IEEE أو Harvard أو OSCOLA عند طلب الكلية ذلك.'
                  : 'Optional note: Some Engineering or Law faculties use IEEE, Harvard, or OSCOLA instead of APA.'}
              </p>
            </div>
          )}

          {/* Interactive Writing Studio */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'مرسم الكتابة الأكاديمية والتقييم المحلي' : 'Interactive Writing Studio'}
              </h3>
              <span className="font-mono-data text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {wordCount} / {activeUnit.minWords} min words
              </span>
            </div>

            <p dir="ltr" className="font-latin text-left text-sm font-semibold text-blue-800 dark:text-blue-300">
              {activeUnit.promptTitleEn}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'ar'
                ? activeUnit.promptInstructionsAr
                : activeUnit.promptInstructionsEn}
            </p>

            <textarea
              dir="ltr"
              rows={7}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Write your academic response in English here..."
              className="font-latin text-left w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 text-sm leading-relaxed"
            />

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {language === 'ar' ? 'قائمة المراجعة الذاتية:' : 'Self-Review Checklist:'}
              </div>
              {activeUnit.rubricChecklistAr.map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(checklist[String(idx)])}
                    onChange={(e) =>
                      setChecklist((prev) => ({
                        ...prev,
                        [String(idx)]: e.target.checked,
                      }))
                    }
                    className="rounded border-slate-300 text-blue-700"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {activeUnit.academicIntegrityNoteAr}
              </div>
              <button
                type="button"
                disabled={saving || wordCount < 5}
                onClick={handleSaveAndEvaluate}
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-45 transition-colors min-h-[44px]"
              >
                {saving
                  ? language === 'ar'
                    ? 'جاري الحفظ...'
                    : 'Saving...'
                  : language === 'ar'
                    ? 'حفظ المسودة وتقييم البنية'
                    : 'Save Draft & Evaluate Structure'}
              </button>
            </div>

            {/* Live Automated Structural Feedback */}
            {(savedDraft || wordCount >= 10) && (
              <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {language === 'ar'
                      ? 'التقييم الهيكلي الفوري (محلي بدون ذكاء اصطناعي خارجي):'
                      : 'Instant Structural Check:'}
                  </span>
                  <span className="font-mono-data text-sm font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                    {liveChecks.estimatedScore}/100
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {(language === 'ar'
                    ? liveChecks.feedbackAr
                    : liveChecks.feedbackEn
                  ).map((fb, i) => (
                    <li key={i}>{fb}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
