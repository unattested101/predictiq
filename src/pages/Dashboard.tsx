import { Link } from 'react-router-dom';
import { AlertTriangle, Cpu, Activity, ClipboardList, TrendingUp, TrendingDown, ArrowRight, Clock } from 'lucide-react';
import { ASSETS, SITES, type SiteName } from '../data/assets';
import { ALERTS } from '../data/alerts';
import { WORK_ORDERS } from '../data/workOrders';
import { FLEET_HEALTH_TREND } from '../data/analytics';
import SeverityBadge from '../components/shared/SeverityBadge';
import StatusBadge from '../components/shared/StatusBadge';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const activeAlerts = ALERTS.filter(a => a.status === 'Active');
const criticalAlerts = ALERTS.filter(a => a.severity === 'P1' && a.status === 'Active');
const openWOs = WORK_ORDERS.filter(w => w.status === 'Open' || w.status === 'In Progress');
const avgHealth = Math.round(ASSETS.reduce((s, a) => s + a.healthScore, 0) / ASSETS.length);
const criticalAssets = ASSETS.filter(a => a.status === 'Critical');

function siteStats(site: SiteName) {
  const siteAssets = ASSETS.filter(a => a.site === site);
  const siteAlerts = ALERTS.filter(a => a.site === site && a.status === 'Active');
  const avgH = Math.round(siteAssets.reduce((s, a) => s + a.healthScore, 0) / siteAssets.length);
  const worstStatus = siteAssets.some(a => a.status === 'Critical') ? 'Critical'
    : siteAssets.some(a => a.status === 'Warning') ? 'Warning' : 'Healthy';
  return { assets: siteAssets.length, alerts: siteAlerts.length, avgHealth: avgH, status: worstStatus as 'Healthy' | 'Warning' | 'Critical' };
}

const SITE_COLORS: Record<SiteName, string> = {
  'GSP#4 Khanom':         '#0ea5e9',
  'GSP#6 Rayong':         '#8b5cf6',
  'Pipeline Chonburi':    '#f59e0b',
  'PTT Refinery Sriracha': '#14b8a6',
};

