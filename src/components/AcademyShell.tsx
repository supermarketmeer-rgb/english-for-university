import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Compass,
  FileText,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  Route as RouteIcon,
  Settings,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';

export const AcademyShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { language, setLanguage, theme, toggleTheme, profile } = useAcademy();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const modules = CourseContentService.getModulesCatalog();

  const primaryNav = [
    {
      to: '/',
      labelAr: 'لوحة الطالب',
      labelEn: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      to: '/placement',
      labelAr: 'اختبار تحديد المستوى',
      labelEn: 'Placement Test',
      icon: Compass,
    },
    {
      to: '/path',
      labelAr: 'المسار الشخصي',
      labelEn: 'Learning Path',
      icon: RouteIcon,
    },
    {
      to: '/modules',
      labelAr: 'جميع الوحدات (A–K)',
      labelEn: 'All Modules (A–K)',
      icon: BookOpen,
    },
    {
      to: '/tools',
      labelAr: 'الأدوات المساعدة',
      labelEn: 'Academic Tools',
      icon: Wrench,
    },
    {
      to: '/exams',
      labelAr: 'الاختبارات الدولية',
      labelEn: 'IELTS & TOEFL',
      icon: Globe,
    },
    {
      to: '/assessments',
      labelAr: 'التقييمات والشهادة',
      labelEn: 'Assessments & Report',
      icon: Award,
    },
    {
      to: '/profile',
      labelAr: 'الملف والنسخ الاحتياطي',
      labelEn: 'Profile & Backup',
      icon: Settings,
    },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-slate-900">
      <div className="overflow-y-auto px-4 py-5 space-y-6">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-latin text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">
              ENGLISH FOR UNIVERSITY
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {language === 'ar'
                ? 'الأكاديمية الجامعية للبكالوريوس'
                : "Bachelor's Academic Academy"}
            </div>
          </div>
        </div>

        <nav className="space-y-1" aria-label="Main Navigation">
          {primaryNav.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {language === 'ar' ? item.labelAr : item.labelEn}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'الوحدات الدراسية' : 'Curriculum Modules'}
          </div>
          <div className="space-y-0.5">
            {modules.map((mod) => {
              const active = location.pathname === mod.route;
              return (
                <Link
                  key={mod.id}
                  to={mod.route}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs transition-colors min-h-[40px] ${
                    active
                      ? 'bg-slate-100 dark:bg-slate-800 text-blue-800 dark:text-blue-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="truncate">
                    {language === 'ar' ? mod.titleAr : mod.titleEn}
                  </span>
                  <span className="font-mono-data text-[11px] text-slate-400 shrink-0">
                    {mod.id}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors min-h-[40px]"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'ar' ? 'English UI' : 'الواجهة العربية'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="flex justify-center">
          <PWAInstallButton language={language} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 border-e border-slate-200 dark:border-slate-800 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile / Tablet Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full border-e border-slate-200 dark:border-slate-800 shadow-2xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="absolute top-3 end-3 p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Responsive Top Bar for Mobile, Tablet, iPad & Desktop */}
        <header className="sticky top-0 z-30 safe-top border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-3 sm:px-4 md:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              className="font-latin text-xs sm:text-base md:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate"
            >
              ENGLISH FOR UNIVERSITY
            </Link>
          </div>

          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link
              to="/"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'الرئيسية' : 'Dashboard'}
            </Link>
            <Link
              to="/modules"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'المناهج' : 'Modules'}
            </Link>
            <Link
              to="/tools"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'الأدوات' : 'Tools'}
            </Link>
            <Link
              to="/exams"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'الاختبارات' : 'Exams'}
            </Link>
            <Link
              to="/profile"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'ar' ? 'حسابي' : 'Profile'}
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton language={language} variant="header" />
            <Link
              to={profile ? '/path' : '/placement'}
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-3 sm:px-4 py-2 text-xs md:text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {profile
                ? language === 'ar'
                  ? 'متابعة المسار'
                  : 'Continue Path'
                : language === 'ar'
                  ? 'اختبار المستوى'
                  : 'Placement Test'}
            </Link>
          </div>
        </header>

        <main className="flex-1 px-3 sm:px-4 md:px-8 py-5 sm:py-6 md:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 px-4 md:px-8 pt-5 pb-24 lg:pb-5 text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="font-latin font-semibold text-slate-700 dark:text-slate-300">
                ENGLISH FOR UNIVERSITY
              </span>{' '}
              —{' '}
              {language === 'ar'
                ? 'الإصدار الجامعي المجاني للبكالوريوس (تخزين محلي IndexedDB · يعمل دون اتصال)'
                : "Free Bachelor's Degree Edition (Local IndexedDB · Offline-Ready)"}
            </div>
            <div className="flex items-center gap-4">
              <Link to="/profile" className="hover:underline">
                {language === 'ar' ? 'النسخ الاحتياطي' : 'Backup & Restore'}
              </Link>
              <Link to="/assessments" className="hover:underline">
                {language === 'ar' ? 'إقرار الاعتماد الأكاديمي' : 'Accreditation Notice'}
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile, Tablet & iPad Bottom Tab Bar */}
      <nav
        aria-label={language === 'ar' ? 'التنقل السريع' : 'Quick Navigation'}
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 safe-bottom border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur"
      >
        <div className="grid grid-cols-5 max-w-2xl mx-auto px-1 py-1">
          {[
            { to: '/', labelAr: 'الرئيسية', labelEn: 'Home', icon: LayoutDashboard },
            { to: '/modules', labelAr: 'الوحدات', labelEn: 'Modules', icon: BookOpen },
            { to: '/tools', labelAr: 'الأدوات', labelEn: 'Tools', icon: Wrench },
            { to: '/exams', labelAr: 'الاختبارات', labelEn: 'Exams', icon: Globe },
            { to: '/profile', labelAr: 'حسابي', labelEn: 'Profile', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 px-1 min-h-[52px] text-[11px] font-medium transition-colors ${
                  active
                    ? 'text-blue-700 dark:text-blue-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="truncate max-w-full">
                  {language === 'ar' ? item.labelAr : item.labelEn}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator language={language} />
    </div>
  );
};
