import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnalyticsService } from '../services/AnalyticsService';
import { AssessmentService } from '../services/AssessmentService';
import { LocalStoragePreferences } from '../services/StorageAdapter';
import { StudentProfileService } from '../services/StudentProfileService';
import { StudentProgressService } from '../services/StudentProgressService';
import { VocabularyService } from '../services/VocabularyService';
import { WritingAssessmentService } from '../services/WritingAssessmentService';
import {
  AppLanguage,
  AssessmentAttempt,
  DisciplineId,
  LessonProgressRecord,
  ModuleId,
  PlacementResult,
  SRSDifficulty,
  StudentProfile,
  ThemeMode,
  VocabularySrsRecord,
  WritingDraft,
} from '../types/academy';

interface AcademyContextValue {
  loading: boolean;
  language: AppLanguage;
  theme: ThemeMode;
  profile: StudentProfile | null;
  progress: LessonProgressRecord[];
  vocabRecords: VocabularySrsRecord[];
  assessments: AssessmentAttempt[];
  placementHistory: PlacementResult[];
  writingDrafts: WritingDraft[];
  setLanguage: (lang: AppLanguage) => void;
  toggleTheme: () => void;
  refreshAll: () => Promise<void>;
  saveProfile: (input: {
    nickname: string;
    discipline: DisciplineId;
    learningGoals: string[];
  }) => Promise<StudentProfile>;
  recordLessonProgress: (params: {
    lessonId: string;
    moduleId: ModuleId;
    completed: boolean;
    score: number;
    maxScore: number;
    timeSpentMinutes?: number;
  }) => Promise<void>;
  toggleVocabNotebook: (termId: string) => Promise<void>;
  reviewVocabTerm: (termId: string, quality: 1 | 3 | 5) => Promise<void>;
  rateVocabDifficulty: (termId: string, difficulty: SRSDifficulty) => Promise<void>;
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [loading, setLoading] = useState(true);
  const [language, setLanguageState] = useState<AppLanguage>(() =>
    LocalStoragePreferences.get<AppLanguage>('language', 'ar')
  );
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    LocalStoragePreferences.get<ThemeMode>('theme', 'light')
  );

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [progress, setProgress] = useState<LessonProgressRecord[]>([]);
  const [vocabRecords, setVocabRecords] = useState<VocabularySrsRecord[]>([]);
  const [assessments, setAssessments] = useState<AssessmentAttempt[]>([]);
  const [placementHistory, setPlacementHistory] = useState<PlacementResult[]>([]);
  const [writingDrafts, setWritingDrafts] = useState<WritingDraft[]>([]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = language;
    html.dir = language === 'ar' ? 'rtl' : 'ltr';
    LocalStoragePreferences.set('language', language);
  }, [language]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    LocalStoragePreferences.set('theme', theme);
  }, [theme]);

  const refreshAll = useCallback(async () => {
    const [p, prog, voc, assm, place, drafts] = await Promise.all([
      StudentProfileService.getProfile(),
      StudentProgressService.getAllProgress(),
      VocabularyService.getAllRecords(),
      AssessmentService.getAllAttempts(),
      AssessmentService.getPlacementHistory(),
      WritingAssessmentService.getAllDrafts(),
    ]);
    setProfile(p);
    setProgress(prog);
    setVocabRecords(voc);
    setAssessments(assm);
    setPlacementHistory(place);
    setWritingDrafts(drafts);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      await refreshAll();
      AnalyticsService.trackEvent('app_visit');
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [refreshAll]);

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const saveProfile = async (input: {
    nickname: string;
    discipline: DisciplineId;
    learningGoals: string[];
  }) => {
    const saved = await StudentProfileService.createOrUpdateProfile({
      ...input,
      preferredLanguage: language,
    });
    setProfile(saved);
    return saved;
  };

  const recordLessonProgress = async (params: {
    lessonId: string;
    moduleId: ModuleId;
    completed: boolean;
    score: number;
    maxScore: number;
    timeSpentMinutes?: number;
  }) => {
    await StudentProgressService.recordLessonActivity(params);
    if (params.completed) {
      AnalyticsService.trackEvent('lesson_completed', { moduleId: params.moduleId });
    }
    const updated = await StudentProgressService.getAllProgress();
    setProgress(updated);
  };

  const toggleVocabNotebook = async (termId: string) => {
    await VocabularyService.toggleNotebook(termId);
    const updated = await VocabularyService.getAllRecords();
    setVocabRecords(updated);
  };

  const reviewVocabTerm = async (termId: string, quality: 1 | 3 | 5) => {
    await VocabularyService.recordReview(termId, quality);
    const updated = await VocabularyService.getAllRecords();
    setVocabRecords(updated);
  };

  const rateVocabDifficulty = async (termId: string, difficulty: SRSDifficulty) => {
    await VocabularyService.rateWordDifficulty(termId, difficulty);
    const updated = await VocabularyService.getAllRecords();
    setVocabRecords(updated);
  };

  return (
    <AcademyContext.Provider
      value={{
        loading,
        language,
        theme,
        profile,
        progress,
        vocabRecords,
        assessments,
        placementHistory,
        writingDrafts,
        setLanguage,
        toggleTheme,
        refreshAll,
        saveProfile,
        recordLessonProgress,
        toggleVocabNotebook,
        reviewVocabTerm,
        rateVocabDifficulty,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}
