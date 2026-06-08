import { useLanguage } from '../i18n/LanguageContext';

const insightIcons = ['📊', '🎯', '💎'];
const proposalIcons = ['✈️', '🛡️', '🏠', '💒', '📱'];

export function MarketingInsights() {
  const { t } = useLanguage();

  const insights = [
    { title: t('insight1Title'), text: t('insight1Text') },
    { title: t('insight2Title'), text: t('insight2Text') },
    { title: t('insight3Title'), text: t('insight3Text') },
  ];

  const proposals = [
    t('proposal1'),
    t('proposal2'),
    t('proposal3'),
    t('proposal4'),
    t('proposal5'),
  ];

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
        <ul className="proposals-list">
          {proposals.map((proposal, i) => (
            <li key={proposal}>
              <span className="proposal-icon">{proposalIcons[i]}</span>
              <span>{proposal}</span>
            </li>
          ))}
        </ul>
        <p className="marketing-conclusion">{t('marketingConclusion')}</p>
      </div>
    </section>
  );
}
