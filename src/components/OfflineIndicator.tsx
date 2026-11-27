import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { AppLanguage } from '../types/academy';

export const OfflineIndicator: React.FC<{ language: AppLanguage }> = ({
  language,
}) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 lg:bottom-4 start-4 end-4 sm:end-auto max-w-[calc(100vw-2rem)] z-50 flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/90 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:text-amber-100 shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {language === 'ar'
          ? 'وضع عدم الاتصال — يتم استخدام المحتوى والتقدم المخزنين محلياً'
          : 'Offline Mode — Using locally cached content and progress'}
      </span>
    </div>
  );
};
