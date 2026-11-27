import { CareerUnit } from '../types/academy';

export const MODULE_J_UNITS: CareerUnit[] = [
  {
    id: 'car-1',
    category: 'cv',
    titleEn: 'Writing an Academic & Graduate CV',
    titleAr: 'كتابة السيرة الذاتية الأكاديمية والمهنية للخريجين',
    cefrLevel: 'B1',
    guidanceAr: [
      'رتّب التعليم والخبرات من الأحدث إلى الأقدم (Reverse Chronological Order).',
      'ابدأ نقاط الإنجاز بأفعال قوية مثل: Analyzed, Designed, Coordinated, Developed، وأضف نتائج رقمية حقيقية حيثما أمكن.',
      'تجنب الحشو الشخصي غير المهني واجعل السيرة الذاتية من صفحة واحدة أو صفحتين بحد أقصى لحديثي التخرج.',
    ],
    templateEn: `SALMA AL-HARTHI
City, Country | LinkedIn / Portfolio URL | Professional Email

EDUCATION
B.Sc. in Computer Science — University Name (2022–2026)
• Graduation Project: Offline Bilingual Learning Portal using IndexedDB
• Relevant Coursework: Software Engineering, Database Systems, Data Analysis

EXPERIENCE & PROJECTS
IT Support Intern — Regional Medical Center (Summer 2025)
• Resolved 45+ workstation tickets weekly and documented troubleshooting workflows in English.
• Assisted network staff in verifying backup integrity across 3 clinical departments.

SKILLS
Languages: Arabic (Native), English (Upper Intermediate – B2)
Technical: TypeScript, SQL, Technical Documentation, Data Visualization`,
    keyPhrases: [
      { phraseEn: 'Relevant Coursework', meaningAr: 'المقررات ذات الصلة بالوظيفة' },
      { phraseEn: 'Spearheaded / Coordinated', meaningAr: 'قاد / نسّق العمل' },
      { phraseEn: 'Measurable Outcomes', meaningAr: 'نتائج قابلة للقياس' },
    ],
    exercises: [
      {
        id: 'cj1-q1',
        type: 'mcq',
        questionEn: 'Which bullet point is strongest on a graduate CV?',
        questionAr: 'أي صياغة تُعد الأقوى في السيرة الذاتية لخريج جامعي؟',
        options: [
          'Analyzed 150 customer survey responses and reduced reporting errors by 18%.',
          'I was responsible for doing some survey stuff in the office.',
          'Helped with things whenever the manager needed me.',
          'Good at surveys and Microsoft Word very much.',
        ],
        correctIndex: 0,
        explanationAr: 'استخدام الفعل الماضي القوي (Analyzed) والنتيجة الرقمية المحددة يوضح الأثر المهني.',
        explanationEn: 'Strong action verbs paired with concrete metrics demonstrate impact.',
      },
    ],
  },
  {
    id: 'car-2',
    category: 'cover-letter',
    titleEn: 'Cover Letters & Job Applications',
    titleAr: 'كتابة خطاب التغطية وطلبات التوظيف',
    cefrLevel: 'B2',
    guidanceAr: [
      'خطاب التغطية لا يكرر السيرة الذاتية حرفياً، بل يربط بين متطلبات الوظيفة وبين مشروعين أو مهارتين تملكهما.',
      'تجنب المبالغة؛ خاطب مسؤول التوظيف باحترافية وحدد المسمى الوظيفي ومكان الإعلان.',
    ],
    templateEn: `Dear Hiring Committee,

I am writing to apply for the Junior Financial Analyst position advertised by your organization. As a final-year Accounting and Finance undergraduate, I have combined rigorous coursework in financial reporting with practical spreadsheet modeling during my summer internship.

During my graduation capstone, I evaluated liquidity ratios across five regional manufacturing firms and presented actionable recommendations to faculty evaluators. I am eager to bring this analytical discipline and bilingual reporting ability to your finance team.

Thank you for considering my application.

Sincerely,
Tariq Al-Mansoor`,
    keyPhrases: [
      { phraseEn: 'I am writing to apply for the position of...', meaningAr: 'أكتب للتقدم لوظيفة...' },
      { phraseEn: 'My academic background aligns closely with...', meaningAr: 'تتوافق خلفيتي الأكاديمية بشكل وثيق مع...' },
    ],
    exercises: [
      {
        id: 'cj2-q1',
        type: 'mcq',
        questionEn: 'What is the primary purpose of the middle paragraph in a cover letter?',
        questionAr: 'ما الغرض الأساسي من الفقرة الوسطى في خطاب التغطية؟',
        options: [
          'Connecting specific skills and achievements directly to the role requirements',
          'Listing your home address and secondary school hobbies',
          'Repeating every single course grade from your transcript',
          'Asking about vacation days before being interviewed',
        ],
        correctIndex: 0,
        explanationAr: 'الفقرة الوسطى تبرهن بالأمثلة كيف تلبي مهاراتك احتياجات الوظيفة.',
        explanationEn: 'The body paragraph links concrete experiences to employer needs.',
      },
    ],
  },
  {
    id: 'car-3',
    category: 'email',
    titleEn: 'Professional Emails & Business Correspondence',
    titleAr: 'كتابة البريد الإلكتروني المهني والمراسلات الرسمية',
    cefrLevel: 'B1',
    guidanceAr: [
      'اكتب عنوان رسالة واضحاً ومحدداً (Subject Line) مثل: Request for Internship Transcript Verification.',
      'ابدأ بتحية رسمية، واذكر هدف الرسالة في السطر الأول، ثم ضع الطلب أو الموعد المقترح بوضوح.',
    ],
    templateEn: `Subject: Follow-up on Graduate Trainee Application – Ref #204

Dear Ms. Al-Zahrani,

I hope this email finds you well. Following our brief conversation at the University Career Fair on Tuesday, I have attached my updated CV and academic transcript for the Graduate Trainee Program.

Please let me know if any additional documentation is required. I look forward to the possibility of discussing my application with your team.

Best regards,
Noura Al-Qahtani`,
    keyPhrases: [
      { phraseEn: 'Please find attached...', meaningAr: 'مرفق طيه...' },
      { phraseEn: 'Could you confirm whether...?', meaningAr: 'هل يمكنكم تأكيد ما إذا...؟' },
      { phraseEn: 'Thank you for your time and assistance.', meaningAr: 'شكراً لوقتكم ومساعدتكم.' },
    ],
    exercises: [
      {
        id: 'cj3-q1',
        type: 'mcq',
        questionEn: 'Which email subject line is most professional?',
        questionAr: 'أي عنوان بريد إلكتروني يُعد الأكثر احترافية؟',
        options: [
          'Application for Junior Data Analyst – Omar Al-Harbi',
          'hey plz read my cv asap!!!',
          'Job',
          'Need work',
        ],
        correctIndex: 0,
        explanationAr: 'العنوان المهني يوضح الغرض والمسمى الوظيفي واسم المرسل باختصار.',
        explanationEn: 'Clear subject lines state the role and applicant name concisely.',
      },
    ],
  },
  {
    id: 'car-4',
    category: 'interview',
    titleEn: 'Job Interviews & The STAR Method',
    titleAr: 'مقابلات العمل ومنهجية STAR للإجابة المنظمة',
    cefrLevel: 'B2',
    guidanceAr: [
      'عند سؤالك عن موقف صعب أو إنجاز سابق استخدم طريقة STAR: Situation (الموقف)، Task (المهمة)، Action (الإجراء الذي قمت به)، Result (النتيجة).',
      'جهّز سؤالين ذكيين لطرحهما على لجنة المقابلة في النهاية حول التطور المهني أو مشاريع الفريق.',
    ],
    templateEn: `STAR Answer Example ("Tell me about a time you solved a team conflict"):
• Situation: During our senior engineering project, two teammates disagreed on sensor placement.
• Task: As project coordinator, I needed to align the group before Friday's lab test.
• Action: I organized a 20-minute comparison test using both placements and logged accuracy readings.
• Result: The data clearly favored Option B, resolving the dispute objectively and keeping us on schedule.`,
    keyPhrases: [
      { phraseEn: 'To illustrate with a concrete example...', meaningAr: 'للتوضيح بمثال ملموس...' },
      { phraseEn: 'What I learned from that experience was...', meaningAr: 'ما تعلمته من تلك التجربة هو...' },
    ],
    exercises: [
      {
        id: 'cj4-q1',
        type: 'mcq',
        questionEn: 'In the STAR interview framework, what does the "R" represent?',
        questionAr: 'في منهجية STAR لمقابلات العمل، إلامَ يرمز حرف R؟',
        options: [
          'Result — the measurable outcome of your actions',
          'Resume — reading your CV aloud',
          'Salary Request — negotiating pay first',
          'Repetition — repeating the interviewer’s question',
        ],
        correctIndex: 0,
        explanationAr: 'حرف R يرمز إلى Result أي النتيجة الملموسة لإجراءاتك.',
        explanationEn: '"R" stands for the measurable Result achieved.',
      },
    ],
  },
  {
    id: 'car-5',
    category: 'meetings',
    titleEn: 'Workplace Meetings, Negotiations & Business Reports',
    titleAr: 'إدارة الاجتماعات المهنية والتفاوض وكتابة تقارير العمل',
    cefrLevel: 'B2',
    guidanceAr: [
      'في الاجتماعات المهنية: استخدم عبارات التلخيص وتوزيع المهام بوضوح (Action Items).',
      'في التفاوض: ابحث عن حلول تبادلية (If we adjust the delivery timeline, could we maintain the current budget?).',
    ],
    templateEn: `Meeting Summary & Action Items Template:
1. Objective: Finalize Q3 client onboarding checklist.
2. Key Decision: Onboarding calls will shift from 45 to 30 minutes starting May 1.
3. Action Items:
   • Sara: Update welcome PDF guide by Wednesday.
   • Khalid: Share staging demo link with client team by Thursday.`,
    keyPhrases: [
      { phraseEn: 'Let us confirm our action items before concluding.', meaningAr: 'لنؤكد مهام التنفيذ قبل ختام الاجتماع.' },
      { phraseEn: 'Would you be open to a compromise where...?', meaningAr: 'هل تقبلون بحل وسط يقضي بأن...؟' },
    ],
    exercises: [
      {
        id: 'cj5-q1',
        type: 'mcq',
        questionEn: 'Which phrase opens a constructive negotiation proposal?',
        questionAr: 'أي عبارة تفتح باب التفاوض البناء باحترافية؟',
        options: [
          'If we extend the deadline by three days, could we keep the original scope?',
          'Accept our terms immediately or the meeting is over.',
          'Your budget numbers make no sense at all.',
          'We refuse to discuss any alternative options.',
        ],
        correctIndex: 0,
        explanationAr: 'الربط الشرطي المتعاون (If we..., could we...) يفتح مجالاً لحل مربح للطرفين.',
        explanationEn: 'Conditional collaborative framing invites mutually beneficial agreement.',
      },
    ],
  },
];
