import { DISCIPLINES_CATALOG } from '../content/disciplines';
import { EXAMS_CONFIG } from '../content/exams';
import { MODULE_A_LESSONS } from '../content/moduleA';
import { MODULE_B_VOCABULARY, VOCAB_CATEGORIES } from '../content/moduleB';
import { MODULE_C_LESSONS } from '../content/moduleC';
import { MODULE_D_READINGS } from '../content/moduleD';
import { MODULE_E_TRACKS } from '../content/moduleE';
import { MODULE_F_LESSONS } from '../content/moduleF';
import { GRADUATION_PROJECT_STRUCTURE, MODULE_G_UNITS } from '../content/moduleG';
import { MODULE_H_PRESENTATIONS } from '../content/moduleH';
import { MODULE_I_UNITS } from '../content/moduleI';
import { MODULE_J_UNITS } from '../content/moduleJ';
import { CEFR_DESCRIPTORS, MODULES_CATALOG } from '../content/modulesMeta';
import { PLACEMENT_QUESTIONS } from '../content/placementTest';
import { DisciplineId, ModuleId } from '../types/academy';

export const CourseContentService = {
  getModulesCatalog: () => MODULES_CATALOG,
  getCEFRDescriptors: () => CEFR_DESCRIPTORS,
  getPlacementQuestions: () => PLACEMENT_QUESTIONS,

  getModuleALessons: () => MODULE_A_LESSONS,
  getModuleBVocabulary: () => MODULE_B_VOCABULARY,
  getVocabCategories: () => VOCAB_CATEGORIES,
  getModuleCLessons: () => MODULE_C_LESSONS,
  getModuleDReadings: () => MODULE_D_READINGS,
  getModuleETracks: () => MODULE_E_TRACKS,
  getModuleFLessons: () => MODULE_F_LESSONS,
  getModuleGUnits: () => MODULE_G_UNITS,
  getGraduationProjectStructure: () => GRADUATION_PROJECT_STRUCTURE,
  getModuleHPresentations: () => MODULE_H_PRESENTATIONS,
  getModuleIUnits: () => MODULE_I_UNITS,
  getModuleJUnits: () => MODULE_J_UNITS,

  getDisciplines: () => DISCIPLINES_CATALOG,
  getDisciplineById: (id: DisciplineId) =>
    DISCIPLINES_CATALOG.find((d) => d.id === id) ?? DISCIPLINES_CATALOG[0],

  getExamsConfig: () => EXAMS_CONFIG,

  getTotalTrackableUnitsCount(): number {
    return (
      MODULE_A_LESSONS.length +
      MODULE_B_VOCABULARY.length +
      MODULE_C_LESSONS.length +
      MODULE_D_READINGS.length +
      MODULE_E_TRACKS.length +
      MODULE_F_LESSONS.length +
      MODULE_G_UNITS.length +
      MODULE_H_PRESENTATIONS.length +
      MODULE_I_UNITS.length +
      MODULE_J_UNITS.length +
      DISCIPLINES_CATALOG.length
    );
  },

  getTotalUnitsForModule(moduleId: ModuleId): number {
    const mod = MODULES_CATALOG.find((m) => m.id === moduleId);
    return mod?.totalUnits ?? 1;
  },
};
