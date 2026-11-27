import { WritingUnit } from '../types/academy';

export interface GraduationSectionGuide {
  number: number;
  titleEn: string;
  titleAr: string;
  purposeAr: string;
  keyElementsEn: string[];
}

export const GRADUATION_PROJECT_STRUCTURE: GraduationSectionGuide[] = [
  {
    number: 1,
    titleEn: 'Cover Page',
    titleAr: 'صفحة الغلاف',
    purposeAr: 'تقديم العنوان الرسمي للبحث، اسم الطالب، الرقم الجامعي، اسم المشرف، الكلية، والسنة.',
    keyElementsEn: ['University & Faculty Name', 'Concise Academic Title', 'Author & Supervisor', 'Submission Date'],
  },
  {
    number: 2,
    titleEn: 'Abstract',
    titleAr: 'الملخص التنفيذي',
    purposeAr: 'خلاصة مكثفة (150–250 كلمة) تعرض المشكلة، المنهجية، أبرز النتائج، والاستنتاج.',
    keyElementsEn: ['Purpose', 'Methodology', 'Key Findings', 'Primary Conclusion'],
  },
  {
    number: 3,
    titleEn: 'Introduction',
    titleAr: 'المقدمة العامة',
    purposeAr: 'تمهيد القارئ من السياق العام للموضوع وصولاً إلى السياق البحثي المحدد.',
    keyElementsEn: ['Broad Context', 'Research Gap', 'Study Rationale'],
  },
  {
    number: 4,
    titleEn: 'Problem Statement',
    titleAr: 'بيان مشكلة البحث',
    purposeAr: 'تحديد المشكلة العملية أو الفجوة المعرفية التي يسعى مشروع التخرج لمعالجتها.',
    keyElementsEn: ['Observed Issue', 'Why It Matters', 'Scope Limits'],
  },
  {
    number: 5,
    titleEn: 'Research Objectives',
    titleAr: 'أهداف البحث',
    purposeAr: 'تحديد الأهداف القابلة للقياس باستخدام أفعال دقيقة مثل: to evaluate, to compare, to design.',
    keyElementsEn: ['Primary Objective', '2–4 Specific Measurable Sub-objectives'],
  },
  {
    number: 6,
    titleEn: 'Research Questions',
    titleAr: 'أسئلة البحث / الفرضيات',
    purposeAr: 'أسئلة واضحة ومباشرة توجه جمع البيانات وتحليلها.',
    keyElementsEn: ['Open-ended Analytical Questions (How / What / To what extent)'],
  },
  {
    number: 7,
    titleEn: 'Literature Review',
    titleAr: 'مراجعة الأدبيات والدراسات السابقة',
    purposeAr: 'عرض نقدي وتوليف موضوعي للدراسات السابقة مع إظهار مواطن الاتفاق والفجوات.',
    keyElementsEn: ['Thematic Synthesis', 'Critical Comparison', 'Identified Gap'],
  },
  {
    number: 8,
    titleEn: 'Methodology',
    titleAr: 'منهجية البحث',
    purposeAr: 'وصف التصميم البحثي، العينة، أدوات جمع البيانات، وإجراءات التحليل والأخلاقيات.',
    keyElementsEn: ['Design (Quant/Qual/Mixed)', 'Participants/Sample', 'Instruments & Ethics'],
  },
  {
    number: 9,
    titleEn: 'Results',
    titleAr: 'عرض النتائج',
    purposeAr: 'تقديم البيانات والإحصاءات بموضوعية عبر الجداول والأشكال دون مبالغة أو تفسير متسرع.',
    keyElementsEn: ['Objective Data Presentation', 'Tables & Figures', 'Statistical Summaries'],
  },
  {
    number: 10,
    titleEn: 'Discussion',
    titleAr: 'المناقشة والتفسير',
    purposeAr: 'تفسير معنى النتائج وربطها بأسئلة البحث والدراسات السابقة وبيان المحددات.',
    keyElementsEn: ['Interpretation', 'Link to Literature', 'Limitations'],
  },
  {
    number: 11,
    titleEn: 'Conclusion',
    titleAr: 'الخاتمة',
    purposeAr: 'تلخيص الإجابات المباشرة على أسئلة البحث وإبراز المساهمة العلمية.',
    keyElementsEn: ['Synthesis of Answers', 'Core Contribution'],
  },
  {
    number: 12,
    titleEn: 'Recommendations',
    titleAr: 'التوصيات',
    purposeAr: 'توصيات عملية موجهة لصناع القرار وتوصيات لأبحاث مستقبلية.',
    keyElementsEn: ['Applied Practice Recommendations', 'Future Research Directions'],
  },
  {
    number: 13,
    titleEn: 'References',
    titleAr: 'قائمة المراجع',
    purposeAr: 'توثيق كل مصدر تم الاستشهاد به داخل المتن بدقة وفق نظام APA 7th أو المعتمد في الكلية.',
    keyElementsEn: ['Alphabetical Order', '100% Match with In-text Citations', 'Verified DOIs'],
  },
  {
    number: 14,
    titleEn: 'Appendices',
    titleAr: 'الملاحق',
    purposeAr: 'إرفاق الاستبيانات، نماذج الموافقة، الجداول التفصيلية، أو الأكواد البرمجية الداعمة.',
    keyElementsEn: ['Survey Instruments', 'Raw Supplementary Tables', 'Ethics Approval Letters'],
  },
];

