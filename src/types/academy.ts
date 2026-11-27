export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type AppLanguage = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';

export type ModuleId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K';

export type DisciplineId =
  | 'business'
  | 'accounting'
  | 'economics'
  | 'banking'
  | 'law'
  | 'medicine'
  | 'engineering'
  | 'cs-it'
  | 'education'
  | 'literature'
  | 'political-science'
  | 'social-sciences'
  | 'agriculture'
  | 'environmental';

export interface ProficiencyBreakdown {
  generalCEFR: CEFRLevel;
  academicCEFR: CEFRLevel;
  disciplineCEFR: CEFRLevel;
}

export interface StudentProfile {
  id: string;
  nickname: string;
  discipline: DisciplineId;
  learningGoals: string[];
  proficiency: ProficiencyBreakdown;
  preferredLanguage: AppLanguage;
  createdAt: string;
  updatedAt: string;
}

export interface LessonProgressRecord {
  lessonId: string;
  moduleId: ModuleId;
  completed: boolean;
  score: number;
  maxScore: number;
  timeSpentMinutes: number;
  lastAccessedAt: string;
  completedAt?: string;
}

export type SRSDifficulty = 'easy' | 'medium' | 'hard';

export interface VocabularySrsRecord {
  termId: string;
  inNotebook: boolean;
  mastered: boolean;
  repetition: number;
  intervalDays: number;
  easeFactor: number;
  lastDifficulty?: SRSDifficulty;
  lapses?: number;
  nextReviewAt: string;
  lastReviewedAt?: string;
  notes?: string;
}

export interface DailyReviewQueueSummary {
  dueTermIds: string[];
  upcomingRecords: VocabularySrsRecord[];
  stats: {
    dueCount: number;
    hardCount: number;
    mediumCount: number;
    easyCount: number;
    masteredCount: number;
    reviewedTodayCount: number;
  };
}

