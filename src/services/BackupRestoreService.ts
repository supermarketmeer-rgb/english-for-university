import {
  AssessmentAttempt,
  BackupPayload,
  LessonProgressRecord,
  PlacementResult,
  StudentProfile,
  VocabularySrsRecord,
  WritingDraft,
} from '../types/academy';
import { storageAdapter } from './StorageAdapter';

const CURRENT_SCHEMA_VERSION = 1;

export const BackupRestoreService = {
  async exportBackup(): Promise<BackupPayload> {
    const profiles = await storageAdapter.getAll<StudentProfile>('profile');
    const progress = await storageAdapter.getAll<LessonProgressRecord>('progress');
    const vocabulary = await storageAdapter.getAll<VocabularySrsRecord>('vocabulary');
    const assessments = await storageAdapter.getAll<AssessmentAttempt>('assessments');
    const writingDrafts = await storageAdapter.getAll<WritingDraft>('writingDrafts');
    const placementHistory =
      await storageAdapter.getAll<PlacementResult>('placementHistory');

    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      appName: 'ENGLISH FOR UNIVERSITY',
      profile: profiles[0] ?? null,
      progress,
      vocabulary,
      assessments,
      writingDrafts,
      placementHistory,
    };
  },

  validateBackup(data: unknown): data is BackupPayload {
    if (!data || typeof data !== 'object') return false;
    const candidate = data as Partial<BackupPayload>;
    return (
      candidate.appName === 'ENGLISH FOR UNIVERSITY' &&
      typeof candidate.schemaVersion === 'number' &&
      Array.isArray(candidate.progress) &&
      Array.isArray(candidate.vocabulary) &&
      Array.isArray(candidate.assessments) &&
      Array.isArray(candidate.writingDrafts) &&
      Array.isArray(candidate.placementHistory)
    );
  },

  async restoreBackup(payload: BackupPayload): Promise<void> {
    if (!this.validateBackup(payload)) {
      throw new Error('Invalid backup file format.');
    }

    await storageAdapter.clearAll();

    if (payload.profile) {
      await storageAdapter.put('profile', payload.profile);
    }

    for (const item of payload.progress) {
      await storageAdapter.put('progress', item);
    }
    for (const item of payload.vocabulary) {
      await storageAdapter.put('vocabulary', item);
    }
    for (const item of payload.assessments) {
      await storageAdapter.put('assessments', item);
    }
    for (const item of payload.writingDrafts) {
      await storageAdapter.put('writingDrafts', item);
    }
    for (const item of payload.placementHistory) {
      await storageAdapter.put('placementHistory', item);
    }
  },
};
