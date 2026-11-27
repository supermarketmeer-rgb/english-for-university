import {
  DailyReviewQueueSummary,
  SRSDifficulty,
  VocabularySrsRecord,
} from '../types/academy';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const LOCAL_QUEUE_STORAGE_KEY = 'efu_srs_daily_schedule_v1';

export interface SRSIntervalPreview {
  hardDays: number;
  mediumDays: number;
  easyDays: number;
}

/**
 * Simple, deterministic Spaced-Repetition Engine (SM-2 Lite)
 * supporting 'easy' | 'medium' | 'hard' student ratings and
 * compatible with both IndexedDB and localStorage persistence.
 */
export const SpacedRepetitionEngine = {
  computeNextSchedule(
    existing: VocabularySrsRecord | null,
    difficulty: SRSDifficulty,
    now: Date = new Date()
  ): VocabularySrsRecord {
    const prevReps = existing?.repetition ?? 0;
    const prevInterval = existing?.intervalDays ?? 0;
    const prevEase = existing?.easeFactor ?? 2.5;
    const prevLapses = existing?.lapses ?? 0;

    let repetition = prevReps;
    let intervalDays = prevInterval;
    let easeFactor = prevEase;
    let lapses = prevLapses;

    if (difficulty === 'hard') {
      // Reset streak and schedule prompt reappearance next day
      repetition = 0;
      intervalDays = 1;
      easeFactor = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
      lapses += 1;
    } else if (difficulty === 'medium') {
      if (prevReps === 0) intervalDays = 1;
      else if (prevReps === 1) intervalDays = 3;
      else intervalDays = Math.max(3, Math.round(prevInterval * 1.6));
      repetition = prevReps + 1;
      easeFactor = Math.max(1.3, Number((prevEase - 0.02).toFixed(2)));
    } else {
      // 'easy'
      if (prevReps === 0) intervalDays = 4;
      else if (prevReps === 1) intervalDays = 7;
      else intervalDays = Math.max(7, Math.round(prevInterval * prevEase * 1.25));
      repetition = prevReps + 1;
      easeFactor = Math.min(3.0, Number((prevEase + 0.15).toFixed(2)));
    }

    const nextReviewDate = new Date(now.getTime() + intervalDays * MS_PER_DAY);

    return {
      termId: existing?.termId ?? '',
      inNotebook: existing?.inNotebook ?? false,
      mastered: repetition >= 2 && difficulty !== 'hard',
      repetition,
      intervalDays,
      easeFactor,
      lastDifficulty: difficulty,
      lapses,
      nextReviewAt: nextReviewDate.toISOString(),
      lastReviewedAt: now.toISOString(),
      notes: existing?.notes,
    };
  },

  previewIntervals(
    existing: VocabularySrsRecord | null,
    now: Date = new Date()
  ): SRSIntervalPreview {
    return {
      hardDays: this.computeNextSchedule(existing, 'hard', now).intervalDays,
      mediumDays: this.computeNextSchedule(existing, 'medium', now).intervalDays,
      easyDays: this.computeNextSchedule(existing, 'easy', now).intervalDays,
    };
  },

  buildDailyQueue(
    allTermIds: string[],
    records: VocabularySrsRecord[],
    now: Date = new Date()
  ): DailyReviewQueueSummary {
    const recordMap = new Map(records.map((r) => [r.termId, r]));
    const nowIso = now.toISOString();
    const todayPrefix = nowIso.slice(0, 10);

    // Prioritize previously 'hard' due terms first, then unreviewed, then medium/easy
    const dueTermIds = allTermIds
      .filter((id) => {
        const rec = recordMap.get(id);
        if (!rec) return true;
        return rec.nextReviewAt <= nowIso;
      })
      .sort((a, b) => {
        const recA = recordMap.get(a);
        const recB = recordMap.get(b);
        const priority = (r?: VocabularySrsRecord) => {
          if (!r) return 1;
          if (r.lastDifficulty === 'hard') return 0;
          if (r.lastDifficulty === 'medium') return 2;
          return 3;
        };
        const diff = priority(recA) - priority(recB);
        if (diff !== 0) return diff;
        return (recA?.nextReviewAt ?? '').localeCompare(recB?.nextReviewAt ?? '');
      });

    const upcomingRecords = records
      .filter((r) => r.nextReviewAt > nowIso)
      .sort((a, b) => a.nextReviewAt.localeCompare(b.nextReviewAt));

    const stats = {
      dueCount: dueTermIds.length,
      hardCount: records.filter((r) => r.lastDifficulty === 'hard').length,
      mediumCount: records.filter((r) => r.lastDifficulty === 'medium').length,
      easyCount: records.filter((r) => r.lastDifficulty === 'easy').length,
      masteredCount: records.filter((r) => r.mastered).length,
      reviewedTodayCount: records.filter((r) =>
        r.lastReviewedAt?.startsWith(todayPrefix)
      ).length,
    };

    return {
      dueTermIds,
      upcomingRecords,
      stats,
    };
  },

  /**
   * Mirrors lightweight daily SRS schedule metadata to localStorage so it
   * remains fast and compatible with pure localStorage environments.
   */
  syncQueueSnapshotToLocalStorage(records: VocabularySrsRecord[]): void {
    try {
      if (typeof localStorage === 'undefined') return;
      const compact = records.map((r) => ({
        termId: r.termId,
        lastDifficulty: r.lastDifficulty,
        intervalDays: r.intervalDays,
        nextReviewAt: r.nextReviewAt,
        mastered: r.mastered,
      }));
      localStorage.setItem(LOCAL_QUEUE_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore quota errors cleanly
    }
  },
};
