export type CitationStyle = 'APA7' | 'MLA9' | 'IEEE';
export type SourceKind = 'journal' | 'book' | 'conference' | 'website';

export interface StyleReplacementSuggestion {
  id: string;
  informalPattern: string;
  matchedText: string;
  formalReplacement: string;
  reasonAr: string;
  reasonEn: string;
  category: 'contraction' | 'colloquial' | 'first-person' | 'vague';
}

export interface StyleAnalysisResult {
  wordCount: number;
  sentenceCount: number;
  avgWordsPerSentence: number;
  readingTimeMinutes: number;
  lexicalDiversityPercent: number;
  connectorsFound: string[];
  hedgingFound: string[];
  awlFound: string[];
  suggestions: StyleReplacementSuggestion[];
  academicScore: number;
  summaryAr: string;
  summaryEn: string;
}

export interface PhrasebankEntry {
  id: string;
  stage:
    | 'introduction'
    | 'literature'
    | 'methodology'
    | 'results'
    | 'discussion'
    | 'conclusion';
  stageAr: string;
  stageEn: string;
  functionAr: string;
  functionEn: string;
  phraseEn: string;
  arabicExplanation: string;
  cautionAr?: string;
}

export interface CitationInput {
  style: CitationStyle;
  sourceKind: SourceKind;
  authorLast: string;
  authorFirst: string;
  year: string;
  title: string;
  containerTitle: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doiOrUrl?: string;
}

export interface SavedCitationItem {
  id: string;
  style: CitationStyle;
  inText: string;
  bibliography: string;
  createdAt: string;
}

export interface MorphologyPart {
  part: string;
  role: 'prefix' | 'root' | 'suffix' | 'stem';
  roleAr: string;
  meaningAr: string;
  meaningEn: string;
  examples: string[];
}

export interface WordMorphologyResult {
  word: string;
  normalized: string;
  parts: MorphologyPart[];
  inferredPartOfSpeechAr: string;
  inferredPartOfSpeechEn: string;
  studyTipAr: string;
}

