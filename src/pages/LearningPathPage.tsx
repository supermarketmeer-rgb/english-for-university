import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildPersonalizedPath } from '../services/AssessmentService';
import { CourseContentService } from '../services/CourseContentService';

export const LearningPathPage: React.FC = () => {
  const { language, placementHistory, progress, profile } = useAcademy();
  const latestPlacement = placementHistory[0];
  const cefrDescriptors = CourseContentService.getCEFRDescriptors();

  const currentLevel =
    latestPlacement?.recommendedStartLevel ??
    profile?.proficiency.generalCEFR ??
    'A2';

  const steps =
    latestPlacement?.personalizedPath ?? buildPersonalizedPath(currentLevel);

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            CEFR {currentLevel} ·{' '}
            {language === 'ar' ? 'خطة تدرج أكاديمي' : 'Personalized Sequence'}
          </div>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar'
              ? 'مسار التعلم الشخصي الموصى به'
              : 'Your Personalized Learning Path'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {cefrDescriptors[currentLevel].languageModeAr}{' '}
            {language === 'ar'
              ? 'يمكنك مراجعة أي وحدة سابقة أو إعادة التقييمات في أي وقت دون إجبارك على تكرار ما أتقنته.'
              : 'You may review earlier modules or jump ahead freely without forced repetition.'}
          </p>
        </div>

        <Link
          to="/placement"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <Compass className="w-4 h-4" />
          <span>
            {latestPlacement
              ? language === 'ar'
                ? 'تحديث المستوى عبر الاختبار'
                : 'Recalibrate via Test'
              : language === 'ar'
                ? 'أجرِ اختبار تحديد المستوى'
                : 'Take Placement Test'}
          </span>
        </Link>
      </div>

      <div className="space-y-3">
        {steps.map((step) => {
          const completedInModule = progress.filter(
            (p) => p.moduleId === step.moduleId && p.completed
          ).length;

          return (
            <div
              key={step.stepNumber}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="font-mono-data flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-slate-200">
                  {String(step.stepNumber).padStart(2, '0')}
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Module {step.moduleId} · Target {step.targetLevel}
                  </div>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
                    {language === 'ar' ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-slate-600 dark:text-slate-300">
                    {language === 'ar' ? step.descriptionAr : step.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {completedInModule > 0 && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {language === 'ar'
                        ? `${completedInModule} مكتمل`
                        : `${completedInModule} done`}
                    </span>
                  </span>
                )}
                <Link
                  to={step.targetRoute}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors min-h-[40px]"
                >
                  <span>{language === 'ar' ? 'فتح الوحدة' : 'Open'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
