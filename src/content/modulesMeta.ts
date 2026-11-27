import { CEFRLevel, ModuleId } from '../types/academy';

export interface ModuleMetadata {
  id: ModuleId;
  code: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  targetCEFR: CEFRLevel;
  route: string;
  totalUnits: number;
}

export const MODULES_CATALOG: ModuleMetadata[] = [
  {
    id: 'A',
    code: 'MOD A',
    titleAr: 'التأسيس العام في الإنجليزية',
    titleEn: 'General English Foundation',
    subtitleAr: 'المفردات الأساسية، الأزمنة، بناء الجملة، الأسئلة، والتواصل الجامعي اليومي.',
    subtitleEn: 'Essential vocabulary, core tenses, sentence structure, questions, and campus communication.',
    targetCEFR: 'A2',
    route: '/module/A',
    totalUnits: 6,
  },
  {
    id: 'B',
    code: 'MOD B',
    titleAr: 'بناء المفردات الأكاديمية',
    titleEn: 'Academic Vocabulary Builder',
    subtitleAr: '14 مجالاً جامعياً مع النطق، المتلازمات اللفظية، والتكرار المتباعد.',
    subtitleEn: '14 university domains with IPA, collocations, personal notebook, and SRS.',
    targetCEFR: 'B2',
    route: '/module/B',
    totalUnits: 42,
  },
  {
    id: 'C',
    code: 'MOD C',
    titleAr: 'القواعد الأكاديمية المتقدمة',
    titleEn: 'Academic Grammar',
    subtitleAr: 'الجمل المعقدة، المبني للمجهول، التحفظ العلمي، واللغة الرسمية.',
    subtitleEn: 'Complex clauses, passive voice, hedging language, and formal register.',
    targetCEFR: 'B2',
    route: '/module/C',
    totalUnits: 6,
  },
  {
    id: 'D',
    code: 'MOD D',
    titleAr: 'القراءة الأكاديمية النقدية',
    titleEn: 'Academic Reading',
    subtitleAr: 'تحليل الحجة العلمية، التمييز بين الحقيقة والرأي، والتلخيص.',
    subtitleEn: 'Author arguments, fact vs. opinion, evidence appraisal, and summarizing.',
    targetCEFR: 'B2',
    route: '/module/D',
    totalUnits: 6,
  },
  {
    id: 'E',
    code: 'MOD E',
    titleAr: 'الاستماع الأكاديمي والمحاضرات',
    titleEn: 'Academic Listening',
    subtitleAr: 'المحاضرات، الندوات، تدوين الملاحظات، والتحكم في سرعة الصوت.',
    subtitleEn: 'University lectures, seminar talks, structured note-taking, and speed control.',
    targetCEFR: 'B2',
    route: '/module/E',
    totalUnits: 6,
  },
  {
    id: 'F',
    code: 'MOD F',
    titleAr: 'التحدث والمناقشة الأكاديمية',
    titleEn: 'Academic Speaking',
    subtitleAr: 'المناقشات الصفية، عرض النتائج، الرد بأدب علمي، والمقابلات.',
    subtitleEn: 'Classroom seminars, polite disagreement, research explanation, and Q&A.',
    targetCEFR: 'B2',
    route: '/module/F',
    totalUnits: 6,
  },
  {
    id: 'G',
    code: 'MOD G',
    titleAr: 'الكتابة الأكاديمية ومشروع التخرج',
    titleEn: 'Academic Writing & Thesis',
    subtitleAr: 'من الفقرة إلى التقارير البحثية ومشروع التخرج وتوثيق APA.',
    subtitleEn: 'From paragraphs to research papers, graduation projects, and APA integrity.',
    targetCEFR: 'C1',
    route: '/module/G',
    totalUnits: 5,
  },
  {
    id: 'H',
    code: 'MOD H',
    titleAr: 'مهارات العروض التقديمية',
    titleEn: 'Presentation Skills',
    subtitleAr: 'تصميم الشرائح، شرح الرسوم البيانية، الانتقالات، وإدارة الأسئلة.',
    subtitleEn: 'Slide architecture, chart narration, transitions, and audience Q&A.',
    targetCEFR: 'B2',
    route: '/module/H',
    totalUnits: 4,
  },
  {
    id: 'I',
    code: 'MOD I',
    titleAr: 'مهارات البحث ومحو الأمية المعلوماتية',
    titleEn: 'Research & Information Literacy',
    subtitleAr: 'تقييم المصادر، المجلات المحكمة، المصادر الأولية، وتجنب الانتحال.',
    subtitleEn: 'Evaluating sources, peer-reviewed journals, primary sources, and integrity.',
    targetCEFR: 'B2',
    route: '/module/I',
    totalUnits: 4,
  },
  {
    id: 'J',
    code: 'MOD J',
    titleAr: 'الإنجليزية المهنية وسوق العمل',
    titleEn: 'Professional & Career English',
    subtitleAr: 'السيرة الذاتية، خطابات التغطية، البريد المهني، والمقابلات.',
    subtitleEn: 'CVs, cover letters, professional emails, meetings, and job interviews.',
    targetCEFR: 'B2',
    route: '/module/J',
    totalUnits: 5,
  },
  {
    id: 'K',
    code: 'MOD K',
    titleAr: 'الإنجليزية حسب التخصص الجامعي',
    titleEn: 'Discipline-Specific English',
    subtitleAr: '14 تخصصاً جامعياً بمصطلحات ونصوص وحالات دراسية حقيقية.',
    subtitleEn: '14 university majors with specialized terminology, readings, and case studies.',
    targetCEFR: 'C1',
    route: '/module/K',
    totalUnits: 14,
  },
];

