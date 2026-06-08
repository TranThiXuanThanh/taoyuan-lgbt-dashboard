export type Language = 'en' | 'vi' | 'zh-TW' | 'zh-CN';

export type AgeGroup = '18-29' | '30-44' | '45-59' | '60+';
export type IncomeLevel = 'low' | 'medium' | 'high' | 'veryHigh';
export type CoupleType = 'mm' | 'ff' | 'other';

export interface DistrictRecord {
  id: string;
  name: { en: string; vi: string; 'zh-TW': string; 'zh-CN': string };
  lat: number;
  lng: number;
  marriages: number;
  growthRate: number;
  avgIncome: number;
  ageGroups: Record<AgeGroup, number>;
  incomeLevels: Record<IncomeLevel, number>;
  coupleTypes: Record<CoupleType, number>;
  marketingInterest: {
    travel: number;
    insurance: number;
    furniture: number;
    wedding: number;
    socialAds: number;
  };
}

export interface YearlyTrend {
  year: number;
  total: number;
  taoyuan: number;
  zhongli: number;
  pingzhen: number;
  bade: number;
}

export interface FilterState {
  districts: string[];
  ageGroup: AgeGroup | 'all';
  incomeLevel: IncomeLevel | 'all';
  coupleType: CoupleType | 'all';
  year: number;
  minMarriages: number;
}
