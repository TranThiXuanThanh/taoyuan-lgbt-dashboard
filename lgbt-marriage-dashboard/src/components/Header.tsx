import { useLanguage } from '../i18n/LanguageContext';
import { languageLabels } from '../i18n/translations';
import type { Language } from '../types';

const languages: Language[] = ['en', 'vi', 'zh-TW', 'zh-CN'];

export function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <div>
            <h1>{t('appTitle')}</h1>
            <p className="subtitle">{t('appSubtitle')}</p>
          </div>
        </div>

        <div className="lang-selector">
          <span className="lang-label">{t('language')}</span>
          <div className="lang-buttons">
            {languages.map((l) => (
              <button
                key={l}
                type="button"
                className={`lang-btn ${lang === l ? 'active' : ''}`}
                onClick={() => setLang(l)}
              >
                {languageLabels[l]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