export interface AssessmentQuestion {
  id: string;
  skill:
    | 'vocabulary'
    | 'grammar'
    | 'reading'
    | 'listening'
    | 'sentence-construction'
    | 'academic-vocabulary'
    | 'academic-reading'
    | 'writing'
    | 'speaking';
  cefrLevel: CEFRLevel;
  promptEn: string;
  promptAr: string;
  passageEn?: string;
  audioScriptEn?: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface AssessmentAttempt {
  id: string;
  type: 'placement' | 'lesson' | 'module' | 'cefr' | 'exam' | 'final';
  referenceId: string;
  titleAr: string;
  titleEn: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  estimatedCEFR?: CEFRLevel;
  skillScores: Record<string, { correct: number; total: number }>;
  weakAreas: string[];
  recommendedRevisionIds: string[];
  completedAt: string;
}

export interface PersonalizedStep {
  stepNumber: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  targetRoute: string;
  moduleId: ModuleId;
  targetLevel: CEFRLevel;
}

export interface PlacementResult {
  id: string;
  generalCEFR: CEFRLevel;
  academicCEFR: CEFRLevel;
  recommendedStartLevel: CEFRLevel;
  overallPercentage: number;
  skillBreakdown: Record<string, { correct: number; total: number; percentage: number }>;
  strengthsAr: string[];
  weaknessesAr: string[];
  academicGapsAr: string[];
  writingSample?: string;
  writingFeedbackAr?: string;
  personalizedPath: PersonalizedStep[];
  completedAt: string;
}

export interface WritingDraft {
  id: string;
  unitId: string;
  title: string;
  content: string;
  wordCount: number;
  selfChecklist: Record<string, boolean>;
  automatedChecks: {
    hasTopicStructure: boolean;
    academicConnectorsCount: number;
    informalContractionsCount: number;
    hedgingCount: number;
    estimatedScore: number;
    feedbackAr: string[];
    feedbackEn: string[];
  };
  updatedAt: string;
}

export interface ExerciseItem {
  id: string;
  type: 'mcq' | 'fill-blank' | 'error-correction';
  questionEn: string;
  questionAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface GrammarOrFoundationLesson {
  id: string;
  moduleId: 'A' | 'C';
  cefrLevel: CEFRLevel;
  order: number;
  titleEn: string;
  titleAr: string;
  topicTag: string;
  estimatedMinutes: number;
  objectivesAr: string[];
  objectivesEn: string[];
  explanationAr: string[];
  explanationEn: string[];
  examples: {
    english: string;
    arabic: string;
    noteAr?: string;
  }[];
  commonMistakes: {
    incorrect: string;
    correct: string;
    reasonAr: string;
  }[];
  exercises: ExerciseItem[];
  assessment: ExerciseItem[];
}

export type VocabCategory =
  | 'general-academic'
  | 'university-admin'
  | 'research-methodology'
  | 'education'
  | 'business-management'
  | 'economics-finance'
  | 'accounting'
  | 'law'
  | 'medicine-health'
  | 'engineering'
  | 'information-technology'
  | 'social-sciences'
  | 'environmental-studies'
  | 'statistics-mathematics';

export interface VocabularyItem {
  id: string;
  word: string;
  partOfSpeech: string;
  phonetic: string;
  arabicMeaning: string;
  englishDefinition: string;
  academicExample: string;
  collocations: string[];
  relatedTerms: string[];
  category: VocabCategory;
  cefrLevel: CEFRLevel;
  practiceQuestion: ExerciseItem;
}

export interface ReadingPassage {
  id: string;
  cefrLevel: CEFRLevel;
  category: string;
  categoryAr: string;
  titleEn: string;
  titleAr: string;
  arabicIntro: string;
  passageEn: string[];
  authorClaimEn: string;
  evidenceExampleEn: string;
  sourceReliabilityNoteAr: string;
  keyVocabulary: {
    term: string;
    phonetic: string;
    meaningAr: string;
    definitionEn: string;
  }[];
  comprehensionQuestions: ExerciseItem[];
  criticalThinkingPromptAr: string;
  modelSummaryEn: string;
}

export interface ListeningTrack {
  id: string;
  cefrLevel: CEFRLevel;
  format: 'lecture' | 'discussion' | 'classroom' | 'presentation' | 'interview' | 'seminar' | 'professional';
  formatAr: string;
  titleEn: string;
  titleAr: string;
  contextAr: string;
  durationLabel: string;
  segments: {
    speaker: string;
    textEn: string;
  }[];
  keyTerms: { term: string; meaningAr: string }[];
  noteTakingPromptsAr: string[];
  questions: ExerciseItem[];
}

export interface SpeakingLesson {
  id: string;
  cefrLevel: CEFRLevel;
  titleEn: string;
  titleAr: string;
  scenarioAr: string;
  keyExpressions: {
    phraseEn: string;
    usageAr: string;
    register: 'Formal Academic' | 'Semi-Formal Seminar';
  }[];
  dialogue: {
    speaker: string;
    lineEn: string;
    noteAr: string;
  }[];
  pronunciationFocus: {
    targetPhrase: string;
    phonetic: string;
    tipAr: string;
  }[];
  practicePromptEn: string;
  practicePromptAr: string;
  selfChecklistAr: string[];
}

export interface WritingUnit {
  id: string;
  level: 1 | 2 | 3 | 4 | 5;
  levelTitleAr: string;
  levelTitleEn: string;
  cefrLevel: CEFRLevel;
  titleEn: string;
  titleAr: string;
  topicsCoveredAr: string[];
  guidanceAr: string[];
  guidanceEn: string[];
  modelExcerptEn: string;
  academicIntegrityNoteAr: string;
  promptTitleEn: string;
  promptInstructionsAr: string;
  promptInstructionsEn: string;
  minWords: number;
  rubricChecklistAr: string[];
}

export interface PresentationUnit {
  id: string;
  disciplineLabelAr: string;
  disciplineLabelEn: string;
  cefrLevel: CEFRLevel;
  titleEn: string;
  titleAr: string;
  objectivesAr: string[];
  slideOutline: {
    slideNumber: number;
    slideTitleEn: string;
    conciseBulletsEn: string[];
    speakerScriptEn: string;
    deliveryTipAr: string;
  }[];
  usefulExpressions: { phraseEn: string; functionAr: string }[];
  qaPractice: { questionEn: string; modelAnswerEn: string }[];
  selfChecklistAr: string[];
}

export interface ResearchLiteracyUnit {
  id: string;
  titleEn: string;
  titleAr: string;
  cefrLevel: CEFRLevel;
  summaryAr: string;
  keyPrinciplesAr: string[];
  keyPrinciplesEn: string[];
  comparisonPoints?: {
    criterionAr: string;
    credibleEn: string;
    unreliableEn: string;
  }[];
  exercises: ExerciseItem[];
}

export interface CareerUnit {
  id: string;
  category: 'cv' | 'cover-letter' | 'email' | 'interview' | 'meetings' | 'negotiation' | 'report';
  titleEn: string;
  titleAr: string;
  cefrLevel: CEFRLevel;
  guidanceAr: string[];
  templateEn: string;
  keyPhrases: { phraseEn: string; meaningAr: string }[];
  exercises: ExerciseItem[];
}

export interface DisciplineInfo {
  id: DisciplineId;
  nameEn: string;
  nameAr: string;
  status: 'complete' | 'foundational-scheduled';
  statusNoteAr: string;
  statusNoteEn: string;
  overviewAr: string;
  overviewEn: string;
  vocabulary: {
    term: string;
    phonetic: string;
    arabic: string;
    definitionEn: string;
    exampleEn: string;
  }[];
  academicExpressions: { phraseEn: string; meaningAr: string }[];
  readingTitleEn: string;
  readingPassageEn: string[];
  caseStudyTitleEn: string;
  caseStudySummaryAr: string;
  sampleReportExcerptEn: string;
  exercises: ExerciseItem[];
}

export interface ExamPrepConfig {
  id: 'ielts-academic' | 'toefl-ibt' | 'cambridge-b2' | 'cambridge-c1';
  nameEn: string;
  nameAr: string;
  targetCEFR: CEFRLevel;
  disclaimerAr: string;
  disclaimerEn: string;
  formatSections: {
    skill: string;
    skillAr: string;
    durationMinutes: number;
    descriptionAr: string;
    timeStrategyAr: string;
  }[];
  practiceQuestions: AssessmentQuestion[];
  writingTaskPromptEn: string;
  writingTaskTipsAr: string[];
  speakingPromptEn: string;
}

export interface BackupPayload {
  schemaVersion: number;
  exportedAt: string;
  appName: 'ENGLISH FOR UNIVERSITY';
  profile: StudentProfile | null;
  progress: LessonProgressRecord[];
  vocabulary: VocabularySrsRecord[];
  assessments: AssessmentAttempt[];
  writingDrafts: WritingDraft[];
  placementHistory: PlacementResult[];
}
