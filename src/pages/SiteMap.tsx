import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, MapPin } from 'lucide-react';
import { ASSETS, SITES, SITE_COORDS, type SiteName } from '../data/assets';
import { ALERTS } from '../data/alerts';
import StatusBadge from '../components/shared/StatusBadge';

function siteInfo(site: SiteName) {
  const assets = ASSETS.filter(a => a.site === site);
  const alerts = ALERTS.filter(a => a.site === site && a.status === 'Active');
  const avgH = Math.round(assets.reduce((s, a) => s + a.healthScore, 0) / assets.length);
  const status = assets.some(a => a.status === 'Critical') ? 'Critical'
    : assets.some(a => a.status === 'Warning') ? 'Warning' : 'Healthy';
  const criticalAssets = assets.filter(a => a.status === 'Critical');
  return { assets, alerts, avgHealth: avgH, status: status as 'Healthy' | 'Warning' | 'Critical', criticalAssets };
}

const PIN_COLORS: Record<string, string> = {
  Healthy:  '#14b8a6',
  Warning:  '#f59e0b',
  Critical: '#ef4444',
};

// Thailand SVG path (simplified outline)
const THAILAND_PATH = `
M 340 60 L 355 55 L 370 60 L 385 70 L 400 65 L 415 75
L 430 80 L 440 95 L 445 115 L 440 135 L 450 155 L 455 175
L 460 195 L 455 215 L 450 235 L 445 255 L 440 270 L 430 285
L 425 305 L 420 320 L 415 335 L 410 350 L 415 365 L 420 375
L 415 390 L 410 405 L 415 420 L 420 435 L 418 450 L 410 465
L 400 480 L 390 495 L 380 510 L 370 525 L 355 540 L 345 555
L 335 570 L 325 585 L 315 595 L 305 605 L 295 615 L 285 620
L 290 605 L 295 590 L 300 575 L 295 560 L 300 545 L 310 535
L 315 520 L 310 505 L 315 490 L 320 475 L 325 460 L 320 445
L 315 430 L 310 415 L 305 400 L 295 390 L 285 380 L 280 365
L 285 350 L 290 335 L 295 320 L 300 305 L 295 290 L 290 275
L 295 260 L 300 245 L 305 230 L 310 215 L 315 200 L 310 185
L 305 170 L 300 155 L 295 140 L 290 125 L 285 110 L 290 95
L 300 80 L 315 70 L 330 62 Z
`;