const INFORMAL_RULES: Array<{
  id: string;
  regex: RegExp;
  displayPattern: string;
  replacement: string;
  category: StyleReplacementSuggestion['category'];
  reasonAr: string;
  reasonEn: string;
}> = [
  {
    id: 'dont',
    regex: /\bdon't\b/gi,
    displayPattern: "don't",
    replacement: 'do not',
    category: 'contraction',
    reasonAr: 'تُتجنب الاختصارات غير الرسمية في الكتابة الأكاديمية.',
    reasonEn: 'Avoid contractions in formal academic prose.',
  },
  {
    id: 'doesnt',
    regex: /\bdoesn't\b/gi,
    displayPattern: "doesn't",
    replacement: 'does not',
    category: 'contraction',
    reasonAr: 'استبدل الاختصار بالصيغة الكاملة المناسبة للأبحاث.',
    reasonEn: 'Expand contractions to full formal wording.',
  },
  {
    id: 'cant',
    regex: /\bcan't\b/gi,
    displayPattern: "can't",
    replacement: 'cannot',
    category: 'contraction',
    reasonAr: 'استخدم cannot بصيغتها الرسمية الكاملة.',
    reasonEn: 'Use the full formal form "cannot".',
  },
  {
    id: 'wont',
    regex: /\bwon't\b/gi,
    displayPattern: "won't",
    replacement: 'will not',
    category: 'contraction',
    reasonAr: 'استبدل الاختصار بصيغة will not الرسمية.',
    reasonEn: 'Replace contraction with "will not".',
  },
  {
    id: 'isnt',
    regex: /\bisn't\b/gi,
    displayPattern: "isn't",
    replacement: 'is not',
    category: 'contraction',
    reasonAr: 'استخدم الصيغة الرسمية الكاملة is not.',
    reasonEn: 'Use full form "is not".',
  },
  {
    id: 'arent',
    regex: /\baren't\b/gi,
    displayPattern: "aren't",
    replacement: 'are not',
    category: 'contraction',
    reasonAr: 'استخدم الصيغة الرسمية الكاملة are not.',
    reasonEn: 'Use full form "are not".',
  },
  {
    id: 'its-contraction',
    regex: /\bit's\b/gi,
    displayPattern: "it's",
    replacement: 'it is',
    category: 'contraction',
    reasonAr: 'فك الاختصار إلى it is (أو تأكد إن كنت تقصد الضمير its).',
    reasonEn: 'Expand "it\'s" to "it is" in formal text.',
  },
  {
    id: 'a-lot-of',
    regex: /\ba lot of\b/gi,
    displayPattern: 'a lot of',
    replacement: 'numerous',
    category: 'colloquial',
    reasonAr: 'تعبير شفوي عام؛ استبدله بـ numerous أو a substantial number of.',
    reasonEn: 'Informal quantifier; replace with "numerous" or "substantial".',
  },
  {
    id: 'lots-of',
    regex: /\blots of\b/gi,
    displayPattern: 'lots of',
    replacement: 'considerable',
    category: 'colloquial',
    reasonAr: 'تعبير غير رسمي؛ يُفضل استخدام considerable أو extensive.',
    reasonEn: 'Colloquial quantifier; prefer "considerable".',
  },
  {
    id: 'find-out',
    regex: /\bfind out\b/gi,
    displayPattern: 'find out',
    replacement: 'ascertain',
    category: 'colloquial',
    reasonAr: 'الأفعال المركبة العامية تُستبدل بأفعال لاتينية أكاديمية مثل ascertain أو determine.',
    reasonEn: 'Replace conversational phrasal verb with "ascertain" or "determine".',
  },
  {
    id: 'look-into',
    regex: /\blook into\b/gi,
    displayPattern: 'look into',
    replacement: 'investigate',
    category: 'colloquial',
    reasonAr: 'استخدم الفعل البحثي الدقيق investigate بدلاً من look into.',
    reasonEn: 'Use the precise academic verb "investigate".',
  },
  {
    id: 'go-up',
    regex: /\bgo up\b/gi,
    displayPattern: 'go up',
    replacement: 'increase',
    category: 'colloquial',
    reasonAr: 'استخدم increase أو rise في التقارير الأكاديمية.',
    reasonEn: 'Use "increase" in academic reporting.',
  },
  {
    id: 'go-down',
    regex: /\bgo down\b/gi,
    displayPattern: 'go down',
    replacement: 'decline',
    category: 'colloquial',
    reasonAr: 'استخدم decline أو decrease بدلاً من go down.',
    reasonEn: 'Use "decline" or "decrease".',
  },
  {
    id: 'i-think',
    regex: /\bi think\b/gi,
    displayPattern: 'I think',
    replacement: 'it can be argued that',
    category: 'first-person',
    reasonAr: 'تجنب الرأي الشخصي المباشر في الأوراق البحثية ووجّه العبارة للدليل العلمي.',
    reasonEn: 'Shift from personal opinion to evidence-framed academic stance.',
  },
  {
    id: 'in-my-opinion',
    regex: /\bin my opinion\b/gi,
    displayPattern: 'in my opinion',
    replacement: 'based on the available evidence',
    category: 'first-person',
    reasonAr: 'استند إلى الأدلة المتاحة بدلاً من التعبير الذاتي المباشر.',
    reasonEn: 'Anchor claims in evidence rather than personal opinion.',
  },
  {
    id: 'very-important',
    regex: /\bvery important\b/gi,
    displayPattern: 'very important',
    replacement: 'pivotal',
    category: 'vague',
    reasonAr: 'استبدل very + صفة بصفة أكاديمية أقوى مثل pivotal أو critical.',
    reasonEn: 'Replace weak "very + adjective" with a stronger academic adjective.',
  },
  {
    id: 'very-big',
    regex: /\bvery big\b/gi,
    displayPattern: 'very big',
    replacement: 'substantial',
    category: 'vague',
    reasonAr: 'استخدم substantial أو significant لقياس الحجم أو الأثر علمياً.',
    reasonEn: 'Prefer "substantial" or "significant".',
  },
  {
    id: 'stuff',
    regex: /\bstuff\b/gi,
    displayPattern: 'stuff',
    replacement: 'materials',
    category: 'vague',
    reasonAr: 'كلمة مبهمة وغير أكاديمية؛ حدد الاسم العلمي مثل materials أو factors.',
    reasonEn: 'Vague noun; specify "materials", "factors", or "elements".',
  },
  {
    id: 'things',
    regex: /\bthings\b/gi,
    displayPattern: 'things',
    replacement: 'factors',
    category: 'vague',
    reasonAr: 'تجنب things واستخدم مصطلحاً محدداً مثل factors أو variables.',
    reasonEn: 'Replace vague "things" with "factors" or "variables".',
  },
  {
    id: 'kids',
    regex: /\bkids\b/gi,
    displayPattern: 'kids',
    replacement: 'children',
    category: 'colloquial',
    reasonAr: 'kids لفظة دارجة؛ المصطلح الأكاديمي القياسي هو children أو adolescents.',
    reasonEn: 'Use the standard formal term "children".',
  },
  {
    id: 'get',
    regex: /\bget\b/gi,
    displayPattern: 'get',
    replacement: 'obtain',
    category: 'colloquial',
    reasonAr: 'يُفضل استبدال get بفعل أدق مثل obtain أو acquire أو achieve.',
    reasonEn: 'Replace "get" with "obtain", "acquire", or "achieve".',
  },
];

const CONNECTORS = [
  'however',
  'furthermore',
  'moreover',
  'consequently',
  'therefore',
  'nevertheless',
  'in addition',
  'on the other hand',
  'in contrast',
  'specifically',
  'subsequently',
  'accordingly',
  'whereas',
  'although',
];

const HEDGES = [
  'may',
  'might',
  'could',
  'suggests',
  'indicate',
  'indicates',
  'appears',
  'tends to',
  'likely',
  'potentially',
  'generally',
  'partially',
  'arguably',
];

