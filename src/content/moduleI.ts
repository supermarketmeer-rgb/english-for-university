import { ResearchLiteracyUnit } from '../types/academy';

export const MODULE_I_UNITS: ResearchLiteracyUnit[] = [
  {
    id: 'res-1',
    titleEn: 'Understanding Academic Databases & Responsible Search Strategies',
    titleAr: 'فهم قواعد البيانات الأكاديمية واستراتيجيات البحث المسؤولة',
    cefrLevel: 'B1',
    summaryAr:
      'يتعلم الطالب كيف تعمل محركات البحث العلمية وقواعد البيانات مثل Google Scholar وPubMed وDOAJ، مع توضيح أن هذا التطبيق يشرح المهارة ولا يوفر اشتراكاً في قواعد بيانات مدفوعة.',
    keyPrinciplesAr: [
      'استخدم المعاملات المنطقية (AND, OR, "Exact Phrase") لتضييق نتائج البحث وتدقيقها.',
      'يمكنك الوصول للمصادر المفتوحة (Open Access) عبر DOAJ أو مستودع جامعتك الرقمي، علماً أن تطبيق ENGLISH FOR UNIVERSITY أداة تعليمية لا تمنح دخولاً لقواعد البيانات المدفوعة.',
      'احتفظ بسجل لكلمات البحث المستخدمة وتاريخ الوصول لكل مرجع أثناء إعداد ورقتك.',
    ],
    keyPrinciplesEn: [
      'Combine Boolean operators (AND, OR) and quotation marks for precise scholarly queries.',
      'Use your university library portal or open-access directories (e.g., DOAJ); this academy teaches literacy skills and does not provide subscription database access.',
    ],
    exercises: [
      {
        id: 'ri1-q1',
        type: 'mcq',
        questionEn: 'Which search query finds articles containing the exact phrase "remote learning" together with university?',
        questionAr: 'أي صيغة بحث تعيد نتائج تحتوي على العبارة الحرفية "remote learning" وكلمة university؟',
        options: [
          '"remote learning" AND university',
          'remote OR learning OR university',
          'remote learning maybe university',
          'university NOT "remote learning"',
        ],
        correctIndex: 0,
        explanationAr: 'علامتا التنصيص تحددان العبارة الحرفية وAND تشترط وجود المصطلحين معاً.',
        explanationEn: 'Quotation marks enforce exact phrasing while AND requires both concepts.',
      },
    ],
  },
  {
    id: 'res-2',
    titleEn: 'Evaluating Credible Websites & Recognizing Unreliable Information',
    titleAr: 'تقييم موثوقية المواقع وكشف المعلومات المضللة',
    cefrLevel: 'B2',
    summaryAr:
      'تطبيق معايير التقييم النقدي للمصادر (المؤلف، التوثيق، التحيز، الحداثة، ودعم البيانات) للتمييز بين المصادر الموثوقة والمحتوى الدعائي أو المجهول.',
    keyPrinciplesAr: [
      'تحقق من هوية المؤلف ومؤهلاته والجهة الناشرة (جامعة، هيئة حكومية، مجلة محكمة).',
      'انتبه لعلامات عدم الموثوقية: غياب المراجع، العناوين المثيرة للعاطفة، التضارب في المصالح، أو تعميم نتائج دراسة صغيرة على العالم بأسره.',
      'لا تعتمد على ويكيبيديا أو المدونات المجهولة كمصدر استشهاد مباشر في بحث التخرج، بل اتجه للمصادر الأولية المذكورة في حواشيها.',
    ],
    keyPrinciplesEn: [
      'Verify author credentials, institutional affiliation, publication date, and cited evidence.',
      'Avoid citing anonymous blogs or unverified social media claims in academic assignments.',
    ],
    comparisonPoints: [
      {
        criterionAr: 'التحكيم والمؤلف',
        credibleEn: 'Named researchers with institutional affiliations and transparent funding.',
        unreliableEn: 'Anonymous author, promotional tone, or undisclosed commercial sponsorship.',
      },
      {
        criterionAr: 'الأدلة والمراجع',
        credibleEn: 'Inline citations linked to DOI-indexed studies and verifiable datasets.',
        unreliableEn: 'Sweeping claims ("scientists say") with zero linked references.',
      },
    ],
    exercises: [
      {
        id: 'ri2-q1',
        type: 'mcq',
        questionEn: 'Which website indicator suggests LOW reliability for an undergraduate literature review?',
        questionAr: 'أي مؤشر يدل على ضعف موثوقية المصدر لمراجعة الأدبيات الجامعية؟',
        options: [
          'No named author, no publication date, and no cited references',
          'Published in a peer-reviewed quarterly university journal with DOI',
          'Includes clear methodology limitations and funding disclosure',
          'Issued by a national statistical bureau with raw data tables',
        ],
        correctIndex: 0,
        explanationAr: 'غياب اسم المؤلف والتاريخ والمراجع يجعل المصدر غير صالح للاستشهاد الأكاديمي.',
        explanationEn: 'Missing authorship, dates, and citations indicate low scholarly reliability.',
      },
    ],
  },
  {
    id: 'res-3',
    titleEn: 'Peer-Reviewed Publications & Reading Research Abstracts',
    titleAr: 'المجلات المحكمة وقراءة الملخصات البحثية بذكاء',
    cefrLevel: 'B2',
    summaryAr:
      'فهم آلية التحكيم العلمي (Peer Review) وكيفية فحص ملخص البحث بسرعة لتحديد مدى صلته بموضوعك.',
    keyPrinciplesAr: [
      'التحكيم العلمي (Peer Review) يعني أن خبراء مستقلين في التخصص راجعوا منهجية البحث ونتائجه قبل نشره.',
      'اقرأ الملخص (Abstract) بحثاً عن 4 عناصر: الهدف، العينة والمنهجية، أبرز نتيجة، والاستنتاج.',
      'تحقق من مجلات الوصول المفتوح عبر دليل DOAJ وتجنب المجلات المفترسة (Predatory Journals) التي تنشر مقابل المال دون تحكيم حقيقي.',
    ],
    keyPrinciplesEn: [
      'Peer review subjects manuscripts to independent expert critique before publication.',
      'Scan abstracts for Objective, Methods, Results, and Conclusion before reading the full article.',
    ],
    exercises: [
      {
        id: 'ri3-q1',
        type: 'mcq',
        questionEn: 'What does "peer-reviewed" guarantee about an academic article?',
        questionAr: 'ماذا تعني صفة "محكّمة علمياً" (Peer-reviewed) للورقة البحثية؟',
        options: [
          'Independent domain experts evaluated its quality and methodology prior to publication',
          'Every conclusion in the paper is permanently immune from future revision',
          'The article is written exclusively for high school textbooks',
          'No references or citations are needed inside the paper',
        ],
        correctIndex: 0,
        explanationAr: 'التحكيم يعني مراجعة خبراء مستقلين لجودة المنهجية قبل النشر، ولا يعني استحالة النقد لاحقاً.',
        explanationEn: 'Independent subject experts vetted the methodology before publication.',
      },
    ],
  },
  {
    id: 'res-4',
    titleEn: 'Primary vs. Secondary Sources, Note-Taking & Avoiding Plagiarism',
    titleAr: 'المصادر الأولية والثانوية، وتدوين الملاحظات، وتجنب الانتحال',
    cefrLevel: 'B2',
    summaryAr:
      'التمييز بين البيانات والمخطوطات الأصلية وبين الدراسات الشارحة، وتنظيم المراجع لمنع الانتحال غير المقصود.',
    keyPrinciplesAr: [
      'المصدر الأولي (Primary Source): بيانات أصلية، تجربة مختبرية، نص قانوني، استبيان، أو مقابلة مباشرة. المصدر الثانوي (Secondary Source): مقال مراجعة أو كتاب يلخص أبحاثاً سابقة.',
      'أثناء تدوين الملاحظات البحثية، افصل دائماً بين الاقتباس الحرفي (بين علامتي تنصيص مع رقم الصفحة) وبين إعادة صياغتك الخاصة.',
      'لا تختلق مراجع أو أرقام صفحات أبداً، ولا تقدم نصوصاً منسوخة أو مولدة آلياً على أنها من كتابتك.',
    ],
    keyPrinciplesEn: [
      'Primary sources provide original firsthand data; secondary sources analyze or synthesize primary work.',
      'Label verbatim quotes and page numbers immediately in your research notes to prevent accidental plagiarism.',
    ],
    exercises: [
      {
        id: 'ri4-q1',
        type: 'mcq',
        questionEn: 'Which item is a PRIMARY source in a university economics study?',
        questionAr: 'أي مما يلي يُعد مصدراً أولياً (Primary Source) في دراسة اقتصادية؟',
        options: [
          'Raw annual household expenditure survey data published by the national bureau',
          'A textbook chapter summarizing economic theories from ten previous papers',
          'A magazine article commenting on an old textbook',
          'An encyclopedia overview entry on macroeconomics',
        ],
        correctIndex: 0,
        explanationAr: 'بيانات المسح الإحصائي الخام هي مصدر أولي مباشر.',
        explanationEn: 'Raw statistical survey data constitute firsthand primary evidence.',
      },
    ],
  },
];
