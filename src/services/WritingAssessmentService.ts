import { WritingDraft } from '../types/academy';
import { storageAdapter } from './StorageAdapter';

const ACADEMIC_CONNECTORS = [
  'however',
  'furthermore',
  'moreover',
  'consequently',
  'therefore',
  'nevertheless',
  'in addition',
  'on the other hand',
  'as a result',
  'in contrast',
  'specifically',
  'subsequently',
  'accordingly',
  'whereas',
  'although',
];

const HEDGING_MARKERS = [
  'may',
  'might',
  'could',
  'suggests',
  'indicates',
  'appears',
  'tends to',
  'likely',
  'potentially',
  'generally',
  'partially',
  'arguably',
];

const INFORMAL_CONTRACTIONS = [
  "don't",
  "can't",
  "won't",
  "isn't",
  "aren't",
  "it's",
  "i'm",
  "you're",
  "they're",
  "we're",
  'gonna',
  'wanna',
  'kinda',
  'a lot of',
  'stuff',
  'things',
];

export const WritingAssessmentService = {
  async getAllDrafts(): Promise<WritingDraft[]> {
    const items = await storageAdapter.getAll<WritingDraft>('writingDrafts');
    return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  async getDraftByUnit(unitId: string): Promise<WritingDraft | null> {
    return storageAdapter.get<WritingDraft>('writingDrafts', `draft-${unitId}`);
  },

  evaluateText(text: string, minWords: number): WritingDraft['automatedChecks'] {
    const normalized = text.trim().toLowerCase();
    const words = normalized ? normalized.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const sentences = text
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3);

    const academicConnectorsCount = ACADEMIC_CONNECTORS.filter((c) =>
      normalized.includes(c)
    ).length;

    const hedgingCount = HEDGING_MARKERS.filter((h) =>
      new RegExp(`\\b${h}\\b`, 'i').test(normalized)
    ).length;

    const informalContractionsCount = INFORMAL_CONTRACTIONS.filter((c) =>
      normalized.includes(c)
    ).length;

    const hasTopicStructure = sentences.length >= 3 && wordCount >= minWords;

    const feedbackAr: string[] = [];
    const feedbackEn: string[] = [];

    if (wordCount < minWords) {
      feedbackAr.push(`عدد الكلمات الحالي (${wordCount}) أقل من الحد المقترح (${minWords} كلمة).`);
      feedbackEn.push(`Current word count (${wordCount}) is below the suggested minimum (${minWords} words).`);
    } else {
      feedbackAr.push(`استوفى النص الطول الأكاديمي المطلوب (${wordCount} كلمة).`);
      feedbackEn.push(`Text meets the recommended academic length (${wordCount} words).`);
    }

    if (academicConnectorsCount >= 2) {
      feedbackAr.push(`استخدام جيد للروابط الأكاديمية (${academicConnectorsCount} روابط).`);
      feedbackEn.push(`Good use of academic transition markers (${academicConnectorsCount} found).`);
    } else {
      feedbackAr.push('أضف روابط منطقية مثل However, Furthermore, Consequently لتعزيز التماسك.');
      feedbackEn.push('Add logical transitions such as However, Furthermore, or Consequently.');
    }

    if (hedgingCount >= 1) {
      feedbackAr.push('يتضمن النص لغة تحفظية علمية مناسبة (Hedging).');
      feedbackEn.push('Includes appropriate academic hedging language.');
    } else {
      feedbackAr.push('استخدم أفعال التحفظ العلمي (مثل suggests, indicates, may) بدلاً من التعميم المطلق.');
      feedbackEn.push('Consider academic hedging (e.g., suggests, indicates, may) instead of absolute claims.');
    }

    if (informalContractionsCount > 0) {
      feedbackAr.push(`تم رصد ${informalContractionsCount} اختصاراً أو تعبيراً غير رسمي (مثل don't أو stuff)؛ يُفضل استبدالها بالصيغة الرسمية الكاملة.`);
      feedbackEn.push(`Detected ${informalContractionsCount} informal contraction(s) or colloquial term(s); replace with formal full forms.`);
    }

    let score = 40;
    if (wordCount >= minWords) score += 25;
    else score += Math.round((wordCount / Math.max(1, minWords)) * 20);
    score += Math.min(15, academicConnectorsCount * 5);
    score += Math.min(10, hedgingCount * 5);
    score += informalContractionsCount === 0 ? 10 : Math.max(0, 10 - informalContractionsCount * 4);

    return {
      hasTopicStructure,
      academicConnectorsCount,
      informalContractionsCount,
      hedgingCount,
      estimatedScore: Math.min(100, score),
      feedbackAr,
      feedbackEn,
    };
  },

  async saveDraft(params: {
    unitId: string;
    title: string;
    content: string;
    minWords: number;
    selfChecklist: Record<string, boolean>;
  }): Promise<WritingDraft> {
    const words = params.content.trim() ? params.content.trim().split(/\s+/).length : 0;
    const automatedChecks = this.evaluateText(params.content, params.minWords);

    const draft: WritingDraft = {
      id: `draft-${params.unitId}`,
      unitId: params.unitId,
      title: params.title,
      content: params.content,
      wordCount: words,
      selfChecklist: params.selfChecklist,
      automatedChecks,
      updatedAt: new Date().toISOString(),
    };

    await storageAdapter.put('writingDrafts', draft);
    return draft;
  },
};
