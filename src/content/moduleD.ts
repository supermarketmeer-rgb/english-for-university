import { ReadingPassage } from '../types/academy';

export const MODULE_D_READINGS: ReadingPassage[] = [
  {
    id: 'read-1',
    cefrLevel: 'B1',
    category: 'Scientific Explanation',
    categoryAr: 'شرح علمي',
    titleEn: 'Circadian Rhythms and Undergraduate Cognitive Performance',
    titleAr: 'الإيقاع اليومي والأداء المعرفي لدى طلاب الجامعات',
    arabicIntro:
      'يتناول هذا النص العلمي كيف تؤثر الساعة البيولوجية ونمط النوم المنتظم في تركيز طلاب البكالوريوس وتحصيلهم الدراسي، مع التمييز بين الارتباط الإحصائي والعوامل المساهمة.',
    passageEn: [
      'Circadian rhythms are internal biological clocks that regulate sleep-wake cycles, hormone secretion, and body temperature over an approximate 24-hour period. During late adolescence and early adulthood, physiological shifts commonly delay melatonin release, causing many university students to feel alert late at night and fatigued during early morning lectures.',
      'Recent university sleep surveys indicate that students who maintain consistent sleep schedules outperform peers with irregular sleep patterns on memory-recall tasks, even when total weekly sleep hours are equal. Researchers argue that irregular bedtimes disrupt slow-wave sleep, the stage essential for consolidating newly learned academic concepts.',
      'However, sleep specialists caution against attributing academic performance solely to sleep timing. Study habits, nutrition, and course workload also shape examination outcomes. While campus wellness blogs sometimes claim that afternoon naps completely replace lost nighttime sleep, empirical sleep-laboratory evidence demonstrates that brief daytime naps restore alertness temporarily without fully replicating overnight neural restoration.',
    ],
    authorClaimEn:
      'Consistent sleep timing supports academic memory consolidation more reliably than erratic schedules, although sleep is only one of several contributors to university performance.',
    evidenceExampleEn:
      'Empirical sleep-laboratory evidence comparing groups with identical total weekly sleep hours but different schedule consistency.',
    sourceReliabilityNoteAr:
      'لاحظ كيف يوازن المؤلف بين نتائج المختبرات العلمية وادعاءات المدونات غير المحكمة؛ وهو مؤشر مهم على مصداقية النص الأكاديمي.',
    keyVocabulary: [
      {
        term: 'consolidating',
        phonetic: '/kənˈsɒl.ɪ.deɪtɪŋ/',
        meaningAr: 'تثبيت / ترسيخ',
        definitionEn: 'Making newly acquired memories or knowledge stable and durable.',
      },
      {
        term: 'erratic',
        phonetic: '/ɪˈræt.ɪk/',
        meaningAr: 'غير منتظم / متقلب',
        definitionEn: 'Unpredictable or inconsistent in pattern or timing.',
      },
      {
        term: 'attribute to',
        phonetic: '/əˈtrɪb.juːt/',
        meaningAr: 'يعزو إلى / يُرجِع السبب إلى',
        definitionEn: 'To identify something as the cause of an outcome.',
      },
    ],
    comprehensionQuestions: [
      {
        id: 'rd1-q1',
        type: 'mcq',
        questionEn: 'What is the main idea of the second paragraph?',
        questionAr: 'ما الفكرة الرئيسية للفقرة الثانية؟',
        options: [
          'Schedule consistency matters for memory consolidation even when total sleep hours match.',
          'University students should eliminate morning lectures completely.',
          'Slow-wave sleep only occurs during afternoon naps.',
          'Weekly sleep duration has zero connection to memory.',
        ],
        correctIndex: 0,
        explanationAr: 'الفقرة الثانية تقارن من ينامون ساعات متساوية وتوضح أن الانتظام يرفع استرجاع الذاكرة.',
        explanationEn: 'Paragraph 2 highlights schedule consistency over mere total hours.',
      },
      {
        id: 'rd1-q2',
        type: 'mcq',
        questionEn: 'Which statement represents an unverified opinion/claim criticized in the text?',
        questionAr: 'أي عبارة تمثل ادعاءً شائعاً ينتقده النص بالأدلة العلمية؟',
        options: [
          'Afternoon naps completely replace lost nighttime sleep.',
          'Melatonin release shifts slightly during early adulthood.',
          'Study habits and workload also affect exam results.',
          'Slow-wave sleep supports memory consolidation.',
        ],
        correctIndex: 0,
        explanationAr: 'مدونات الرفاهية تدعي أن القيلولة تعوض نوم الليل كاملاً، والنص يفند ذلك مخبرياً.',
        explanationEn: 'The passage contrasts wellness blog claims with sleep-lab findings.',
      },
    ],
    criticalThinkingPromptAr:
      'لخّص الحجة العلمية في النص بجملتين إنجليزيتين مع استخدام أداة تحفظ علمي (مثل indicates أو may).',
    modelSummaryEn:
      'Evidence indicates that consistent sleep schedules support academic memory consolidation more effectively than irregular patterns. Nevertheless, sleep timing interacts with study habits and course demands rather than acting alone.',
  },
  {
    id: 'read-2',
    cefrLevel: 'B2',
    category: 'Business Case Study',
    categoryAr: 'دراسة حالة في الأعمال',
    titleEn: 'Supply Chain Localization in Regional Manufacturing Firms',
    titleAr: 'توطين سلاسل الإمداد في شركات التصنيع الإقليمية',
    arabicIntro:
      'دراسة حالة تحليلية حول تحول إحدى شركات التصنيع من الاعتماد الكامل على الموردين الدوليين إلى شبكة موردين محليين وإقليميين، مع تقييم المخاطر والتكاليف.',
    passageEn: [
      'Between 2020 and 2023, several mid-sized packaging manufacturers experienced severe component shortages due to maritime shipping delays. One regional firm, Al-Noor Packaging, relied on a single overseas supplier for 78% of its aluminum foil rolls, resulting in six-week factory stoppages and missed retail contracts.',
      'To mitigate future disruption, management adopted a dual-sourcing strategy. Rather than abandoning international suppliers entirely, Al-Noor contracted two domestic mills for 45% of core volume while retaining overseas partners for specialized coatings. Unit procurement costs initially rose by 6.4%, prompting skepticism from short-term shareholders.',
      'Over the subsequent eighteen months, however, shorter delivery lead times allowed the firm to reduce safety-stock warehouse expenses by 11% and fulfill urgent seasonal orders reliably. This case illustrates that evaluating supply chain decisions solely on unit purchase price overlooks hidden inventory and delay costs.',
    ],
    authorClaimEn:
      'A balanced dual-sourcing strategy can improve overall operational resilience and net cost efficiency even when unit purchase prices increase slightly.',
    evidenceExampleEn:
      'A 6.4% rise in unit procurement cost was offset by an 11% reduction in safety-stock warehousing expenses and reliable seasonal fulfillment.',
    sourceReliabilityNoteAr:
      'تقدم دراسة الحالة أرقاماً محددة للنسب والتكاليف والمدد الزمنية، مما يجعل الاستنتاج قابلاً للتحقق المالي.',
    keyVocabulary: [
      {
        term: 'dual-sourcing',
        phonetic: '/ˈdjuː.əl ˈsɔːrs.ɪŋ/',
        meaningAr: 'تعدد مصادر التوريد (موردان)',
        definitionEn: 'Procuring key inputs from two independent suppliers to reduce dependency risk.',
      },
      {
        term: 'lead time',
        phonetic: '/ˈliːd taɪm/',
        meaningAr: 'مدة التوريد (من الطلب حتى الاستلام)',
        definitionEn: 'The time elapsed between placing an order and receiving delivery.',
      },
      {
        term: 'skepticism',
        phonetic: '/ˈskep.tɪ.sɪ.zəm/',
        meaningAr: 'تشكك / تحفظ',
        definitionEn: 'Doubt regarding the effectiveness or wisdom of a proposed decision.',
      },
    ],
    comprehensionQuestions: [
      {
        id: 'rd2-q1',
        type: 'mcq',
        questionEn: 'Why were short-term shareholders initially skeptical of the new strategy?',
        questionAr: 'لماذا تحفظ المساهمون قصيرو الأجل في البداية؟',
        options: [
          'Unit procurement costs increased by 6.4% at first.',
          'The firm closed all overseas partnerships immediately.',
          'Warehouse expenses doubled in the first year.',
          'Seasonal retail contracts were permanently canceled.',
        ],
        correctIndex: 0,
        explanationAr: 'ارتفعت تكلفة الشراء للوحدة بنسبة 6.4% في البداية مما أثار قلقهم.',
        explanationEn: 'Initial unit costs increased by 6.4%, causing shareholder skepticism.',
      },
      {
        id: 'rd2-q2',
        type: 'mcq',
        questionEn: 'What can be inferred about evaluating suppliers solely by unit price?',
        questionAr: 'ما الذي يُستنتج بشأن تقييم الموردين بناءً على سعر الوحدة فقط؟',
        options: [
          'It ignores hidden warehousing and delay-related losses.',
          'It always guarantees maximum resilience during crises.',
          'It eliminates the need for inventory management.',
          'It works best with single-supplier monopolies.',
        ],
        correctIndex: 0,
        explanationAr: 'تجاهل تكاليف التخزين والتأخير يؤدي إلى تقييم غير مكتمل.',
        explanationEn: 'Unit price alone hides inventory holding and disruption expenses.',
      },
    ],
    criticalThinkingPromptAr:
      'ما الخطر المحتمل لو اعتمدت الشركة على الموردين المحليين بنسبة 100% في هذا السيناريو؟ اكتب تحليلاً موجزاً.',
    modelSummaryEn:
      'Al-Noor Packaging reduced disruption risks by splitting orders between domestic and international suppliers. Although unit purchase costs increased initially, lower inventory holding costs and faster delivery improved overall financial performance.',
  },
  {
    id: 'read-3',
    cefrLevel: 'B2',
    category: 'Economic Report',
    categoryAr: 'تقرير اقتصادي',
    titleEn: 'Youth Employment Transitions and Digital Skill Mismatches',
    titleAr: 'انتقال الخريجين لسوق العمل وفجوة المهارات الرقمية',
    arabicIntro:
      'مقتطف تحليلي على نمط التقارير الاقتصادية يدرس الفجوة بين مخرجات التعليم الجامعي ومتطلبات الوظائف التقنية والإدارية الحديثة.',
    passageEn: [
      'Across emerging economies, higher education enrollment has expanded rapidly over the past two decades. Yet labor-market analysts observe a persistent paradox: elevated graduate unemployment coexists alongside thousands of unfilled technical and analytical positions.',
      'Employer surveys point to a structural skill mismatch rather than a shortage of academic credentials. While graduates frequently demonstrate strong theoretical recall, firms report shortages in applied data interpretation, project documentation in English, and cross-functional teamwork.',
      'Consequently, several regional universities have integrated capstone industry projects and bilingual technical communication modules into final-year curricula. Preliminary employment-tracking data suggest that graduates completing applied capstones secure initial interviews 30% faster than peers following purely exam-based tracks.',
    ],
    authorClaimEn:
      'Graduate unemployment often reflects an applied-skills gap that universities can narrow through capstone projects and practical communication training.',
    evidenceExampleEn:
      'Employer surveys identifying gaps in data interpretation and English documentation, plus tracking data showing 30% faster interview placement.',
    sourceReliabilityNoteAr:
      'التقرير يصف نتائج تتبع التوظيف بأنها "بيانات أولية" (Preliminary)، وهو ما يعكس دقة وموضوعية في عرض النتائج دون تهويل.',
    keyVocabulary: [
      {
        term: 'paradox',
        phonetic: '/ˈpær.ə.dɒks/',
        meaningAr: 'مفارقة',
        definitionEn: 'A seemingly contradictory situation that nonetheless proves true.',
      },
      {
        term: 'mismatch',
        phonetic: '/ˈmɪs.mætʃ/',
        meaningAr: 'عدم تطابق / فجوة',
        definitionEn: 'A lack of alignment between two corresponding needs or sets of skills.',
      },
      {
        term: 'capstone',
        phonetic: '/ˈkæp.stoʊn/',
        meaningAr: 'مشروع تخرج تطبيقي ختامي',
        definitionEn: 'A culminating practical project integrating skills learned across a degree.',
      },
    ],
    comprehensionQuestions: [
      {
        id: 'rd3-q1',
        type: 'mcq',
        questionEn: 'What paradox does the economic report highlight?',
        questionAr: 'ما المفارقة التي يبرزها التقرير الاقتصادي؟',
        options: [
          'High graduate unemployment exists alongside unfilled analytical jobs.',
          'Universities have stopped admitting students in technical majors.',
          'Employers refuse to hire candidates who speak English.',
          'Theoretical exams completely guarantee immediate employment.',
        ],
        correctIndex: 0,
        explanationAr: 'وجود بطالة بين الخريجين وفي الوقت نفسه وظائف شاغرة تحتاج مهارات تطبيقية.',
        explanationEn: 'Graduate unemployment coexists with vacant analytical roles.',
      },
    ],
    criticalThinkingPromptAr:
      'كيف يفسر الكاتب دور مشاريع التخرج التطبيقية في تقليص فجوة المهارات؟',
    modelSummaryEn:
      'Labor data indicate that graduate unemployment stems largely from a mismatch between theoretical degrees and workplace skills. Universities adopting applied capstone projects and English communication training report faster graduate placement.',
  },
  {
    id: 'read-4',
    cefrLevel: 'B2',
    category: 'Technology & AI Ethics',
    categoryAr: 'مقال تقني',
    titleEn: 'Algorithmic Transparency in Automated Academic Grading',
    titleAr: 'الشفافية الخوارزمية في التقييم الأكاديمي المؤتمت',
    arabicIntro:
      'مقال تقني نقدي يناقش استخدام أدوات التصحيح التلقائي في الجامعات وأهمية المراجعة البشرية والشفافية.',
    passageEn: [
      'Automated scoring systems are increasingly used in large undergraduate courses to evaluate multiple-choice assessments and provide rapid structural feedback on drafts. Proponents highlight dramatic reductions in grading turnaround time, enabling instructors to dedicate more hours to seminar mentoring.',
      'Nevertheless, educational technologists warn that opaque scoring algorithms can penalize non-standard phrasing or culturally varied rhetorical styles, particularly among multilingual students. When software fails to explain why a point was deducted, learners receive a number without actionable pedagogical guidance.',
      'To uphold fairness, university governance frameworks increasingly recommend a human-in-the-loop model: automated tools may flag grammar patterns or citation formatting errors, whereas final evaluative judgment on argumentation and originality remains strictly with qualified faculty.',
    ],
    authorClaimEn:
      'Automated assessment tools are helpful for rapid structural checks, but human faculty oversight is indispensable for fair judgment of meaning and originality.',
    evidenceExampleEn:
      'Opaque scoring models can misinterpret multilingual phrasing and fail to give actionable explanations for grade deductions.',
    sourceReliabilityNoteAr:
      'تجنب الانبهار التقني المجرد؛ قيّم دائماً حدود الأداة وتأثيرها في العدالة التعليمية.',
    keyVocabulary: [
      {
        term: 'opaque',
        phonetic: '/oʊˈpeɪk/',
        meaningAr: 'غامض / غير شفاف',
        definitionEn: 'Difficult to understand or lacking transparency in how decisions are produced.',
      },
      {
        term: 'turnaround time',
        phonetic: '/ˈtɜːrn.ə.raʊnd/',
        meaningAr: 'زمن الإنجاز / سرعة التسليم',
        definitionEn: 'The time needed to complete and return a task or evaluation.',
      },
      {
        term: 'oversight',
        phonetic: '/ˈoʊ.vər.saɪt/',
        meaningAr: 'إشراف ورقابة',
        definitionEn: 'Responsible supervision ensuring fairness and accuracy.',
      },
    ],
    comprehensionQuestions: [
      {
        id: 'rd4-q1',
        type: 'mcq',
        questionEn: 'What does the "human-in-the-loop" recommendation assign to faculty members?',
        questionAr: 'ما الدور الذي يسنده نموذج الإشراف البشري إلى أعضاء هيئة التدريس؟',
        options: [
          'Final judgment on argumentation and originality',
          'Manually counting multiple-choice bubbles only',
          'Replacing all syllabus instructions with opaque software',
          'Eliminating feedback for multilingual students',
        ],
        correctIndex: 0,
        explanationAr: 'الحكم النهائي على جودة الحجة والأصالة يظل بيد الأستاذ الجامعي.',
        explanationEn: 'Faculty retain final evaluative judgment on argument quality and originality.',
      },
    ],
    criticalThinkingPromptAr:
      'اذكر ميزة واحدة ومخاطرة واحدة لاستخدام التصحيح المؤتمت وفق النص.',
    modelSummaryEn:
      'While automated tools accelerate feedback in large courses, opaque algorithms risk unfairly penalizing diverse academic phrasing. Keeping instructors in charge of final evaluation protects fairness and educational clarity.',
  },
  {
    id: 'read-5',
    cefrLevel: 'C1',
    category: 'Research Abstract',
    categoryAr: 'ملخص بحث علمي محكم',
    titleEn: 'Abstract: Peer-Reviewed Study on Bilingual Engineering Notebooks',
    titleAr: 'ملخص بحثي: أثر دفاتر المختبر ثنائية اللغة في الهندسة',
    arabicIntro:
      'قراءة تحليلية لملخص ورقة بحثية حقيقية البنية (Abstract): الخلفية، المنهجية، النتائج، والدلالة التطبيقية.',
    passageEn: [
      'Background: First-year engineering undergraduates studying in English-medium programs frequently experience cognitive overload when simultaneously mastering technical terminology and laboratory procedures. Objective: This quasi-experimental study examined whether structured bilingual glossaries inside digital lab notebooks improve conceptual comprehension and English report writing.',
      'Methods: A sample of 142 civil engineering undergraduates was divided into an intervention group (n = 72) using bilingual concept prompts and a control group (n = 70) using monolingual manuals over a 12-week semester. Pre- and post-intervention laboratory reports were evaluated by two blinded raters using an analytical rubric.',
      'Results: The intervention group demonstrated a statistically significant 14.8% higher gain in methodology clarity (p < 0.01) and committed 28% fewer terminology misapplications than the control group. Conclusion: Purposeful Arabic-English scaffolding in early undergraduate courses accelerates transition to independent English scientific writing without fostering dependency.',
    ],
    authorClaimEn:
      'Structured bilingual glossaries during early undergraduate engineering courses measurably improve English technical writing accuracy.',
    evidenceExampleEn:
      'Quasi-experimental comparison (n = 142) rated by blinded evaluators showing a 14.8% clarity gain (p < 0.01).',
    sourceReliabilityNoteAr:
      'استخدام مقيمين محجبين (Blinded raters) ومجموعة ضابطة (Control group) يعزز موثوقية النتائج البحثية.',
    keyVocabulary: [
      {
        term: 'quasi-experimental',
        phonetic: '/ˌkweɪ.zaɪ ɪkˌsper.ɪˈmen.təl/',
        meaningAr: 'شبه تجريبي',
        definitionEn: 'A study comparing intervention and control groups without full random assignment.',
      },
      {
        term: 'scaffolding',
        phonetic: '/ˈskæf.əl.dɪŋ/',
        meaningAr: 'الدعم التعليمي التدريجي',
        definitionEn: 'Temporary structured support that helps learners reach independent mastery.',
      },
      {
        term: 'blinded raters',
        phonetic: '/ˈblaɪn.dɪd ˈreɪ.tərz/',
        meaningAr: 'مقيّمون محايدون (دون معرفة المجموعة)',
        definitionEn: 'Evaluators kept unaware of group assignment to prevent grading bias.',
      },
    ],
    comprehensionQuestions: [
      {
        id: 'rd5-q1',
        type: 'mcq',
        questionEn: 'Why did the researchers use "blinded raters" to score the lab reports?',
        questionAr: 'لماذا استعان الباحثون بمقيّمين لا يعرفون انتماء الطالب للمجموعة التجريبية أو الضابطة؟',
        options: [
          'To eliminate grading bias during report evaluation',
          'To reduce the number of pages students had to write',
          'To avoid translating Arabic glossaries into English',
          'To increase the sample size from 70 to 142',
        ],
        correctIndex: 0,
        explanationAr: 'التعمية (Blinding) تمنع تحيز المقيّم لأي مجموعة.',
        explanationEn: 'Blinded evaluation prevents unconscious scoring bias.',
      },
    ],
    criticalThinkingPromptAr:
      'استخرج العناصر الأربعة الأساسية للملخص العلمي (Background, Methods, Results, Conclusion) من هذا النص.',
    modelSummaryEn:
      'In a 12-week study of 142 engineering students, adding bilingual glossaries to lab notebooks yielded a 14.8% clarity improvement (p < 0.01), demonstrating that early bilingual scaffolding strengthens English scientific writing.',
  },
  {
    id: 'read-6',
    cefrLevel: 'C1',
    category: 'Social Sciences & History',
    categoryAr: 'العلوم الاجتماعية والتاريخ الأكاديمي',
    titleEn: 'Urban Public Libraries as Civic Learning Infrastructure',
    titleAr: 'المكتبات العامة الحضرية كبنية تحتية للتعلم المدني',
    arabicIntro:
      'نص تحليلي في العلوم الاجتماعية يتتبع تطور دور المكتبات من مستودعات كتب إلى مساحات معرفية ومجتمعية.',
    passageEn: [
      'Historically, nineteenth-century municipal libraries functioned primarily as quiet repositories preserving printed monographs for literate elites. Over the twentieth century, expanding public education transformed these institutions into egalitarian gateways to literacy, vocational training, and civic dialogue.',
      'Sociologists today describe public libraries as vital "third places"—accessible environments distinct from both domestic homes and commercial workplaces. Unlike cafés or retail spaces that implicitly require financial purchases, libraries offer climate-controlled study tables, reliable internet access, and reference librarians without economic barriers.',
      'Critics occasionally contend that ubiquitous smartphone ownership renders physical libraries obsolete. Yet municipal usage audits reveal the opposite: digital inequality persists among low-income students, making physical library spaces indispensable for equitable academic participation.',
    ],
    authorClaimEn:
      'Physical public libraries remain essential civic infrastructure because they mitigate digital inequality and provide barrier-free study environments.',
    evidenceExampleEn:
      'Municipal usage audits demonstrating continued reliance on library workstations and study spaces among low-income students.',
    sourceReliabilityNoteAr:
      'يميز الكاتب بين حجة النقاد النظرية (الهواتف تغني عن المكتبات) وبين بيانات تدقيق الاستخدام البلدي الفعلية.',
    keyVocabulary: [
      {
        term: 'egalitarian',
        phonetic: '/ɪˌɡæl.ɪˈter.i.ən/',
        meaningAr: 'قائم على المساواة وإتاحة الفرص للجميع',
        definitionEn: 'Promoting equal access and rights regardless of socioeconomic status.',
      },
      {
        term: 'ubiquitous',
        phonetic: '/juːˈbɪk.wɪ.təs/',
        meaningAr: 'منتشر في كل مكان',
        definitionEn: 'Seeming to be present everywhere simultaneously.',
      },
      {
        term: 'obsolete',
        phonetic: '/ˌɒb.səˈliːt/',
        meaningAr: 'متقادم / عفا عليه الزمن',
        definitionEn: 'No longer used or needed because something newer replaced it.',
      },
    ],
    comprehensionQuestions: [
      {
        id: 'rd6-q1',
        type: 'mcq',
        questionEn: 'How does the author refute the claim that smartphones make libraries obsolete?',
        questionAr: 'كيف يفند الكاتب الادعاء بأن الهواتف الذكية ألغت الحاجة إلى المكتبات؟',
        options: [
          'By citing municipal audits showing ongoing digital inequality and demand for study spaces',
          'By arguing that smartphones cannot open digital PDF files',
          'By stating that libraries only serve nineteenth-century historians',
          'By proposing that libraries charge hourly membership fees',
        ],
        correctIndex: 0,
        explanationAr: 'استند الكاتب إلى تدقيق الاستخدام البلدي واستمرار الفجوة الرقمية.',
        explanationEn: 'The author cites usage audits and persistent digital inequality.',
      },
    ],
    criticalThinkingPromptAr:
      'ما المقصود بمفهوم "المكان الثالث" (Third Place) في هذا النص، وكيف يختلف عن المقاهي التجارية؟',
    modelSummaryEn:
      'Public libraries have evolved from exclusive archives into egalitarian civic study hubs. Despite widespread mobile technology, usage audits show they remain crucial for bridging digital inequality.',
  },
];
