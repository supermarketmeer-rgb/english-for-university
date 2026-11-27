import { PresentationUnit } from '../types/academy';

export const MODULE_H_PRESENTATIONS: PresentationUnit[] = [
  {
    id: 'pres-1',
    disciplineLabelAr: 'عام · المهارات التأسيسية للعروض',
    disciplineLabelEn: 'General · Core Presentation Architecture',
    cefrLevel: 'B1',
    titleEn: 'Structuring an Academic Presentation & Writing Concise Slides',
    titleAr: 'بناء العرض التقديمي وكتابة عناوين ومحتوى شرائح مختصر',
    objectivesAr: [
      'تطبيق قاعدة 3 أجزاء في العرض: الافتتاح الجاذب، صلب الموضوع، والخاتمة الواضحة.',
      'صياغة عناوين شرائح تلخص الاستنتاج بدلاً من العناوين الغامضة.',
      'تقليل النص على الشريحة (قاعدة 6×6) والاعتماد على النقاط الموجزة.',
    ],
    slideOutline: [
      {
        slideNumber: 1,
        slideTitleEn: 'Title & Research Focus',
        conciseBulletsEn: [
          'Project Title & Student Name',
          'Department & Academic Supervisor',
          'Core Question Addressed Today',
        ],
        speakerScriptEn:
          'Good morning, committee members and colleagues. Today I will present our study examining how structured peer feedback improves undergraduate report clarity.',
        deliveryTipAr: 'ابدأ بالتواصل البصري مع الحضور وتحدث ببطء ووضوح في الجملة الأولى.',
      },
      {
        slideNumber: 2,
        slideTitleEn: 'Why This Problem Matters',
        conciseBulletsEn: [
          '64% of freshmen struggle with formal structure',
          'Late feedback limits draft revision',
          'Need for scalable seminar guidance',
        ],
        speakerScriptEn:
          'To begin, let us look at the central challenge. Surveys indicate that nearly two-thirds of first-year students struggle not with ideas, but with formal academic structure.',
        deliveryTipAr: 'لا تقرأ النقاط حرفياً من الشريحة؛ اشرحها بجمل متصلة طبيعية.',
      },
      {
        slideNumber: 3,
        slideTitleEn: 'Methodology & Key Findings',
        conciseBulletsEn: [
          'Sample: 80 undergraduate drafts reviewed',
          '24% reduction in structural errors',
          'Stronger APA citation compliance',
        ],
        speakerScriptEn:
          'Turning to our methodology and results, we analyzed eighty student drafts across one semester and observed a twenty-four percent drop in structural errors.',
        deliveryTipAr: 'استخدم عبارات الانتقال مثل Turning to... لتنبيه المستمعين.',
      },
    ],
    usefulExpressions: [
      { phraseEn: 'Today, I would like to focus on three main aspects...', functionAr: 'تحديد خريطة العرض في المقدمة' },
      { phraseEn: 'Moving on to the next slide, let us examine...', functionAr: 'الانتقال المنظم بين الشرائح' },
      { phraseEn: 'To summarize our central takeaway...', functionAr: 'تلخيص الرسالة الجوهرية في الخاتمة' },
    ],
    qaPractice: [
      {
        questionEn: 'How did you ensure consistent scoring across the 80 drafts?',
        modelAnswerEn:
          'Thank you for asking. Two instructors independently scored each draft using a standardized five-point analytical rubric.',
      },
    ],
    selfChecklistAr: [
      'كل شريحة تحتوي على عنوان واضح ونقاط موجزة لا تتجاوز 5–7 كلمات للسطر.',
      'أستخدم عبارات انتقال منطقية بين الأقسام.',
      'لدي خطة واضحة للإجابة عن أسئلة المناقشين.',
    ],
  },
  {
    id: 'pres-2',
    disciplineLabelAr: 'الأعمال والاقتصاد · شرح الرسوم البيانية',
    disciplineLabelEn: 'Business & Economics · Explaining Charts & Trends',
    cefrLevel: 'B2',
    titleEn: 'Presenting Quantitative Charts, Tables & Financial Trends',
    titleAr: 'شرح الرسوم البيانية والجداول والنتائج الرقمية باحترافية',
    objectivesAr: [
      'وصف الاتجاهات الصاعدة والهابطة والثابتة بدقة لغوية.',
      'توجيه انتباه الجمهور إلى المحور الأفقي والرأسي وأبرز نقطة في الرسم.',
    ],
    slideOutline: [
      {
        slideNumber: 1,
        slideTitleEn: 'Quarterly Operating Costs Decreased 14% After Automation',
        conciseBulletsEn: [
          'Q1 baseline: $420K processing cost',
          'Q4 post-rollout: $361K (-14%)',
          'Zero staff layoffs; roles shifted to QA',
        ],
        speakerScriptEn:
          'As illustrated in this bar chart, the vertical axis represents quarterly processing costs in thousands of dollars. Notice the steady downward trend following automation in Q2, dropping fourteen percent by year-end.',
        deliveryTipAr: 'عرّف المحاور أولاً (The vertical axis shows...) قبل قراءة الأرقام.',
      },
      {
        slideNumber: 2,
        slideTitleEn: 'Strategic Conclusion & Next Quarter Target',
        conciseBulletsEn: [
          'ROI achieved within 9 months',
          'Recommend phased rollout in Logistics',
        ],
        speakerScriptEn:
          'In conclusion, the data confirm that phased workflow digitization yields measurable cost reductions within three quarters.',
        deliveryTipAr: 'اختم الشريحة بالاستنتاج العملي وليس بمجرد تكرار الأرقام.',
      },
    ],
    usefulExpressions: [
      { phraseEn: 'As illustrated in Figure 2, the vertical axis represents...', functionAr: 'تقديم الرسم البياني ومحاوره' },
      { phraseEn: 'There was a sharp rise / gradual decline between 2023 and 2025.', functionAr: 'وصف شدة التغير الرقمي' },
      { phraseEn: 'The most striking feature of this table is...', functionAr: 'لفت النظر إلى أهم رقم في الجدول' },
    ],
    qaPractice: [
      {
        questionEn: 'What caused the slight spike during the third quarter?',
        modelAnswerEn:
          'That temporary uptick reflects one-time staff training expenses in July before regular operations stabilized.',
      },
    ],
    selfChecklistAr: [
      'أوضح وحدة القياس والمحاور قبل تحليل الأرقام.',
      'أستخدم صفات دقيقة مثل gradual, sharp, steady لوصف المنحنيات.',
    ],
  },
  {
    id: 'pres-3',
    disciplineLabelAr: 'الهندسة وتقنية المعلومات · عرض النموذج الأولي',
    disciplineLabelEn: 'Engineering & IT · Prototype & System Demo Presentation',
    cefrLevel: 'B2',
    titleEn: 'Presenting Technical Architectures & Benchmark Results',
    titleAr: 'عرض التصميم الهندسي والأنظمة التقنية ونتائج الاختبارات',
    objectivesAr: [
      'تبسيط المعمارية التقنية لجمهور متنوع التخصصات.',
      'عرض نتائج اختبارات الأداء ومقارنتها بالمعايير المرجعية.',
    ],
    slideOutline: [
      {
        slideNumber: 1,
        slideTitleEn: 'System Architecture Separates Storage from Logic',
        conciseBulletsEn: [
          'Offline-first IndexedDB local store',
          'Modular service repository layer',
          'Sub-50ms local query latency',
        ],
        speakerScriptEn:
          'Our architecture decouples educational content from the local storage adapter. This allows full offline functionality today while enabling seamless cloud synchronization in future releases.',
        deliveryTipAr: 'اربط كل مكون تقني بالفائدة العملية للمستخدم النهائي.',
      },
    ],
    usefulExpressions: [
      { phraseEn: 'This component is responsible for...', functionAr: 'شرح وظيفة وحدة تقنية' },
      { phraseEn: 'Compared with the baseline model, our prototype achieved...', functionAr: 'المقارنة مع النموذج المرجعي' },
    ],
    qaPractice: [
      {
        questionEn: 'How does the system behave if network connectivity drops mid-session?',
        modelAnswerEn:
          'All progress writes directly to local IndexedDB and cached assets remain accessible offline without interruption.',
      },
    ],
    selfChecklistAr: [
      'ربطت المواصفات التقنية بفائدة واضحة للمستخدم.',
      'تجنبت حشو الشرائح بأسطر الشيفرة البرمجية الطويلة.',
    ],
  },
  {
    id: 'pres-4',
    disciplineLabelAr: 'الطب والعلوم الصحية · عرض دراسة سريرية',
    disciplineLabelEn: 'Medicine & Health · Presenting Clinical Study Summaries',
    cefrLevel: 'C1',
    titleEn: 'Communicating Clinical Evidence, Limitations & Ethics',
    titleAr: 'عرض الأدلة الصحية والمحددات المنهجية وأخلاقيات البحث',
    objectivesAr: [
      'تقديم بيانات العينة ومعايير السلامة والأخلاقيات بوضوح.',
      'صياغة الاستنتاجات الصحية بتحفظ علمي دقيق.',
    ],
    slideOutline: [
      {
        slideNumber: 1,
        slideTitleEn: 'Patient Screening Protocol & Ethical Approval',
        conciseBulletsEn: [
          '110 adult volunteers screened',
          'Written informed consent obtained',
          'Approved by University Ethics Board',
        ],
        speakerScriptEn:
          'Before reviewing outcomes, note that all 110 participants provided written informed consent under protocol approved by the Institutional Ethics Committee.',
        deliveryTipAr: 'إبراز الموافقة الأخلاقية يرفع مصداقية أي عرض في العلوم الصحية والاجتماعية.',
      },
    ],
    usefulExpressions: [
      { phraseEn: 'Ethical clearance was granted prior to participant recruitment.', functionAr: 'بيان الاعتماد الأخلاقي للبحث' },
      { phraseEn: 'These preliminary results should be interpreted cautiously due to...', functionAr: 'الإقرار المتحفظ بمحدودية العينة' },
    ],
    qaPractice: [
      {
        questionEn: 'Can these findings be generalized to elderly patients?',
        modelAnswerEn:
          'Not directly, as our sample included adults aged 18 to 40; broader age stratification is needed in subsequent studies.',
      },
    ],
    selfChecklistAr: [
      'أوضحت ضوابط الموافقة المستنيرة والأخلاقيات.',
      'تجنبت التعميم خارج الفئة العمرية المدروسة.',
    ],
  },
];
