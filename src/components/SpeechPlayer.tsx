import React, { useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { SpeechService } from '../services/SpeechService';
import { AppLanguage } from '../types/academy';

interface SpeechPlayerProps {
  text: string;
  language: AppLanguage;
  compact?: boolean;
  labelAr?: string;
  labelEn?: string;
}

export const SpeechPlayer: React.FC<SpeechPlayerProps> = ({
  text,
  language,
  compact = false,
  labelAr = 'استماع للنطق',
  labelEn = 'Listen',
}) => {
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState<number>(1.0);
  const supported = SpeechService.isSpeechSynthesisSupported();

  const handlePlayToggle = () => {
    if (playing) {
      SpeechService.stop();
      setPlaying(false);
      return;
    }

    setPlaying(true);
    const started = SpeechService.speak(text, {
      rate,
      lang: 'en-US',
      onEnd: () => setPlaying(false),
      onError: () => setPlaying(false),
    });
    if (!started) setPlaying(false);
  };

  if (!supported) {
    return (
      <span className="text-xs text-slate-500 dark:text-slate-400">
        {language === 'ar'
          ? 'النطق الصوتي التلقائي غير مدعوم في هذا المتصفح'
          : 'Browser text-to-speech unavailable'}
      </span>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handlePlayToggle}
        className={`inline-flex items-center gap-2 rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-1.5 text-xs min-h-[36px]' : 'px-4 py-2 text-xs font-semibold min-h-[40px]'
        } ${
          playing
            ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200'
            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-600'
        }`}
      >
        {playing ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        <span>
          {playing
            ? language === 'ar'
              ? 'إيقاف الصوت'
              : 'Stop Audio'
            : language === 'ar'
              ? labelAr
              : labelEn}
        </span>
      </button>

      {!compact && (
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1"
          role="group"
          aria-label="Playback Speed"
        >
          {[0.75, 1.0, 1.25].map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => setRate(spd)}
              className={`font-mono-data px-2.5 py-1 text-xs rounded-md transition-colors ${
                rate === spd
                  ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 font-semibold shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
