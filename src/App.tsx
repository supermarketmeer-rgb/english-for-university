/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AcademyShell } from './components/AcademyShell';
import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { AcademicListeningPage } from './pages/AcademicListeningPage';
import { AcademicReadingPage } from './pages/AcademicReadingPage';
import { AcademicSpeakingPage } from './pages/AcademicSpeakingPage';
import { AcademicToolsPage } from './pages/AcademicToolsPage';
import { AcademicWritingPage } from './pages/AcademicWritingPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { CareerEnglishPage } from './pages/CareerEnglishPage';
import { DashboardPage } from './pages/DashboardPage';
import { DisciplinesPage } from './pages/DisciplinesPage';
import { ExamsPrepPage } from './pages/ExamsPrepPage';
import { FoundationGrammarModulePage } from './pages/FoundationGrammarModulePage';
import { LearningPathPage } from './pages/LearningPathPage';
import { ModulesHubPage } from './pages/ModulesHubPage';
import { PlacementTestPage } from './pages/PlacementTestPage';
import { PresentationSkillsPage } from './pages/PresentationSkillsPage';
import { ProfileBackupPage } from './pages/ProfileBackupPage';
import { ResearchLiteracyPage } from './pages/ResearchLiteracyPage';
import { VocabularyBuilderPage } from './pages/VocabularyBuilderPage';

function AppRoutes() {
  const { loading } = useAcademy();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-sm">
        Loading ENGLISH FOR UNIVERSITY...
      </div>
    );
  }

  return (
    <AcademyShell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/placement" element={<PlacementTestPage />} />
        <Route path="/path" element={<LearningPathPage />} />
        <Route path="/modules" element={<ModulesHubPage />} />
        <Route path="/module/A" element={<FoundationGrammarModulePage moduleId="A" />} />
        <Route path="/module/B" element={<VocabularyBuilderPage />} />
        <Route path="/module/C" element={<FoundationGrammarModulePage moduleId="C" />} />
        <Route path="/module/D" element={<AcademicReadingPage />} />
        <Route path="/module/E" element={<AcademicListeningPage />} />
        <Route path="/module/F" element={<AcademicSpeakingPage />} />
        <Route path="/module/G" element={<AcademicWritingPage />} />
        <Route path="/module/H" element={<PresentationSkillsPage />} />
        <Route path="/module/I" element={<ResearchLiteracyPage />} />
        <Route path="/module/J" element={<CareerEnglishPage />} />
        <Route path="/module/K" element={<DisciplinesPage />} />
        <Route path="/tools" element={<AcademicToolsPage />} />
        <Route path="/exams" element={<ExamsPrepPage />} />
        <Route path="/assessments" element={<AssessmentsPage />} />
        <Route path="/profile" element={<ProfileBackupPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AcademyShell>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AcademyProvider>
        <AppRoutes />
      </AcademyProvider>
    </HashRouter>
  );
}
