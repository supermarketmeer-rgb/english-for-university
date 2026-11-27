import { GrammarOrFoundationLesson } from '../types/academy';

export const MODULE_C_LESSONS: GrammarOrFoundationLesson[] = [
  {
    id: 'mod-c-1',
    moduleId: 'C',
    cefrLevel: 'B1',
    order: 1,
    titleEn: 'Complex Sentence Structures & Relative Clauses',
    titleAr: 'الجمل المعقدة وجمل الوصل الأكاديمية',
    topicTag: 'Complex Sentences · Relative Clauses',
    estimatedMinutes: 20,
    objectivesAr: [
      'الجمع بين الأفكار عبر الجمل المعقدة (Main + Subordinate Clause).',
      'التمييز بين جمل الوصل المحدِّدة (Defining) وغير المحدِّدة (Non-defining).',
    ],
    objectivesEn: [
      'Combine clauses using accurate subordination.',
      'Distinguish defining and non-defining relative clauses with proper punctuation.',
    ],
    explanationAr: [
      'تعتمد الكتابة الجامعية على الجمل المعقدة لبيان العلاقات السببية والزمنية بدلاً من تكرار الجمل البسيطة القصيرة.',
      'تُستخدم ضمائر الوصل (which, that, who, where) للربط. انتبه: لا نستخدم that بعد الفاصلة في جمل الوصل الإضافية غير المحددة (Non-defining)، بل نستخدم which أو who محاطة بفواصل.',
    ],
    explanationEn: [
      'Subordinate clauses express cause, concession, and condition concisely.',
      'Non-defining relative clauses add extra information enclosed in commas and always use "which" or "who"—never "that".',
    ],
    examples: [
      {
        english: 'Although the sample size was modest, the findings revealed a consistent trend.',
        arabic: 'على الرغم من أن حجم العينة كان متواضعاً، كشفت النتائج عن اتجاه متسق.',
      },
      {
        english: 'The software, which was developed by graduate researchers, automates data cleaning.',
        arabic: 'البرنامج، الذي طوّره باحثو الدراسات العليا، يؤتمت تنظيف البيانات.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Although the sample was small, but the results were clear.',
        correct: 'Although the sample was small, the results were clear.',
        reasonAr: 'لا يجوز الجمع بين Although و but في الجملة نفسها.',
      },
    ],
    exercises: [
      {
        id: 'mc1-ex1',
        type: 'mcq',
        questionEn: 'The journal article, ________ was published in 2025, examines solar storage.',
        questionAr: 'اختر ضمير الوصل الصحيح بعد الفاصلة:',
        options: ['which', 'that', 'what', 'whom'],
        correctIndex: 0,
        explanationAr: 'في جملة الوصل الإضافية (بعد الفاصلة) نستخدم which وليس that.',
        explanationEn: 'Non-defining clauses after a comma require "which", not "that".',
      },
      {
        id: 'mc1-ex2',
        type: 'mcq',
        questionEn: 'Choose the sentence without a double-conjunction error:',
        questionAr: 'اختر الجملة الخالية من تكرار أدوات الربط:',
        options: [
          'Even though funding was limited, the clinic remained open.',
          'Even though funding was limited, yet the clinic remained open.',
          'Because funding was limited, so the clinic closed.',
          'Although funding was limited, but it stayed open.',
        ],
        correctIndex: 0,
        explanationAr: 'في الإنجليزية نستخدم أداة ربط واحدة فقط بين الجملتين (إما Although أو but).',
        explanationEn: 'Use one subordinator per clause pair, never both Although and yet/but.',
      },
    ],
    assessment: [
      {
        id: 'mc1-as1',
        type: 'mcq',
        questionEn: 'Researchers ________ adopt transparent methods earn greater scholarly trust.',
        questionAr: 'اختر ضمير الوصل المناسب للعاقل:',
        options: ['who', 'which', 'what', 'where'],
        correctIndex: 0,
        explanationAr: 'نستخدم who للإشارة إلى الباحثين (الأشخاص).',
        explanationEn: '"Who" refers to human subjects (researchers).',
      },
    ],
  },
  {
    id: 'mod-c-2',
    moduleId: 'C',
    cefrLevel: 'B2',
    order: 2,
    titleEn: 'Academic Tenses, Passive Voice & Reported Speech',
    titleAr: 'الأزمنة الأكاديمية والمبني للمجهول والكلام المنقول',
    topicTag: 'Academic Tenses · Passive Voice · Reported Speech',
    estimatedMinutes: 20,
    objectivesAr: [
      'اختيار الزمن الصحيح لأقسام البحث (المقدمة، المنهجية، النتائج، المناقشة).',
      'نقل أقوال الباحثين ومقتطفات المقابلات بأسلوب غير مباشر منضبط.',
    ],
    objectivesEn: [
      'Match academic tenses to paper sections (Methods vs. Findings vs. Discussion).',
      'Report scholarly claims accurately using formal reporting verbs.',
    ],
    explanationAr: [
      'في الأوراق العلمية: يُكتب قسم المنهجية (Methodology) وما قمتَ به في الماضي البسيط أو المبني للمجهول (Participants were interviewed). أما الحقائق العلمية ومناقشة الدلالات فتُكتب بالمضارع البسيط.',
      'عند نقل كلام الباحثين (Reported Speech) نستخدم أفعالاً أكاديمية مثل: argued that, demonstrated that, noted that بدلاً من تكرار said.',
    ],
    explanationEn: [
      'Methods sections use past passive ("Data were collected"), whereas established knowledge and interpretations use present simple ("The results indicate").',
      'Academic reporting favors precise verbs such as "demonstrated", "contended", or "observed".',
    ],
    examples: [
      {
        english: 'Questionnaires were distributed to 180 undergraduate students across three faculties.',
        arabic: 'تم توزيع الاستبيانات على 180 طالباً جامعياً في ثلاث كليات.',
      },
      {
        english: 'Al-Mansoor (2024) demonstrated that peer feedback improved revision quality.',
        arabic: 'أوضح المنصور (2024) أن تقييم الأقران حسّن جودة المراجعة الكتابية.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The participants were asked that what they preferred.',
        correct: 'The participants were asked what they preferred.',
        reasonAr: 'لا نضع that قبل أدوات الاستفهام في الكلام المنقول.',
      },
    ],
    exercises: [
      {
        id: 'mc2-ex1',
        type: 'mcq',
        questionEn: 'In the Methods section: "Blood pressure ________ three times for each participant."',
        questionAr: 'اختر الصيغة الصحيحة لقسم المنهجية:',
        options: ['was measured', 'is measuring', 'measures', 'has measure'],
        correctIndex: 0,
        explanationAr: 'إجراءات جمع البيانات التي تمت تُكتب بالماضي المبني للمجهول.',
        explanationEn: 'Completed experimental procedures take past passive.',
      },
      {
        id: 'mc2-ex2',
        type: 'mcq',
        questionEn: 'Which reporting verb indicates strong empirical proof?',
        questionAr: 'أي فعل نقل يدل على إثبات علمي قوي؟',
        options: ['demonstrated', 'guessed', 'whispered', 'wished'],
        correctIndex: 0,
        explanationAr: 'الفعل demonstrated يعني أثبت أو برهن عملياً.',
        explanationEn: '"Demonstrated" signals evidence-based proof.',
      },
    ],
    assessment: [
      {
        id: 'mc2-as1',
        type: 'mcq',
        questionEn: 'The interviewer asked whether the policy ________ effective.',
        questionAr: 'أكمل الكلام المنقول في الماضي:',
        options: ['had been', 'is being been', 'will was', 'was been'],
        correctIndex: 0,
        explanationAr: 'في الكلام المنقول بعد asked تتحول صيغة الماضي إلى الماضي التام (had been).',
        explanationEn: 'Reported speech shifts past forms to past perfect ("had been").',
      },
    ],
  },
  {
    id: 'mod-c-3',
    moduleId: 'C',
    cefrLevel: 'B2',
    order: 3,
    titleEn: 'Linking Words, Transitions & Parallel Structures',
    titleAr: 'الروابط المنطقية والتوازي النحوي في الكتابة',
    topicTag: 'Transitions · Parallelism · Conditionals',
    estimatedMinutes: 18,
    objectivesAr: [
      'استخدام روابط التباين والنتيجة والإضافة بترقيم صحيح.',
      'ضمان التوازي النحوي في القوائم الأكاديمية وجمل المقارنة.',
    ],
    objectivesEn: [
      'Punctuate conjunctive adverbs (however, therefore, moreover) properly.',
      'Maintain parallel grammatical forms in academic series and comparisons.',
    ],
    explanationAr: [
      'الظروف الرابطة مثل (However, Therefore, Furthermore) لا تربط جملتين بفاصلة فقط (Comma splice خطأ!). يجب وضع نقطة أو فاصلة منقوطة قبلها، ثم فاصلة بعدها: (; however, ).',
      'التوازي النحوي (Parallelism) يعني توحيد الصيغة الصرفية للعناصر المعطوفة بـ and أو or أو not only... but also.',
    ],
    explanationEn: [
      'Conjunctive adverbs (however, consequently) require a period or semicolon before them and a comma after them.',
      'Parallelism requires matching grammatical forms across coordinated elements.',
    ],
    examples: [
      {
        english: 'Initial costs are high; however, long-term maintenance expenses decrease sharply.',
        arabic: 'التكاليف الأولية مرتفعة؛ غير أن نفقات الصيانة طويلة الأجل تنخفض بشدة.',
      },
      {
        english: 'The workshop trains students to design surveys, analyze datasets, and present findings.',
        arabic: 'تدرب الورشة الطلاب على تصميم الاستبيانات، وتحليل البيانات، وعرض النتائج.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The budget decreased, however, enrollment increased.',
        correct: 'The budget decreased; however, enrollment increased.',
        reasonAr: 'وضع فاصلة عادية قبل however يُنشئ خطأ Comma Splice.',
      },
    ],
    exercises: [
      {
        id: 'mc3-ex1',
        type: 'mcq',
        questionEn: 'Select the correctly punctuated transition:',
        questionAr: 'اختر الجملة ذات الترقيم السليم مع أداة الربط:',
        options: [
          'The experiment failed; consequently, the team revised the protocol.',
          'The experiment failed, consequently, the team revised the protocol.',
          'The experiment failed consequently the team revised the protocol.',
          'The experiment failed; consequently the team, revised the protocol.',
        ],
        correctIndex: 0,
        explanationAr: 'تُسبق consequently بفاصلة منقوطة وتُتبع بفاصلة عند ربط جملتين كاملتين.',
        explanationEn: 'A semicolon precedes and a comma follows "consequently" between independent clauses.',
      },
    ],
    assessment: [
      {
        id: 'mc3-as1',
        type: 'mcq',
        questionEn: 'The committee reviewed the proposal for accuracy, clarity, and ________.',
        questionAr: 'أكمل السلسلة بتحقيق التوازي النحوي (اسم):',
        options: ['feasibility', 'feasible', 'to be feasible', 'feasibly'],
        correctIndex: 0,
        explanationAr: 'العناصر السابقة أسماء (accuracy, clarity) لذا يجب أن يكون الثالث اسماً (feasibility).',
        explanationEn: 'Parallel noun series requires the noun form "feasibility".',
      },
    ],
  },
  {
    id: 'mod-c-4',
    moduleId: 'C',
    cefrLevel: 'B2',
    order: 4,
    titleEn: 'Noun Phrases, Academic Modifiers & Nominalization',
    titleAr: 'العبارات الاسمية المركبة والصفات الأكاديمية',
    topicTag: 'Noun Phrases · Academic Modifiers',
    estimatedMinutes: 20,
    objectivesAr: [
      'تكثيف المعنى عبر العبارات الاسمية المركبة (Nominalization) بدلاً من الجمل المترهلة.',
      'توظيف الصفات والظروف الأكاديمية الدقيقة.',
    ],
    objectivesEn: [
      'Condense verbose clauses into dense academic noun phrases.',
      'Select precise academic modifiers (statistically significant, marginal, rapid).',
    ],
    explanationAr: [
      'تميل الكتابة الأكاديمية إلى "التسمية" (Nominalization) أي تحويل الأفعال والصفات إلى أسماء لرفع درجة الرصانة والاختصار. مثلاً بدلاً من: "When the population grew quickly, housing became expensive"، نكتب: "Rapid population growth increased housing costs."',
    ],
    explanationEn: [
      'Nominalization converts verbs/adjectives into compact noun phrases so ideas become grammatical subjects or objects in cause-effect statements.',
    ],
    examples: [
      {
        english: 'A significant reduction in carbon emissions requires coordinated policy reform.',
        arabic: 'يتطلب الانخفاض الملحوظ في انبعاثات الكربون إصلاحاً سياسياً منسقاً.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'There was a very big change in the numbers.',
        correct: 'There was a substantial shift in the quantitative indicators.',
        reasonAr: 'استبدال الصفات العامة (very big) بصفات أكاديمية دقيقة (substantial).',
      },
    ],
    exercises: [
      {
        id: 'mc4-ex1',
        type: 'mcq',
        questionEn: 'Which option best nominalizes "Because students attended regularly, scores rose"?',
        questionAr: 'اختر الصياغة الاسمية الأكثر أكاديمية:',
        options: [
          'Regular student attendance contributed to higher examination scores.',
          'Students came regularly and so their scores went up high.',
          'Because of attending, the scores of students became big.',
          'Attending regularly made the numbers go upwards.',
        ],
        correctIndex: 0,
        explanationAr: 'تحويل attended regularly إلى العبارة الاسمية Regular student attendance يمنح الجملة طابعاً أكاديمياً رصيناً.',
        explanationEn: '"Regular student attendance" is an effective nominalized subject.',
      },
    ],
    assessment: [
      {
        id: 'mc4-as1',
        type: 'mcq',
        questionEn: 'Choose the most precise academic modifier: "The difference was ________ significant."',
        questionAr: 'اختر الظرف الأكاديمي الدقيق:',
        options: ['statistically', 'super', 'very much', 'totally'],
        correctIndex: 0,
        explanationAr: 'التعبير البحثي المعياري هو statistically significant.',
        explanationEn: '"Statistically significant" is standard academic collocation.',
      },
    ],
  },
  {
    id: 'mod-c-5',
    moduleId: 'C',
    cefrLevel: 'C1',
    order: 5,
    titleEn: 'Hedging Language & Formal vs. Informal Register',
    titleAr: 'لغة التحفظ العلمي والأسلوب الرسمي مقابل العامي',
    topicTag: 'Hedging · Formal vs Informal Register',
    estimatedMinutes: 18,
    objectivesAr: [
      'استخدام لغة التحفظ العلمي (Hedging) لتفادي التعميمات غير المثبتة.',
      'تحويل العبارات العامية والمختصرة إلى لغة أكاديمية رسمية.',
    ],
    objectivesEn: [
      'Apply hedging devices (may, appears to, tends to, suggests) to express measured claims.',
      'Replace colloquialisms, contractions, and conversational fillers with formal register.',
    ],
    explanationAr: [
      'في الأبحاث الجامعية نادراً ما نجزم بعبارات مطلقة مثل (This proves 100% that...) بل نستخدم لغة التحفظ (Hedging) مثل: (The evidence suggests that..., This trend may indicate..., It appears that...) احتراماً لحدود العينة.',
      'كما تتطلب الكتابة الرسمية تجنب الاختصارات (don’t → do not) والعبارات العاطفية المبالغة (amazing, terrible) وضمير المخاطب (you).',
    ],
    explanationEn: [
      'Hedging protects scholarly claims from overstatement using modal verbs, cautious verbs (suggests, indicates), and frequency qualifiers (frequently, tends to).',
      'Formal register avoids contractions, slang, vague words ("stuff", "a lot"), and direct second-person address ("you").',
    ],
    examples: [
      {
        english: 'Informal: This study proves everyone hates long lectures. → Academic: These findings suggest that extended lectures may reduce student engagement.',
        arabic: 'تحويل الجزم المبالغ فيه إلى صياغة علمية متحفظة ودقيقة.',
      },
    ],
    commonMistakes: [
      {
        incorrect: "You can't ignore a lot of these things in research.",
        correct: 'These methodological factors cannot be overlooked in empirical research.',
        reasonAr: 'تجنب ضمير you والاختصار can’t والكلمات الفضفاضة مثل things و a lot of.',
      },
    ],
    exercises: [
      {
        id: 'mc5-ex1',
        type: 'mcq',
        questionEn: 'Which sentence uses appropriate academic hedging?',
        questionAr: 'أي جملة تطبق أسلوب التحفظ العلمي (Hedging) بشكل سليم؟',
        options: [
          'The data indicate that sleep deprivation may impair short-term recall.',
          'The data prove beyond doubt that sleep loss ruins every student’s brain.',
          'Sleep loss definitely destroys everyone’s memory.',
          'I think sleep is obviously super important for all people.',
        ],
        correctIndex: 0,
        explanationAr: 'استخدام indicate و may يعبر عن استنتاج علمي متزن.',
        explanationEn: '"Indicate" and "may" provide calibrated scholarly caution.',
      },
    ],
    assessment: [
      {
        id: 'mc5-as1',
        type: 'mcq',
        questionEn: 'Select the formal academic replacement for "get rid of":',
        questionAr: 'اختر البديل الرسمي لعبارة "get rid of":',
        options: ['eliminate', 'throw away', 'dump', 'kick out'],
        correctIndex: 0,
        explanationAr: 'الفعل eliminate هو المكافئ الأكاديمي الرسمي.',
        explanationEn: '"Eliminate" is the formal academic equivalent.',
      },
    ],
  },
  {
    id: 'mod-c-6',
    moduleId: 'C',
    cefrLevel: 'B2',
    order: 6,
    titleEn: 'Subject-Verb Agreement, Punctuation & Common Academic Errors',
    titleAr: 'توافق الفاعل والفعل والترقيم وأخطاء الكتابة الشائعة',
    topicTag: 'Subject-Verb Agreement · Punctuation · Common Errors',
    estimatedMinutes: 18,
    objectivesAr: [
      'ضبط توافق الفاعل والفعل مع العبارات الاعتراضية والأسماء غير المعدودة.',
      'تجنب أخطاء الجمل المبتورة (Fragments) والملتحمة (Run-ons / Comma Splices).',
    ],
    objectivesEn: [
      'Maintain subject-verb agreement across prepositional phrases and collective nouns.',
      'Eliminate sentence fragments, run-ons, and comma splices.',
    ],
    explanationAr: [
      'انتبه عند وجود عبارة جار ومجرور بين الفاعل والفعل: الفعل يتبع الفاعل الحقيقي لا الاسم الذي يسبق الفعل مباشرة. مثال: "The quality of the articles is high" (الفاعل هو quality المفرد، وليس articles).',
      'كلمات مثل (research, information, equipment, feedback, evidence) غير معدودة في الإنجليزية وتعامل دائماً معاملة المفرد.',
    ],
    explanationEn: [
      'Ignore intervening prepositional phrases when matching subject and verb ("The impact of these policies is clear").',
      'Uncountable academic nouns (research, evidence, information, feedback) always take singular verbs.',
    ],
    examples: [
      {
        english: 'The accuracy of the statistical calculations requires careful verification.',
        arabic: 'دقة الحسابات الإحصائية تتطلب تحققاً دقيقاً.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The results of the experiment shows a clear pattern.',
        correct: 'The results of the experiment show a clear pattern.',
        reasonAr: 'الفاعل هو results (جمع) لذا نستخدم show بدون s.',
      },
      {
        incorrect: 'These evidences are very useful.',
        correct: 'This evidence is very useful.',
        reasonAr: 'كلمة evidence غير معدودة ولا تُجمع بـ s.',
      },
    ],
    exercises: [
      {
        id: 'mc6-ex1',
        type: 'mcq',
        questionEn: 'A collection of peer-reviewed papers ________ archived in the repository.',
        questionAr: 'اختر الفعل المتوافق مع الفاعل المفرد (A collection):',
        options: ['is', 'are', 'were', 'have'],
        correctIndex: 0,
        explanationAr: 'الفاعل الأساسي هو A collection (مفرد) وليس papers.',
        explanationEn: 'Head noun "collection" is singular, requiring "is".',
      },
      {
        id: 'mc6-ex2',
        type: 'mcq',
        questionEn: 'Which sentence corrects the uncountable noun error?',
        questionAr: 'أي جملة خالية من أخطاء جمع الأسماء غير المعدودة؟',
        options: [
          'Recent research provides valuable feedback for curriculum designers.',
          'Recent researches provide valuable feedbacks for curriculum designers.',
          'A recent research provide many valuable feedback.',
          'Recent researchs provides valuable feedback.',
        ],
        correctIndex: 0,
        explanationAr: 'كلمتا research و feedback غير معدودتين وتعاملان معاملة المفرد.',
        explanationEn: '"Research" and "feedback" are uncountable nouns taking singular verbs.',
      },
    ],
    assessment: [
      {
        id: 'mc6-as1',
        type: 'mcq',
        questionEn: 'Neither the supervisor nor the students ________ available on Friday.',
        questionAr: 'اختر الفعل المتوافق مع قاعدة Neither...nor (يتبع الأقرب):',
        options: ['were', 'was', 'is', 'has'],
        correctIndex: 0,
        explanationAr: 'مع neither...nor يتوافق الفعل مع الاسم الأقرب إليه (students الجمع).',
        explanationEn: 'With "neither...nor", the verb agrees with the nearer subject ("students").',
      },
    ],
  },
];
