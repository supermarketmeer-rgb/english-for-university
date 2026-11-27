import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AppLanguage, ExerciseItem } from '../types/academy';

interface ExerciseRunnerProps {
  items: ExerciseItem[];
  language: AppLanguage;
  titleAr?: string;
  titleEn?: string;
  onComplete?: (score: number, maxScore: number) => void;
}

export const ExerciseRunner: React.FC<ExerciseRunnerProps> = ({
  items,
  language,
  titleAr = 'تدريبات وتقييم فوري',
  titleEn = 'Interactive Practice & Check',
  onComplete,
}) => {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const correctCount = items.reduce(
    (acc, q) => (selected[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete?.(correctCount, items.length);
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {language === 'ar' ? titleAr : titleEn}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {language === 'ar'
              ? `${items.length} أسئلة تفاعلية مع تصحيح وشرح فوري`
              : `${items.length} interactive items with immediate explanation`}
          </p>
        </div>

        {submitted && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-blue-700 dark:text-blue-400 tabular-nums">
              {language === 'ar'
                ? `النتيجة: ${correctCount} / ${items.length}`
                : `Score: ${correctCount} / ${items.length}`}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'إعادة المحاولة' : 'Retry'}</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-5 space-y-6">
        {items.map((item, idx) => {
          const userChoice = selected[item.id];
          const isCorrect = userChoice === item.correctIndex;

          return (
            <div
              key={item.id}
              className="pb-5 border-b border-slate-100 dark:border-slate-800/70 last:border-b-0 last:pb-0"
            >
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {language === 'ar' ? `السؤال ${idx + 1}` : `Question ${idx + 1}`}
              </div>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {item.questionAr}
              </p>
              <p
                dir="ltr"
                className="font-latin mt-1.5 text-base font-semibold text-slate-900 dark:text-slate-100 text-left"
              >
                {item.questionEn}
              </p>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5" dir="ltr">
                {item.options.map((opt, optIdx) => {
                  const isPicked = userChoice === optIdx;
                  const isAnswer = item.correctIndex === optIdx;

                  let btnClass =
                    'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:border-blue-500';
                  if (submitted) {
                    if (isAnswer) {
                      btnClass =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isPicked && !isAnswer) {
                      btnClass =
                        'border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    }
                  } else if (isPicked) {
                    btnClass =
                      'border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-100 font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setSelected((prev) => ({ ...prev, [item.id]: optIdx }))
                      }
                      className={`font-latin text-left px-4 py-3 rounded-lg border text-sm transition-colors min-h-[44px] flex items-center justify-between gap-2 ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {submitted && isAnswer && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {submitted && isPicked && !isAnswer && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-3 rounded-lg px-4 py-3 text-xs leading-relaxed border ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <span className="font-bold">
                    {isCorrect
                      ? language === 'ar'
                        ? 'إجابة صحيحة: '
                        : 'Correct: '
                      : language === 'ar'
                        ? 'التوضيح العلمي: '
                        : 'Explanation: '}
                  </span>
                  <span>
                    {language === 'ar' ? item.explanationAr : item.explanationEn}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-6 flex items-center justify-end">
          <button
            type="button"
            disabled={Object.keys(selected).length < items.length}
            onClick={handleSubmit}
            className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors min-h-[44px]"
          >
            {language === 'ar' ? 'تصحيح الإجابات وحفظ النتيجة' : 'Check Answers & Save'}
          </button>
        </div>
      )}
    </div>
  );
};
