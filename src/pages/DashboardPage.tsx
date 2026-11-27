import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Compass, GraduationCap, ShieldCheck } from 'lucide-react';
import { SkillProfileChart } from '../components/ProgressCharts';
import { StudentDashboard } from '../components/StudentDashboard';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';

const HERO_IMAGE_URL = '/src/assets/images/academy_hero_campus_1795793609022.jpg';

export const DashboardPage: React.FC = () => {
  const {
    language,
    profile,
    progress,
    vocabRecords,
    assessments,
    placementHistory,
    writingDrafts,
    saveProfile,
  } = useAcademy();

  const [imgError, setImgError] = useState(false);
  const [quickNickname, setQuickNickname] = useState('');
  const [quickDiscipline, setQuickDiscipline] = useState(
    profile?.discipline ?? 'business'
  );
  const [savingQuick, setSavingQuick] = useState(false);

  const modules = CourseContentService.getModulesCatalog();
  const disciplines = CourseContentService.getDisciplines();
  const activeDiscipline = CourseContentService.getDisciplineById(
    profile?.discipline ?? 'business'
  );
  const latestPlacement = placementHistory[0] ?? null;

  const completedLessonsCount = progress.filter((p) => p.completed).length;
  const totalLessonsCount = CourseContentService.getTotalTrackableUnitsCount();
  const overallPercentage = Math.min(
    100,
    Math.round((completedLessonsCount / Math.max(1, totalLessonsCount)) * 100)
  );

  const learnedVocabCount = vocabRecords.filter(
    (v) => v.repetition >= 1 || v.mastered
  ).length;
  const notebookVocabCount = vocabRecords.filter((v) => v.inNotebook).length;

  const skillStats = useMemo(() => {
    const pctFor = (modIds: string[]) => {
      const done = progress.filter(
        (p) => modIds.includes(p.moduleId) && p.completed
      ).length;
      const total = modules
        .filter((m) => modIds.includes(m.id))
        .reduce((a, b) => a + b.totalUnits, 0);
      return total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
    };

    return [
      { labelAr: 'المفردات', labelEn: 'Vocab', value: pctFor(['B']) },
      { labelAr: 'القواعد', labelEn: 'Grammar', value: pctFor(['A', 'C']) },
      { labelAr: 'القراءة', labelEn: 'Reading', value: pctFor(['D']) },
      { labelAr: 'الاستماع', labelEn: 'Listening', value: pctFor(['E']) },
      { labelAr: 'التحدث', labelEn: 'Speaking', value: pctFor(['F']) },
      { labelAr: 'الكتابة', labelEn: 'Writing', value: pctFor(['G']) },
    ];
  }, [modules, progress]);

  const recommendedStep = useMemo(() => {
    if (!latestPlacement) {
      return {
        titleAr: 'ابدأ باختبار تحديد المستوى الشامل',
        titleEn: 'Start with the Comprehensive Placement Test',
        descAr:
          'حدد مستواك العام والأكاديمي (CEFR A1–C1) واحصل على خطة دراسية مخصصة من 10 خطوات.',
        descEn:
          'Diagnose your General and Academic CEFR levels to generate a 10-step learning path.',
        to: '/placement',
      };
    }

    const nextFromPath = latestPlacement.personalizedPath.find((step) => {
      const modDone = progress.some(
        (p) => p.moduleId === step.moduleId && p.completed
      );
      return !modDone;
    });

    if (nextFromPath) {
      return {
        titleAr: nextFromPath.titleAr,
        titleEn: nextFromPath.titleEn,
        descAr: nextFromPath.descriptionAr,
        descEn: nextFromPath.descriptionEn,
        to: nextFromPath.targetRoute,
      };
    }

    return {
      titleAr: 'استكشف وحدات التخصص والاختبارات الدولية',
      titleEn: 'Advance to Discipline English & International Exams',
      descAr: 'لقد قطعت شوطاً ممتازاً؛ تابع التدريب التخصصي أو اختبارات IELTS / TOEFL.',
      descEn: 'Continue with your major terminology or international exam preparation.',
      to: '/module/K',
    };
  }, [latestPlacement, progress]);

  const handleQuickSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickNickname.trim()) return;
    setSavingQuick(true);
    await saveProfile({
      nickname: quickNickname.trim(),
      discipline: quickDiscipline,
      learningGoals: ['تحسين الإنجليزية الأكاديمية', 'كتابة مشروع التخرج'],
    });
    setSavingQuick(false);
  };

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                <span className="font-latin font-semibold text-blue-700 dark:text-blue-400">
                  ENGLISH FOR UNIVERSITY
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {language === 'ar'
                    ? 'إصدار البكالوريوس'
                    : "Bachelor's Degree Edition"}
                </span>
                <span aria-hidden="true">·</span>
                <span>CEFR A1 → C1</span>
              </div>

              <h1 className="mt-3 text-2xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance leading-tight">
                {language === 'ar'
                  ? 'من تعلّم الأساسيات إلى التواصل الأكاديمي ومشروع التخرج'
                  : 'Academic English – From Learning to Professional Communication'}
              </h1>

              <p className="mt-3 text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {language === 'ar'
                  ? 'منصة جامعية مجانية بالكامل لطلاب البكالوريوس العرب: مفردات تخصصية، قراءة نقدية، استماع للمحاضرات، كتابة بحثية بأمانة علمية، وتخزين محلي يعمل دون إنترنت.'
                  : 'A free, offline-capable academic English academy designed for Arabic-speaking undergraduates across 14 majors, from general foundations to research papers and career readiness.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={recommendedStep.to}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
              >
                <span>
                  {language === 'ar'
                    ? recommendedStep.titleAr
                    : recommendedStep.titleEn}
                </span>
                <ArrowIcon className="w-4 h-4 shrink-0" />
              </Link>
              <Link
                to="/modules"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors min-h-[44px]"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>
                  {language === 'ar' ? 'تصفح الوحدات A–K' : 'Explore Modules A–K'}
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-slate-100 dark:bg-slate-800">
            {!imgError ? (
              <img
                src={HERO_IMAGE_URL}
                alt={
                  language === 'ar'
                    ? 'قاعة مكتبة جامعية حديثة لطلاب البكالوريوس'
                    : 'Modern sunlit university study library'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blue-900 to-slate-900 text-white">
                <GraduationCap className="w-12 h-12 text-blue-200 mb-2" />
                <div className="font-latin text-sm font-semibold">
                  ENGLISH FOR UNIVERSITY
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Local Profile Onboarding (when no profile saved yet) */}
      {!profile && (
        <section className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/50 dark:bg-blue-950/20 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar'
                  ? 'أنشئ ملفك المحلي السريع (دون بريد إلكتروني أو رقم هاتف)'
                  : 'Create Your Local Student Profile (No Email or Phone Needed)'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {language === 'ar'
                  ? 'تُحفظ بياناتك وتقدمك محلياً على هذا الجهاز عبر IndexedDB ويمكنك تصدير نسخة احتياطية في أي وقت.'
                  : 'Stored locally in IndexedDB on this browser with full JSON backup export.'}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleQuickSetup}
            className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input
              type="text"
              required
              value={quickNickname}
              onChange={(e) => setQuickNickname(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'الاسم المستعار (مثال: طالب هندسة)'
                  : 'Nickname (e.g., Engineering Senior)'
              }
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 min-h-[44px]"
            />
            <select
              value={quickDiscipline}
              onChange={(e) =>
                setQuickDiscipline(e.target.value as typeof quickDiscipline)
              }
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 min-h-[44px]"
            >
              {disciplines.map((d) => (
                <option key={d.id} value={d.id}>
                  {language === 'ar' ? d.nameAr : d.nameEn}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={savingQuick}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
            >
              {savingQuick
                ? language === 'ar'
                  ? 'جاري الحفظ...'
                  : 'Saving...'
                : language === 'ar'
                  ? 'حفظ الملف وبدء الدراسة'
                  : 'Save Profile & Begin'}
            </button>
          </form>
        </section>
      )}

      {/* 4-Column KPI Strip Calculated strictly from IndexedDB */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'الملف والتخصص' : 'Student & Major'}
          </div>
          <div className="mt-1.5 text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
            {profile?.nickname ?? (language === 'ar' ? 'زائر محلي' : 'Local Guest')}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 truncate">
            {language === 'ar' ? activeDiscipline.nameAr : activeDiscipline.nameEn}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'مستوى CEFR الحالي' : 'Current CEFR Levels'}
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-mono-data text-2xl font-bold text-blue-700 dark:text-blue-400">
              {profile?.proficiency.generalCEFR ?? '—'}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'عام' : 'General'} ·{' '}
              <span className="font-mono-data font-semibold text-slate-700 dark:text-slate-200">
                {profile?.proficiency.academicCEFR ?? '—'}
              </span>{' '}
              {language === 'ar' ? 'أكاديمي' : 'Academic'}
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            <Link to="/placement" className="text-blue-700 dark:text-blue-400 hover:underline">
              {latestPlacement
                ? language === 'ar'
                  ? `آخر اختبار: ${latestPlacement.overallPercentage}%`
                  : `Latest test: ${latestPlacement.overallPercentage}%`
                : language === 'ar'
                  ? 'أجرِ اختبار تحديد المستوى'
                  : 'Take Placement Test'}
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'تقدم المنهج' : 'Course Progress'}
          </div>
          <div className="mt-1.5 font-mono-data text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {overallPercentage}%
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {language === 'ar'
              ? `${completedLessonsCount} من ${totalLessonsCount} وحدة تعليمية`
              : `${completedLessonsCount} of ${totalLessonsCount} units completed`}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'المفردات والكتابة والتقييم' : 'Vocab, Drafts & Quizzes'}
          </div>
          <div className="mt-1.5 font-mono-data text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {learnedVocabCount}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {language === 'ar'
              ? `دفتر: ${notebookVocabCount} · مسودات: ${writingDrafts.length} · اختبارات: ${assessments.length}`
              : `Notebook: ${notebookVocabCount} · Drafts: ${writingDrafts.length} · Quizzes: ${assessments.length}`}
          </div>
        </div>
      </section>

      {/* Student Dashboard (Chart.js General vs. Academic Progress in Arabic) */}
      <StudentDashboard />

      {/* Academic Skill Radar/Bars & Recommended Next Step */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar'
                  ? 'أداء المهارات الأكاديمية'
                  : 'Academic Skill Performance'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'ar'
                  ? 'محسوب مباشرة من إنجازاتك المحفوظة محلياً'
                  : 'Calculated dynamically from locally stored progress'}
              </p>
            </div>
            <Link
              to="/assessments"
              className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'التقارير والشهادة' : 'Full Reports'}
            </Link>
          </div>

          <SkillProfileChart skills={skillStats} language={language} />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Compass className="w-4 h-4" />
              <span>
                {language === 'ar' ? 'الخطوة الموصى بها تالياً' : 'Recommended Next Step'}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar' ? recommendedStep.titleAr : recommendedStep.titleEn}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'ar' ? recommendedStep.descAr : recommendedStep.descEn}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to={recommendedStep.to}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors min-h-[40px]"
              >
                <span>{language === 'ar' ? 'الانتقال للدرس' : 'Open Lesson'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/path"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors min-h-[40px]"
              >
                {language === 'ar' ? 'عرض الخطة الكاملة' : 'View Full Path'}
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {language === 'ar'
                  ? 'الأمانة العلمية والبيانات المحلية'
                  : 'Academic Integrity & Local Storage'}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'ar'
                ? 'تُحفظ إنجازاتك على هذا المتصفح فقط (IndexedDB). قد يؤدي مسح بيانات المتصفح إلى فقدان التقدم، لذا يُنصح بتصدير نسخة احتياطية دورياً من صفحة الملف الشخصي.'
                : 'Your records live locally in this browser via IndexedDB. Clearing browser storage may erase progress; export periodic backups from Profile.'}
            </p>
            <Link
              to="/profile"
              className="inline-block text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
            >
              {language === 'ar' ? 'إدارة النسخ الاحتياطي ←' : 'Manage Backup & Profile →'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
