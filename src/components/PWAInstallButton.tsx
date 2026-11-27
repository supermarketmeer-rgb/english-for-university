import React, { useState } from 'react';
import { Download, MonitorDown, Share, Smartphone, Tablet, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { AppLanguage } from '../types/academy';

interface PWAInstallButtonProps {
  language: AppLanguage;
  variant?: 'header' | 'sidebar';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  variant = 'sidebar',
}) => {
  const { isInstallable, isInstalled, isIOS, platform, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Automatically hide once the app is installed or running in standalone PWA mode
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const label =
    language === 'ar'
      ? variant === 'header'
        ? 'تثبيت التطبيق'
        : isIOS
          ? 'تثبيت على iPad / iPhone'
          : 'تثبيت التطبيق على جهازك'
      : variant === 'header'
        ? 'Install App'
        : isIOS
          ? 'Install on iPad / iPhone'
          : 'Install App';

  const Icon = isIOS
    ? Tablet
    : platform === 'android'
      ? Smartphone
      : variant === 'header'
        ? Download
        : MonitorDown;

  const buttonClasses =
    variant === 'header'
      ? 'inline-flex items-center justify-center gap-1.5 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/60 px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-blue-800 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-blue-900/70 transition-colors whitespace-nowrap shrink-0 min-h-[40px]'
      : 'w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 min-h-[44px] shadow-xs';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        title={label}
        className={buttonClasses}
      >
        <Icon className="w-4 h-4 shrink-0" />
        {variant === 'header' ? (
          <>
            <span className="sm:hidden">{language === 'ar' ? 'تثبيت' : 'Install'}</span>
            <span className="hidden sm:inline">{label}</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {isIOS ? (
                    <Share className="w-4 h-4" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {isIOS
                    ? language === 'ar'
                      ? 'تثبيت التطبيق على iPad و iPhone'
                      : 'Install on iPad & iPhone'
                    : language === 'ar'
                      ? 'تثبيت التطبيق على الحاسوب أو التابلت'
                      : 'Install on PC or Tablet'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                <li>
                  {language === 'ar'
                    ? 'افتح الموقع في متصفح Safari ثم اضغط على أيقونة المشاركة (Share) في الشريط العلوي أو السفلي.'
                    : 'Open this site in Safari and tap the Share icon in the toolbar.'}
                </li>
                <li>
                  {language === 'ar'
                    ? 'اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).'
                    : 'Scroll down and tap "Add to Home Screen".'}
                </li>
                <li>
                  {language === 'ar'
                    ? 'اضغط "إضافة" (Add) وسيظهر التطبيق كأيقونة مستقلة ويعمل دون إنترنت.'
                    : 'Tap "Add". The app will appear on your Home Screen and work offline.'}
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                <li>
                  {language === 'ar'
                    ? 'افتح الموقع عبر متصفح Google Chrome أو Microsoft Edge.'
                    : 'Open this site in Google Chrome or Microsoft Edge.'}
                </li>
                <li>
                  {language === 'ar'
                    ? 'اضغط على أيقونة التثبيت (⊕) في شريط العنوان أو من قائمة المتصفح (⋮) اختر "تثبيت التطبيق" (Install App).'
                    : 'Click the Install icon in the address bar, or open the browser menu (⋮) and choose "Install App".'}
                </li>
                <li>
                  {language === 'ar'
                    ? 'بعد التثبيت وفتح التطبيق، سيختفي زر التثبيت تلقائياً.'
                    : 'Once installed and opened, the Install button will disappear automatically.'}
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
            >
              {language === 'ar' ? 'فهمت' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