const HIGH_VALUE_AWL = [
  'analyze',
  'analysis',
  'approach',
  'assess',
  'assessment',
  'assume',
  'benefit',
  'concept',
  'conclude',
  'constitute',
  'context',
  'criteria',
  'data',
  'demonstrate',
  'derive',
  'distribution',
  'empirical',
  'environment',
  'establish',
  'evaluate',
  'evidence',
  'factor',
  'framework',
  'function',
  'hypothesis',
  'identify',
  'impact',
  'implement',
  'indicate',
  'individual',
  'interpret',
  'methodology',
  'methodological',
  'objective',
  'outcomes',
  'parameter',
  'perspective',
  'policy',
  'principle',
  'procedure',
  'process',
  'research',
  'significant',
  'strategy',
  'structure',
  'theory',
  'theoretical',
  'variable',
  'variables',
];

export const ACADEMIC_PHRASEBANK: PhrasebankEntry[] = [
  {
    id: 'pb-intro-1',
    stage: 'introduction',
    stageAr: 'المقدمة والفجوة البحثية',
    stageEn: 'Introduction & Gap',
    functionAr: 'تقديم أهمية الموضوع في العقد الأخير',
    functionEn: 'Establishing centrality of the topic',
    phraseEn: 'In recent years, there has been growing scholarly interest in...',
    arabicExplanation: 'يُستخدم في بداية المقدمة لإبراز الأهمية العلمية المتزايدة لموضوع البحث.',
  },
  {
    id: 'pb-intro-2',
    stage: 'introduction',
    stageAr: 'المقدمة والفجوة البحثية',
    stageEn: 'Introduction & Gap',
    functionAr: 'تحديد الفجوة البحثية في الدراسات السابقة',
    functionEn: 'Identifying a research gap',
    phraseEn: 'Despite extensive research on X, relatively few studies have investigated...',
    arabicExplanation: 'جملة محورية لبيان ما أغفلته الدراسات السابقة وتبرير الحاجة لدراستك.',
  },
  {
    id: 'pb-intro-3',
    stage: 'introduction',
    stageAr: 'المقدمة والفجوة البحثية',
    stageEn: 'Introduction & Gap',
    functionAr: 'تصريح هدف الورقة البحثية',
    functionEn: 'Stating the aim of the paper',
    phraseEn: 'The primary objective of this study is to examine the relationship between X and Y.',
    arabicExplanation: 'تحدد هدف البحث بوضوح وموضوعية في ختام المقدمة.',
  },
  {
    id: 'pb-lit-1',
    stage: 'literature',
    stageAr: 'مراجعة الأدبيات',
    stageEn: 'Literature Review',
    functionAr: 'الإسناد المحايد لباحث سابق',
    functionEn: 'Neutral reporting of prior findings',
    phraseEn: 'Al-Harbi (2023) demonstrated that early academic vocabulary instruction improves reading speed.',
    arabicExplanation: 'إسناد علمي دقيق باستخدام فعل ماضٍ رسمي (demonstrated / observed / found).',
  },
  {
    id: 'pb-lit-2',
    stage: 'literature',
    stageAr: 'مراجعة الأدبيات',
    stageEn: 'Literature Review',
    functionAr: 'الربط والمقارنة بين دراستين متعارضتين',
    functionEn: 'Contrasting prior studies',
    phraseEn: 'While Smith (2021) emphasized qualitative interviews, Chen (2024) relied on longitudinal survey data.',
    arabicExplanation: 'تُبرز التباين المنهجي بين باحثين دون تحيز.',
  },
  {
    id: 'pb-lit-3',
    stage: 'literature',
    stageAr: 'مراجعة الأدبيات',
    stageEn: 'Literature Review',
    functionAr: 'توجيه نقد بنّاء لدراسة سابقة',
    functionEn: 'Constructive critique of a limitation',
    phraseEn: 'However, a key limitation of that framework is its reliance on a small sample size.',
    arabicExplanation: 'نقد مهني موضوعي يركز على المنهجية لا على شخص الباحث.',
  },
  {
    id: 'pb-meth-1',
    stage: 'methodology',
    stageAr: 'المنهجية والإجراءات',
    stageEn: 'Methodology',
    functionAr: 'وصف تصميم الدراسة وتبريره',
    functionEn: 'Justifying research design',
    phraseEn: 'A mixed-methods approach was adopted in order to capture both statistical trends and participant perspectives.',
    arabicExplanation: 'صياغة المبني للمجهول المناسبة لوصف الإجراءات العلمية وتبرير اختيار المنهج.',
  },
  {
    id: 'pb-meth-2',
    stage: 'methodology',
    stageAr: 'المنهجية والإجراءات',
    stageEn: 'Methodology',
    functionAr: 'توضيح معايير اختيار العينة',
    functionEn: 'Describing inclusion criteria',
    phraseEn: 'Participants were recruited based on three inclusion criteria: enrollment status, major, and CEFR tier.',
    arabicExplanation: 'تعرض شروط اختيار عينة البحث بدقة قابلة للتكرار.',
  },
  {
    id: 'pb-res-1',
    stage: 'results',
    stageAr: 'عرض النتائج',
    stageEn: 'Reporting Results',
    functionAr: 'الإشارة إلى جدول أو شكل بياني',
    functionEn: 'Referring to tables and figures',
    phraseEn: 'As illustrated in Table 2, the intervention group outperformed the control group by 18%.',
    arabicExplanation: 'تربط النص التحليلي بالبيانات المجدولة دون تكرار كل رقم يدوياً.',
    cautionAr: 'تأكد من عدم كتابة Table 2 shows؛ استخدم As illustrated in أو Table 2 summarizes.',
  },
  {
    id: 'pb-res-2',
    stage: 'results',
    stageAr: 'عرض النتائج',
    stageEn: 'Reporting Results',
    functionAr: 'تقرير دلالة إحصائية أو اتجاه عام',
    functionEn: 'Reporting a statistical trend',
    phraseEn: 'The correlation between study hours and vocabulary retention was statistically significant (p < .05).',
    arabicExplanation: 'عرض موضوعي لنتيجة إحصائية مع بيان مستوى الدلالة.',
  },
  {
    id: 'pb-disc-1',
    stage: 'discussion',
    stageAr: 'المناقشة والتحفظ العلمي',
    stageEn: 'Discussion & Hedging',
    functionAr: 'تفسير النتائج بلغة تحفظ علمي (Hedging)',
    functionEn: 'Tentative interpretation of findings',
    phraseEn: 'These findings suggest that spaced repetition may contribute to long-term academic recall.',
    arabicExplanation: 'تجنب الجزم المطلق باستخدام suggest و may لأن النتائج العلمية قابلة للتفسير.',
  },
  {
    id: 'pb-disc-2',
    stage: 'discussion',
    stageAr: 'المناقشة والتحفظ العلمي',
    stageEn: 'Discussion & Hedging',
    functionAr: 'مقارنة نتائجك بالدراسات السابقة',
    functionEn: 'Comparing results with literature',
    phraseEn: 'This outcome is broadly consistent with earlier observations reported by Mansour (2022).',
    arabicExplanation: 'تربط ما توصلت إليه بالدراسات المنشورة لتعزيز مصداقية النقاش.',
  },
  {
    id: 'pb-conc-1',
    stage: 'conclusion',
    stageAr: 'الخاتمة والتوصيات',
    stageEn: 'Conclusions & Future Work',
    functionAr: 'تلخيص الاستنتاج الرئيسي',
    functionEn: 'Synthesizing main conclusions',
    phraseEn: 'Taken together, the evidence indicates that structured scaffolding accelerates academic autonomy.',
    arabicExplanation: 'خلاصة تركيبية جامعة لنتائج الدراسة في فقرة الخاتمة.',
  },
  {
    id: 'pb-conc-2',
    stage: 'conclusion',
    stageAr: 'الخاتمة والتوصيات',
    stageEn: 'Conclusions & Future Work',
    functionAr: 'اقتراح أبحاث مستقبلية',
    functionEn: 'Recommending future research',
    phraseEn: 'Future longitudinal studies are warranted to validate these findings across diverse university faculties.',
    arabicExplanation: 'تفتح أفقاً لدراسات لاحقة تعالج حدود البحث الحالي.',
  },
];

