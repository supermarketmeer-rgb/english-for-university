import { ModuleMetadata } from '../content/modulesMeta';
import { LessonProgressRecord, ModuleId } from '../types/academy';
import { storageAdapter } from './StorageAdapter';

export const GENERAL_MODULE_IDS: ModuleId[] = ['A', 'B', 'C', 'D', 'E', 'F'];
export const ACADEMIC_MODULE_IDS: ModuleId[] = ['G', 'H', 'I', 'J', 'K'];

export interface ModuleProgressMetric {
  moduleId: ModuleId;
  category: 'general' | 'academic';
  titleAr: string;
  titleEn: string;
  completedCount: number;
  totalUnits: number;
  percentage: number;
  averageScore: number;
  timeSpentMinutes: number;
}

export interface GeneralVsAcademicBreakdown {
  generalModules: ModuleProgressMetric[];
  academicModules: ModuleProgressMetric[];
  generalPercentage: number;
  academicPercentage: number;
  overallPercentage: number;
  generalCompletedUnits: number;
  generalTotalUnits: number;
  academicCompletedUnits: number;
  academicTotalUnits: number;
  totalStudyMinutes: number;
  insightsAr: string[];
}

export const StudentProgressService = {
  async getAllProgress(): Promise<LessonProgressRecord[]> {
    return storageAdapter.getAll<LessonProgressRecord>('progress');
  },

  async getLessonProgress(lessonId: string): Promise<LessonProgressRecord | null> {
    return storageAdapter.get<LessonProgressRecord>('progress', lessonId);
  },

  async recordLessonActivity(params: {
    lessonId: string;
    moduleId: ModuleId;
    completed: boolean;
    score: number;
    maxScore: number;
    timeSpentMinutes?: number;
  }): Promise<LessonProgressRecord> {
    const existing = await this.getLessonProgress(params.lessonId);
    const now = new Date().toISOString();

    const record: LessonProgressRecord = {
      lessonId: params.lessonId,
      moduleId: params.moduleId,
      completed: existing?.completed || params.completed,
      score: Math.max(existing?.score ?? 0, params.score),
      maxScore: params.maxScore,
      timeSpentMinutes:
        (existing?.timeSpentMinutes ?? 0) + (params.timeSpentMinutes ?? 10),
      lastAccessedAt: now,
      completedAt:
        existing?.completedAt ?? (params.completed ? now : undefined),
    };

    await storageAdapter.put('progress', record);
    return record;
  },

  async getModuleCompletionStats(
    moduleId: ModuleId,
    totalLessonsInModule: number
  ): Promise<{ completedCount: number; percentage: number; averageScore: number }> {
    const all = await this.getAllProgress();
    const moduleRecords = all.filter((r) => r.moduleId === moduleId);
    const completed = moduleRecords.filter((r) => r.completed);

    const avgScore =
      completed.length > 0
        ? Math.round(
            completed.reduce(
              (acc, r) => acc + (r.maxScore > 0 ? (r.score / r.maxScore) * 100 : 100),
              0
            ) / completed.length
          )
        : 0;

    const percentage =
      totalLessonsInModule > 0
        ? Math.min(100, Math.round((completed.length / totalLessonsInModule) * 100))
        : 0;

    return {
      completedCount: completed.length,
      percentage,
      averageScore: avgScore,
    };
  },

  async getGeneralVsAcademicBreakdown(
    modulesCatalog: ModuleMetadata[]
  ): Promise<GeneralVsAcademicBreakdown> {
    const all = await this.getAllProgress();

    const buildMetric = (mod: ModuleMetadata): ModuleProgressMetric => {
      const records = all.filter((r) => r.moduleId === mod.id);
      const completed = records.filter((r) => r.completed);
      const avgScore =
        completed.length > 0
          ? Math.round(
              completed.reduce(
                (acc, r) =>
                  acc + (r.maxScore > 0 ? (r.score / r.maxScore) * 100 : 100),
                0
              ) / completed.length
            )
          : 0;
      const percentage =
        mod.totalUnits > 0
          ? Math.min(100, Math.round((completed.length / mod.totalUnits) * 100))
          : 0;
      const timeSpentMinutes = records.reduce(
        (acc, r) => acc + (r.timeSpentMinutes ?? 0),
        0
      );

      return {
        moduleId: mod.id,
        category: GENERAL_MODULE_IDS.includes(mod.id) ? 'general' : 'academic',
        titleAr: mod.titleAr,
        titleEn: mod.titleEn,
        completedCount: completed.length,
        totalUnits: mod.totalUnits,
        percentage,
        averageScore: avgScore,
        timeSpentMinutes,
      };
    };

    const metrics = modulesCatalog.map(buildMetric);
    const generalModules = metrics.filter((m) => m.category === 'general');
    const academicModules = metrics.filter((m) => m.category === 'academic');

    const generalCompletedUnits = generalModules.reduce(
      (s, m) => s + m.completedCount,
      0
    );
    const generalTotalUnits = generalModules.reduce((s, m) => s + m.totalUnits, 0);
    const academicCompletedUnits = academicModules.reduce(
      (s, m) => s + m.completedCount,
      0
    );
    const academicTotalUnits = academicModules.reduce(
      (s, m) => s + m.totalUnits,
      0
    );

    const generalPercentage =
      generalTotalUnits > 0
        ? Math.min(100, Math.round((generalCompletedUnits / generalTotalUnits) * 100))
        : 0;
    const academicPercentage =
      academicTotalUnits > 0
        ? Math.min(100, Math.round((academicCompletedUnits / academicTotalUnits) * 100))
        : 0;

    const totalAllUnits = generalTotalUnits + academicTotalUnits;
    const totalAllCompleted = generalCompletedUnits + academicCompletedUnits;
    const overallPercentage =
      totalAllUnits > 0
        ? Math.min(100, Math.round((totalAllCompleted / totalAllUnits) * 100))
        : 0;

    const totalStudyMinutes = metrics.reduce((s, m) => s + m.timeSpentMinutes, 0);

    // Dynamic Arabic pedagogical insights calculated purely from IndexedDB data
    const insightsAr: string[] = [];
    if (totalAllCompleted === 0) {
      insightsAr.push(
        'لم تبدأ بعد بتسجيل دروس مكتملة في قاعدة البيانات المحلية؛ ابدأ بالوحدة A أو اختبار تحديد المستوى لبناء خطك البياني.'
      );
    } else {
      if (generalPercentage > academicPercentage + 15) {
        insightsAr.push(
          `تقدمك في المهارات العامة (${generalPercentage}%) يتفوق على المسار الأكاديمي (${academicPercentage}%)؛ يُنصح بالانتقال تدريجياً إلى الكتابة البحثية (G) ومهارات العرض (H).`
        );
      } else if (academicPercentage > generalPercentage + 15) {
        insightsAr.push(
          `أداؤك في الوحدات الأكاديمية (${academicPercentage}%) متقدم مقارنةً بالتأسيس العام (${generalPercentage}%)؛ راجع القواعد التأسيسية والمفردات لترسيخ الدقة اللغوية.`
        );
      } else {
        insightsAr.push(
          `توازن جيد بين المسار التأسيسي العام (${generalPercentage}%) والمسار الأكاديمي التخصصي (${academicPercentage}%).`
        );
      }

      const strongest = [...metrics].sort((a, b) => b.percentage - a.percentage)[0];
      if (strongest && strongest.percentage > 0) {
        insightsAr.push(
          `أعلى وحدة إنجازاً لديك حالياً هي "${strongest.titleAr}" بنسبة ${strongest.percentage}% وبمتوسط درجات ${strongest.averageScore}%.`
        );
      }

      const untouched = metrics.find((m) => m.completedCount === 0);
      if (untouched) {
        insightsAr.push(
          `وحدة مقترحة للاستكشاف التالي: "${untouched.titleAr}" (الوحدة ${untouched.moduleId}) لتنويع مهاراتك الجامعية.`
        );
      }
    }

    return {
      generalModules,
      academicModules,
      generalPercentage,
      academicPercentage,
      overallPercentage,
      generalCompletedUnits,
      generalTotalUnits,
      academicCompletedUnits,
      academicTotalUnits,
      totalStudyMinutes,
      insightsAr,
    };
  },
};
