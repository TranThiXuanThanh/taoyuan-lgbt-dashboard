import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';
import type { DistrictRecord } from '../types';
import { COLORS } from '../data/taoyuanData';
import { useData } from '../context/DataContext';
import { useLanguage } from '../i18n/LanguageContext';

interface ChartsSectionProps {
  data: DistrictRecord[];
  ageTotals: Record<string, number>;
  incomeTotals: Record<string, number>;
  coupleTotals: Record<string, number>;
  marketingTotals: Record<string, number>;
  year: number;
}

export function ChartsSection({
  data, ageTotals, incomeTotals, coupleTotals, marketingTotals, year,
}: ChartsSectionProps) {
  const { lang, t } = useLanguage();
  const { data: dashboardData } = useData();
  const yearlyTrends = dashboardData?.yearlyTrends ?? [];

  const trendData = yearlyTrends.filter((y) => y.year <= year);

  const districtChartData = data
    .map((d) => ({ name: d.name[lang], marriages: d.marriages }))
    .sort((a, b) => b.marriages - a.marriages);

  const ageChartData = [
    { name: t('age1829'), value: ageTotals['18-29'] },
    { name: t('age3044'), value: ageTotals['30-44'] },
    { name: t('age4559'), value: ageTotals['45-59'] },
    { name: t('age60plus'), value: ageTotals['60+'] },
  ];

  const incomeChartData = [
    { name: t('incomeLow'), value: incomeTotals.low },
    { name: t('incomeMedium'), value: incomeTotals.medium },
    { name: t('incomeHigh'), value: incomeTotals.high },
    { name: t('incomeVeryHigh'), value: incomeTotals.veryHigh },
  ];

  const coupleChartData = [
    { name: t('coupleMM'), value: coupleTotals.mm },
    { name: t('coupleFF'), value: coupleTotals.ff },
    { name: t('coupleOther'), value: coupleTotals.other },
  ];

  const mktCount = data.length || 1;
  const marketingRadar = [
    { subject: t('mktTravel'), value: Math.round(marketingTotals.travel / mktCount), fullMark: 100 },
    { subject: t('mktInsurance'), value: Math.round(marketingTotals.insurance / mktCount), fullMark: 100 },
    { subject: t('mktFurniture'), value: Math.round(marketingTotals.furniture / mktCount), fullMark: 100 },
    { subject: t('mktWedding'), value: Math.round(marketingTotals.wedding / mktCount), fullMark: 100 },
    { subject: t('mktSocial'), value: Math.round(marketingTotals.socialAds / mktCount), fullMark: 100 },
  ];

  const tooltipStyle = {
    backgroundColor: '#1e1e2e',
    border: '1px solid #333',
    borderRadius: '8px',
    color: '#e2e8f0',
  };

  if (data.length === 0) {
    return (
      <section className="charts-section">
        <div className="no-data card">{t('noData')}</div>
      </section>
    );
  }

  return (
    <section className="charts-section">
      <div className="section-header">
        <h2>{t('chartsTitle')}</h2>
      </div>

      <div className="charts-grid">
        <div className="chart-card card">
          <h3>{t('trendChart')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="year" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="total" stroke={COLORS.primary} strokeWidth={3} dot={{ r: 4 }} name={t('marriages')} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>{t('districtChart')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={districtChartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis type="category" dataKey="name" stroke="#94a3b8" width={90} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="marriages" fill={COLORS.secondary} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>{t('ageChart')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={ageChartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              >
                {ageChartData.map((_, i) => (
                  <Cell key={i} fill={COLORS.chart[i % COLORS.chart.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>{t('incomeChart')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={incomeChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" fill={COLORS.accent} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>{t('coupleChart')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={coupleChartData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              >
                {coupleChartData.map((_, i) => (
                  <Cell key={i} fill={COLORS.chart[i + 2]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>{t('marketingChart')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={marketingRadar}>
              <PolarGrid stroke="#444" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Radar
                name={t('marketingChart')}
                dataKey="value"
                stroke={COLORS.success}
                fill={COLORS.success}
                fillOpacity={0.4}
              />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