const PREFIXES: Array<{
  affix: string;
  meaningAr: string;
  meaningEn: string;
  examples: string[];
}> = [
  { affix: 'inter', meaningAr: 'بين / متبادل بين', meaningEn: 'between / among', examples: ['interdisciplinary', 'international', 'interaction'] },
  { affix: 'counter', meaningAr: 'مضاد / معاكس', meaningEn: 'against / opposite', examples: ['counterargument', 'counterbalance', 'counteract'] },
  { affix: 'multi', meaningAr: 'متعدد', meaningEn: 'many / multiple', examples: ['multidisciplinary', 'multivariate', 'multimedia'] },
  { affix: 'trans', meaningAr: 'عبر / انتقال / تحوّل', meaningEn: 'across / beyond', examples: ['transcribe', 'transform', 'transfer'] },
  { affix: 'micro', meaningAr: 'دقيق / متناهي الصغر', meaningEn: 'small / microscopic', examples: ['microeconomics', 'microbiology', 'microstructure'] },
  { affix: 'macro', meaningAr: 'كلي / واسع النطاق', meaningEn: 'large-scale', examples: ['macroeconomics', 'macrostructure', 'macroscopic'] },
  { affix: 'bio', meaningAr: 'حيوي / متعلق بالحياة', meaningEn: 'life / living systems', examples: ['biochemistry', 'bioengineering', 'biodiversity'] },
  { affix: 'geo', meaningAr: 'أرضي / جغرافي', meaningEn: 'earth / spatial', examples: ['geology', 'geopolitics', 'geospatial'] },
  { affix: 'anti', meaningAr: 'مضاد / معارض', meaningEn: 'against / opposing', examples: ['antibiotic', 'antithesis', 'antioxidant'] },
  { affix: 'over', meaningAr: 'مفرط / زائد', meaningEn: 'excessive / above', examples: ['overestimate', 'overgeneralize', 'overview'] },
  { affix: 'under', meaningAr: 'ناقص / دون الحد', meaningEn: 'insufficient / beneath', examples: ['undergraduate', 'underestimate', 'underlying'] },
  { affix: 'sub', meaningAr: 'فرعي / تحت', meaningEn: 'under / subordinate', examples: ['subsequent', 'subset', 'subdiscipline'] },
  { affix: 'pre', meaningAr: 'قبل / مسبق', meaningEn: 'before / prior', examples: ['preliminary', 'prerequisite', 'predict'] },
  { affix: 'post', meaningAr: 'بعد / ما بعد', meaningEn: 'after / subsequent', examples: ['postgraduate', 'postpone', 'postdoctoral'] },
  { affix: 'mis', meaningAr: 'بشكل خاطئ / إساءة', meaningEn: 'wrongly / inaccurately', examples: ['misconception', 'misinterpret', 'mislead'] },
  { affix: 'dis', meaningAr: 'نفي / عكس / تفكيك', meaningEn: 'not / opposite of', examples: ['disagree', 'discrepancy', 'disprove'] },
  { affix: 'un', meaningAr: 'غير / عكس الصفة', meaningEn: 'not / reversal', examples: ['unsustainable', 'unreliable', 'unbiased'] },
  { affix: 'in', meaningAr: 'غير / داخل (بحسب السياق)', meaningEn: 'not / into', examples: ['invalid', 'inconsistent', 'incorporate'] },
  { affix: 'im', meaningAr: 'غير (قبل p/m/b)', meaningEn: 'not', examples: ['imprecise', 'implausible', 'imbalance'] },
  { affix: 're', meaningAr: 'إعادة / تكرار', meaningEn: 'again / back', examples: ['reproducibility', 'reassess', 'revise'] },
];

