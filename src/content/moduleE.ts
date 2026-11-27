import { ListeningTrack } from '../types/academy';

export const MODULE_E_TRACKS: ListeningTrack[] = [
  {
    id: 'list-1',
    cefrLevel: 'B1',
    format: 'lecture',
    formatAr: 'محاضرة جامعية',
    titleEn: 'Introduction to Research Questions in Undergraduate Theses',
    titleAr: 'مقدمة في صياغة أسئلة البحث لمشاريع البكالوريوس',
    contextAr: 'محاضرة تمهيدية من أستاذ مناهج البحث حول معايير سؤال البحث الجيد.',
    durationLabel: '02:15',
    segments: [
      {
        speaker: 'Lecturer',
        textEn:
          'Good morning everyone. Today we focus on narrowing a broad topic into an actionable undergraduate research question. Many students start with a topic like "social media" or "renewable energy," which is far too broad for a single semester.',
      },
      {
        speaker: 'Lecturer',
        textEn:
          'A strong research question must meet three criteria: it must be focused, measurable, and answerable with available evidence. For example, instead of asking "Is remote work good?", ask "How did hybrid scheduling affect employee retention in mid-sized accounting firms between 2022 and 2024?"',
      },
      {
        speaker: 'Lecturer',
        textEn:
          'Remember to avoid simple yes-or-no questions. Academic inquiry thrives on "how", "why", and "to what extent" questions that invite analysis.',
      },
    ],
    keyTerms: [
      { term: 'actionable', meaningAr: 'قابل للتنفيذ والبحث العملي' },
      { term: 'retention', meaningAr: 'الاحتفاظ بالموظفين / الاستمرارية' },
      { term: 'to what extent', meaningAr: 'إلى أي مدى' },
    ],
    noteTakingPromptsAr: [
      'سجّل المعايير الثلاثة لسؤال البحث الجيد.',
      'اكتب مثال السؤال السيئ مقابل السؤال الأكاديمي الدقيق.',
    ],
    questions: [
      {
        id: 'le1-q1',
        type: 'mcq',
        questionEn: 'Which three criteria does the lecturer specify for a strong research question?',
        questionAr: 'ما المعايير الثلاثة التي حددها المحاضر لسؤال البحث الجيد؟',
        options: [
          'Focused, measurable, and answerable with evidence',
          'Broad, emotional, and answered with yes or no',
          'Short, poetic, and based on personal guesses',
          'Expensive, global, and requiring ten years of data',
        ],
        correctIndex: 0,
        explanationAr: 'ذكر المحاضر: focused, measurable, and answerable with available evidence.',
        explanationEn: 'The lecturer lists focused, measurable, and answerable.',
      },
    ],
  },
  {
    id: 'list-2',
    cefrLevel: 'B1',
    format: 'classroom',
    formatAr: 'محادثة صفية',
    titleEn: 'Office Hours: Clarifying Assignment Rubric Requirements',
    titleAr: 'الساعات المكتبية: توضيح معايير تقييم الواجب الجامعي',
    contextAr: 'حوار بين طالبة جامعية وأستاذ المقرر حول هيكل التقرير وموعد التسليم.',
    durationLabel: '01:50',
    segments: [
      {
        speaker: 'Student',
        textEn:
          'Excuse me, Professor Kareem. Do you have a few minutes to clarify part two of the case analysis assignment?',
      },
      {
        speaker: 'Professor',
        textEn:
          'Of course, Layla. Please sit down. What part of the rubric seems unclear?',
      },
      {
        speaker: 'Student',
        textEn:
          'The instructions mention three peer-reviewed articles. Does an official central bank report count toward those three, or should it be an additional source?',
      },
      {
        speaker: 'Professor',
        textEn:
          'Great question. Central bank reports are valuable institutional data, so you should definitely include them, but treat them as additional primary data alongside your three peer-reviewed journal articles.',
      },
    ],
    keyTerms: [
      { term: 'rubric', meaningAr: 'معيار التقييم / سلم الدرجات' },
      { term: 'peer-reviewed', meaningAr: 'محكّم علمياً' },
      { term: 'institutional data', meaningAr: 'بيانات مؤسسية رسمية' },
    ],
    noteTakingPromptsAr: [
      'هل يُحتسب تقرير البنك المركزي ضمن المقالات المحكمة الثلاث؟',
      'كيف صنّف الأستاذ تقرير البنك المركزي؟',
    ],
    questions: [
      {
        id: 'le2-q1',
        type: 'mcq',
        questionEn: 'How should Layla use the official central bank report in her assignment?',
        questionAr: 'كيف يجب على ليلى توظيف تقرير البنك المركزي في واجبها؟',
        options: [
          'As an additional primary data source alongside three peer-reviewed articles',
          'As a complete replacement for all three peer-reviewed articles',
          'She is not allowed to mention central bank reports at all',
          'Only in the appendix without citing it',
        ],
        correctIndex: 0,
        explanationAr: 'أوضح الأستاذ أن التقرير يُضاف كمصدر بيانات أولي بجانب المقالات الثلاث المحكمة.',
        explanationEn: 'It should be included as additional data alongside the three journal articles.',
      },
    ],
  },
  {
    id: 'list-3',
    cefrLevel: 'B2',
    format: 'seminar',
    formatAr: 'مناقشة ندوة علمية',
    titleEn: 'Seminar Debate: Urban Water Desalination Trade-offs',
    titleAr: 'ندوة طلابية: موازنة تكاليف تحلية المياه الحضرية',
    contextAr: 'نقاش أكاديمي بين باحثين حول الطاقة المتجددة وتحلية المياه.',
    durationLabel: '02:30',
    segments: [
      {
        speaker: 'Moderator',
        textEn:
          'Welcome to this afternoon’s environmental engineering seminar. Nadia, what is your team’s main concern regarding reverse-osmosis desalination plants?',
      },
      {
        speaker: 'Nadia',
        textEn:
          'While reverse osmosis reliably supplies freshwater in arid coastal cities, high electricity demand and concentrated brine discharge remain major environmental hurdles.',
      },
      {
        speaker: 'Tariq',
        textEn:
          'I partially agree with Nadia. However, recent pilot facilities powered by solar photovoltaics have cut grid emissions by nearly forty percent, and brine-mining techniques can recover useful industrial minerals.',
      },
    ],
    keyTerms: [
      { term: 'reverse osmosis', meaningAr: 'التناضح العكسي' },
      { term: 'brine discharge', meaningAr: 'تصريف المحلول الملحي المركّز' },
      { term: 'hurdles', meaningAr: 'عوائق / تحديات' },
    ],
    noteTakingPromptsAr: [
      'حدّد التحديين اللذين ذكرتهما نادية.',
      'ما الحلول التكنولوجية التي طرحها طارق؟',
    ],
    questions: [
      {
        id: 'le3-q1',
        type: 'mcq',
        questionEn: 'What environmental challenge did Nadia identify?',
        questionAr: 'ما التحدي البيئي الذي طرحته نادية؟',
        options: [
          'High electricity demand and concentrated brine discharge',
          'Shortage of seawater along coastal cities',
          'Lack of interest from solar energy researchers',
          'Inability of reverse osmosis to produce freshwater',
        ],
        correctIndex: 0,
        explanationAr: 'ذكرت استهلاك الكهرباء العالي وتصريف المحلول الملحي المركز.',
        explanationEn: 'She noted high electricity demand and concentrated brine discharge.',
      },
    ],
  },
  {
    id: 'list-4',
    cefrLevel: 'B2',
    format: 'presentation',
    formatAr: 'عرض بحثي',
    titleEn: 'Presenting Survey Findings on Campus Digital Accessibility',
    titleAr: 'عرض نتائج استبيان حول سهولة الوصول الرقمي في الجامعة',
    contextAr: 'عرض تقديمي لنتائج مشروع تخرج أمام لجنة المناقشة.',
    durationLabel: '02:00',
    segments: [
      {
        speaker: 'Presenter',
        textEn:
          'Turning now to Slide Six, this bar chart summarizes responses from 210 students across four colleges. As you can see, 82% accessed course materials on tablets or smartphones at least three times per week.',
      },
      {
        speaker: 'Presenter',
        textEn:
          'Notably, nearly a third of respondents reported difficulty reading non-responsive PDF handouts on smaller screens, which directly supports our recommendation to adopt mobile-first HTML study modules.',
      },
    ],
    keyTerms: [
      { term: 'respondents', meaningAr: 'المشاركون المستجيبون للاستبيان' },
      { term: 'non-responsive', meaningAr: 'غير متجاوب مع مقاسات الشاشات' },
      { term: 'mobile-first', meaningAr: 'مصمم أولاً للأجهزة المحمولة واللوحية' },
    ],
    noteTakingPromptsAr: [
      'دوّن نسبة الطلاب الذين يستخدمون الأجهزة اللوحية أو الهواتف للمذاكرة.',
      'ما التوصية المبنية على هذه النتيجة؟',
    ],
    questions: [
      {
        id: 'le4-q1',
        type: 'mcq',
        questionEn: 'What percentage of surveyed students used tablets or smartphones for study at least three times weekly?',
        questionAr: 'كم نسبة الطلاب الذين استخدموا الهواتف أو الأجهزة اللوحية ثلاث مرات أسبوعياً على الأقل؟',
        options: ['82%', '33%', '21%', '50%'],
        correctIndex: 0,
        explanationAr: 'ذكر مقدم العرض أن النسبة بلغت 82%.',
        explanationEn: 'The presenter states 82% used mobile/tablet devices.',
      },
    ],
  },
  {
    id: 'list-5',
    cefrLevel: 'C1',
    format: 'interview',
    formatAr: 'مقابلة أكاديمية',
    titleEn: 'Postgraduate Scholarship Interview Excerpt',
    titleAr: 'مقتطف من مقابلة منحة دراسات عليا',
    contextAr: 'مقابلة مع مرشح لدرجة الماجستير حول أسباب اختياره للتخصص ومهاراته البحثية.',
    durationLabel: '02:10',
    segments: [
      {
        speaker: 'Panelist',
        textEn:
          'Could you tell us how your Bachelor’s graduation project prepared you for graduate-level research in Health Informatics?',
      },
      {
        speaker: 'Candidate',
        textEn:
          'Certainly. During my final year, I co-authored a clinical workflow audit at a regional outpatient clinic. Collecting incomplete paper logs taught me firsthand how data standardization errors delay triage—an issue I now hope to investigate computationally.',
      },
    ],
    keyTerms: [
      { term: 'co-authored', meaningAr: 'شارك في تأليف' },
      { term: 'firsthand', meaningAr: 'عن قرب / بتجربة مباشرة' },
      { term: 'data standardization', meaningAr: 'توحيد معايير البيانات' },
    ],
    noteTakingPromptsAr: [
      'كيف ربط المرشح مشروع تخرجه بالدراسات العليا؟',
      'ما المشكلة العملية التي اكتشفها في العيادة؟',
    ],
    questions: [
      {
        id: 'le5-q1',
        type: 'mcq',
        questionEn: 'What practical problem did the candidate observe during the outpatient clinic project?',
        questionAr: 'ما المشكلة العملية التي لاحظها المرشح أثناء مشروع التخرج؟',
        options: [
          'Incomplete logs and data standardization errors delayed triage',
          'Patients refused to visit outpatient clinics',
          'Physicians preferred manual paper archives over accuracy',
          'The university canceled the Health Informatics degree',
        ],
        correctIndex: 0,
        explanationAr: 'أوضح أن نقص البيانات وأخطاء توحيدها أخّرت فرز الحالات.',
        explanationEn: 'Incomplete paper logs and standardization errors delayed triage.',
      },
    ],
  },
  {
    id: 'list-6',
    cefrLevel: 'B2',
    format: 'professional',
    formatAr: 'محادثة مهنية',
    titleEn: 'Coordinating a Cross-Department Project Timeline',
    titleAr: 'تنسيق جدول زمني لمشروع مهني مشترك بين الأقسام',
    contextAr: 'اجتماع عمل قصير بين قائد فريق تقني ومحللة أعمال حول تسليم نموذج أولي.',
    durationLabel: '01:55',
    segments: [
      {
        speaker: 'Analyst',
        textEn:
          'Before we lock Friday’s client demonstration, our finance team still needs verified export totals from the staging database.',
      },
      {
        speaker: 'Team Lead',
        textEn:
          'Understood. If I run the validation script by Wednesday noon, can your team sign off on the figures by Thursday morning?',
      },
      {
        speaker: 'Analyst',
        textEn:
          'Yes, provided we receive the CSV summary before 1:00 PM Wednesday. That leaves enough margin to resolve any rounding discrepancies.',
      },
    ],
    keyTerms: [
      { term: 'sign off on', meaningAr: 'يعتمد رسمياً / يوافق نهائياً' },
      { term: 'discrepancies', meaningAr: 'تباينات / فروقات رقمية' },
      { term: 'provided (that)', meaningAr: 'بشرط أن' },
    ],
    noteTakingPromptsAr: [
      'حدد الموعد النهائي المذكور لإرسال ملف CSV.',
      'ما السبب وراء طلب هامش زمني حتى صباح الخميس؟',
    ],
    questions: [
      {
        id: 'le6-q1',
        type: 'mcq',
        questionEn: 'What condition does the analyst set for approving the figures by Thursday morning?',
        questionAr: 'ما الشرط الذي وضعته المحللة لاعتماد الأرقام صباح الخميس؟',
        options: [
          'Receiving the CSV summary before 1:00 PM on Wednesday',
          'Postponing the client demonstration until next month',
          'Deleting the staging database completely',
          'Skipping verification of rounding discrepancies',
        ],
        correctIndex: 0,
        explanationAr: 'اشترطت استلام ملخص CSV قبل الساعة 1:00 ظهراً يوم الأربعاء.',
        explanationEn: 'She requires the CSV summary before 1:00 PM Wednesday.',
      },
    ],
  },
];
