import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface KpiCardsProps {
  totalMarriages: number;
  avgGrowth: number;
  dominantAge: string;
  activeDistricts: number;
}

const ageKeyMap: Record<string, 'age1829' | 'age3044' | 'age4559' | 'age60plus'> = {
  '18-29': 'age1829',
  '30-44': 'age3044',
  '45-59': 'age4559',
  '60+': 'age60plus',
};

export function KpiCards({ totalMarriages, avgGrowth, dominantAge, activeDistricts }: KpiCardsProps) {
  const { t } = useLanguage();
  const ageLabel = ageKeyMap[dominantAge] ? t(ageKeyMap[dominantAge]) : dominantAge;

  const cards = [
    { label: t('kpiTotal'), value: totalMarriages.toLocaleString(), icon: '💍', color: '#6366f1' },
    { label: t('kpiGrowth'), value: `+${avgGrowth.toFixed(1)}%`, icon: '📈', color: '#10b981' },
    { label: t('kpiAvgAge'), value: ageLabel, icon: '👥', color: '#ec4899' },
    { label: t('kpiDistricts'), value: activeDistricts.toString(), icon: '📍', color: '#8b5cf6' },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((card) => (
        <div key={card.label} className="kpi-card" style={{ '--accent': card.color } as CSSProperties}>
          <span className="kpi-icon">{card.icon}</span>
          <div>
            <p className="kpi-label">{card.label}</p>
            <p className="kpi-value">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