const SUFFIXES: Array<{
  affix: string;
  posAr: string;
  posEn: string;
  meaningAr: string;
  meaningEn: string;
  examples: string[];
}> = [
  { affix: 'ology', posAr: 'اسم (علم/تخصص)', posEn: 'Noun (field of study)', meaningAr: 'علم أو دراسة متخصصة', meaningEn: 'the study or science of', examples: ['methodology', 'psychology', 'biology'] },
  { affix: 'tion', posAr: 'اسم مجرد', posEn: 'Noun', meaningAr: 'تحويل الفعل إلى اسم عملية أو حالة', meaningEn: 'action, process, or state', examples: ['evaluation', 'hypothesis', 'justification'] },
  { affix: 'sion', posAr: 'اسم مجرد', posEn: 'Noun', meaningAr: 'عملية أو نتيجة', meaningEn: 'state or result', examples: ['conclusion', 'discussion', 'precision'] },
  { affix: 'ment', posAr: 'اسم', posEn: 'Noun', meaningAr: 'نتيجة أو وسيلة فعل', meaningEn: 'action or outcome', examples: ['assessment', 'argument', 'measurement'] },
  { affix: 'ability', posAr: 'اسم', posEn: 'Noun', meaningAr: 'قابلية أو قدرة على', meaningEn: 'capability or quality of being', examples: ['reliability', 'reproducibility', 'sustainability'] },
  { affix: 'ibility', posAr: 'اسم', posEn: 'Noun', meaningAr: 'قابلية أو إمكانية', meaningEn: 'capability of being', examples: ['credibility', 'feasibility', 'plausibility'] },
  { affix: 'ity', posAr: 'اسم مجرد', posEn: 'Noun', meaningAr: 'صفة مجردة أو حالة', meaningEn: 'quality or condition', examples: ['validity', 'complexity', 'objectivity'] },
  { affix: 'ness', posAr: 'اسم مجرد', posEn: 'Noun', meaningAr: 'حالة أو خاصية', meaningEn: 'state or quality', examples: ['effectiveness', 'awareness', 'thoroughness'] },
  { affix: 'able', posAr: 'صفة', posEn: 'Adjective', meaningAr: 'قابل لـ / صالح لـ', meaningEn: 'capable of / suitable for', examples: ['measurable', 'verifiable', 'sustainable'] },
  { affix: 'ible', posAr: 'صفة', posEn: 'Adjective', meaningAr: 'قابل لـ', meaningEn: 'capable of', examples: ['credible', 'plausible', 'feasible'] },
  { affix: 'ive', posAr: 'صفة', posEn: 'Adjective', meaningAr: 'ذو نزعة أو طبيعة لـ', meaningEn: 'tending to / characterized by', examples: ['quantitative', 'qualitative', 'objective'] },
  { affix: 'ous', posAr: 'صفة', posEn: 'Adjective', meaningAr: 'متصف بـ / كثير الـ', meaningEn: 'full of / characterized by', examples: ['rigorous', 'ambiguous', 'continuous'] },
  { affix: 'al', posAr: 'صفة', posEn: 'Adjective', meaningAr: 'منسوب إلى / متعلق بـ', meaningEn: 'pertaining to', examples: ['empirical', 'theoretical', 'analytical'] },
  { affix: 'ize', posAr: 'فعل', posEn: 'Verb', meaningAr: 'يجعل / يحوّل إلى', meaningEn: 'to make or cause to become', examples: ['synthesize', 'hypothesize', 'contextualize'] },
  { affix: 'ise', posAr: 'فعل', posEn: 'Verb', meaningAr: 'يجعل / يطبق (تهجئة بريطانية)', meaningEn: 'to make or practice (UK)', examples: ['summarise', 'analyse', 'emphasise'] },
  { affix: 'ly', posAr: 'ظرف / حال', posEn: 'Adverb', meaningAr: 'بطريقة / على نحو', meaningEn: 'in the manner of', examples: ['statistically', 'consequently', 'empirically'] },
];

