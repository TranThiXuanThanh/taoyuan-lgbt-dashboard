import { useMemo } from 'react';
import type { DistrictRecord } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';
import { getProposalMeta, getRelevantMarketingProposals } from '../utils/marketingMatch';

const insightIcons = ['📊', '🎯', '💎'];

interface MarketingInsightsProps {
  data: DistrictRecord[];
  totalMarriages: number;
  ageTotals: Record<string, number>;
  incomeTotals: Record<string, number>;
  marketingTotals: Record<'travel' | 'insurance' | 'furniture' | 'wedding' | 'socialAds', number>;
}

export function MarketingInsights({
  data, totalMarriages, ageTotals, incomeTotals, marketingTotals,
}: MarketingInsightsProps) {
  const { t } = useLanguage();

  const insights = [
    { title: t('insight1Title'), text: t('insight1Text') },
    { title: t('insight2Title'), text: t('insight2Text') },
    { title: t('insight3Title'), text: t('insight3Text') },
  ];

  const matchedProposals = useMemo(
    () => getRelevantMarketingProposals(
      { totalMarriages, ageTotals, incomeTotals, marketingTotals, districtCount: data.length },
      data,
    ),
    [data, totalMarriages, ageTotals, incomeTotals, marketingTotals],
  );

  return (
    <section className="marketing-section">
      <div className="section-header">
        <h2>{t('marketingInsights')}</h2>
        <p>{t('marketingSubtitle')}</p>
      </div>

      <div className="insights-grid">
        {insights.map((insight, i) => (
          <div key={insight.title} className="insight-card card">
            <span className="insight-icon">{insightIcons[i]}</span>
            <h3>{insight.title}</h3>
            <p>{insight.text}</p>
          </div>
        ))}
      </div>

      <div className="proposals-section card">
        <h3>{t('marketingProposals')}</h3>

        {matchedProposals.length === 0 ? (
          <p className="no-marketing-match">{t('noMarketingMatch')}</p>
        ) : (
          <ul className={`proposals-list proposals-count-${matchedProposals.length}`}>
            {matchedProposals.map((match) => {
              const meta = getProposalMeta(match.key);
              return (
                <li key={match.key} className="proposal-match-card">
                  <span className="proposal-icon">{meta.icon}</span>
                  <div className="proposal-content">
                    <span className="proposal-label">
                      {t(meta.proposalKey as TranslationKey)}
                    </span>
                    <span className="proposal-fit">
                      {t('marketingFit')}: {Math.round(match.fitScore)}%
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <p className="marketing-conclusion">{t('marketingConclusion')}</p>
      </div>
    </section>
  );
}
