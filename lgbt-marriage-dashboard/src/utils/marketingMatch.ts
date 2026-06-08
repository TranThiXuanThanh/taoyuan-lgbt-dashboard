import type { DistrictRecord } from '../types';

export type MarketingKey = 'travel' | 'insurance' | 'furniture' | 'wedding' | 'socialAds';

export interface MarketingProposalMatch {
  key: MarketingKey;
  fitScore: number;
  interestScore: number;
}

const PROPOSAL_META: Record<MarketingKey, { icon: string; proposalKey: `proposal${1 | 2 | 3 | 4 | 5}` }> = {
  travel: { icon: '✈️', proposalKey: 'proposal1' },
  insurance: { icon: '🛡️', proposalKey: 'proposal2' },
  furniture: { icon: '🏠', proposalKey: 'proposal3' },
  wedding: { icon: '💒', proposalKey: 'proposal4' },
  socialAds: { icon: '📱', proposalKey: 'proposal5' },
};

export function getProposalMeta(key: MarketingKey) {
  return PROPOSAL_META[key];
}

interface MatchInput {
  totalMarriages: number;
  ageTotals: Record<string, number>;
  incomeTotals: Record<string, number>;
  marketingTotals: Record<MarketingKey, number>;
  districtCount: number;
}

function ratio(part: number, total: number) {
  return total > 0 ? part / total : 0;
}

export function getRelevantMarketingProposals(
  stats: MatchInput,
  data: DistrictRecord[],
): MarketingProposalMatch[] {
  if (data.length === 0 || stats.totalMarriages === 0) return [];

  const total = stats.totalMarriages;
  const age1829 = ratio(stats.ageTotals['18-29'], total);
  const age3044 = ratio(stats.ageTotals['30-44'], total);
  const age4559 = ratio(stats.ageTotals['45-59'], total);
  const age60 = ratio(stats.ageTotals['60+'], total);
  const highIncome = ratio(stats.incomeTotals.high + stats.incomeTotals.veryHigh, total);
  const mediumIncome = ratio(stats.incomeTotals.medium, total);
  const avgGrowth = data.reduce((s, d) => s + d.growthRate, 0) / data.length;

  const avgInterest = (key: MarketingKey) =>
    stats.marketingTotals[key] / data.length;

  const candidates: MarketingProposalMatch[] = [
    {
      key: 'travel',
      fitScore: avgInterest('travel') * 0.35 + age3044 * 38 + age1829 * 22 + avgGrowth * 0.15,
      interestScore: avgInterest('travel'),
    },
    {
      key: 'insurance',
      fitScore: avgInterest('insurance') * 0.35 + age4559 * 28 + age60 * 22 + highIncome * 28,
      interestScore: avgInterest('insurance'),
    },
    {
      key: 'furniture',
      fitScore: avgInterest('furniture') * 0.35 + age3044 * 30 + highIncome * 22 + mediumIncome * 18,
      interestScore: avgInterest('furniture'),
    },
    {
      key: 'wedding',
      fitScore: avgInterest('wedding') * 0.35 + age3044 * 28 + age1829 * 32,
      interestScore: avgInterest('wedding'),
    },
    {
      key: 'socialAds',
      fitScore: avgInterest('socialAds') * 0.35 + age3044 * 22 + age1829 * 30 + avgGrowth * 0.2,
      interestScore: avgInterest('socialAds'),
    },
  ];

  const maxFit = Math.max(...candidates.map((c) => c.fitScore), 1);
  const threshold = maxFit * 0.72;

  const matched = candidates
    .filter((c) => c.fitScore >= threshold)
    .sort((a, b) => b.fitScore - a.fitScore);

  if (matched.length > 0) return matched;

  return [candidates.sort((a, b) => b.fitScore - a.fitScore)[0]];
}
