import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { DistrictRecord, YearlyTrend } from '../types';

export interface DataMeta {
  source: string;
  updatedAt: string;
  totalMarriages: number;
  dataYear: number;
}

interface DashboardData {
  meta: DataMeta;
  districtData: DistrictRecord[];
  yearlyTrends: YearlyTrend[];
}

interface DataContextValue {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: DashboardData) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <DataContext.Provider value={{ data, loading, error }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
