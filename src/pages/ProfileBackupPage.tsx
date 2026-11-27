import React, { useRef, useState } from 'react';
import { AlertCircle, CloudOff, Download, Upload } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BackupRestoreService } from '../services/BackupRestoreService';
import { CourseContentService } from '../services/CourseContentService';
import { SyncService } from '../services/SyncService';
import { DisciplineId } from '../types/academy';

const AVAILABLE_GOALS = [
  { id: 'understand-lectures', ar: 'فهم المحاضرات الجامعية بالإنجليزية', en: 'Understand English lectures' },
  { id: 'read-research', ar: 'قراءة الأبحاث والمصادر العلمية', en: 'Read scholarly papers' },
  { id: 'graduation-project', ar: 'كتابة التقارير ومشروع التخرج', en: 'Write reports & graduation thesis' },
  { id: 'presentations', ar: 'إلقاء العروض التقديمية بثقة', en: 'Deliver academic presentations' },
  { id: 'career-exams', ar: 'الاستعداد للاختبارات الدولية وسوق العمل', en: 'Prepare for IELTS/TOEFL & career' },
];

export const ProfileBackupPage: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    profile,
    saveProfile,
    refreshAll,
  } = useAcademy();

  const disciplines = CourseContentService.getDisciplines();
  const syncStatus = SyncService.getStatus();

  const [nickname, setNickname] = useState(profile?.nickname ?? '');
  const [discipline, setDiscipline] = useState<DisciplineId>(
    profile?.discipline ?? 'business'
  );
  const [goals, setGoals] = useState<string[]>(
    profile?.learningGoals ?? ['فهم المحاضرات الجامعية بالإنجليزية']
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toggleGoal = (goalLabel: string) => {
    setGoals((prev) =>
      prev.includes(goalLabel)
        ? prev.filter((g) => g !== goalLabel)
        : [...prev, goalLabel]
    );
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setStatusMessage('');
    await saveProfile({
      nickname: nickname.trim() || 'طالب جامعي',
      discipline,
      learningGoals: goals,
    });
    setStatusMessage(
      language === 'ar'
        ? 'تم حفظ ملفك المحلي وتفضيلاتك في IndexedDB بنجاح.'
        : 'Local student profile saved in IndexedDB.'
    );
  };

  const handleExportBackup = async () => {
    setErrorMessage('');
    const payload = await BackupRestoreService.exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `english-for-university-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage(
      language === 'ar'
        ? 'تم تنزيل ملف النسخة الاحتياطية (JSON) بنجاح.'
        : 'JSON backup file downloaded successfully.'
    );
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage('');
    setStatusMessage('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await BackupRestoreService.restoreBackup(parsed);
      await refreshAll();
      setStatusMessage(
        language === 'ar'
          ? 'تمت استعادة النسخة الاحتياطية وتحديث جميع سجلاتك المحلية.'
          : 'Backup restored successfully across all local stores.'
      );
    } catch {
      setErrorMessage(
        language === 'ar'
          ? 'ملف النسخة الاحتياطية غير صالح أو تالف.'
          : 'Invalid or corrupted backup JSON file.'
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          {language === 'ar'
            ? 'الخصوصية والتخزين المحلي IndexedDB'
            : 'Privacy-First Local IndexedDB Profile'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الملف الشخصي والنسخ الاحتياطي'
            : 'Student Profile & Backup Restore'}
        </h1>
      </div>

      {/* Mandatory Arabic Storage Limitations Warning */}
      <section className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>
            {language === 'ar'
              ? 'تنبيهات مهمة حول حفظ بياناتك محلياً'
              : 'Important Local Storage Notices'}
          </span>
        </div>
        <ul className="space-y-1 text-xs text-amber-950 dark:text-amber-200 list-disc list-inside leading-relaxed">
          <li>يتم حفظ ملفك وتقدمك على هذا الجهاز وهذا المتصفح فقط دون الحاجة لبريد إلكتروني أو رقم هاتف.</li>
          <li>قد يؤدي مسح بيانات المتصفح أو ذاكرة التخزين المؤقت للموقع إلى فقدان التقدم المحفوظ.</li>
          <li>لا تتم مزامنة التقدم تلقائياً بين الأجهزة المختلفة (مثل الحاسوب وiPad) في هذا الإصدار المجاني.</li>
          <li>يُنصح بتصدير نسخة احتياطية دورياً والاحتفاظ بها لاستعادتها عند الحاجة.</li>
        </ul>
      </section>

      {statusMessage && (
        <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
          {statusMessage}
        </div>
      )}
      {errorMessage && (
        <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-semibold text-rose-900 dark:text-rose-200">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
        >
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar' ? 'بيانات الطالب المحلية' : 'Local Student Details'}
          </h2>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {language === 'ar'
                ? 'الاسم المستعار (لا نطلب بريداً أو رقم هاتف)'
                : 'Nickname (No email or phone required)'}
            </label>
            <input
              type="text"
              required
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={language === 'ar' ? 'مثال: سارة - كلية الهندسة' : 'e.g., Sara - Engineering'}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm min-h-[44px]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'التخصص الجامعي' : 'Academic Discipline'}
            </label>
            <select
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value as DisciplineId)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm min-h-[44px]"
            >
              {disciplines.map((d) => (
                <option key={d.id} value={d.id}>
                  {language === 'ar' ? `${d.nameAr} (${d.nameEn})` : d.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'الأهداف الدراسية' : 'Learning Objectives'}
            </div>
            <div className="space-y-2">
              {AVAILABLE_GOALS.map((g) => {
                const label = language === 'ar' ? g.ar : g.en;
                return (
                  <label key={g.id} className="flex items-center gap-2.5 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={goals.includes(g.ar) || goals.includes(g.en)}
                      onChange={() => toggleGoal(g.ar)}
                      className="rounded border-slate-300 text-blue-700"
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
          >
            {language === 'ar' ? 'حفظ التعديلات' : 'Save Profile'}
          </button>
        </form>

        {/* Preferences + Backup & Future Sync */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar' ? 'اللغة والمظهر' : 'Interface Language & Theme'}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={`rounded-lg border py-2.5 text-xs font-semibold min-h-[44px] ${
                  language === 'ar'
                    ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-200'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                العربية (RTL)
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`font-latin rounded-lg border py-2.5 text-xs font-semibold min-h-[44px] ${
                  language === 'en'
                    ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-200'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                English (LTR)
              </button>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
            >
              {theme === 'dark'
                ? language === 'ar'
                  ? 'التبديل إلى الوضع النهاري الفاتح'
                  : 'Switch to Light Mode'
                : language === 'ar'
                  ? 'التبديل إلى الوضع الليلي الداكن'
                  : 'Switch to Dark Mode'}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'ar'
                ? 'تصدير واستعادة النسخة الاحتياطية'
                : 'Backup Export & Restore'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'ar'
                ? 'احتفظ بنسخة JSON من دروسك ومفرداتك ومسودات الكتابة لنقلها إلى جهاز آخر أو استعادتها لاحقاً.'
                : 'Download a full JSON snapshot of your IndexedDB progress, vocabulary notebook, assessments, and writing drafts.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleExportBackup}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                <span>{language === 'ar' ? 'تصدير نسخة (JSON)' : 'Export Backup'}</span>
              </button>

              <label className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer min-h-[44px]">
                <Upload className="w-4 h-4" />
                <span>{language === 'ar' ? 'استعادة نسخة' : 'Restore Backup'}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
            <CloudOff className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar'
                  ? 'حالة المزامنة السحابية المستقبلية'
                  : 'Future Cloud Sync Architecture'}
              </div>
              <p className="mt-1">
                {language === 'ar'
                  ? `الوضع الحالي: محلي بالكامل (${syncStatus.mode}) — مهيأ معمارياً للانتقال السحابي المستقبلي دون إعادة بناء الوحدات.`
                  : `Current mode: ${syncStatus.mode}. Storage adapter is decoupled for future cloud migration.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
