import { SpeakingLesson } from '../types/academy';

export const MODULE_F_LESSONS: SpeakingLesson[] = [
  {
    id: 'spk-1',
    cefrLevel: 'A2',
    titleEn: 'Introducing Yourself Academically',
    titleAr: 'التعريف بنفسك أكاديمياً في الجامعة',
    scenarioAr: 'اليوم الأول في الندوة الجامعية أو التعريف بنفسك أمام أستاذ المادة والزملاء.',
    keyExpressions: [
      {
        phraseEn: 'I am a second-year undergraduate majoring in...',
        usageAr: 'لذكر السنة الدراسية والتخصص الجامعي',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'My primary academic interest lies in...',
        usageAr: 'للتعبير عن اهتمامك العلمي والبحثي',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'I look forward to collaborating with everyone on...',
        usageAr: 'لختام التعريف بروح تعاونية إيجابية',
        register: 'Semi-Formal Seminar',
      },
    ],
    dialogue: [
      {
        speaker: 'Instructor',
        lineEn: 'Welcome to Research Methods. Could you briefly introduce yourself to the group?',
        noteAr: 'سؤال افتتاحي شائع في الندوات.',
      },
      {
        speaker: 'Student',
        lineEn:
          'Good morning. My name is Omar Al-Hassan, and I am a third-year undergraduate majoring in Civil Engineering. My primary academic interest lies in sustainable concrete materials.',
        noteAr: 'تعريف واضح: الاسم + السنة + التخصص + الاهتمام البحثي.',
      },
    ],
    pronunciationFocus: [
      {
        targetPhrase: 'undergraduate',
        phonetic: '/ˌʌn.dərˈɡrædʒ.u.ət/',
        tipAr: 'انتبه لتشديد المقطع الثالث (grad) ونطق حرف d+u كـ /dʒ/.',
      },
      {
        targetPhrase: 'majoring in',
        phonetic: '/ˈmeɪ.dʒər.ɪŋ ɪn/',
        tipAr: 'اربط الكلمتين بسلاسة دون توقف قاسٍ بينهما.',
      },
    ],
    practicePromptEn:
      'Introduce yourself in 3 sentences: state your name, year of study, academic major, and one topic you want to research.',
    practicePromptAr:
      'عرّف بنفسك في 3 جمل إنجليزية: الاسم، السنة الجامعية، التخصص، وموضوعاً يثير اهتمامك البحثي.',
    selfChecklistAr: [
      'ذكرت السنة الدراسية والتخصص باستخدام majoring in.',
      'نطقت اسم التخصص بوضوح وبوتيرة متزنة.',
      'تجنبت العبارات العامية وبدأت بتحية رسمية.',
    ],
  },
  {
    id: 'spk-2',
    cefrLevel: 'B1',
    titleEn: 'Classroom Discussions & Asking Clarifying Questions',
    titleAr: 'المشاركة الصفية وطرح الأسئلة التوضيحية',
    scenarioAr: 'مقاطعة المحاضر بأدب للاستفسار عن نقطة غامضة أو طلب مثال تطبيقي.',
    keyExpressions: [
      {
        phraseEn: 'Excuse me, could you elaborate on what you meant by...?',
        usageAr: 'لطلب توسيع وتوضيح فكرة محددة',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'If I understood correctly, does this mean that...?',
        usageAr: 'للتحقق من صحة فهمك للمفهوم',
        register: 'Semi-Formal Seminar',
      },
      {
        phraseEn: 'Could you provide a practical example of how this applies?',
        usageAr: 'لطلب مثال تطبيقي من الواقع',
        register: 'Formal Academic',
      },
    ],
    dialogue: [
      {
        speaker: 'Student',
        lineEn:
          'Excuse me, Professor. If I understood correctly, does inflation reduce real wages only when nominal pay stays fixed?',
        noteAr: 'إعادة صياغة الفهم للتحقق بأدب.',
      },
      {
        speaker: 'Professor',
        lineEn:
          'Precisely. Real wages adjust for price changes, so if nominal income lags behind inflation, purchasing power drops.',
        noteAr: 'إجابة تأكيدية من المحاضر.',
      },
    ],
    pronunciationFocus: [
      {
        targetPhrase: 'elaborate on',
        phonetic: '/ɪˈlæb.ə.reɪt ɒn/',
        tipAr: 'كفعل تُنطق بنهاية /eɪt/ مع تشديد المقطع الثاني.',
      },
    ],
    practicePromptEn:
      'Ask a polite clarifying question about a concept from your major using "Could you elaborate on..." or "If I understood correctly...".',
    practicePromptAr:
      'صُغ سؤالاً توضيحياً مهذباً حول مفهوم في تخصصك باستخدام الصيغ الأكاديمية أعلاه.',
    selfChecklistAr: [
      'استخدمت عبارة افتتاحية مهذبة مثل Excuse me.',
      'كان السؤال محدداً ومرتبطاً بنقطة علمية واضحة.',
    ],
  },
  {
    id: 'spk-3',
    cefrLevel: 'B2',
    titleEn: 'Expressing Opinions & Polite Agreement / Disagreement',
    titleAr: 'التعبير عن الرأي والاتفاق والاختلاف المهذب',
    scenarioAr: 'المشاركة في نقاش جماعي عند تباين وجهات النظر الأكاديمية.',
    keyExpressions: [
      {
        phraseEn: 'From an economic perspective, it seems that...',
        usageAr: 'لتأطير الرأي ضمن منظور علمي',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'I see your point regarding..., however, another factor to consider is...',
        usageAr: 'للاختلاف المهذب مع الاعتراف برأي الزميل',
        register: 'Semi-Formal Seminar',
      },
      {
        phraseEn: 'That aligns closely with the findings of...',
        usageAr: 'للتأييد المبني على دليل أو دراسة',
        register: 'Formal Academic',
      },
    ],
    dialogue: [
      {
        speaker: 'Speaker A',
        lineEn: 'Online exams save administrative resources and reduce paper waste across campuses.',
        noteAr: 'طرح رأي مؤيد.',
      },
      {
        speaker: 'Speaker B',
        lineEn:
          'I see your point regarding efficiency; however, another factor to consider is unequal home internet access among students.',
        noteAr: 'اختلاف أكاديمي راقٍ يبدأ بالإقرار بوجاهة النقطة الأولى.',
      },
    ],
    pronunciationFocus: [
      {
        targetPhrase: 'perspective',
        phonetic: '/pərˈspek.tɪv/',
        tipAr: 'تشديد المقطع الثاني (spec) مع وضوح صوت /v/ في النهاية.',
      },
    ],
    practicePromptEn:
      'Respond to this statement with polite partial disagreement: "Universities should replace all printed textbooks with digital tablets."',
    practicePromptAr:
      'رد على العبارة السابقة باختلاف جزئي مهذب مع ذكر سبب منطقي باللغة الإنجليزية.',
    selfChecklistAr: [
      'بدأت بالاعتراف بنقطة الطرف الآخر قبل إبداء التحفظ.',
      'تجنبت العبارات الحادة مثل You are completely wrong.',
    ],
  },
  {
    id: 'spk-4',
    cefrLevel: 'B2',
    titleEn: 'Explaining Concepts & Describing Research Findings',
    titleAr: 'شرح المفاهيم العلمية ووصف نتائج الأبحاث',
    scenarioAr: 'توضيح مفهوم معقد أو تلخيص نتائج دراسة استطلاعية في 60 ثانية.',
    keyExpressions: [
      {
        phraseEn: 'In simple terms, this mechanism operates by...',
        usageAr: 'لتبسيط مفهوم علمي معقد',
        register: 'Semi-Formal Seminar',
      },
      {
        phraseEn: 'Our data revealed a notable correlation between...',
        usageAr: 'لعرض نتيجة بحثية رئيسية',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'Surprisingly, no statistically significant difference was observed in...',
        usageAr: 'لعرض نتيجة غير متوقعة بموضوعية',
        register: 'Formal Academic',
      },
    ],
    dialogue: [
      {
        speaker: 'Student Researcher',
        lineEn:
          'Our survey of 120 undergraduates revealed a notable correlation between weekly peer review and writing confidence. Surprisingly, course format alone made less difference than feedback frequency.',
        noteAr: 'ربط النتيجة بالبيانات ثم إبراز الملاحظة اللافتة.',
      },
    ],
    pronunciationFocus: [
      {
        targetPhrase: 'statistically significant',
        phonetic: '/stəˈtɪs.tɪ.kli sɪɡˈnɪf.ɪ.kənt/',
        tipAr: 'تجنب إضافة همزة قبل s في بداية statistically.',
      },
    ],
    practicePromptEn:
      'Explain one key concept or finding from your university coursework in 3–4 clear spoken sentences.',
    practicePromptAr:
      'اشرح مفهوماً من دراستك أو نتيجة دراسة قصيرة في 3 إلى 4 جمل إنجليزية واضحة.',
    selfChecklistAr: [
      'استخدمت أفعالاً بحثية دقيقة مثل revealed أو indicated.',
      'تحدثت بسرعة معتدلة مع وقفات واضحة بين الجمل.',
    ],
  },
  {
    id: 'spk-5',
    cefrLevel: 'B2',
    titleEn: 'Delivering Presentations & Handling Post-Talk Q&A',
    titleAr: 'إلقاء العروض التقديمية وإدارة أسئلة الجمهور',
    scenarioAr: 'الانتقال بين شرائح العرض والإجابة بثقة على أسئلة لجنة التقييم.',
    keyExpressions: [
      {
        phraseEn: 'That brings me to the next point on Slide Four...',
        usageAr: 'للانتقال السلس بين محاور العرض',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'Thank you for raising that critical question.',
        usageAr: 'لافتتاح الإجابة على سؤال صعب باحترافية',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'While our study focused on..., that aspect merits future investigation.',
        usageAr: 'للتعامل الصادق مع حدود البحث عند سؤالك عن نقطة خارج نطاقه',
        register: 'Formal Academic',
      },
    ],
    dialogue: [
      {
        speaker: 'Examiner',
        lineEn: 'Did your study measure long-term effects beyond six months?',
        noteAr: 'سؤال شائع حول حدود الدراسة.',
      },
      {
        speaker: 'Presenter',
        lineEn:
          'Thank you for raising that important point. While our current scope covered one academic semester, tracking six-month retention is a priority for future follow-up research.',
        noteAr: 'إجابة صادقة ومهنية تحترم حدود المنهجية.',
      },
    ],
    pronunciationFocus: [
      {
        targetPhrase: 'merits future investigation',
        phonetic: '/ˈmer.ɪts ˈfjuː.tʃər ɪnˌves.tɪˈɡeɪ.ʃən/',
        tipAr: 'انتبه لتشديد المقطع الرابع في investigation.',
      },
    ],
    practicePromptEn:
      'Practice answering an examiner who asks about a limitation in your project using "Thank you for raising that point..." and "While our scope focused on...".',
    practicePromptAr:
      'تدرّب على الرد على سؤال ناقد حول محدودية العينة دون اختلاق نتائج أو تبرير غير علمي.',
    selfChecklistAr: [
      'شكرت السائل وأقررت بحدود الدراسة بأمانة علمية.',
      'حافظت على نبرة واثقة وهادئة.',
    ],
  },
  {
    id: 'spk-6',
    cefrLevel: 'C1',
    titleEn: 'Academic & Scholarship Interviews',
    titleAr: 'المقابلات الأكاديمية ومقابلات المنح الدراسية',
    scenarioAr: 'الإجابة على أسئلة الدافع الأكاديمي، التحديات البحثية، والخطط المستقبلية.',
    keyExpressions: [
      {
        phraseEn: 'What motivated me to pursue this field was...',
        usageAr: 'لتوضيح الدافع العلمي الحقيقي',
        register: 'Formal Academic',
      },
      {
        phraseEn: 'One challenge I encountered during my thesis was..., which taught me...',
        usageAr: 'لعرض مشكلة وكيف تعاملت معها بنضج بحثي',
        register: 'Formal Academic',
      },
    ],
    dialogue: [
      {
        speaker: 'Interviewer',
        lineEn: 'Why are you applying to this interdisciplinary program?',
        noteAr: 'سؤال جوهري في مقابلات المنح.',
      },
      {
        speaker: 'Candidate',
        lineEn:
          'What motivated me was seeing how environmental policy relies on accurate statistical modeling. This program bridges both quantitative analysis and public governance.',
        noteAr: 'ربط الخلفية العلمية بأهداف البرنامج.',
      },
    ],
    pronunciationFocus: [
      {
        targetPhrase: 'interdisciplinary',
        phonetic: '/ˌɪn.tərˈdɪs.ə.plɪ.ner.i/',
        tipAr: 'قسم الكلمة إيقاعياً: in-ter-DIS-ci-pli-nar-y.',
      },
    ],
    practicePromptEn:
      'Answer: "What motivated you to choose your university major, and how do you plan to apply it after graduation?"',
    practicePromptAr:
      'أجب شفهياً عن سبب اختيارك لتخصصك الجامعي وكيف تخطط لتوظيفه بعد التخرج.',
    selfChecklistAr: [
      'قدمت إجابة منظمة (الدافع ← التجربة ← الهدف المستقبلي).',
      'استخدمت مفردات أكاديمية دقيقة.',
    ],
  },
];
