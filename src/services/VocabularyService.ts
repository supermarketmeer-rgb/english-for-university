import {
  DailyReviewQueueSummary,
  SRSDifficulty,
  VocabularySrsRecord,
} from '../types/academy';
import {
  SRSIntervalPreview,
  SpacedRepetitionEngine,
} from './SpacedRepetitionEngine';
import { storageAdapter } from './StorageAdapter';

export const VocabularyService = {
  async getAllRecords(): Promise<VocabularySrsRecord[]> {
    return storageAdapter.getAll<VocabularySrsRecord>('vocabulary');
  },

  async getRecord(termId: string): Promise<VocabularySrsRecord | null> {
    return storageAdapter.get<VocabularySrsRecord>('vocabulary', termId);
  },

  async toggleNotebook(termId: string): Promise<VocabularySrsRecord> {
    const existing = await this.getRecord(termId);
    const record: VocabularySrsRecord = existing
      ? { ...existing, inNotebook: !existing.inNotebook }
      : {
          termId,
          inNotebook: true,
          mastered: false,
          repetition: 0,
          intervalDays: 0,
          easeFactor: 2.5,
          nextReviewAt: new Date().toISOString(),
        };

    await storageAdapter.put('vocabulary', record);
    const all = await this.getAllRecords();
    SpacedRepetitionEngine.syncQueueSnapshotToLocalStorage(all);
    return record;
  },

  /**
   * Rates a vocabulary item as 'easy', 'medium', or 'hard', calculates its next
   * scheduled review date, persists it to IndexedDB, and mirrors the queue
   * snapshot to localStorage.
   */
  async rateWordDifficulty(
    termId: string,
    difficulty: SRSDifficulty
  ): Promise<VocabularySrsRecord> {
    const existing = await this.getRecord(termId);
    const nextRecord = SpacedRepetitionEngine.computeNextSchedule(
      existing
        ? existing
        : {
            termId,
            inNotebook: false,
            mastered: false,
            repetition: 0,
            intervalDays: 0,
            easeFactor: 2.5,
            nextReviewAt: new Date().toISOString(),
          },
      difficulty
    );
    nextRecord.termId = termId;

    await storageAdapter.put('vocabulary', nextRecord);
    const all = await this.getAllRecords();
    SpacedRepetitionEngine.syncQueueSnapshotToLocalStorage(all);
    return nextRecord;
  },

  /**
   * Backwards-compatible numeric quality wrapper (1 -> hard, 3 -> medium, 5 -> easy).
   */
  async recordReview(
    termId: string,
    quality: 1 | 3 | 5
  ): Promise<VocabularySrsRecord> {
    const difficulty: SRSDifficulty =
      quality === 1 ? 'hard' : quality === 3 ? 'medium' : 'easy';
    return this.rateWordDifficulty(termId, difficulty);
  },

  previewNextIntervals(record: VocabularySrsRecord | null): SRSIntervalPreview {
    return SpacedRepetitionEngine.previewIntervals(record);
  },

  async getDailyReviewQueue(
    allTermIds: string[],
    now: Date = new Date()
  ): Promise<DailyReviewQueueSummary> {
    const records = await this.getAllRecords();
    return SpacedRepetitionEngine.buildDailyQueue(allTermIds, records, now);
  },

  async getDueTermsCount(allTermIds: string[]): Promise<number> {
    const queue = await this.getDailyReviewQueue(allTermIds);
    return queue.stats.dueCount;
  },
};
