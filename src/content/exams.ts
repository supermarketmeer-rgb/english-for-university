import { ExamPrepConfig } from '../types/academy';

export const EXAMS_CONFIG: ExamPrepConfig[] = [
  {
    id: 'ielts-academic',
    nameEn: 'IELTS Academic Preparation',
    nameAr: 'التدريب على اختبار IELTS الأكاديمي',
    targetCEFR: 'B2',
    disclaimerAr:
      'تنبيه مهم: جميع الأسئلة تدريبية وأصلية ومصممة وفق الوصف العام المنشور للاختبار. إتمام هذا المسار لا يمنح شهادة رسمية من IELTS ولا يضمن درجة معينة.',
    disclaimerEn:
      'Disclaimer: Original practice items aligned with public descriptions. Completion does not grant an official IELTS certificate or guarantee a score.',
    formatSections: [
      {
        skill: 'Listening',
        skillAr: 'الاستماع',
        durationMinutes: 30,
        descriptionAr: '4 أقسام متدرجة تشمل محادثات جامعية ومحاضرات أكاديمية.',
        timeStrategyAr: 'استغل الـ 30 ثانية قبل كل مقطع لقراءة الكلمات المفتاحية في الأسئلة.',
      },
      {
        skill: 'Academic Reading',
        skillAr: 'القراءة الأكاديمية',
        durationMinutes: 60,
        descriptionAr: '3 نصوص طويلة، 40 سؤالاً تشمل True/False/Not Given ومطابقة العناوين.',
        timeStrategyAr: 'لا تتجاوز 20 دقيقة لكل نص؛ استخدم القراءة السريعة (Skimming & Scanning).',
      },
      {
        skill: 'Academic Writing',
        skillAr: 'الكتابة الأكاديمية',
        durationMinutes: 60,
        descriptionAr: 'المهمة الأولى: وصف رسم بياني أو جدول (150+ كلمة)؛ المهمة الثانية: مقال حجاجي (250+ كلمة).',
        timeStrategyAr: 'خصّص 20 دقيقة للمهمة الأولى و40 دقيقة للمهمة الثانية لأن وزنها أكبر.',
      },
      {
        skill: 'Speaking',
        skillAr: 'المحادثة',
        durationMinutes: 14,
        descriptionAr: 'مقابلة من 3 أجزاء: أسئلة شخصية، بطاقة حديث (دقيقتان)، ونقاش تحليلي.',
        timeStrategyAr: 'استخدم دقيقة التحضير في الجزء الثاني لكتابة 4 كلمات مفتاحية فقط وليس جملاً كاملة.',
      },
    ],
    practiceQuestions: [
      {
        id: 'ex-ielts-1',
        skill: 'academic-reading',
        cefrLevel: 'B2',
        passageEn:
          'Passage Excerpt: Early urban planners designed wide boulevards primarily to improve military transit and air circulation. Only decades later did municipal authorities add dedicated bicycle lanes to those corridors.',
        promptEn:
          'Statement: "Wide boulevards were originally built for dedicated bicycle lanes." Choose True, False, or Not Given.',
        promptAr: 'حدّد هل العبارة صحيحة أم خاطئة أم غير مذكورة بناءً على النص:',
        options: ['False', 'True', 'Not Given'],
        correctIndex: 0,
        explanationAr: 'العبارة خاطئة (False) لأن النص ينص على أنها صُممت أصلاً للنقل العسكري وتدوير الهواء، وأضيفت مسارات الدراجات بعد عقود.',
        explanationEn: 'It is False because bicycle lanes were added decades later.',
      },
      {
        id: 'ex-ielts-2',
        skill: 'academic-vocabulary',
        cefrLevel: 'B2',
        promptEn:
          'For IELTS Writing Task 1, which sentence accurately describes a chart peak?',
        promptAr: 'أي جملة تصف ذروة الرسم البياني بدقة في مهمة الكتابة الأولى؟',
        options: [
          'Solar energy output reached a peak of 420 MW in July before declining steadily.',
          'Solar energy went very crazy high up in July and then fell down badly.',
          'Solar energy made the highest big line in July.',
          'I think solar energy was probably awesome in July.',
        ],
        correctIndex: 0,
        explanationAr: 'استخدام reached a peak of متبوعاً بالرقم الدقيق والاتجاه التالي هو الصياغة الأكاديمية المطلوبة.',
        explanationEn: '"Reached a peak of..." with exact units is ideal Task 1 phrasing.',
      },
    ],
    writingTaskPromptEn:
      'IELTS Task 2 Practice: Some educators argue that university students should focus strictly on their major subjects, while others believe interdisciplinary electives are essential. Discuss both views and give your reasoned opinion.',
    writingTaskTipsAr: [
      'قدم الفقرة الأولى بإعادة صياغة السؤال وتحديد موقفك بوضوح.',
      'افرد فقرة للرأي الأول وفقرة للرأي الثاني مع أمثلة جامعية واقعية.',
    ],
    speakingPromptEn:
      'Part 2 Practice (2 minutes): Describe an academic project or presentation you completed at university. Explain what it covered, how you prepared, and what you learned.',
  },
  {
    id: 'toefl-ibt',
    nameEn: 'TOEFL iBT Preparation',
    nameAr: 'التدريب على اختبار TOEFL iBT',
    targetCEFR: 'B2',
    disclaimerAr:
      'تنبيه مهم: مواد تدريبية أصلية لا تحاكي نصوصاً محمية بحقوق النشر، ولا تمنح شهادة رسمية من ETS.',
    disclaimerEn:
      'Disclaimer: Original academic practice materials; does not provide an official ETS score or certificate.',
    formatSections: [
      {
        skill: 'Reading',
        skillAr: 'القراءة الجامعية',
        durationMinutes: 35,
        descriptionAr: 'نصوص مقتبسة من أسلوب الكتب الجامعية مع أسئلة المفردات والاستنتاج والتلخيص.',
        timeStrategyAr: 'اقرأ جملة الموضوع لكل فقرة أولاً ثم عالج أسئلة التفاصيل والمفردات.',
      },
      {
        skill: 'Listening',
        skillAr: 'الاستماع للمحاضرات',
        durationMinutes: 36,
        descriptionAr: 'محاضرات جامعية وحوارات الحرم الجامعي مع التركيز على تدوين الملاحظات.',
        timeStrategyAr: 'دوّن التحولات المنطقية والأمثلة التي يذكرها الأستاذ أثناء الشرح.',
      },
      {
        skill: 'Speaking',
        skillAr: 'التحدث المتكامل',
        durationMinutes: 16,
        descriptionAr: 'مهام مستقلة ومهام متكاملة تجمع بين القراءة والاستماع والتحدث.',
        timeStrategyAr: 'اربط بين نقطة القراءة ومثال المحاضر باستخدام عبارات مثل "The professor illustrates this by...".',
      },
      {
        skill: 'Writing',
        skillAr: 'الكتابة الأكاديمية',
        durationMinutes: 29,
        descriptionAr: 'مهمة كتابة متكاملة ومهمة نقاش أكاديمي موجز.',
        timeStrategyAr: 'خصص دقيقتين في النهاية لمراجعة الأفعال والترقيم والروابط.',
      },
    ],
    practiceQuestions: [
      {
        id: 'ex-toefl-1',
        skill: 'academic-reading',
        cefrLevel: 'B2',
        passageEn:
          'In ecology, a "keystone species" exerts an outsized influence on community structure relative to its population size. Removing sea otters from kelp forests, for instance, allows sea urchins to multiply unchecked and decimate kelp habitats.',
        promptEn: 'Why does the author mention sea otters and sea urchins?',
        promptAr: 'لماذا يذكر الكاتب ثعالب البحر وقنافذ البحر في هذا المقطع؟',
        options: [
          'To illustrate how a keystone species regulates an ecosystem disproportionately',
          'To argue that kelp forests have no ecological value',
          'To prove that sea otters consume kelp directly',
          'To compare marine mammals with desert reptiles',
        ],
        correctIndex: 0,
        explanationAr: 'ذكر المثال لتوضيح كيف يؤثر نوع محوري (Keystone species) على توازن النظام البيئي بأكمله.',
        explanationEn: 'The example illustrates the disproportionate ecological impact of a keystone species.',
      },
    ],
    writingTaskPromptEn:
      'Academic Discussion Practice: Your seminar instructor asks whether universities should make a one-semester community research internship mandatory for all Bachelor students. Write a concise 100+ word contribution responding thoughtfully.',
    writingTaskTipsAr: [
      'أضف فكرة جديدة أو منظوراً محدداً يدعم موقفك بمثال واضح.',
      'حافظ على أسلوب نقاش جامعي محترم ومباشر.',
    ],
    speakingPromptEn:
      'Independent Speaking Practice (45 seconds): Do you prefer studying complex subjects in small peer study groups or independently? Give two concrete reasons.',
  },
  {
    id: 'cambridge-b2',
    nameEn: 'Cambridge B2 First (Academic Track)',
    nameAr: 'مسار الاستعداد لـ Cambridge B2 First',
    targetCEFR: 'B2',
    disclaimerAr:
      'تنبيه مهم: تدريب تعليمي أصلي موائم لإطار CEFR B2، ولا يمثل اختباراً رسمياً معتمداً من Cambridge.',
    disclaimerEn:
      'Disclaimer: Original CEFR B2 practice tasks; not an official Cambridge examination or accreditation.',
    formatSections: [
      {
        skill: 'Reading & Use of English',
        skillAr: 'القراءة واستخدام اللغة',
        durationMinutes: 75,
        descriptionAr: 'تحويل الجمل، اشتقاق الكلمات (Word Formation)، وملء الفراغات السياقية.',
        timeStrategyAr: 'حدّد نوع الكلمة المطلوبة في الفراغ (اسم، صفة، ظرف، فعل) قبل الاختيار.',
      },
      {
        skill: 'Writing',
        skillAr: 'الكتابة',
        durationMinutes: 80,
        descriptionAr: 'مقال تحليلي إلزامي ومهمة اختيارية (تقرير، مراجعة، أو رسالة).',
        timeStrategyAr: 'التزم بتنسيق التقرير والعناوين الفرعية عند اختيار كتابة التقرير.',
      },
    ],
    practiceQuestions: [
      {
        id: 'ex-cb2-1',
        skill: 'grammar',
        cefrLevel: 'B2',
        promptEn:
          'Complete the key-word transformation: "She started researching solar cells three years ago." → She ________ solar cells for three years. (BEEN)',
        promptAr: 'أكمل إعادة صياغة الجملة باستخدام الكلمة الدلالية:',
        options: [
          'has been researching',
          'was researching',
          'is researching',
          'had research',
        ],
        correctIndex: 0,
        explanationAr: 'الحدث بدأ قبل ثلاث سنوات وما زال مستمراً، لذا نستخدم المضارع التام المستمر.',
        explanationEn: 'Ongoing duration up to the present uses present perfect continuous.',
      },
    ],
    writingTaskPromptEn:
      'B2 Report Practice: Your university Dean asked for a report on improving English study resources in the main library. Write 140–190 words with clear headings and two recommendations.',
    writingTaskTipsAr: [
      'استخدم عناوين فرعية مثل Introduction و Current Facilities و Recommendations.',
    ],
    speakingPromptEn:
      'Compare two ways of preparing for university exams (digital flashcards vs. printed past notes) and state which works better for you.',
  },
  {
    id: 'cambridge-c1',
    nameEn: 'Cambridge C1 Advanced (Academic Track)',
    nameAr: 'مسار الاستعداد لـ Cambridge C1 Advanced',
    targetCEFR: 'C1',
    disclaimerAr:
      'تنبيه مهم: تدريب تعليمي أصلي لمستوى CEFR C1، ولا يمنح شهادة رسمية من Cambridge.',
    disclaimerEn:
      'Disclaimer: Original CEFR C1 practice tasks; does not confer an official Cambridge certificate.',
    formatSections: [
      {
        skill: 'Reading & Use of English (C1)',
        skillAr: 'القراءة والتراكيب المتقدمة',
        durationMinutes: 90,
        descriptionAr: 'مقارنة آراء عدة كتاب، المتلازمات الدقيقة، والقلب النحوي (Inversion).',
        timeStrategyAr: 'انتبه للدلالات الضمنية ونبرة الكاتب (ساخرة، متحفظة، مؤيدة).',
      },
      {
        skill: 'Academic Proposal & Essay',
        skillAr: 'المقال والمقترح البحثي المتقدم',
        durationMinutes: 90,
        descriptionAr: 'كتابة مقالات تقييمية ومقترحات رسمية بلغة متقدمة مترابطة.',
        timeStrategyAr: 'نوّع في التراكيب النحوية مثل الجمل الموصولة والمبني للمجهول والقلب النحوي.',
      },
    ],
    practiceQuestions: [
      {
        id: 'ex-cc1-1',
        skill: 'grammar',
        cefrLevel: 'C1',
        promptEn:
          'Select the accurate C1 negative-inversion sentence:',
        promptAr: 'اختر الجملة الصحيحة التي تطبق القلب النحوي الرسمي (Inversion):',
        options: [
          'Not only did the intervention improve accuracy, but it also reduced revision time.',
          'Not only the intervention improved accuracy, but it also reduced revision time.',
          'Not only did the intervention improved accuracy, but also reduced revision time.',
          'Did not only the intervention improve accuracy, it also reduced revision time.',
        ],
        correctIndex: 0,
        explanationAr: 'بعد Not only في بداية الجملة نقدم الفعل المساعد did على الفاعل مع الفعل المجرد improve.',
        explanationEn: 'Negative adverbials at the front trigger auxiliary-subject inversion ("did the intervention improve").',
      },
    ],
    writingTaskPromptEn:
      'C1 Proposal Practice: Write a formal proposal (220+ words) to your university committee recommending an annual undergraduate research symposium, outlining objectives, format, and expected impact.',
    writingTaskTipsAr: [
      'استخدم صيغ التوصية المتقدمة مثل It is strongly recommended that... أو Implementing this initiative would....',
    ],
    speakingPromptEn:
      'Evaluate to what extent international academic collaboration accelerates scientific innovation compared with local institutional investment.',
  },
];
