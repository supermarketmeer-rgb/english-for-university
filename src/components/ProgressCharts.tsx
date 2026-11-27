import React from 'react';
import { AppLanguage } from '../types/academy';

interface ModuleChartDatum {
  code: string;
  labelAr: string;
  labelEn: string;
  percentage: number;
}

export const ModuleProgressChart: React.FC<{
  data: ModuleChartDatum[];
  language: AppLanguage;
}> = ({ data, language }) => {
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.code} className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
              <span className="font-mono-data text-slate-500 dark:text-slate-400 me-2">
                {item.code}
              </span>
              {language === 'ar' ? item.labelAr : item.labelEn}
            </span>
            <span className="font-mono-data font-semibold text-slate-700 dark:text-slate-300 tabular-nums shrink-0">
              {item.percentage}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
              style={{ width: `${Math.max(item.percentage, 0)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

interface SkillBarDatum {
  labelAr: string;
  labelEn: string;
  value: number;
}

export const SkillProfileChart: React.FC<{
  skills: SkillBarDatum[];
  language: AppLanguage;
}> = ({ skills, language }) => {
  const maxHeight = 110;
  const barWidth = 36;
  const gap = 24;
  const width = skills.length * (barWidth + gap) + gap;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} 165`}
        className="w-full min-w-[340px] max-w-full h-auto"
        role="img"
        aria-label={language === 'ar' ? 'مخطط المهارات الأكاديمية' : 'Academic Skills Chart'}
      >
        {[0, 50, 100].map((tick) => {
          const y = 20 + maxHeight - (tick / 100) * maxHeight;
          return (
            <g key={tick}>
              <line
                x1={8}
                y1={y}
                x2={width - 8}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray="3 3"
              />
            </g>
          );
        })}

        {skills.map((s, idx) => {
          const x = gap + idx * (barWidth + gap);
          const barH = Math.max(4, Math.round((s.value / 100) * maxHeight));
          const y = 20 + maxHeight - barH;
          return (
            <g key={s.labelEn}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={6}
                className="fill-blue-700 dark:fill-blue-500"
              />
              <text
                x={x + barWidth / 2}
                y={y - 6}
                textAnchor="middle"
                className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold font-mono-data"
              >
                {s.value}%
              </text>
              <text
                x={x + barWidth / 2}
                y={150}
                textAnchor="middle"
                className="fill-slate-600 dark:fill-slate-400 text-[10px] font-medium"
              >
                {language === 'ar' ? s.labelAr : s.labelEn}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
