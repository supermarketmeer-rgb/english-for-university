export interface AcademicSourceEvaluationInput {
  hasAuthorCredentials: boolean;
  isPeerReviewed: boolean;
  publishedWithinFiveYears: boolean;
  citesPrimaryData: boolean;
  freeOfCommercialBias: boolean;
}

export interface AcademicSourceEvaluationResult {
  scoreOutOfFive: number;
  verdictAr: string;
  verdictEn: string;
  guidanceAr: string;
}

export const AcademicResourcesService = {
  evaluateSourceCredibility(
    input: AcademicSourceEvaluationInput
  ): AcademicSourceEvaluationResult {
    const score = [
      input.hasAuthorCredentials,
      input.isPeerReviewed,
      input.publishedWithinFiveYears,
      input.citesPrimaryData,
      input.freeOfCommercialBias,
    ].filter(Boolean).length;

    if (score >= 4) {
      return {
        scoreOutOfFive: score,
        verdictAr: 'مصدر أكاديمي موثوق وعالي الجودة',
        verdictEn: 'High-credibility academic source',
        guidanceAr: 'مناسب للاستشهاد المباشر في الأوراق البحثية ومشروع التخرج مع توثيق APA.',
      };
    }
    if (score >= 2) {
      return {
        scoreOutOfFive: score,
        verdictAr: 'مصدر متوسط الموثوقية — يحتاج تحققاً إضافياً',
        verdictEn: 'Moderate reliability — verify with peer-reviewed studies',
        guidanceAr: 'يمكن استخدامه كمصدر ثانوي مبدئي فقط، ويُفضل دعمه بدراسات محكمة.',
      };
    }
    return {
      scoreOutOfFive: score,
      verdictAr: 'مصدر ضعيف الموثوقية للأبحاث الجامعية',
      verdictEn: 'Low academic reliability',
      guidanceAr: 'تجنب الاعتماد عليه كمرجع علمي في الواجبات أو مشروع التخرج.',
    };
  },

  buildApaCitation(params: {
    authorLast: string;
    authorInitials: string;
    year: string;
    title: string;
    journalOrPublisher: string;
    doiOrUrl?: string;
  }): string {
    const cleanAuthor = params.authorLast.trim() || 'Author';
    const cleanInit = params.authorInitials.trim() || 'A.';
    const cleanYear = params.year.trim() || '2025';
    const cleanTitle = params.title.trim() || 'Academic study title';
    const cleanSource = params.journalOrPublisher.trim() || 'Journal of Academic Studies';
    const suffix = params.doiOrUrl?.trim() ? ` ${params.doiOrUrl.trim()}` : '';
    return `${cleanAuthor}, ${cleanInit} (${cleanYear}). ${cleanTitle}. ${cleanSource}.${suffix}`;
  },
};
