import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';
import { CEFRLevel } from '../types/academy';

export const ModulesHubPage: React.FC = () => {
  const { language, progress } = useAcademy();
  const modules = CourseContentService.getModulesCatalog();
  const [filterCEFR, setFilterCEFR] = useState<'ALL' | CEFRLevel>('ALL');

  const filtered =
    filterCEFR === 'ALL'
      ? modules
      : modules.filter((m) => m.targetCEFR === filterCEFR);

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            {language === 'ar' ? 'المنهج الأكاديمي المتكامل' : 'Complete Curriculum'}
          </div>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar'
              ? 'الوحدات التعليمية الرئيسية (A – K)'
              : 'All Learning Modules (A – K)'}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {language === 'ar'
              ? 'اختر أي وحدة للبدء أو المراجعة — جميع المواد متوفرة محلياً وتعمل دون اتصال بالإنترنت.'
              : 'Select any module to study or revise — all units are stored locally and available offline.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 self-start">
          {(['ALL', 'A2', 'B2', 'C1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilterCEFR(lvl)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                filterCEFR === lvl
                  ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {lvl === 'ALL' ? (language === 'ar' ? 'الكل' : 'All') : lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((mod) => {
          const completed = progress.filter(
            (p) => p.moduleId === mod.id && p.completed
          ).length;
          const pct = Math.min(
            100,
            Math.round((completed / Math.max(1, mod.totalUnits)) * 100)
          );

          return (
            <Link
              key={mod.id}
              to={mod.route}
              className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-blue-600 transition-colors"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-data">
                  {mod.code} · CEFR {mod.targetCEFR} · {mod.totalUnits}{' '}
                  {language === 'ar' ? 'وحدة/درس' : 'units'}
                </div>
                <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {language === 'ar' ? mod.titleAr : mod.titleEn}
                </h2>
                <p className="mt-1.5 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'ar' ? mod.subtitleAr : mod.subtitleEn}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    {language === 'ar'
                      ? `المكتمل: ${completed}/${mod.totalUnits} (${pct}%)`
                      : `Completed: ${completed}/${mod.totalUnits} (${pct}%)`}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400">
                    <span>{language === 'ar' ? 'دخول' : 'Open'}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-700 dark:bg-blue-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
