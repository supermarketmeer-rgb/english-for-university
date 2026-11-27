import {
  AssessmentAttempt,
  AssessmentQuestion,
  CEFRLevel,
  PersonalizedStep,
  PlacementResult,
} from '../types/academy';
import { storageAdapter } from './StorageAdapter';

const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export function buildPersonalizedPath(level: CEFRLevel): PersonalizedStep[] {
  if (level === 'A1' || level === 'A2') {
    return [
      {
        stepNumber: 1,
        titleAr: 'مراجعة أساسيات الإنجليزية العامة وبناء الجملة',
        titleEn: 'General English Revision & Sentence Structure',
        descriptionAr: 'تثبيت الأزمنة الأساسية، أدوات التعريف، وتكوين الأسئلة الجامعية.',
        descriptionEn: 'Consolidate core tenses, articles, and academic question formation.',
        targetRoute: '/module/A',
        moduleId: 'A',
        targetLevel: 'A2',
      },
      {
        stepNumber: 2,
        titleAr: 'القواعد التأسيسية والأفعال الناقصة',
        titleEn: 'Essential Grammar & Modal Verbs',
        descriptionAr: 'إتقان المبني للمجهول البسيط، الجمل الشرطية، وأفعال المودال.',
        descriptionEn: 'Master basic passive voice, conditionals, and modal verbs.',
        targetRoute: '/module/C',
        moduleId: 'C',
        targetLevel: 'A2',
      },
      {
        stepNumber: 3,
        titleAr: 'تأسيس المفردات الأكاديمية (التكرار المتباعد)',
        titleEn: 'Academic Vocabulary Foundations (SRS)',
        descriptionAr: 'حفظ أهم 30 مفردة أكاديمية وبحثية باستخدام نظام المراجعة المتباعدة.',
        descriptionEn: 'Acquire core academic and research vocabulary via spaced repetition.',
        targetRoute: '/module/B',
        moduleId: 'B',
        targetLevel: 'B1',
      },
      {
        stepNumber: 4,
        titleAr: 'التدريب التدريجي على القراءة الأكاديمية',
        titleEn: 'Progressive Academic Reading Practice',
        descriptionAr: 'استخراج الفكرة الرئيسية والتفاصيل الداعمة من نصوص جامعية مبسطة.',
        descriptionEn: 'Identify main ideas and supporting details in accessible academic passages.',
        targetRoute: '/module/D',
        moduleId: 'D',
        targetLevel: 'B1',
      },
      {
        stepNumber: 5,
        titleAr: 'فهم المحاضرات والمحادثات الصفية',
        titleEn: 'Academic Listening & Lecture Note-Taking',
        descriptionAr: 'التدرب على تدوين الملاحظات أثناء الاستماع للمحاضرات الجامعية.',
        descriptionEn: 'Practice structured note-taking during university lectures.',
        targetRoute: '/module/E',
        moduleId: 'E',
        targetLevel: 'B1',
      },
      {
        stepNumber: 6,
        titleAr: 'المشاركة الصفية والتحدث الأكاديمي',
        titleEn: 'Classroom Participation & Academic Speaking',
        descriptionAr: 'تقديم النفس أكاديمياً وطرح الأسئلة بأسلوب جامعي مهذب.',
        descriptionEn: 'Introduce yourself academically and ask clear seminar questions.',
        targetRoute: '/module/F',
        moduleId: 'F',
        targetLevel: 'B1',
      },
      {
        stepNumber: 7,
        titleAr: 'أساسيات الكتابة الأكاديمية والفقرة المترابطة',
        titleEn: 'Basic Academic Writing & Paragraph Coherence',
        descriptionAr: 'كتابة جملة الموضوع والجمل الداعمة وتجنب الأسلوب العامي.',
        descriptionEn: 'Write cohesive topic sentences and avoid informal expressions.',
        targetRoute: '/module/G',
        moduleId: 'G',
        targetLevel: 'B1',
      },
      {
        stepNumber: 8,
        titleAr: 'الانتقال إلى المستوى المتوسط B1 في القواعد والنصوص',
        titleEn: 'B1 Transition: Complex Clauses & Critical Reading',
        descriptionAr: 'التمييز بين الحقيقة والرأي وفهم الجمل المعقدة والروابط المنطقية.',
        descriptionEn: 'Distinguish facts from opinions and master complex academic clauses.',
        targetRoute: '/module/C',
        moduleId: 'C',
        targetLevel: 'B1',
      },
      {
        stepNumber: 9,
        titleAr: 'تطوير اللغة التخصصية ومهارات البحث العلمي',
        titleEn: 'Discipline-Specific English & Research Literacy',
        descriptionAr: 'دراسة مصطلحات تخصصك الجامعي وتقييم مصداقية المصادر.',
        descriptionEn: 'Study your major terminology and evaluate academic source credibility.',
        targetRoute: '/module/K',
        moduleId: 'K',
        targetLevel: 'B2',
      },
      {
        stepNumber: 10,
        titleAr: 'الوصول إلى الكفاءة الأكاديمية B2 ومشروع التخرج',
        titleEn: 'B2 Academic Proficiency & Graduation Writing',
        descriptionAr: 'إعداد التقارير البحثية، العروض التقديمية، والتوثيق العلمي بنظام APA.',
        descriptionEn: 'Write research reports, deliver presentations, and apply APA citation.',
        targetRoute: '/module/G',
        moduleId: 'G',
        targetLevel: 'B2',
      },
    ];
  }

  if (level === 'B1') {
    return [
      {
        stepNumber: 1,
        titleAr: 'تعزيز القواعد الأكاديمية واللغة التحفظية (Hedging)',
        titleEn: 'Academic Grammar & Hedging Language',
        descriptionAr: 'إتقان الجمل المعقدة، المبني للمجهول الأكاديمي، والتعبيرات الموضوعية.',
        descriptionEn: 'Master complex clauses, academic passive, and objective hedging.',
        targetRoute: '/module/C',
        moduleId: 'C',
        targetLevel: 'B2',
      },
      {
        stepNumber: 2,
        titleAr: 'توسيع المفردات البحثية والمتلازمات اللفظية',
        titleEn: 'Research Vocabulary & Academic Collocations',
        descriptionAr: 'بناء حصيلة مفردات المستوى B2 عبر التكرار المتباعد.',
        descriptionEn: 'Build B2 academic collocations through spaced repetition.',
        targetRoute: '/module/B',
        moduleId: 'B',
        targetLevel: 'B2',
      },
      {
        stepNumber: 3,
        titleAr: 'القراءة النقدية للمقالات والدوريات العلمية',
        titleEn: 'Critical Reading of Journal-Style Passages',
        descriptionAr: 'تحليل حجة المؤلف والأدلة وتحديد التحيز في الدراسات.',
        descriptionEn: 'Analyze author arguments, supporting evidence, and potential bias.',
        targetRoute: '/module/D',
        moduleId: 'D',
        targetLevel: 'B2',
      },
      {
        stepNumber: 4,
        titleAr: 'فهم الندوات والعروض البحثية',
        titleEn: 'Seminar Discussions & Research Presentations',
        descriptionAr: 'تتبع الحجج المنطوقة وتلخيص النتائج من المحاضرات.',
        descriptionEn: 'Follow spoken arguments and summarize findings from lectures.',
        targetRoute: '/module/E',
        moduleId: 'E',
        targetLevel: 'B2',
      },
      {
        stepNumber: 5,
        titleAr: 'كتابة المقالات التحليلية والتقارير الجامعية',
        titleEn: 'Analytical Essays & University Reports',
        descriptionAr: 'الانتقال من الفقرة إلى كتابة التقارير الأكاديمية والمقارنة والتحليل.',
        descriptionEn: 'Progress to structured reports, compare-contrast, and critical responses.',
        targetRoute: '/module/G',
        moduleId: 'G',
        targetLevel: 'B2',
      },
      {
        stepNumber: 6,
        titleAr: 'الأمانة العلمية وإعادة الصياغة وتوثيق APA',
        titleEn: 'Academic Integrity, Paraphrasing & APA',
        descriptionAr: 'منع الانتحال العلمي وإتقان الاقتباس وإعادة الصياغة الأكاديمية.',
        descriptionEn: 'Prevent plagiarism and master academic paraphrasing and APA referencing.',
        targetRoute: '/module/I',
        moduleId: 'I',
        targetLevel: 'B2',
      },
      {
        stepNumber: 7,
        titleAr: 'العروض التقديمية وإدارة الأسئلة العلمية',
        titleEn: 'Academic Presentations & Q&A Management',
        descriptionAr: 'شرح الرسوم البيانية وعرض نتائج الأبحاث بثقة.',
        descriptionEn: 'Explain charts, present research results, and handle audience Q&A.',
        targetRoute: '/module/H',
        moduleId: 'H',
        targetLevel: 'B2',
      },
      {
        stepNumber: 8,
        titleAr: 'التخصص الأكاديمي حسب الكلية',
        titleEn: 'Discipline-Specific Academic Mastery',
        descriptionAr: 'دراسة نصوص وحالات دراسية متخصصة في مجال دراستك.',
        descriptionEn: 'Explore specialized case studies and terminology in your field.',
        targetRoute: '/module/K',
        moduleId: 'K',
        targetLevel: 'B2',
      },
      {
        stepNumber: 9,
        titleAr: 'كتابة مشروع التخرج (البكالوريوس)',
        titleEn: 'Bachelor Graduation Project Writing',
        descriptionAr: 'إتقان هيكلة بحث التخرج من الملخص وحتى المراجع والملاحق.',
        descriptionEn: 'Master graduation project sections from Abstract to Appendices.',
        targetRoute: '/module/G',
        moduleId: 'G',
        targetLevel: 'C1',
      },
      {
        stepNumber: 10,
        titleAr: 'الإنجليزية المهنية والاستعداد للاختبارات الدولية',
        titleEn: 'Career English & International Exam Prep',
        descriptionAr: 'إعداد السيرة الذاتية والتدرب على مسارات IELTS / TOEFL.',
        descriptionEn: 'Prepare CVs, interviews, and IELTS/TOEFL academic practice.',
        targetRoute: '/exams',
        moduleId: 'J',
        targetLevel: 'B2',
      },
    ];
  }

  // B2 or C1 Advanced Path
  return [
    {
      stepNumber: 1,
      titleAr: 'إتقان التراكيب الأكاديمية المتقدمة C1',
      titleEn: 'Advanced Academic Syntax & Nominalization (C1)',
      descriptionAr: 'تحويل الأفعال إلى عبارات اسمية مركبة وصياغة الحجج الرصينة.',
      descriptionEn: 'Apply nominalization, cleft clauses, and advanced academic register.',
      targetRoute: '/module/C',
      moduleId: 'C',
      targetLevel: 'C1',
    },
    {
      stepNumber: 2,
      titleAr: 'القراءة النقدية للأبحاث والمجلات المحكمة',
      titleEn: 'Critical Appraisal of Research Abstracts & Journals',
      descriptionAr: 'تقييم المنهجية البحثية واكتشاف الفجوات والثغرات العلمية.',
      descriptionEn: 'Evaluate research methodology and identify methodological gaps.',
      targetRoute: '/module/D',
      moduleId: 'D',
      targetLevel: 'C1',
    },
    {
      stepNumber: 3,
      titleAr: 'مهارات محو الأمية البحثية وتقييم المصادر',
      titleEn: 'Information Literacy & Peer-Review Standards',
      descriptionAr: 'فهم قواعد البيانات الأكاديمية والتمييز بين المصادر الأولية والثانوية.',
      descriptionEn: 'Navigate academic databases and distinguish primary vs. secondary sources.',
      targetRoute: '/module/I',
      moduleId: 'I',
      targetLevel: 'C1',
    },
    {
      stepNumber: 4,
      titleAr: 'كتابة الأوراق البحثية ومشروع التخرج',
      titleEn: 'Research Paper & Graduation Thesis Studio',
      descriptionAr: 'كتابة مراجعة الأدبيات والمناقشة العلمية والتوصيات البحثية.',
      descriptionEn: 'Draft literature reviews, analytical discussions, and conclusions.',
      targetRoute: '/module/G',
      moduleId: 'G',
      targetLevel: 'C1',
    },
    {
      stepNumber: 5,
      titleAr: 'تقديم الأبحاث والدفاع الأكاديمي',
      titleEn: 'Research Presentation & Academic Defense',
      descriptionAr: 'تقديم نتائج البحث وإدارة الأسئلة النقدية في المناقشات.',
      descriptionEn: 'Present empirical findings and defend arguments in seminar Q&A.',
      targetRoute: '/module/H',
      moduleId: 'H',
      targetLevel: 'C1',
    },
    {
      stepNumber: 6,
      titleAr: 'التعمق التخصصي في مجال الدراسة',
      titleEn: 'Advanced Discipline-Specific Communication',
      descriptionAr: 'تحليل تقارير وحالات دراسية متقدمة في تخصصك الأكاديمي.',
      descriptionEn: 'Analyze advanced case studies and reports in your major.',
      targetRoute: '/module/K',
      moduleId: 'K',
      targetLevel: 'C1',
    },
    {
      stepNumber: 7,
      titleAr: 'الاستعداد لاختبارات IELTS و TOEFL و Cambridge C1',
      titleEn: 'IELTS Academic, TOEFL iBT & C1 Advanced Prep',
      descriptionAr: 'التدرب على إدارة الوقت ونماذج الأسئلة الأكاديمية المتقدمة.',
      descriptionEn: 'Practice timed academic assessments and advanced strategies.',
      targetRoute: '/exams',
      moduleId: 'J',
      targetLevel: 'C1',
    },
    {
      stepNumber: 8,
      titleAr: 'التواصل المهني والقيادي بعد التخرج',
      titleEn: 'Post-Graduation Career & Executive Communication',
      descriptionAr: 'خطابات التغطية، المقابلات، التفاوض، والمراسلات المؤسسية.',
      descriptionEn: 'Master cover letters, interviews, negotiations, and business reports.',
      targetRoute: '/module/J',
      moduleId: 'J',
      targetLevel: 'C1',
    },
  ];
}