export const CEFR_DESCRIPTORS: Record<
  CEFRLevel,
  {
    labelAr: string;
    labelEn: string;
    languageModeAr: string;
    summaryAr: string;
    summaryEn: string;
  }
> = {
  A1: {
    labelAr: 'A1 – مبتدئ',
    labelEn: 'A1 – Beginner',
    languageModeAr: 'شرح عربي كامل مع مفردات وأمثلة إنجليزية مترجمة.',
    summaryAr: 'يفهم العبارات الأساسية والتعريف بالنفس والمفردات الجامعية الأولية.',
    summaryEn: 'Understands basic everyday expressions and foundational university terms.',
  },
  A2: {
    labelAr: 'A2 – أساسي / ما قبل المتوسط',
    labelEn: 'A2 – Elementary',
    languageModeAr: 'شرح عربي مع زيادة تدريجية في نصوص القراءة والاستماع الإنجليزية.',
    summaryAr: 'يتواصل في المواقف الجامعية الروتينية ويفهم فقرات إنجليزية قصيرة.',
    summaryEn: 'Communicates in routine campus tasks and reads short structured paragraphs.',
  },
  B1: {
    labelAr: 'B1 – متوسط',
    labelEn: 'B1 – Intermediate',
    languageModeAr: 'مادة تعليمية باللغة الإنجليزية غالباً مع شروحات عربية للمفاهيم الصعبة.',
    summaryAr: 'يتابع النقاط الرئيسية في المحاضرات ويكتب تقارير جامعية منظمة.',
    summaryEn: 'Follows main ideas in lectures and drafts organized university assignments.',
  },
  B2: {
    labelAr: 'B2 – فوق المتوسط (الهدف الرئيسي)',
    labelEn: 'B2 – Upper Intermediate (Core Target)',
    languageModeAr: 'دروس إنجليزية بالأساس مع دعم عربي اختياري عند الطلب.',
    summaryAr: 'يقرأ النصوص الأكاديمية بنقد، يشارك في الندوات، ويكتب أبحاثاً متماسكة.',
    summaryEn: 'Reads academic texts critically, joins seminars, and writes coherent papers.',
  },
  C1: {
    labelAr: 'C1 – أكاديمي متقدم',
    labelEn: 'C1 – Advanced Academic',
    languageModeAr: 'محتوى أكاديمي بالإنجليزية افتراضياً مع شروحات عربية اختيارية.',
    summaryAr: 'يتقن الخطاب البحثي المتقدم، مشاريع التخرج، والمراسلات المهنية الرفيعة.',
    summaryEn: 'Commands advanced research discourse, theses, and high-level communication.',
  },
  C2: {
    labelAr: 'C2 – إتقان بحثي (مسار توسع)',
    labelEn: 'C2 – Mastery (Expansion)',
    languageModeAr: 'إتقان شبه أصلي للنشر العلمي المتخصص.',
    summaryAr: 'تمييز دقيق للمعاني في المؤتمرات الدولية والنشر الأكاديمي.',
    summaryEn: 'Precision in scholarly publishing and international conference discourse.',
  },
};
