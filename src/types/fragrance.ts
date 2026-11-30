export type FragranceFamilyId = 'woody' | 'fresh' | 'floral' | 'oriental';

export interface FamilyWeights {
  woody: number;
  fresh: number;
  floral: number;
  oriental: number;
}

export interface FragranceFamily {
  id: FragranceFamilyId;
  name: string;
  englishName: string;
  tagline: string;
  description: string;
  signatureNotes: string[];
  sillageLevel: string;
  bestTime: string;
  accentHex: string;
}

export interface QuizOption {
  id: string;
  label: string;
  description: string;
  weights: FamilyWeights;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  question: string;
  helperText: string;
  options: QuizOption[];
}

export interface PerfumeItem {
  id: string;
  name: string;
  brand: string;
  primaryFamily: FragranceFamilyId;
  secondaryFamily?: FragranceFamilyId;
  notesSummary: string;
  concentration: string;
  sizeMl: number;
  priceIqd: number;
  originalPriceIqd?: number;
  offerLabel?: string;
  imageUrl: string;
  storeUrl: string;
  whatsappEnabled: boolean;
  active: boolean;
  trending?: boolean;
}

export interface AppConfigState {
  metaPixelId: string;
  whatsappNumber: string;
  storeUrl: string;
  catalog: PerfumeItem[];
}

export interface RankedPerfume {
  perfume: PerfumeItem;
  affinityScore: number;
  matchPercentage: number;
}

export interface FamilyScoreBreakdown {
  family: FragranceFamily;
  rawScore: number;
  percentage: number;
}

export interface QuizResult {
  topFamily: FragranceFamily;
  topMatchPercentage: number;
  breakdown: FamilyScoreBreakdown[];
  recommendations: RankedPerfume[];
}