export const MODULE_G_UNITS: WritingUnit[] = [
  {
    id: 'write-lvl-1',
    level: 1,
    levelTitleAr: 'المستوى 1: أساسيات الكتابة الأكاديمية',
    levelTitleEn: 'Level 1: Writing Fundamentals',
    cefrLevel: 'A2',
    titleEn: 'Paragraph Structure, Topic Sentences & Formal Vocabulary',
    titleAr: 'بناء الفقرة الأكاديمية وجملة الموضوع والمفردات الرسمية',
    topicsCoveredAr: [
      'بناء الجملة الصحيحة وتفادي الجمل المبتورة',
      'جملة الموضوع (Topic Sentence) والجمل الداعمة والجملة الختامية',
      'التماسك والترابط (Coherence) والترقيم واستبدال الكلمات العامية بمفردات رسمية',
    ],
    guidanceAr: [
      'تبدأ الفقرة الأكاديمية بجملة موضوع (Topic Sentence) تحدد الفكرة الرئيسية الواحدة للفقرة.',
      'تتبعها 3 إلى 4 جمل داعمة تقدم تفسيراً أو مثالاً أو دليلاً، ثم جملة ختامية تلخص الفكرة.',
      'تجنب الاختصارات مثل don’t و isn’t واستخدم do not و is not.',
    ],
    guidanceEn: [
      'Open with a clear Topic Sentence stating one controlling idea.',
      'Develop the paragraph using supporting explanations and concrete evidence.',
      'Use formal academic vocabulary and avoid conversational contractions.',
    ],
    modelExcerptEn:
      'Effective time management is essential for undergraduate academic success. First, planning weekly study blocks reduces last-minute examination anxiety. Furthermore, allocating specific hours for library reading improves comprehension of complex course material. Consequently, students who organize their schedules consistently tend to achieve stronger semester outcomes.',
    academicIntegrityNoteAr:
      'اكتب الفقرة بأسلوبك الخاص وتفكّر في أمثلتك الواقعية؛ تجنب نسخ الفقرات الجاهزة.',
    promptTitleEn: 'Write one cohesive academic paragraph (80–120 words) on why note-taking improves university learning.',
    promptInstructionsAr:
      'اكتب فقرة أكاديمية مترابطة تتضمن جملة موضوع وجملتين داعمتين باستخدام روابط مثل Furthermore و Consequently.',
    promptInstructionsEn:
      'Draft a unified paragraph with a topic sentence, supporting details, and formal transition words.',
    minWords: 65,
    rubricChecklistAr: [
      'تبدأ الفقرة بجملة موضوع واضحة ومحددة.',
      'تتضمن على الأقل رابطين أكاديميين مثل Furthermore أو Consequently.',
      'تخلو من الاختصارات العامية (don’t, can’t).',
    ],
  },
  {
    id: 'write-lvl-2',
    level: 2,
    levelTitleAr: 'المستوى 2: كتابة الواجبات والمقالات الجامعية',
    levelTitleEn: 'Level 2: University Assignments',
    cefrLevel: 'B1',
    titleEn: 'Compare-Contrast, Cause-Effect & Argumentative Essays',
    titleAr: 'مقالات المقارنة، السبب والنتيجة، والكتابة الحجاجية والنقدية',
    topicsCoveredAr: [
      'الكتابة الوصفية والتحليلية',
      'أسلوب المقارنة والمقابلة (Compare & Contrast)',
      'كتابة السبب والنتيجة والكتابة الحجاجية والاستجابة النقدية',
    ],
    guidanceAr: [
      'في مقالات المقارنة استخدم روابط مثل Whereas, In contrast, Similarly لتنظيم الفروق وأوجه التشابه.',
      'في الكتابة الحجاجية (Argumentative) اعرض موقفك مدعوماً بدليل، ولا تنسَ عرض الرأي المخالف والرد عليه بموضوعية (Counter-argument).',
    ],
    guidanceEn: [
      'Structure comparative assignments by criteria rather than listing unrelated descriptions.',
      'Strong argumentative essays address counter-arguments respectfully using evidence.',
    ],
    modelExcerptEn:
      'Although online lectures offer scheduling flexibility for commuting students, face-to-face seminars foster richer spontaneous discussion. Proponents of recorded lectures note that learners can replay difficult explanations; however, physical classrooms encourage immediate peer questioning. Therefore, a blended model may combine the strengths of both approaches.',
    academicIntegrityNoteAr:
      'عند الاستشهاد برأي أو إحصائية، اذكر المصدر الحقيقي بدقة ولا تخترع أرقاماً وهمية.',
    promptTitleEn: 'Write a short argumentative comparison (110–160 words) comparing printed textbooks and digital e-books in university study.',
    promptInstructionsAr:
      'قارن بين الكتب الورقية والرقمية مع عرض ميزة لكل نوع واستنتاج متزن باستخدام لغة التحفظ (may / suggests).',
    promptInstructionsEn:
      'Compare printed textbooks and digital e-books with balanced evidence and a reasoned conclusion.',
    minWords: 90,
    rubricChecklistAr: [
      'يعرض النص وجهتي نظر متوازنتين بأسلوب موضوعي.',
      'يستخدم روابط مقارنة مثل Although أو However.',
      'يحتوي على استنتاج منطقي متزن دون مبالغة.',
    ],
  },
  {
    id: 'write-lvl-3',
    level: 3,
    levelTitleAr: 'المستوى 3: التقارير الأكاديمية',
    levelTitleEn: 'Level 3: Academic Reports',
    cefrLevel: 'B2',
    titleEn: 'Formal Report Structure: Objectives, Findings & Recommendations',
    titleAr: 'هيكلة التقرير الأكاديمي: المقدمة، الأهداف، المنهجية، النتائج، والتوصيات',
    topicsCoveredAr: [
      'أقسام التقرير الرسمي (Introduction, Objectives, Methodology, Findings, Discussion, Recommendations, Conclusion)',
      'الفرق بين التقرير المنظم بعناوين فرعية وبين المقال المسترسل',
    ],
    guidanceAr: [
      'التقارير الجامعية تُقسّم إلى أقسام مرقمة ذات عناوين واضحة وتستخدم لغة موضوعية خالية من الانفعالات.',
      'قسم Findings يعرض ما وجدته البيانات فعلياً، بينما يقترح قسم Recommendations خطوات عملية قابلة للتطبيق.',
    ],
    guidanceEn: [
      'Organize reports into numbered sections so decision-makers can scan objectives, methods, and recommendations quickly.',
      'Keep Findings strictly descriptive and separate them from interpretive Discussion and Recommendations.',
    ],
    modelExcerptEn:
      '1. Objective: This report evaluates study-space utilization inside the Central Engineering Library. 2. Findings: Observation logs over two weeks indicated 94% seat occupancy between 11:00 AM and 2:00 PM, whereas quiet group rooms remained 40% underutilized after 4:00 PM. 3. Recommendation: Extending booking alerts for late-afternoon group rooms may balance daily demand.',
    academicIntegrityNoteAr:
      'في تقارير المختبرات والميدان، يجب الإبلاغ عن البيانات الفعلية فقط دون تعديل النتائج لتطابق التوقعات.',
    promptTitleEn: 'Draft a mini academic report (Introduction, Findings, Recommendations) evaluating campus Wi-Fi or library study spaces (120+ words).',
    promptInstructionsAr:
      'اكتب تقريراً قصيراً مقسماً إلى 3 عناوين فرعية: Objective و Findings و Recommendations.',
    promptInstructionsEn:
      'Draft a structured mini-report with Objective, Findings, and Recommendations headings.',
    minWords: 100,
    rubricChecklistAr: [
      'التقرير مقسم بوضوح إلى أقسام (Objective, Findings, Recommendations).',
      'التوصيات مبنية منطقياً على النتائج المذكورة.',
      'الأسلوب رسمي وموضوعي.',
    ],
  },
  {
    id: 'write-lvl-4',
    level: 4,
    levelTitleAr: 'المستوى 4: الكتابة البحثية والأمانة العلمية',
    levelTitleEn: 'Level 4: Research Writing & Integrity',
    cefrLevel: 'B2',
    titleEn: 'Literature Review, Paraphrasing, Quotation & APA Citation',
    titleAr: 'مراجعة الأدبيات، إعادة الصياغة، الاقتباس، وتوثيق APA والأمانة العلمية',
    topicsCoveredAr: [
      'اختيار موضوع البحث وأسئلة البحث ومراجعة الأدبيات',
      'إعادة الصياغة السليمة (Paraphrasing) والاقتباس المباشر',
      'تجنب الانتحال العلمي (Plagiarism) وتوثيق APA 7th',
    ],
    guidanceAr: [
      'إعادة الصياغة الصحيحة لا تعني تغيير كلمتين فقط مع إبقاء التركيب نفسه؛ بل فهم الفكرة وإعادة بنائها بجملتك مع توثيق المؤلف والسنة.',
      'الأمانة العلمية: يُحظر تماماً تلفيق مراجع وهمية أو تقديم نصوص مولدة بالذكاء الاصطناعي على أنها جهدك البحثي الخاص.',
    ],
    guidanceEn: [
      'Effective paraphrasing restructures both vocabulary and syntax while preserving original meaning and citing the author.',
      'Never fabricate citations, alter empirical data, or submit AI-generated prose as original academic work.',
    ],
    modelExcerptEn:
      'Original: "Consistent formative feedback helps undergraduates correct structural errors early in the drafting process" (Kareem, 2024, p. 42). Paraphrase: Kareem (2024) indicates that ongoing instructor feedback enables university writers to identify and resolve organizational weaknesses during early draft stages.',
    academicIntegrityNoteAr:
      'الالتزام بالأمانة الأكاديمية يحمي مستقبلك الجامعي: وثّق كل فكرة مقتبسة أو معاد صياغتها بنظام APA.',
    promptTitleEn: 'Paraphrase this claim in your own academic words and include an APA in-text citation (Author, Year): "Digital flashcards improve long-term vocabulary recall when students review words at spaced intervals." (Al-Sabah, 2025)',
    promptInstructionsAr:
      'أعد صياغة الجملة السابقة بأسلوبك مع تغيير التركيب النحوي وتضمين توثيق (Al-Sabah, 2025)، ثم أضف جملة تحليلية تشرح أثر ذلك على طلاب البكالوريوس.',
    promptInstructionsEn:
      'Paraphrase the source sentence accurately with an APA in-text citation and add one analytical sentence.',
    minWords: 55,
    rubricChecklistAr: [
      'تم تغيير البنية النحوية والمفردات دون نسخ حرفي.',
      'تم تضمين التوثيق (Al-Sabah, 2025) بدقة.',
      'تم الحفاظ على المعنى الأصلي دون تحريف.',
    ],
  },
  {
    id: 'write-lvl-5',
    level: 5,
    levelTitleAr: 'المستوى 5: كتابة مشروع التخرج (البكالوريوس)',
    levelTitleEn: 'Level 5: Graduation Project Writing',
    cefrLevel: 'C1',
    titleEn: 'Bachelor Graduation Project Blueprint & Abstract Drafting',
    titleAr: 'دليل كتابة مشروع التخرج الكامل وصياغة الملخص (Abstract)',
    topicsCoveredAr: [
      'الأقسام الـ 14 الكاملة لمشروع التخرج',
      'صياغة Problem Statement وأهداف البحث والملخص التنفيذي',
    ],
    guidanceAr: [
      'يعرض الجدول أدناه الهيكلة الكاملة لمشروع التخرج في مرحلة البكالوريوس من صفحة الغلاف وحتى الملاحق.',
      'عند كتابة الملخص (Abstract) في حدود 150 كلمة، استخدم جملاً مركزة تغطي: الهدف، العينة والمنهج، أبرز نتيجة، والاستنتاج الرئيسي.',
    ],
    guidanceEn: [
      'Follow the 14-section graduation project architecture shown below to structure your Bachelor thesis systematically.',
      'A concise Abstract summarizes purpose, methods, principal findings, and core conclusions without citing external references.',
    ],
    modelExcerptEn:
      'This study investigated the relationship between bilingual study guides and academic reading comprehension among 90 undergraduate business students. Adopting a mixed-methods design, participants completed pre- and post-semester reading assessments alongside structured interviews. Quantitative analysis revealed a 16% improvement in inference accuracy, suggesting that targeted bilingual support enhances early academic transition.',
    academicIntegrityNoteAr:
      'يجب أن يعكس ملخص مشروع التخرج نتائج بحثك الحقيقية وأرقام عينتك الفعلية بأمانة تامة.',
    promptTitleEn: 'Draft a structured 120–180 word Graduation Project Abstract for a real or planned topic in your major.',
    promptInstructionsAr:
      'اكتب مسودة ملخص لمشروع تخرجك تشمل: الهدف (Purpose)، المنهجية (Methods)، النتيجة المتوقعة أو الفعلية (Results)، والخاتمة (Conclusion).',
    promptInstructionsEn:
      'Write a complete graduation project abstract covering Purpose, Methods, Findings/Expected Outcomes, and Conclusion.',
    minWords: 100,
    rubricChecklistAr: [
      'يغطي الملخص العناصر الأربعة: الهدف، المنهجية، النتائج، الخاتمة.',
      'يستخدم أزمنة صحيحة (الماضي لوصف الإجراءات والمضارع للدلالات).',
      'يخلو من المراجع الخارجية داخل الملخص.',
    ],
  },
];