export default function SiteMap() {
  const [selected, setSelected] = useState<SiteName | null>(null);
  const info = selected ? siteInfo(selected) : null;

  return (
    <div className="p-6 flex gap-5" style={{ height: 'calc(100vh - 60px)' }}>
      {/* Map area */}
      <div className="flex-1 rounded-2xl overflow-hidden relative"
        style={{ background: '#0a1220', border: '1px solid #243347' }}>
        <div className="absolute top-4 left-4 z-10">
          <p className="text-sm font-semibold text-white">Thailand — PTT Operational Sites</p>
          <p className="text-xs" style={{ color: '#64748b' }}>Click a site pin to view details</p>
        </div>

        {/* Legend */}
        <div className="absolute top-4 right-4 z-10 rounded-xl px-3 py-2.5 space-y-1.5"
          style={{ background: '#0d1526', border: '1px solid #243347' }}>
          {['Healthy', 'Warning', 'Critical'].map(s => (
            <div key={s} className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 rounded-full" style={{ background: PIN_COLORS[s] }} />
              <span style={{ color: '#94a3b8' }}>{s}</span>
            </div>
          ))}
        </div>

        <svg viewBox="0 0 760 680" className="w-full h-full">
          {/* Ocean background */}
          <rect width="760" height="680" fill="#06101d" />

          {/* Grid lines */}
          {[100, 200, 300, 400, 500, 600].map(y => (
            <line key={`h${y}`} x1="0" y1={y} x2="760" y2={y} stroke="#0d1f33" strokeWidth="1" />
          ))}
          {[100, 200, 300, 400, 500, 600, 700].map(x => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="680" stroke="#0d1f33" strokeWidth="1" />
          ))}

          {/* Thailand land */}
          <path d={THAILAND_PATH} fill="#0f2235" stroke="#1e3a5f" strokeWidth="1.5" />

          {/* Gulf of Thailand label */}
          <text x="490" y="380" fill="#0d2a4a" fontSize="13" fontStyle="italic" textAnchor="middle">
            Gulf of Thailand
          </text>
          <text x="200" y="340" fill="#0d2a4a" fontSize="12" fontStyle="italic" textAnchor="middle">
            Andaman Sea
          </text>

          {/* Pipeline lines between sites */}
          {[
            [SITE_COORDS['GSP#4 Khanom'], SITE_COORDS['Pipeline Chonburi']],
            [SITE_COORDS['Pipeline Chonburi'], SITE_COORDS['GSP#6 Rayong']],
            [SITE_COORDS['Pipeline Chonburi'], SITE_COORDS['PTT Refinery Sriracha']],
          ].map(([a, b], i) => (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke="#1e3a5f" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.6" />
          ))}

          {/* Site pins */}
          {SITES.map(site => {
            const coords = SITE_COORDS[site];
            const { status } = siteInfo(site);
            const color = PIN_COLORS[status];
            const isSelected = selected === site;
            return (
              <g key={site} style={{ cursor: 'pointer' }} onClick={() => setSelected(site === selected ? null : site)}>
                {/* Pulse ring for critical */}
                {status === 'Critical' && (
                  <circle cx={coords.x} cy={coords.y} r="18" fill="none" stroke={color} strokeWidth="1.5"
                    opacity="0.4" className="animate-ping" style={{ transformOrigin: `${coords.x}px ${coords.y}px` }} />
                )}
                {/* Outer ring */}
                <circle cx={coords.x} cy={coords.y} r={isSelected ? 16 : 13}
                  fill={`${color}22`} stroke={color} strokeWidth={isSelected ? 2.5 : 1.5} />
                {/* Inner dot */}
                <circle cx={coords.x} cy={coords.y} r="5" fill={color} />
                {/* Label */}
                <text x={coords.x + 18} y={coords.y - 8} fill="#e2e8f0" fontSize="11" fontWeight="600">
                  {site.split(' ')[0]} {site.split(' ')[1]}
                </text>
                <text x={coords.x + 18} y={coords.y + 5} fill="#64748b" fontSize="9">
                  {site.split(' ').slice(2).join(' ')}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Side panel */}
      <div className="w-80 shrink-0">
        {selected && info ? (
          <div className="rounded-2xl h-full overflow-y-auto" style={{ background: '#0d1526', border: '1px solid #243347' }}>
            {/* Header */}
            <div className="flex items-start justify-between p-5" style={{ borderBottom: '1px solid #1e293b' }}>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={14} style={{ color: PIN_COLORS[info.status] }} />
                  <p className="text-sm font-bold text-white">{selected}</p>
                </div>
                <StatusBadge status={info.status} pulse />
              </div>
              <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-slate-700">
                <X size={14} style={{ color: '#94a3b8' }} />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 p-4" style={{ borderBottom: '1px solid #1e293b' }}>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: PIN_COLORS[info.status] }}>{info.avgHealth}</p>
                <p className="text-xs" style={{ color: '#64748b' }}>Health</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{info.assets.length}</p>
                <p className="text-xs" style={{ color: '#64748b' }}>Assets</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: info.alerts.length > 0 ? '#f87171' : '#34d399' }}>
                  {info.alerts.length}
                </p>
                <p className="text-xs" style={{ color: '#64748b' }}>Alerts</p>
              </div>
            </div>

            {/* Asset list */}
            <div className="p-4 space-y-2">
              <p className="text-xs font-semibold mb-3" style={{ color: '#64748b' }}>ASSETS AT THIS SITE</p>
              {info.assets.map(asset => (
                <Link key={asset.id} to={`/assets/${asset.id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800 transition-colors"
                  style={{ background: '#0a1220', border: '1px solid #243347' }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{asset.name}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>{asset.type}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-2">
                    <span className="text-xs font-bold font-mono"
                      style={{ color: asset.healthScore >= 75 ? '#14b8a6' : asset.healthScore >= 50 ? '#f59e0b' : '#ef4444' }}>
                      {asset.healthScore}
                    </span>
                    <ArrowRight size={11} style={{ color: '#475569' }} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl h-full flex flex-col items-center justify-center gap-3 text-center p-8"
            style={{ background: '#0d1526', border: '1px solid #243347' }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: '#1e293b' }}>
              <MapPin size={20} style={{ color: '#475569' }} />
            </div>
            <p className="text-sm font-medium text-white">Select a Site</p>
            <p className="text-xs" style={{ color: '#64748b' }}>
              Click any site pin on the map to view site details, asset health, and active alerts
            </p>

            {/* Quick site list */}
            <div className="w-full mt-4 space-y-2">
              {SITES.map(site => {
                const { status, assets, alerts } = siteInfo(site);
                return (
                  <button key={site} onClick={() => setSelected(site)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-slate-800 transition-colors"
                    style={{ background: '#0a1220', border: '1px solid #243347' }}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full" style={{ background: PIN_COLORS[status] }} />
                      <span className="text-xs font-medium text-white">{site}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: '#64748b' }}>
                      <span>{assets.length} assets</span>
                      {alerts.length > 0 && (
                        <span className="font-bold" style={{ color: '#f87171' }}>{alerts.length} alert{alerts.length > 1 ? 's' : ''}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
