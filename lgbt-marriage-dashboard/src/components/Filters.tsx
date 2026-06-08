import { useLanguage } from '../i18n/LanguageContext';
import { useData } from '../context/DataContext';
import type { FilterState, AgeGroup, IncomeLevel, CoupleType } from '../types';

interface FiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export function Filters({ filters, onChange, onReset }: FiltersProps) {
  const { lang, t } = useLanguage();
  const { data } = useData();
  const districtData = data?.districtData ?? [];

  const update = (partial: Partial<FilterState>) => onChange({ ...filters, ...partial });

  const toggleDistrict = (id: string) => {
    const districts = filters.districts.includes(id)
      ? filters.districts.filter((d) => d !== id)
      : [...filters.districts, id];
    update({ districts });
  };

  return (
    <aside className="filters-panel">
      <div className="filters-header">
        <h2>{t('filters')}</h2>
        <button type="button" className="reset-btn" onClick={onReset}>
          {t('resetFilters')}
        </button>
      </div>

      <div className="filter-group">
        <label>{t('district')}</label>
        <div className="chip-group">
          {districtData.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`chip ${filters.districts.includes(d.id) ? 'active' : ''}`}
              onClick={() => toggleDistrict(d.id)}
            >
              {d.name[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="age-filter">{t('ageGroup')}</label>
        <select
          id="age-filter"
          value={filters.ageGroup}
          onChange={(e) => update({ ageGroup: e.target.value as AgeGroup | 'all' })}
        >
          <option value="all">{t('allAges')}</option>
          <option value="18-29">{t('age1829')}</option>
          <option value="30-44">{t('age3044')}</option>
          <option value="45-59">{t('age4559')}</option>
          <option value="60+">{t('age60plus')}</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="income-filter">{t('incomeLevel')}</label>
        <select
          id="income-filter"
          value={filters.incomeLevel}
          onChange={(e) => update({ incomeLevel: e.target.value as IncomeLevel | 'all' })}
        >
          <option value="all">{t('allIncome')}</option>
          <option value="low">{t('incomeLow')}</option>
          <option value="medium">{t('incomeMedium')}</option>
          <option value="high">{t('incomeHigh')}</option>
          <option value="veryHigh">{t('incomeVeryHigh')}</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="couple-filter">{t('coupleType')}</label>
        <select
          id="couple-filter"
          value={filters.coupleType}
          onChange={(e) => update({ coupleType: e.target.value as CoupleType | 'all' })}
        >
          <option value="all">{t('allCouples')}</option>
          <option value="mm">{t('coupleMM')}</option>
          <option value="ff">{t('coupleFF')}</option>
          <option value="other">{t('coupleOther')}</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="year-filter">{t('year')}</label>
        <select
          id="year-filter"
          value={filters.year}
          onChange={(e) => update({ year: Number(e.target.value) })}
        >
          {(data?.yearlyTrends ?? []).map((t) => (
            <option key={t.year} value={t.year}>{t.year}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="min-marriages">{t('minMarriages')}: {filters.minMarriages}</label>
        <input
          id="min-marriages"
          type="range"
          min={0}
          max={150}
          step={5}
          value={filters.minMarriages}
          onChange={(e) => update({ minMarriages: Number(e.target.value) })}
        />
      </div>
    </aside>
  );
}