const ROOTS: Array<{
  root: string;
  meaningAr: string;
  meaningEn: string;
  examples: string[];
}> = [
  { root: 'struct', meaningAr: 'يبني / يشيد', meaningEn: 'to build', examples: ['structure', 'construct', 'infrastructure'] },
  { root: 'cred', meaningAr: 'يصدق / يثق', meaningEn: 'to believe / trust', examples: ['credible', 'credibility', 'accredit'] },
  { root: 'dict', meaningAr: 'يقول / يصرّح', meaningEn: 'to say / declare', examples: ['predict', 'contradict', 'indicate'] },
  { root: 'spect', meaningAr: 'ينظر / يفحص', meaningEn: 'to look / examine', examples: ['perspective', 'inspect', 'retrospective'] },
  { root: 'scrib', meaningAr: 'يكتب', meaningEn: 'to write', examples: ['describe', 'transcribe', 'prescribe'] },
  { root: 'script', meaningAr: 'مكتوب / نص', meaningEn: 'written text', examples: ['manuscript', 'transcript', 'descriptive'] },
  { root: 'graph', meaningAr: 'يرسم / يكتب', meaningEn: 'to write / draw', examples: ['bibliography', 'demographic', 'paragraph'] },
  { root: 'log', meaningAr: 'علم / كلام / منطق', meaningEn: 'study / word / reason', examples: ['methodology', 'logical', 'terminology'] },
  { root: 'chron', meaningAr: 'الزمن / التسلسل', meaningEn: 'time', examples: ['chronological', 'synchronous', 'chronic'] },
  { root: 'duc', meaningAr: 'يقود / يستنتج', meaningEn: 'to lead / draw', examples: ['produce', 'deduce', 'induce'] },
  { root: 'duct', meaningAr: 'قيادة / مسار', meaningEn: 'lead / conduct', examples: ['conduct', 'deduction', 'reproducibility'] },
  { root: 'port', meaningAr: 'ينقل / يحمل', meaningEn: 'to carry', examples: ['support', 'report', 'transport'] },
  { root: 'vis', meaningAr: 'يرى / يراجع', meaningEn: 'to see', examples: ['revise', 'visual', 'supervise'] },
  { root: 'vid', meaningAr: 'يرى / دليل', meaningEn: 'to see', examples: ['evidence', 'provide', 'evident'] },
  { root: 'sustain', meaningAr: 'يدعم / يستمر', meaningEn: 'to uphold / maintain', examples: ['sustainable', 'sustainability', 'unsustainable'] },
  { root: 'disciplin', meaningAr: 'تخصص / نظام معرفي', meaningEn: 'branch of knowledge', examples: ['discipline', 'interdisciplinary', 'multidisciplinary'] },
  { root: 'method', meaningAr: 'منهج / طريقة بحث', meaningEn: 'systematic procedure', examples: ['method', 'methodology', 'methodological'] },
];

const SAVED_CITATIONS_KEY = 'efu_saved_citations_v1';
const STUDY_SESSIONS_KEY = 'efu_pomodoro_sessions_v1';

