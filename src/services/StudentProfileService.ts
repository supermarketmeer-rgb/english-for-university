import {
  AppLanguage,
  CEFRLevel,
  DisciplineId,
  ProficiencyBreakdown,
  StudentProfile,
} from '../types/academy';
import { storageAdapter } from './StorageAdapter';

const ACTIVE_PROFILE_ID = 'local-student-primary';

export const StudentProfileService = {
  async getProfile(): Promise<StudentProfile | null> {
    return storageAdapter.get<StudentProfile>('profile', ACTIVE_PROFILE_ID);
  },

  async createOrUpdateProfile(input: {
    nickname: string;
    discipline: DisciplineId;
    learningGoals: string[];
    preferredLanguage?: AppLanguage;
    proficiency?: ProficiencyBreakdown;
  }): Promise<StudentProfile> {
    const existing = await this.getProfile();
    const now = new Date().toISOString();

    const profile: StudentProfile = {
      id: ACTIVE_PROFILE_ID,
      nickname: input.nickname.trim() || 'طالب جامعي',
      discipline: input.discipline,
      learningGoals: input.learningGoals,
      preferredLanguage: input.preferredLanguage ?? existing?.preferredLanguage ?? 'ar',
      proficiency: input.proficiency ??
        existing?.proficiency ?? {
          generalCEFR: 'A2',
          academicCEFR: 'A2',
          disciplineCEFR: 'A2',
        },
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };

    await storageAdapter.put('profile', profile);
    return profile;
  },

  async updateProficiency(updates: Partial<ProficiencyBreakdown>): Promise<StudentProfile | null> {
    const existing = await this.getProfile();
    if (!existing) return null;

    const updated: StudentProfile = {
      ...existing,
      proficiency: {
        ...existing.proficiency,
        ...updates,
      },
      updatedAt: new Date().toISOString(),
    };

    await storageAdapter.put('profile', updated);
    return updated;
  },

  async updateDiscipline(discipline: DisciplineId): Promise<StudentProfile | null> {
    const existing = await this.getProfile();
    if (!existing) return null;

    const updated: StudentProfile = {
      ...existing,
      discipline,
      updatedAt: new Date().toISOString(),
    };

    await storageAdapter.put('profile', updated);
    return updated;
  },

  getNextTargetLevel(current: CEFRLevel): CEFRLevel {
    const order: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const idx = order.indexOf(current);
    return order[Math.min(idx + 1, order.length - 1)];
  },
};
