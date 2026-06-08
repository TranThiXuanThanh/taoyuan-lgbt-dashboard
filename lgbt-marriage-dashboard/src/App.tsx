import { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { DataProvider, useData } from './context/DataContext';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { KpiCards } from './components/KpiCards';
import { MapView } from './components/MapView';
import { ChartsSection } from './components/ChartsSection';
import { MarketingInsights } from './components/MarketingInsights';
import { useFilteredData, aggregateStats } from './hooks/useFilteredData';
import { useLanguage } from './i18n/LanguageContext';
import type { FilterState } from './types';
import './App.css';

function getDefaultFilters(dataYear: number): FilterState {
  return {
    districts: [],
    ageGroup: 'all',
    incomeLevel: 'all',
    coupleType: 'all',
    year: dataYear,
    minMarriages: 0,
  };
}

function Dashboard() {
  const { data, loading, error } = useData();
  const [filters, setFilters] = useState<FilterState>(() => getDefaultFilters(2025));
  const filteredData = useFilteredData(filters);
  const stats = aggregateStats(filteredData);
  const { t } = useLanguage();

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="spinner" />
          <p>Loading data...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="app">
        <div className="loading-screen error">
          <p>Failed to load data: {error}</p>
        </div>
      </div>
    );
  }

  const defaultFilters = getDefaultFilters(data.meta.dataYear);

  return (
    <div className="app">
      <Header />

      <main className="main-layout">
        <Filters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(defaultFilters)}
        />

        <div className="content-area">
          <KpiCards
            totalMarriages={stats.totalMarriages}
            avgGrowth={stats.avgGrowth}
            dominantAge={stats.dominantAge}
            activeDistricts={stats.activeDistricts}
          />

          <MapView data={filteredData} />

          <ChartsSection
            data={filteredData}
            ageTotals={stats.ageTotals}
            incomeTotals={stats.incomeTotals}
            coupleTotals={stats.coupleTotals}
            marketingTotals={stats.marketingTotals}
            year={filters.year}
          />

          <MarketingInsights
            data={filteredData}
            totalMarriages={stats.totalMarriages}
            ageTotals={stats.ageTotals}
            incomeTotals={stats.incomeTotals}
            marketingTotals={stats.marketingTotals}
          />
        </div>
      </main>

      <footer className="footer">
        <p>{t('footer')} · {data.meta.dataYear} · {data.meta.totalMarriages.toLocaleString()} records</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <Dashboard />
      </DataProvider>
    </LanguageProvider>
  );
}

export default App;