const KPI_CARDS = [
  {
    label: 'Total Assets',
    value: ASSETS.length,
    icon: Cpu,
    color: '#38bdf8',
    bg: '#0c1e30',
    sub: `${criticalAssets.length} critical`,
    trend: null,
  },
  {
    label: 'Active Alerts',
    value: activeAlerts.length,
    icon: AlertTriangle,
    color: '#f87171',
    bg: '#1f0808',
    sub: `${criticalAlerts.length} P1 critical`,
    trend: 'down',
  },
  {
    label: 'Avg Fleet Health',
    value: `${avgHealth}`,
    icon: Activity,
    color: '#f59e0b',
    bg: '#1a0f03',
    sub: 'out of 100',
    trend: 'up',
  },
  {
    label: 'Open Work Orders',
    value: openWOs.length,
    icon: ClipboardList,
    color: '#a78bfa',
    bg: '#130f1e',
    sub: `${openWOs.filter(w => w.priority === 'Critical').length} critical priority`,
    trend: null,
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-lg text-xs" style={{ background: '#0f172a', border: '1px solid #334155' }}>
        <p style={{ color: '#64748b' }}>{label}</p>
        <p className="font-bold text-white">{payload[0].value} / 100</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">

      {/* Critical banner */}
      {criticalAlerts.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 rounded-xl"
          style={{ background: '#450a0a', border: '1px solid #7f1d1d' }}>
          <div className="flex items-center gap-3">
            <AlertTriangle size={16} className="text-red-400 animate-pulse" />
            <span className="text-sm font-semibold text-red-300">
              {criticalAlerts.length} P1 Critical Alert{criticalAlerts.length > 1 ? 's' : ''} Require Immediate Attention
            </span>
            <span className="text-xs text-red-400">{criticalAlerts.map(a => a.assetName).join(' · ')}</span>
          </div>
          <Link to="/alerts" className="flex items-center gap-1 text-xs font-semibold text-red-300 hover:text-white transition-colors">
            View Alerts <ArrowRight size={13} />
          </Link>
        </div>
      )}

      {/* KPI strip */}
      <div className="grid grid-cols-4 gap-4">
        {KPI_CARDS.map(({ label, value, icon: Icon, color, bg, sub, trend }) => (
          <div key={label} className="rounded-xl p-4" style={{ background: bg, border: '1px solid #1e293b' }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium" style={{ color: '#94a3b8' }}>{label}</p>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${color}22` }}>
                <Icon size={16} style={{ color }} />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">{value}</p>
            <div className="flex items-center gap-1.5">
              {trend === 'up' && <TrendingUp size={11} style={{ color: '#f59e0b' }} />}
              {trend === 'down' && <TrendingDown size={11} style={{ color: '#f87171' }} />}
              <p className="text-xs" style={{ color: '#64748b' }}>{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Middle row: Site cards + fleet health chart */}
      <div className="grid grid-cols-3 gap-4">
        {/* Site cards — 2/3 */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {SITES.map(site => {
            const stats = siteStats(site);
            const color = SITE_COLORS[site];
            return (
              <div key={site} className="rounded-xl p-4 hover:border-slate-600 transition-colors"
                style={{ background: '#0d1526', border: '1px solid #243347' }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="w-2 h-2 rounded-full mb-1.5" style={{ background: color }} />
                    <p className="text-sm font-semibold text-white leading-tight">{site}</p>
                  </div>
                  <StatusBadge status={stats.status} pulse />
                </div>
                <div className="flex gap-4 mt-3">
                  <div>
                    <p className="text-2xl font-bold" style={{ color }}>{stats.avgHealth}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>Health</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.assets}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>Assets</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold" style={{ color: stats.alerts > 0 ? '#f87171' : '#34d399' }}>{stats.alerts}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>Alerts</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fleet health trend */}
        <div className="rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <p className="text-sm font-semibold text-white mb-1">Fleet Health Trend</p>
          <p className="text-xs mb-4" style={{ color: '#64748b' }}>7-day average score</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={FLEET_HEALTH_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} domain={[50, 80]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="health" stroke="#14b8a6" strokeWidth={2} dot={{ r: 3, fill: '#14b8a6', strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom: Recent alerts + critical assets */}
      <div className="grid grid-cols-2 gap-4">
        {/* Top alerts */}
        <div className="rounded-xl" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid #243347' }}>
            <p className="text-sm font-semibold text-white">Active Alerts</p>
            <Link to="/alerts" className="flex items-center gap-1 text-xs font-medium hover:text-white transition-colors"
              style={{ color: '#38bdf8' }}>
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: '#243347' }}>
            {activeAlerts.slice(0, 4).map(alert => (
              <Link key={alert.id} to={`/assets/${alert.assetId}`}
                className="flex items-start gap-3 px-4 py-3 hover:bg-slate-800 transition-colors">
                <SeverityBadge severity={alert.severity} showLabel={false} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate">{alert.message}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{alert.assetName} · {alert.site}</p>
                </div>
                <div className="flex items-center gap-1 text-xs shrink-0" style={{ color: '#64748b' }}>
                  <Clock size={10} />
                  <span>{alert.predictedFailureIn}h</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Critical assets */}
        <div className="rounded-xl" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid #243347' }}>
            <p className="text-sm font-semibold text-white">Assets Needing Attention</p>
            <Link to="/assets" className="flex items-center gap-1 text-xs font-medium hover:text-white transition-colors"
              style={{ color: '#38bdf8' }}>
              All assets <ArrowRight size={12} />
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: '#243347' }}>
            {ASSETS.filter(a => a.status !== 'Healthy')
              .sort((a, b) => a.healthScore - b.healthScore)
              .slice(0, 4)
              .map(asset => (
                <Link key={asset.id} to={`/assets/${asset.id}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 transition-colors">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: '#1e293b' }}>
                    <Cpu size={14} style={{ color: asset.status === 'Critical' ? '#ef4444' : '#f59e0b' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{asset.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{asset.site}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold" style={{ color: asset.status === 'Critical' ? '#ef4444' : '#f59e0b' }}>
                      {asset.healthScore}
                    </p>
                    <p className="text-xs" style={{ color: '#64748b' }}>RUL {asset.rul}d</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