export const AcademicToolkitService = {
  analyzeAcademicStyle(text: string): StyleAnalysisResult {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;

    const sentences = trimmed
      ? trimmed
          .split(/[.!?]+/)
          .map((s) => s.trim())
          .filter((s) => s.length > 2)
      : [];
    const sentenceCount = sentences.length;
    const avgWordsPerSentence =
      sentenceCount > 0 ? Math.round((wordCount / sentenceCount) * 10) / 10 : 0;
    const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 180));

    const cleanTokens = words
      .map((w) => w.toLowerCase().replace(/[^a-z'-]/g, ''))
      .filter((w) => w.length > 0);
    const uniqueTokens = new Set(cleanTokens);
    const lexicalDiversityPercent =
      cleanTokens.length > 0
        ? Math.round((uniqueTokens.size / cleanTokens.length) * 100)
        : 0;

    const lower = trimmed.toLowerCase();
    const connectorsFound = CONNECTORS.filter((c) =>
      new RegExp(`\\b${c}\\b`, 'i').test(lower)
    );
    const hedgingFound = HEDGES.filter((h) =>
      new RegExp(`\\b${h}\\b`, 'i').test(lower)
    );
    const awlFound = HIGH_VALUE_AWL.filter((w) =>
      new RegExp(`\\b${w}\\b`, 'i').test(lower)
    );

    const suggestions: StyleReplacementSuggestion[] = [];
    for (const rule of INFORMAL_RULES) {
      const match = text.match(rule.regex);
      if (match && match.length > 0) {
        suggestions.push({
          id: rule.id,
          informalPattern: rule.displayPattern,
          matchedText: match[0],
          formalReplacement: rule.replacement,
          reasonAr: rule.reasonAr,
          reasonEn: rule.reasonEn,
          category: rule.category,
        });
      }
    }

    let academicScore = 45;
    if (wordCount >= 40) academicScore += 15;
    else if (wordCount >= 15) academicScore += 8;
    academicScore += Math.min(15, connectorsFound.length * 5);
    academicScore += Math.min(10, hedgingFound.length * 5);
    academicScore += Math.min(15, awlFound.length * 3);
    academicScore -= Math.min(30, suggestions.length * 6);
    academicScore = Math.max(0, Math.min(100, wordCount === 0 ? 0 : academicScore));

    let summaryAr = 'أدخل نصاً إنجليزياً لتحليل رسميته الأكاديمية واستخراج الاقتراحات.';
    let summaryEn = 'Enter an English paragraph to analyze its academic register.';

    if (wordCount > 0) {
      if (academicScore >= 80 && suggestions.length === 0) {
        summaryAr = 'نص متماسك ذو نبرة أكاديمية رسمية عالية ويخلو من العبارات العامية المرصودة.';
        summaryEn = 'Strong formal academic register with zero detected informal expressions.';
      } else if (suggestions.length > 0) {
        summaryAr = `تم رصد ${suggestions.length} تعبيراً أو اختصاراً غير رسمي يمكن ترقيته بنقرة واحدة إلى صيغة أكاديمية.`;
        summaryEn = `Detected ${suggestions.length} informal expression(s) that can be upgraded to academic register.`;
      } else {
        summaryAr = 'النص خالٍ من العامية، ويمكن تعزيزه بإضافة روابط منطقية وألفاظ تحفظ علمي.';
        summaryEn = 'Clean of slang; strengthen cohesion with academic connectors and hedging.';
      }
    }

    return {
      wordCount,
      sentenceCount,
      avgWordsPerSentence,
      readingTimeMinutes: wordCount === 0 ? 0 : readingTimeMinutes,
      lexicalDiversityPercent,
      connectorsFound,
      hedgingFound,
      awlFound,
      suggestions,
      academicScore,
      summaryAr,
      summaryEn,
    };
  },

  applySuggestionToText(text: string, suggestionId: string): string {
    const rule = INFORMAL_RULES.find((r) => r.id === suggestionId);
    if (!rule) return text;
    return text.replace(rule.regex, (matched) => {
      const startsUpper = matched[0] === matched[0].toUpperCase() && matched[0] !== matched[0].toLowerCase();
      if (startsUpper) {
        return rule.replacement.charAt(0).toUpperCase() + rule.replacement.slice(1);
      }
      return rule.replacement;
    });
  },

  formatCitation(input: CitationInput): { inText: string; bibliography: string } {
    const last = input.authorLast.trim() || 'Al-Mansoor';
    const first = input.authorFirst.trim() || 'Sami';
    const initial = first.charAt(0).toUpperCase();
    const year = input.year.trim() || '2025';
    const title = input.title.trim() || 'Academic literacy strategies for undergraduate students';
    const container = input.containerTitle.trim() || 'Journal of Higher Education Studies';
    const vol = input.volume?.trim();
    const issue = input.issue?.trim();
    const pages = input.pages?.trim();
    const doi = input.doiOrUrl?.trim();

    if (input.style === 'APA7') {
      const inText = pages ? `(${last}, ${year}, p. ${pages})` : `(${last}, ${year})`;
      const volIssue = vol ? `, ${vol}${issue ? `(${issue})` : ''}` : '';
      const pageSegment = pages ? `, ${pages}` : '';
      const doiSegment = doi ? ` ${doi}` : '';
      const bibliography =
        input.sourceKind === 'book'
          ? `${last}, ${initial}. (${year}). ${title}. ${container}.${doiSegment}`
          : `${last}, ${initial}. (${year}). ${title}. ${container}${volIssue}${pageSegment}.${doiSegment}`;
      return { inText, bibliography };
    }

    if (input.style === 'MLA9') {
      const inText = pages ? `(${last} ${pages})` : `(${last})`;
      const volSegment = vol ? `, vol. ${vol}` : '';
      const issueSegment = issue ? `, no. ${issue}` : '';
      const pageSegment = pages ? `, pp. ${pages}` : '';
      const doiSegment = doi ? `, ${doi}` : '';
      const bibliography =
        input.sourceKind === 'book'
          ? `${last}, ${first}. ${title}. ${container}, ${year}.${doiSegment ? ` ${doi}.` : ''}`
          : `${last}, ${first}. "${title}." ${container}${volSegment}${issueSegment}, ${year}${pageSegment}${doiSegment}.`;
      return { inText, bibliography };
    }

    // IEEE
    const inText = '[1]';
    const volSegment = vol ? `, vol. ${vol}` : '';
    const issueSegment = issue ? `, no. ${issue}` : '';
    const pageSegment = pages ? `, pp. ${pages}` : '';
    const doiSegment = doi ? ` Available: ${doi}.` : '';
    const bibliography =
      input.sourceKind === 'book'
        ? `[1] ${initial}. ${last}, ${title}. ${container}, ${year}.${doiSegment}`
        : `[1] ${initial}. ${last}, "${title}," ${container}${volSegment}${issueSegment}${pageSegment}, ${year}.${doiSegment}`;
    return { inText, bibliography };
  },

  loadSavedCitations(): SavedCitationItem[] {
    try {
      const raw = window.localStorage.getItem(SAVED_CITATIONS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveCitation(item: Omit<SavedCitationItem, 'id' | 'createdAt'>): SavedCitationItem[] {
    const existing = this.loadSavedCitations();
    const next: SavedCitationItem[] = [
      {
        ...item,
        id: `cit-${Date.now()}`,
        createdAt: new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 30);
    try {
      window.localStorage.setItem(SAVED_CITATIONS_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    return next;
  },

  deleteCitation(id: string): SavedCitationItem[] {
    const next = this.loadSavedCitations().filter((c) => c.id !== id);
    try {
      window.localStorage.setItem(SAVED_CITATIONS_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    return next;
  },

  analyzeWordMorphology(rawWord: string): WordMorphologyResult {
    const clean = rawWord.trim().toLowerCase().replace(/[^a-z]/g, '');
    if (!clean) {
      return {
        word: rawWord,
        normalized: '',
        parts: [],
        inferredPartOfSpeechAr: '—',
        inferredPartOfSpeechEn: '—',
        studyTipAr: 'أدخل كلمة إنجليزية أكاديمية لتحليل بادئاتها وجذرها ولاحقتها.',
      };
    }

    let remaining = clean;
    const parts: MorphologyPart[] = [];

    const matchedPrefix = PREFIXES.find(
      (p) => remaining.startsWith(p.affix) && remaining.length > p.affix.length + 2
    );
    if (matchedPrefix) {
      parts.push({
        part: `${matchedPrefix.affix}-`,
        role: 'prefix',
        roleAr: 'بادئة (Prefix)',
        meaningAr: matchedPrefix.meaningAr,
        meaningEn: matchedPrefix.meaningEn,
        examples: matchedPrefix.examples,
      });
      remaining = remaining.slice(matchedPrefix.affix.length);
    }

    const matchedSuffix = SUFFIXES.find(
      (s) => remaining.endsWith(s.affix) && remaining.length > s.affix.length + 2
    );
    if (matchedSuffix) {
      remaining = remaining.slice(0, remaining.length - matchedSuffix.affix.length);
    }

    const matchedRoot = ROOTS.find((r) => remaining.includes(r.root));
    if (matchedRoot) {
      parts.push({
        part: matchedRoot.root,
        role: 'root',
        roleAr: 'جذر لاتيني/يوناني (Root)',
        meaningAr: matchedRoot.meaningAr,
        meaningEn: matchedRoot.meaningEn,
        examples: matchedRoot.examples,
      });
    } else if (remaining.length > 0) {
      parts.push({
        part: remaining,
        role: 'stem',
        roleAr: 'الأصل المعجمي (Stem)',
        meaningAr: 'الجزء الأساسي الحامل للمعنى المعجمي للكلمة.',
        meaningEn: 'Core lexical base carrying the primary word meaning.',
        examples: [clean],
      });
    }

    if (matchedSuffix) {
      parts.push({
        part: `-${matchedSuffix.affix}`,
        role: 'suffix',
        roleAr: 'لاحقة (Suffix)',
        meaningAr: matchedSuffix.meaningAr,
        meaningEn: matchedSuffix.meaningEn,
        examples: matchedSuffix.examples,
      });
    }

    const inferredPartOfSpeechAr = matchedSuffix
      ? matchedSuffix.posAr
      : 'يُحدد التصنيف النحوي من السياق (اسم / فعل / صفة)';
    const inferredPartOfSpeechEn = matchedSuffix
      ? matchedSuffix.posEn
      : 'Context-dependent word class';

    const studyTipAr =
      matchedPrefix || matchedSuffix || matchedRoot
        ? `تساعدك معرفة المكونات (${parts.map((p) => p.part).join(' + ')}) على تخمين معاني عشرات الكلمات المشابهة في المراجع الجامعية دون حفظ كل كلمة منفردة.`
        : 'هذه الكلمة إما جذر بسيط مستقل أو تحتوي على اشتقاق غير قياسي؛ راجع استخدامها في جملة أكاديمية وأضفها لقاموس التكرار المتباعد.';

    return {
      word: rawWord.trim(),
      normalized: clean,
      parts,
      inferredPartOfSpeechAr,
      inferredPartOfSpeechEn,
      studyTipAr,
    };
  },

  getAffixReference() {
    return {
      prefixes: PREFIXES,
      roots: ROOTS,
      suffixes: SUFFIXES,
    };
  },

  getCompletedPomodoroSessions(): number {
    try {
      const raw = window.localStorage.getItem(STUDY_SESSIONS_KEY);
      const num = raw ? parseInt(raw, 10) : 0;
      return Number.isFinite(num) ? num : 0;
    } catch {
      return 0;
    }
  },

  incrementPomodoroSessions(): number {
    const next = this.getCompletedPomodoroSessions() + 1;
    try {
      window.localStorage.setItem(STUDY_SESSIONS_KEY, String(next));
    } catch {
      // Ignore quota errors
    }
    return next;
  },
};
