import {
  FRAGRANCE_FAMILIES,
  QUIZ_QUESTIONS,
} from '../config/fragranceConfig';
import {
  FamilyScoreBreakdown,
  FamilyWeights,
  FragranceFamilyId,
  PerfumeItem,
  QuizResult,
  RankedPerfume,
} from '../types/fragrance';

const FAMILY_IDS: FragranceFamilyId[] = ['woody', 'fresh', 'floral', 'oriental'];

export function formatIqd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toLocaleString('en-US')} د.ع`;
}

export function calculateQuizResult(
  answers: Record<string, string>,
  catalog: PerfumeItem[]
): QuizResult {
  const totals: FamilyWeights = {
    woody: 0,
    fresh: 0,
    floral: 0,
    oriental: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) continue;
    const option = question.options.find((opt) => opt.id === selectedOptionId);
    if (!option) continue;

    totals.woody += option.weights.woody;
    totals.fresh += option.weights.fresh;
    totals.floral += option.weights.floral;
    totals.oriental += option.weights.oriental;
  }

  const grandTotal =
    totals.woody + totals.fresh + totals.floral + totals.oriental;

  // Compute realistic luxury match percentages
  const sortedIds = [...FAMILY_IDS].sort((a, b) => totals[b] - totals[a]);
  const topFamilyId = sortedIds[0];
  const topRaw = totals[topFamilyId];

  // Scale top match between 78% and 96% based on conviction, and others proportionally
  const maxPossiblePerFamily = QUIZ_QUESTIONS.reduce((sum, q) => {
    const maxOpt = Math.max(...q.options.map((o) => o.weights[topFamilyId]));
    return sum + maxOpt;
  }, 0);

  const convictionRatio =
    maxPossiblePerFamily > 0 ? topRaw / maxPossiblePerFamily : 0.75;
  const topMatchPercentage = Math.min(
    97,
    Math.max(76, Math.round(74 + convictionRatio * 23))
  );

  const breakdown: FamilyScoreBreakdown[] = sortedIds.map((id, idx) => {
    const raw = totals[id];
    let percentage: number;
    if (idx === 0) {
      percentage = topMatchPercentage;
    } else if (topRaw > 0) {
      percentage = Math.max(
        18,
        Math.min(topMatchPercentage - 6, Math.round((raw / topRaw) * topMatchPercentage))
      );
    } else {
      percentage = Math.round(100 / 4);
    }

    return {
      family: FRAGRANCE_FAMILIES[id],
      rawScore: raw,
      percentage,
    };
  });

  // Rank active catalog items by affinity to user's total profile
  const activePerfumes = catalog.filter((item) => item.active);
  const pool = activePerfumes.length > 0 ? activePerfumes : catalog;

  const ranked: RankedPerfume[] = pool
    .map((perfume) => {
      const primaryScore = totals[perfume.primaryFamily] * 1.4;
      const secondaryScore = perfume.secondaryFamily
        ? totals[perfume.secondaryFamily] * 0.65
        : 0;
      const primaryBonus = perfume.primaryFamily === topFamilyId ? 8 : 0;
      const affinityScore = primaryScore + secondaryScore + primaryBonus;

      const denominator = Math.max(1, grandTotal * 0.9);
      const rawPct = Math.round(62 + (affinityScore / denominator) * 35);
      const matchPercentage = Math.min(98, Math.max(68, rawPct));

      return {
        perfume,
        affinityScore,
        matchPercentage,
      };
    })
    .sort((a, b) => {
      if (b.affinityScore !== a.affinityScore) {
        return b.affinityScore - a.affinityScore;
      }
      return (b.perfume.trending ? 1 : 0) - (a.perfume.trending ? 1 : 0);
    });

  return {
    topFamily: FRAGRANCE_FAMILIES[topFamilyId],
    topMatchPercentage,
    breakdown,
    recommendations: ranked.slice(0, 3),
  };
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const cleanDigits = whatsappNumber.replace(/[^\d]/g, '') || '9647747952101';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
