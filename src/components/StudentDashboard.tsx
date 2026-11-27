import React, { useEffect, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';
import {
  GeneralVsAcademicBreakdown,
  StudentProgressService,
} from '../services/StudentProgressService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export const StudentDashboard: React.FC = () => {
  const { progress, theme } = useAcademy();
  const [breakdown, setBreakdown] = useState<GeneralVsAcademicBreakdown | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const modulesCatalog = CourseContentService.getModulesCatalog();
      const data = await StudentProgressService.getGeneralVsAcademicBreakdown(
        modulesCatalog
      );
      if (mounted) {
        setBreakdown(data);
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [progress]);

  if (loading || !breakdown) {
    return (
      <section
        dir="rtl"
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-500 dark:text-slate-400"
      >
        جاري تحميل تحليلات لوحة الطالب من IndexedDB...
      </section>
    );
  }

  const isDark = theme === 'dark';
  const textColor = isDark ? '#CBD5E1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const allModules = [...breakdown.generalModules, ...breakdown.academicModules];

  const barData = {
    labels: allModules.map((m) => `وحدة ${m.moduleId}: ${m.titleAr}`),
    datasets: [
      {
        label: 'المسار التأسيسي العام (A–F)',
        data: allModules.map((m) => (m.category === 'general' ? m.percentage : 0)),
        backgroundColor: '#1D4ED8',
        borderRadius: 6,
      },
      {
        label: 'المسار الأكاديمي المتخصص (G–K)',
        data: allModules.map((m) => (m.category === 'academic' ? m.percentage : 0)),
        backgroundColor: '#B45309',
        borderRadius: 6,
      },
    ],
  };

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        rtl: true,
        labels: {
          color: textColor,
          font: {
            family: 'IBM Plex Sans Arabic, system-ui, sans-serif',
            size: 12,
          },
        },
      },
      tooltip: {
        rtl: true,
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y ?? 0}%`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: textColor,
          font: {
            family: 'IBM Plex Sans Arabic, system-ui, sans-serif',
            size: 11,
          },
          maxRotation: 30,
          minRotation: 0,
        },
        grid: { display: false },
      },
      y: {
        stacked: true,
        min: 0,
        max: 100,
        ticks: {
          color: textColor,
          callback: (value) => `${value}%`,
        },
        grid: { color: gridColor },
      },
    },
  };

  const doughnutData = {
    labels: [
      'إنجاز المسار العام (%)',
      'إنجاز المسار الأكاديمي (%)',
      'المتبقي في المنهج (%)',
    ],
    datasets: [
      {
        data: [
          breakdown.generalPercentage,
          breakdown.academicPercentage,
          Math.max(
            0,
            200 - breakdown.generalPercentage - breakdown.academicPercentage
          ),
        ],
        backgroundColor: ['#1D4ED8', '#B45309', isDark ? '#1E293B' : '#E2E8F0'],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '66%',
    plugins: {
      legend: {
        position: 'bottom',
        rtl: true,
        labels: {
          color: textColor,
          font: {
            family: 'IBM Plex Sans Arabic, system-ui, sans-serif',
            size: 11,
          },
          padding: 14,
        },
      },
      tooltip: {
        rtl: true,
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <section
      dir="rtl"
      aria-label="لوحة تقدم الطالب التحليلية"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            لوحة الطالب التحليلية: الإنجليزية العامة مقابل الأكاديمية
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            يتم احتساب جميع النسب والمؤشرات مباشرةً من سجل تقدمك المخزن في IndexedDB.
          </p>
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
          إجمالي وقت الدراسة المسجل:{' '}
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {breakdown.totalStudyMinutes} دقيقة
          </span>
        </div>
      </div>

      {/* General vs Academic Comparison Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            المسار التأسيسي العام (الوحدات A–F)
          </div>
          <div className="mt-1.5 text-2xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
            {breakdown.generalPercentage}%
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {breakdown.generalCompletedUnits} من {breakdown.generalTotalUnits} وحدة مكتملة
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            المسار الأكاديمي والتخصصي (الوحدات G–K)
          </div>
          <div className="mt-1.5 text-2xl font-bold text-amber-700 dark:text-amber-400 tabular-nums">
            {breakdown.academicPercentage}%
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {breakdown.academicCompletedUnits} من {breakdown.academicTotalUnits} وحدة مكتملة
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            الإنجاز التراكمي الكلي للأكاديمية
          </div>
          <div className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {breakdown.overallPercentage}%
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {breakdown.generalCompletedUnits + breakdown.academicCompletedUnits} من{' '}
            {breakdown.generalTotalUnits + breakdown.academicTotalUnits} إجمالي الوحدات
          </div>
        </div>
      </div>

      {/* Chart.js Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 rounded-lg bg-slate-50/70 dark:bg-slate-800/30 p-4 flex flex-col">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
            نسبة الإنجاز التفصيلية عبر الوحدات الدراسية (A – K)
          </h3>
          <div className="relative h-72 w-full">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        <div className="lg:col-span-4 rounded-lg bg-slate-50/70 dark:bg-slate-800/30 p-4 flex flex-col">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
            توازن المسار العام مقابل الأكاديمي
          </h3>
          <div className="relative h-72 w-full">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      {/* Arabic Insights Calculated from IndexedDB */}
      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 space-y-2">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          رؤى وتوصيات تعليمية مبنية على بياناتك
        </h3>
        <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 list-disc list-inside">
          {breakdown.insightsAr.map((insight, idx) => (
            <li key={idx}>{insight}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
