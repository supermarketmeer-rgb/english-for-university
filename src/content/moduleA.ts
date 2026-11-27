import { GrammarOrFoundationLesson } from '../types/academy';

export const MODULE_A_LESSONS: GrammarOrFoundationLesson[] = [
  {
    id: 'mod-a-1',
    moduleId: 'A',
    cefrLevel: 'A1',
    order: 1,
    titleEn: 'Sentence Structure & Word Order (SVO)',
    titleAr: 'بناء الجملة الإنجليزية وترتيب الكلمات',
    topicTag: 'Sentence Structure · Essential Vocabulary',
    estimatedMinutes: 15,
    objectivesAr: [
      'فهم الترتيب الأساسي للجملة الإنجليزية: الفاعل + الفعل + المفعول به.',
      'تحديد مواقع الصفات والظروف الزمنية والمكانية في الجمل الجامعية.',
      'تجنب الأخطاء الشائعة الناتجة عن الترجمة الحرفية من العربية.',
    ],
    objectivesEn: [
      'Understand the core English Subject–Verb–Object word order.',
      'Place adjectives and time/place phrases accurately.',
      'Avoid literal Arabic-to-English word-order errors.',
    ],
    explanationAr: [
      'في اللغة العربية قد تبدأ الجملة بالفعل (يدرس الطالبُ الكتابَ) أو بالاسم، بينما في اللغة الإنجليزية الأكاديمية تبدأ الجملة الخبرية دائماً بالفاعل (Subject) يليه الفعل (Verb) ثم المفعول أو التكملة (Object/Complement).',
      'الصفات في الإنجليزية تأتي قبل الاسم الذي تصفه وليس بعده (نقول: an academic paper وليس a paper academic). كما يجب وجود فعل صريح في كل جملة إنجليزية؛ فلا توجد جملة اسمية بلا فعل مثل "is" أو "are".',
    ],
    explanationEn: [
      'Unlike Arabic, which permits Verb-Subject-Object order and verbless nominal sentences, standard English declarative clauses require an explicit Subject followed by a Verb.',
      'Adjectives precede the noun they modify (e.g., "a clear methodology"), and adverbials of place and time generally appear at the end of the clause.',
    ],
    examples: [
      {
        english: 'The undergraduate student reads scientific articles every evening.',
        arabic: 'يقرأ طالب البكالوريوس مقالات علمية كل مساء.',
        noteAr: 'الفاعل (The student) ثم الفعل (reads) ثم المفعول (scientific articles) ثم ظرف الزمان.',
      },
      {
        english: 'The university library is quiet on weekdays.',
        arabic: 'المكتبة الجامعية هادئة في أيام الأسبوع.',
        noteAr: 'لاحظ استخدام الفعل (is) للربط بين الفاعل والصفة.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The lecture very useful.',
        correct: 'The lecture is very useful.',
        reasonAr: 'حذف فعل الكينونة (is) خطأ شائع بسبب الجملة الاسمية في العربية.',
      },
      {
        incorrect: 'Wrote the researcher a report.',
        correct: 'The researcher wrote a report.',
        reasonAr: 'تقديم الفعل على الفاعل في الجملة الخبرية غير صحيح في الإنجليزية.',
      },
    ],
    exercises: [
      {
        id: 'ma1-ex1',
        type: 'mcq',
        questionEn: 'Choose the correctly ordered sentence:',
        questionAr: 'اختر الجملة المرتبة ترتيباً صحيحاً:',
        options: [
          'Our department offers an introductory statistics course.',
          'Offers our department an introductory course statistics.',
          'Our department an introductory statistics course offers.',
          'An introductory course statistics our department offers.',
        ],
        correctIndex: 0,
        explanationAr: 'الفاعل (Our department) يليه الفعل (offers) ثم المفعول به مع الصفة قبل الاسم.',
        explanationEn: 'Subject + Verb + Adjective + Noun follows standard English SVO order.',
      },
      {
        id: 'ma1-ex2',
        type: 'error-correction',
        questionEn: 'Which sentence fixes the missing verb error?',
        questionAr: 'أي جملة تصحح خطأ غياب الفعل؟',
        options: [
          'The laboratory schedule is available online.',
          'The laboratory schedule available online.',
          'Available online the laboratory schedule.',
          'The schedule of laboratory online.',
        ],
        correctIndex: 0,
        explanationAr: 'وجود الفعل (is) ضروري لإتمام الجملة الاسمية.',
        explanationEn: 'Linking verb "is" completes the subject-complement clause.',
      },
    ],
    assessment: [
      {
        id: 'ma1-as1',
        type: 'mcq',
        questionEn: 'Select the accurate academic phrase:',
        questionAr: 'اختر العبارة الأكاديمية السليمة نحوياً:',
        options: [
          'a reliable primary source',
          'a source primary reliable',
          'a primary source reliable',
          'reliable a primary source',
        ],
        correctIndex: 0,
        explanationAr: 'أداة النكرة ثم الصفات ثم الاسم الموصوف.',
        explanationEn: 'Determiner + adjectives + head noun is the correct order.',
      },
    ],
  },
  {
    id: 'mod-a-2',
    moduleId: 'A',
    cefrLevel: 'A1',
    order: 2,
    titleEn: 'Question Formation & Campus Communication',
    titleAr: 'تكوين الأسئلة والتواصل الجامعي اليومي',
    topicTag: 'Question Formation · Everyday Communication',
    estimatedMinutes: 15,
    objectivesAr: [
      'صياغة أسئلة (Yes/No) وأسئلة الاستفهام (Wh-Questions) باستخدام do/does/did.',
      'استخدام صيغ الطلب المهذب عند مخاطبة الأساتذة وإدارة الكلية.',
    ],
    objectivesEn: [
      'Form Yes/No and Wh-questions accurately with auxiliary verbs.',
      'Use polite campus requests when speaking with faculty and staff.',
    ],
    explanationAr: [
      'لتكوين سؤال في المضارع البسيط أو الماضي البسيط مع الأفعال العادية نستخدم الفعل المساعد (do / does / did) قبل الفاعل، ويعود الفعل الرئيسي إلى مصدره المجرد.',
      'في البيئة الجامعية، يُفضل استخدام أسئلة مهذبة مثل: "Excuse me, could you clarify..." أو "May I ask when the office hours are?" بدلاً من الأمر المباشر.',
    ],
    explanationEn: [
      'English questions place the auxiliary verb before the subject (e.g., "Does the lab open at nine?"). With main verbs, the base form follows do/does/did.',
      'In university communication, indirect polite openings like "Could you tell me..." create a respectful academic tone.',
    ],
    examples: [
      {
        english: 'Does the professor hold office hours on Wednesdays?',
        arabic: 'هل لدى الأستاذ ساعات مكتبية أيام الأربعاء؟',
      },
      {
        english: 'Where can I register for the academic writing workshop?',
        arabic: 'أين يمكنني التسجيل في ورشة الكتابة الأكاديمية؟',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Where you study engineering?',
        correct: 'Where do you study engineering?',
        reasonAr: 'لا بد من إضافة الفعل المساعد (do) في السؤال.',
      },
      {
        incorrect: 'Did she submitted the report?',
        correct: 'Did she submit the report?',
        reasonAr: 'بعد (did) يعود الفعل إلى صورته المجردة (submit).',
      },
    ],
    exercises: [
      {
        id: 'ma2-ex1',
        type: 'mcq',
        questionEn: '________ the biology seminar start at 10:00 AM?',
        questionAr: 'اختر الفعل المساعد الصحيح للسؤال:',
        options: ['Does', 'Is', 'Do', 'Has'],
        correctIndex: 0,
        explanationAr: 'الفاعل مفرد (the biology seminar) والفعل (start) مجرد، لذا نستخدم Does.',
        explanationEn: 'Singular subject + base verb "start" requires "Does".',
      },
      {
        id: 'ma2-ex2',
        type: 'mcq',
        questionEn: 'Which is the most polite way to ask a lecturer for clarification?',
        questionAr: 'أي عبارة تُعد الأكثر تهذيباً لطلب توضيح من المحاضر؟',
        options: [
          'Excuse me, could you please explain the second step again?',
          'Repeat the second step now.',
          'Why you did not explain step two clearly?',
          'Tell me the second step fast.',
        ],
        correctIndex: 0,
        explanationAr: 'استخدام Excuse me مع could you please يعبر عن الاحترام الأكاديمي.',
        explanationEn: '"Excuse me, could you please..." is standard polite academic register.',
      },
    ],
    assessment: [
      {
        id: 'ma2-as1',
        type: 'mcq',
        questionEn: 'When ________ the faculty publish the midterm results?',
        questionAr: 'أكمل السؤال عن موعد صدور النتائج في الماضي:',
        options: ['did', 'was', 'were', 'has'],
        correctIndex: 0,
        explanationAr: 'لوجود الفعل المجرد publish نستخدم did.',
        explanationEn: 'Base verb "publish" pairs with "did" for past simple questions.',
      },
    ],
  },
  {
    id: 'mod-a-3',
    moduleId: 'A',
    cefrLevel: 'A2',
    order: 3,
    titleEn: 'Core Verb Tenses for University Studies',
    titleAr: 'الأزمنة الأساسية في الدراسة الجامعية',
    topicTag: 'Verb Tenses',
    estimatedMinutes: 18,
    objectivesAr: [
      'التمييز بين المضارع البسيط للحقائق والمستمر للأحداث الجارية.',
      'استخدام الماضي البسيط للتجارب المكتملة والمضارع التام للخبرات والنتائج المتصلة بالحاضر.',
    ],
    objectivesEn: [
      'Distinguish present simple facts from ongoing present continuous actions.',
      'Use past simple for completed events and present perfect for ongoing relevance.',
    ],
    explanationAr: [
      'نستخدم المضارع البسيط (Present Simple) لوصف الحقائق العلمية والجداول الثابتة. ونستخدم المضارع المستمر (Present Continuous) لوصف مشروع أو بحث نعمل عليه حالياً.',
      'أما الماضي البسيط (Past Simple) فيُستخدم لذكر تاريخ محدد انتهى (مثل: conducted in 2022)، بينما يعبر المضارع التام (have/has + V3) عن أبحاث سابقة ما زالت نتائجها مؤثرة حتى الآن دون تحديد سنة معينة.',
    ],
    explanationEn: [
      'Present simple expresses general truths and schedules; present continuous describes work currently in progress.',
      'Past simple reports completed past actions at a specific time, while present perfect links past research or experience to the present.',
    ],
    examples: [
      {
        english: 'Water boils at 100 degrees Celsius under standard pressure.',
        arabic: 'يغلي الماء عند درجة 100 مئوية تحت الضغط القياسي.',
      },
      {
        english: 'Several researchers have investigated this phenomenon recently.',
        arabic: 'بحث عدد من العلماء في هذه الظاهرة مؤخراً.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I am studying at this university since 2024.',
        correct: 'I have studied (or have been studying) at this university since 2024.',
        reasonAr: 'مع كلمة since التي تربط الماضي بالحاضر نستخدم المضارع التام.',
      },
    ],
    exercises: [
      {
        id: 'ma3-ex1',
        type: 'fill-blank',
        questionEn: 'Our team ________ the laboratory experiment yesterday afternoon.',
        questionAr: 'اختر الزمن المناسب لوجود كلمة yesterday:',
        options: ['completed', 'has completed', 'completes', 'is completing'],
        correctIndex: 0,
        explanationAr: 'وجود توقيت ماضٍ محدد (yesterday) يوجب استخدام الماضي البسيط.',
        explanationEn: 'Specific past time markers require the past simple.',
      },
      {
        id: 'ma3-ex2',
        type: 'mcq',
        questionEn: 'She ________ three literature reviews since the semester began.',
        questionAr: 'اختر الفعل الصحيح مع since:',
        options: ['has written', 'wrote', 'writes', 'is writing'],
        correctIndex: 0,
        explanationAr: 'المضارع التام (has written) هو الصحيح مع عبارة منذ بداية الفصل.',
        explanationEn: '"Since" triggers the present perfect tense.',
      },
    ],
    assessment: [
      {
        id: 'ma3-as1',
        type: 'mcq',
        questionEn: 'Currently, our department ________ a new curriculum for data science.',
        questionAr: 'اختر الصيغة المناسبة لعمل جارٍ الآن (Currently):',
        options: ['is developing', 'developed', 'develops', 'has develop'],
        correctIndex: 0,
        explanationAr: 'كلمة Currently تدل على حدث مستمر حالياً.',
        explanationEn: 'Present continuous expresses an ongoing institutional project.',
      },
    ],
  },
  {
    id: 'mod-a-4',
    moduleId: 'A',
    cefrLevel: 'A2',
    order: 4,
    titleEn: 'Articles (a, an, the) & Academic Prepositions',
    titleAr: 'أدوات التعريف والتنكير وحروف الجر الأكاديمية',
    topicTag: 'Articles · Prepositions',
    estimatedMinutes: 16,
    objectivesAr: [
      'استخدام a و an و the والأسماء العامة بلا أداة (Zero Article).',
      'إتقان حروف الجر المقترنة بالكلمات الأكاديمية الشائعة.',
    ],
    objectivesEn: [
      'Apply definite, indefinite, and zero articles accurately.',
      'Use standard academic prepositions (in, on, at, for, with, of).',
    ],
    explanationAr: [
      'تُستخدم a/an مع الاسم المفرد المعدود عند ذكره لأول مرة (a university، لاحظ أن نطق u يشبه y الساكن؛ an hour لأن h صامتة). وتُستخدم the عند التحديد أو التكرار.',
      'عند الحديث عن مفاهيم عامة أو تخصصات مثل (Economics, Education, Water) لا نضع أداة تعريف (نقول: Education is vital وليس The education is vital).',
    ],
    explanationEn: [
      'Use "a/an" based on initial sound (a university, an hour). Use "the" for specific or previously mentioned nouns, and zero article for abstract concepts and academic subjects.',
      'Prepositions in English often pair with specific verbs and adjectives: focus on, consist of, responsible for.',
    ],
    examples: [
      {
        english: 'An accurate measurement is essential in chemistry.',
        arabic: 'القياس الدقيق ضروري في علم الكيمياء.',
      },
      {
        english: 'This chapter focuses on renewable energy solutions.',
        arabic: 'يركز هذا الفصل على حلول الطاقة المتجددة.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The engineering requires strong analytical skills.',
        correct: 'Engineering requires strong analytical skills.',
        reasonAr: 'أسماء التخصصات والعلوم العامة لا تأخذ أداة التعريف the.',
      },
    ],
    exercises: [
      {
        id: 'ma4-ex1',
        type: 'mcq',
        questionEn: 'He received ________ honorable mention for his graduation project.',
        questionAr: 'اختر أداة التنكير الصحيحة قبل honorable (حرف h صامت):',
        options: ['an', 'a', 'the', 'no article'],
        correctIndex: 0,
        explanationAr: 'كلمة honorable تبدأ بصوت متحرك لأن حرف h صامت، لذلك نستخدم an.',
        explanationEn: 'Because the "h" in honorable is silent, it begins with a vowel sound ("an").',
      },
      {
        id: 'ma4-ex2',
        type: 'mcq',
        questionEn: 'The committee consists ________ five faculty members.',
        questionAr: 'اختر حرف الجر الصحيح بعد الفعل consist:',
        options: ['of', 'from', 'with', 'about'],
        correctIndex: 0,
        explanationAr: 'الفعل consist يأخذ حرف الجر of بمعنى يتكون من.',
        explanationEn: '"Consist of" is the fixed academic collocation.',
      },
    ],
    assessment: [
      {
        id: 'ma4-as1',
        type: 'mcq',
        questionEn: '________ higher education plays a major role in economic growth.',
        questionAr: 'اختر الصيغة الصحيحة للتعبير العام:',
        options: ['Higher education', 'The higher education', 'A higher education', 'An higher education'],
        correctIndex: 0,
        explanationAr: 'المفاهيم العامة غير المحددة لا تسبقها أداة تعريف.',
        explanationEn: 'General uncountable concepts take zero article.',
      },
    ],
  },
  {
    id: 'mod-a-5',
    moduleId: 'A',
    cefrLevel: 'A2',
    order: 5,
    titleEn: 'Modal Verbs & Active vs. Passive Voice',
    titleAr: 'الأفعال الناقصة والمبني للمعلوم والمجهول',
    topicTag: 'Modal Verbs · Active & Passive Voice',
    estimatedMinutes: 18,
    objectivesAr: [
      'استخدام can, should, must, may, might للتعبير عن القدرة، النصيحة، الإلزام، والاحتمال.',
      'تحويل الجملة من المبني للمعلوم إلى المبني للمجهول في الكتابة الجامعية.',
    ],
    objectivesEn: [
      'Use modal verbs for ability, advice, obligation, and academic possibility.',
      'Convert active statements into passive voice for objective reporting.',
    ],
    explanationAr: [
      'الأفعال الناقصة (Modals) لا تتغير مع الفاعل ويتبعها دائماً فعل مجرد بدون to (مثل: Students must cite their sources). وتُعد may و might مهمة جداً في اللغة الأكاديمية لتخفيف الجزم.',
      'في المبني للمجهول (Passive Voice) نركز على الحدث أو النتيجة بدلاً من الشخص، ويتكون من: (be + التصريف الثالث V3).',
    ],
    explanationEn: [
      'Modal verbs are followed directly by the base verb without "to". Academic writers use "may/might" for cautious claims and "must/should" for requirements.',
      'Passive voice shifts focus to the process or result using "be + past participle".',
    ],
    examples: [
      {
        english: 'All citations must follow the APA seventh edition format.',
        arabic: 'يجب أن تتبع جميع الاستشهادات نظام APA الإصدار السابع.',
      },
      {
        english: 'The water samples were tested in the university laboratory.',
        arabic: 'تم اختبار عينات المياه في مختبر الجامعة.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Students must to attend the orientation session.',
        correct: 'Students must attend the orientation session.',
        reasonAr: 'لا نضع (to) بعد الأفعال الناقصة مثل must أو should.',
      },
    ],
    exercises: [
      {
        id: 'ma5-ex1',
        type: 'mcq',
        questionEn: 'You ________ verify your references before submitting the essay.',
        questionAr: 'اختر الفعل الناقص الصحيح للنصيحة/الواجب الأكاديمي:',
        options: ['should', 'should to', 'shoulds', 'are should'],
        correctIndex: 0,
        explanationAr: 'الفعل الناقص should يتبعه الفعل المجرد مباشرة.',
        explanationEn: '"Should" takes a bare infinitive without "to".',
      },
      {
        id: 'ma5-ex2',
        type: 'mcq',
        questionEn: 'Final grades ________ by the registrar next week.',
        questionAr: 'أكمل الجملة في صيغة المستقبل المبني للمجهول:',
        options: ['will be announced', 'will announce', 'are announcing', 'announced'],
        correctIndex: 0,
        explanationAr: 'الدرجات تُعلَن ولا تُعلِن نفسها، لذا نستخدم will be + V3.',
        explanationEn: 'Grades receive the action, requiring future passive "will be announced".',
      },
    ],
    assessment: [
      {
        id: 'ma5-as1',
        type: 'mcq',
        questionEn: 'This factor ________ explain the unexpected rise in temperature.',
        questionAr: 'اختر الصيغة الأكاديمية للتعبير عن احتمال غير جازم:',
        options: ['may', 'must to', 'can to', 'is may'],
        correctIndex: 0,
        explanationAr: 'الفعل may يعبر عن احتمال علمي معقول دون جزم مطلق.',
        explanationEn: '"May" expresses measured academic possibility.',
      },
    ],
  },
  {
    id: 'mod-a-6',
    moduleId: 'A',
    cefrLevel: 'B1',
    order: 6,
    titleEn: 'Conditionals, Phrasal Verbs & Academic Expressions',
    titleAr: 'الجمل الشرطية والأفعال المركبة والتعبيرات الشائعة',
    topicTag: 'Conditionals · Phrasal Verbs · Expressions',
    estimatedMinutes: 18,
    objectivesAr: [
      'استخدام الشرط الصفري للحقائق العلمية والشرط الأول والثاني للاحتمالات.',
      'معرفة معاني الأفعال المركبة الشائعة ومقابلاتها الرسمية.',
    ],
    objectivesEn: [
      'Apply Zero, First, and Second conditionals in academic reasoning.',
      'Understand common phrasal verbs and their formal academic equivalents.',
    ],
    explanationAr: [
      'الشرط الصفري (If + Present, Present) يُستخدم للقوانين العلمية والحقائق الثابتة. أما الشرط الأول (If + Present, will + V1) فللنتائج المتوقعة واقعياً.',
      'الأفعال المركبة (Phrasal Verbs) مثل (carry out, look into, point out) شائعة في المحاضرات، بينما يُفضل في الكتابة الرسمية أحياناً استبدالها بأفعال لاتينية الأصل مثل (conduct, investigate, highlight).',
    ],
    explanationEn: [
      'Zero conditional describes scientific laws; First conditional predicts likely outcomes; Second conditional explores hypothetical scenarios.',
      'Phrasal verbs frequently appear in spoken lectures (e.g., "carry out" = conduct, "find out" = discover).',
    ],
    examples: [
      {
        english: 'If temperature increases, gas pressure rises accordingly.',
        arabic: 'إذا ارتفعت درجة الحرارة، يزداد ضغط الغاز تبعاً لذلك.',
      },
      {
        english: 'The team carried out (conducted) a pilot study in March.',
        arabic: 'أجرى الفريق دراسة استطلاعية في شهر مارس.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If the budget will increase, we will expand the lab.',
        correct: 'If the budget increases, we will expand the lab.',
        reasonAr: 'لا نستخدم will داخل جملة فعل الشرط بعد If.',
      },
    ],
    exercises: [
      {
        id: 'ma6-ex1',
        type: 'mcq',
        questionEn: 'If students review notes weekly, they ________ complex topics more easily.',
        questionAr: 'اختر جواب الشرط المناسب:',
        options: ['retain', 'would retained', 'retaining', 'were retain'],
        correctIndex: 0,
        explanationAr: 'الشرط الصفري للعادة والنتيجة العامة يستخدم المضارع البسيط في الطرفين.',
        explanationEn: 'Zero conditional uses present simple in both clauses.',
      },
      {
        id: 'ma6-ex2',
        type: 'mcq',
        questionEn: 'Which formal verb matches the phrasal verb "look into"?',
        questionAr: 'ما الفعل الرسمي المكافئ للفعل المركب "look into"؟',
        options: ['investigate', 'cancel', 'divide', 'persuade'],
        correctIndex: 0,
        explanationAr: 'look into يعني يبحث أو يحقق في مسألة، ومرادفه الرسمي investigate.',
        explanationEn: '"Investigate" is the formal academic equivalent of "look into".',
      },
    ],
    assessment: [
      {
        id: 'ma6-as1',
        type: 'mcq',
        questionEn: 'If the sample were larger, the results ________ more representative.',
        questionAr: 'أكمل جملة الشرط الثاني الافتراضية:',
        options: ['would be', 'will be', 'are', 'were be'],
        correctIndex: 0,
        explanationAr: 'الشرط الثاني (If + past, would + base) يعبر عن افتراض غير متحقق حالياً.',
        explanationEn: 'Second conditional pairs past simple with "would + base verb".',
      },
    ],
  },
];
