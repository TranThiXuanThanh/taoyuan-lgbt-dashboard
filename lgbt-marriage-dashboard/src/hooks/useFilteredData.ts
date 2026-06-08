import { useMemo } from 'react';
import type { DistrictRecord, FilterState } from '../types';
import { useData } from '../context/DataContext';

export function useFilteredData(filters: FilterState) {
  const { data: dashboardData } = useData();
  const districtData = dashboardData?.districtData ?? [];

  return useMemo(() => {
    let data = districtData.filter((d) => d.marriages >= filters.minMarriages);

    if (filters.districts.length > 0) {
      data = data.filter((d) => filters.districts.includes(d.id));
    }

    return data.map((d) => scaleDistrict(d, filters));
  }, [filters, districtData]);
}

function scaleDistrict(d: DistrictRecord, filters: FilterState): DistrictRecord {
  let marriages = d.marriages;
  const ageGroups = { ...d.ageGroups };
  const incomeLevels = { ...d.incomeLevels };
  const coupleTypes = { ...d.coupleTypes };

  if (filters.ageGroup !== 'all') {
    const total = Object.values(ageGroups).reduce((a, b) => a + b, 0);
    const ratio = total > 0 ? ageGroups[filters.ageGroup] / total : 1;
    marriages = Math.round(marriages * ratio);
    for (const key of Object.keys(ageGroups) as (keyof typeof ageGroups)[]) {
      ageGroups[key] = key === filters.ageGroup ? ageGroups[key] : 0;
    }
  }

  if (filters.incomeLevel !== 'all') {
    const total = Object.values(incomeLevels).reduce((a, b) => a + b, 0);
    const ratio = total > 0 ? incomeLevels[filters.incomeLevel] / total : 1;
    marriages = Math.round(marriages * ratio);
    for (const key of Object.keys(incomeLevels) as (keyof typeof incomeLevels)[]) {
      incomeLevels[key] = key === filters.incomeLevel ? incomeLevels[key] : 0;
    }
  }

  if (filters.coupleType !== 'all') {
    const total = Object.values(coupleTypes).reduce((a, b) => a + b, 0);
    const ratio = total > 0 ? coupleTypes[filters.coupleType] / total : 1;
    marriages = Math.round(marriages * ratio);
    for (const key of Object.keys(coupleTypes) as (keyof typeof coupleTypes)[]) {
      coupleTypes[key] = key === filters.coupleType ? coupleTypes[key] : 0;
    }
  }

  return { ...d, marriages, ageGroups, incomeLevels, coupleTypes };
}

export function aggregateStats(data: DistrictRecord[]) {
  const totalMarriages = data.reduce((s, d) => s + d.marriages, 0);
  const avgGrowth = data.length
    ? data.reduce((s, d) => s + d.growthRate, 0) / data.length
    : 0;

  const ageTotals = { '18-29': 0, '30-44': 0, '45-59': 0, '60+': 0 };
  const incomeTotals = { low: 0, medium: 0, high: 0, veryHigh: 0 };
  const coupleTotals = { mm: 0, ff: 0, other: 0 };
  const marketingTotals = { travel: 0, insurance: 0, furniture: 0, wedding: 0, socialAds: 0 };

  for (const d of data) {
    for (const [k, v] of Object.entries(d.ageGroups)) {
      ageTotals[k as keyof typeof ageTotals] += v;
    }
    for (const [k, v] of Object.entries(d.incomeLevels)) {
      incomeTotals[k as keyof typeof incomeTotals] += v;
    }
    for (const [k, v] of Object.entries(d.coupleTypes)) {
      coupleTotals[k as keyof typeof coupleTotals] += v;
    }
    for (const [k, v] of Object.entries(d.marketingInterest)) {
      marketingTotals[k as keyof typeof marketingTotals] += v;
    }
  }

  const dominantAge = Object.entries(ageTotals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '30-44';

  return {
    totalMarriages,
    avgGrowth,
    activeDistricts: data.length,
    dominantAge,
    ageTotals,
    incomeTotals,
    coupleTotals,
    marketingTotals,
  };
}
