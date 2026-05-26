import { useLocation } from 'react-router-dom';
import { Bell, RefreshCw } from 'lucide-react';
import { ALERTS } from '../../data/alerts';

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/':             { title: 'Dashboard',     subtitle: 'Fleet overview across all PTT sites' },
  '/map':          { title: 'Site Map',       subtitle: 'Multi-site geographic health status' },
  '/assets':       { title: 'Asset Explorer', subtitle: 'All 12 monitored assets' },
  '/analytics':    { title: 'Analytics',      subtitle: 'KPIs, cost trends & failure reports' },
  '/alerts':       { title: 'Alerts',         subtitle: 'Active incidents & predictive warnings' },
  '/work-orders':  { title: 'Work Orders',    subtitle: 'Maintenance ticket management' },
  '/ai':           { title: 'AI Assistant',   subtitle: 'PredictIQ intelligent maintenance advisor' },
  '/settings':     { title: 'Settings',       subtitle: 'Thresholds, notifications & team' },
};

export default function TopBar() {
  const { pathname } = useLocation();
  const base = '/' + pathname.split('/')[1];
  const meta = ROUTE_TITLES[base] ?? { title: 'Asset Detail', subtitle: 'Live sensor data & health analysis' };
  const p1Count = ALERTS.filter(a => a.severity === 'P1' && a.status === 'Active').length;

  return (
    <header className="flex items-center justify-between px-6 py-3"
      style={{ background: '#0f172a', borderBottom: '1px solid #1e293b', height: '60px' }}>
      <div>
        <h1 className="text-white font-semibold text-base">{meta.title}</h1>
        <p className="text-xs" style={{ color: '#64748b' }}>{meta.subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Last sync */}
        <div className="flex items-center gap-1.5 text-xs" style={{ color: '#64748b' }}>
          <RefreshCw size={11} />
          <span>Live · Updated just now</span>
        </div>

        {/* P1 warning pill */}
        {p1Count > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold animate-pulse"
            style={{ background: '#450a0a', color: '#fca5a5', border: '1px solid #7f1d1d' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
            {p1Count} Critical Alert{p1Count > 1 ? 's' : ''}
          </div>
        )}

        {/* Bell */}
        <button className="relative p-2 rounded-lg transition-colors hover:bg-slate-800">
          <Bell size={16} style={{ color: '#94a3b8' }} />
          {p1Count > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          )}
        </button>

        {/* PTT logo chip */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: '#1e293b' }}>
          <div className="w-5 h-5 rounded flex items-center justify-center text-white font-bold text-xs"
            style={{ background: '#003087' }}>
            P
          </div>
          <span className="text-xs text-slate-300 font-medium">PTT PLC</span>
        </div>
      </div>
    </header>
  );
}
