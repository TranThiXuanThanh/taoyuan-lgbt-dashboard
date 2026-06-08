import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from 'react-leaflet';
import type { DistrictRecord } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  data: DistrictRecord[];
}

function growthColor(rate: number): string {
  const t = Math.min(Math.max((rate - 8) / 12, 0), 1);
  const r = Math.round(99 + t * (236 - 99));
  const g = Math.round(102 + t * (72 - 102));
  const b = Math.round(241 + t * (153 - 241));
  return `rgb(${r},${g},${b})`;
}

export function MapView({ data }: MapViewProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="map-section card">
      <div className="section-header">
        <h2>{t('mapTitle')}</h2>
        <p>{t('mapSubtitle')}</p>
      </div>

      <div className="map-legend">
        <span>{t('legendLow')}</span>
        <div className="legend-gradient" />
        <span>{t('legendHigh')}</span>
      </div>

      <div className="map-container">
        <MapContainer
          center={[24.95, 121.25]}
          zoom={11}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%', borderRadius: '12px' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {data.map((d) => (
            <CircleMarker
              key={d.id}
              center={[d.lat, d.lng]}
              radius={Math.max(8, Math.sqrt(d.marriages) * 1.2)}
              pathOptions={{
                fillColor: growthColor(d.growthRate),
                fillOpacity: 0.75,
                color: '#fff',
                weight: 2,
              }}
            >
              <Tooltip direction="top" offset={[0, -10]} opacity={0.95}>
                <strong>{d.name[lang]}</strong>
                <br />
                {t('marriages')}: {d.marriages}
              </Tooltip>
              <Popup>
                <div className="popup-content">
                  <h3>{d.name[lang]}</h3>
                  <p><strong>{t('marriages')}:</strong> {d.marriages}</p>
                  <p><strong>{t('growthRate')}:</strong> +{d.growthRate}%</p>
                  <p><strong>{t('avgIncome')}:</strong> {d.avgIncome.toLocaleString()}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </section>
  );
}