export const AssessmentService = {
  async getAllAttempts(): Promise<AssessmentAttempt[]> {
    const items = await storageAdapter.getAll<AssessmentAttempt>('assessments');
    return items.sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  },

  async saveAttempt(attempt: AssessmentAttempt): Promise<void> {
    await storageAdapter.put('assessments', attempt);
  },

  async getPlacementHistory(): Promise<PlacementResult[]> {
    const items = await storageAdapter.getAll<PlacementResult>('placementHistory');
    return items.sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  },

  async savePlacementResult(result: PlacementResult): Promise<void> {
    await storageAdapter.put('placementHistory', result);
  },

  evaluatePlacementTest(
    questions: AssessmentQuestion[],
    answers: Record<string, number>,
    writingSample: string
  ): PlacementResult {
    const skillBreakdown: Record<
      string,
      { correct: number; total: number; percentage: number }
    > = {};

    let totalCorrect = 0;
    let academicCorrect = 0;
    let academicTotal = 0;
    let weightedLevelScore = 0;
    let maxWeightedScore = 0;

    const levelWeight: Record<CEFRLevel, number> = {
      A1: 1,
      A2: 2,
      B1: 3,
      B2: 4,
      C1: 5,
      C2: 6,
    };

    questions.forEach((q) => {
      const isCorrect = answers[q.id] === q.correctIndex;
      const w = levelWeight[q.cefrLevel];
      maxWeightedScore += w;
      if (isCorrect) {
        totalCorrect += 1;
        weightedLevelScore += w;
      }

      if (!skillBreakdown[q.skill]) {
        skillBreakdown[q.skill] = { correct: 0, total: 0, percentage: 0 };
      }
      skillBreakdown[q.skill].total += 1;
      if (isCorrect) skillBreakdown[q.skill].correct += 1;

      if (q.skill === 'academic-vocabulary' || q.skill === 'academic-reading') {
        academicTotal += 1;
        if (isCorrect) academicCorrect += 1;
      }
    });

    Object.keys(skillBreakdown).forEach((skill) => {
      const item = skillBreakdown[skill];
      item.percentage = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
    });

    // Evaluate optional writing sample length & academic markers
    const trimmedWriting = writingSample.trim();
    const writingWords = trimmedWriting ? trimmedWriting.split(/\s+/).length : 0;
    let writingBonus = 0;
    let writingFeedbackAr = 'لم يتم إدخال عينة كتابة أكاديمية.';

    if (writingWords >= 35) {
      writingBonus = 0.08;
      writingFeedbackAr = `عينة كتابة جيدة (${writingWords} كلمة) تُظهر قدرة على بناء فقرة مترابطة.`;
    } else if (writingWords >= 12) {
      writingBonus = 0.04;
      writingFeedbackAr = `عينة كتابة قصيرة (${writingWords} كلمة)؛ يُنصح بالتدرب على الجمل الداعمة والأمثلة.`;
    } else if (writingWords > 0) {
      writingFeedbackAr = `عينة قصيرة جداً (${writingWords} كلمة)؛ ستساعدك الوحدة G في بناء الفقرة الأكاديمية.`;
    }

    const weightedRatio =
      maxWeightedScore > 0 ? Math.min(1, weightedLevelScore / maxWeightedScore + writingBonus) : 0;

    let generalCEFR: CEFRLevel = 'A1';
    if (weightedRatio >= 0.84) generalCEFR = 'C1';
    else if (weightedRatio >= 0.68) generalCEFR = 'B2';
    else if (weightedRatio >= 0.50) generalCEFR = 'B1';
    else if (weightedRatio >= 0.32) generalCEFR = 'A2';

    const academicRatio = academicTotal > 0 ? academicCorrect / academicTotal : weightedRatio;
    let academicCEFR: CEFRLevel = generalCEFR;
    if (academicRatio < 0.4 && CEFR_ORDER.indexOf(generalCEFR) > 0) {
      academicCEFR = CEFR_ORDER[CEFR_ORDER.indexOf(generalCEFR) - 1];
    }

    const skillNamesAr: Record<string, string> = {
      vocabulary: 'المفردات العامة',
      grammar: 'القواعد والتراكيب',
      reading: 'الفهم القرائي العام',
      listening: 'الاستماع الأكاديمي',
      'sentence-construction': 'بناء الجملة',
      'academic-vocabulary': 'المفردات الأكاديمية',
      'academic-reading': 'القراءة الأكاديمية النقدية',
    };

    const strengthsAr: string[] = [];
    const weaknessesAr: string[] = [];

    Object.entries(skillBreakdown).forEach(([skill, stat]) => {
      const label = skillNamesAr[skill] ?? skill;
      if (stat.percentage >= 70) strengthsAr.push(`${label} (${stat.percentage}%)`);
      else weaknessesAr.push(`${label} (${stat.percentage}%)`);
    });

    if (strengthsAr.length === 0) {
      strengthsAr.push('الاستعداد للتعلم التدريجي وبناء الأساس الجامعي');
    }
    if (weaknessesAr.length === 0) {
      weaknessesAr.push('لا توجد فجوات حادة، ويُنصح بالتركيز على البحث الأكاديمي المتقدم');
    }

    const academicGapsAr: string[] = [];
    if ((skillBreakdown['academic-vocabulary']?.percentage ?? 0) < 70) {
      academicGapsAr.push('توسيع المفردات البحثية والمتلازمات الأكاديمية (Module B).');
    }
    if ((skillBreakdown['academic-reading']?.percentage ?? 0) < 70) {
      academicGapsAr.push('تحليل الحجة العلمية والتمييز بين الحقيقة والرأي (Module D).');
    }
    if ((skillBreakdown['listening']?.percentage ?? 0) < 70) {
      academicGapsAr.push('تدوين ملاحظات المحاضرات الجامعية وفهم التفاصيل (Module E).');
    }
    if (writingWords < 30) {
      academicGapsAr.push('بناء الفقرة الأكاديمية والتوثيق العلمي (Module G).');
    }
    if (academicGapsAr.length === 0) {
      academicGapsAr.push('تطوير الكتابة البحثية المتقدمة ومهارات مشروع التخرج (B2 → C1).');
    }

    const overallPercentage =
      questions.length > 0 ? Math.round((totalCorrect / questions.length) * 100) : 0;

    const recommendedStartLevel: CEFRLevel =
      CEFR_ORDER.indexOf(academicCEFR) <= CEFR_ORDER.indexOf(generalCEFR)
        ? academicCEFR
        : generalCEFR;

    return {
      id: `placement-${Date.now()}`,
      generalCEFR,
      academicCEFR,
      recommendedStartLevel,
      overallPercentage,
      skillBreakdown,
      strengthsAr,
      weaknessesAr,
      academicGapsAr,
      writingSample: trimmedWriting || undefined,
      writingFeedbackAr,
      personalizedPath: buildPersonalizedPath(recommendedStartLevel),
      completedAt: new Date().toISOString(),
    };
  },
};
