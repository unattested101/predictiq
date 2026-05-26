import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowRight, Cpu } from 'lucide-react';
import { ASSETS, SITES, type AssetStatus, type AssetType } from '../data/assets';
import { ALERTS } from '../data/alerts';
import StatusBadge from '../components/shared/StatusBadge';

const TYPES: AssetType[] = ['Compressor', 'Pump', 'Heat Exchanger', 'Pipeline Segment', 'Gas Separator'];

function healthBar(score: number) {
  const color = score >= 75 ? '#14b8a6' : score >= 50 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full" style={{ background: '#1e293b' }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="text-xs font-mono font-bold w-6 text-right" style={{ color }}>{score}</span>
    </div>
  );
}

export default function Assets() {
  const [search, setSearch] = useState('');
  const [site, setSite] = useState('All');
  const [type, setType] = useState('All');
  const [status, setStatus] = useState('All');

  const filtered = ASSETS.filter(a => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.name.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q) || a.site.toLowerCase().includes(q);
    const matchSite   = site === 'All'   || a.site === site;
    const matchType   = type === 'All'   || a.type === type;
    const matchStatus = status === 'All' || a.status === status;
    return matchSearch && matchSite && matchType && matchStatus;
  }).sort((a, b) => a.healthScore - b.healthScore);

  const activeAlertsMap = Object.fromEntries(
    ASSETS.map(a => [a.id, ALERTS.filter(al => al.assetId === a.id && al.status === 'Active').length])
  );

  const SelectFilter = ({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) => (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="appearance-none pl-3 pr-8 py-2 rounded-lg text-xs font-medium outline-none cursor-pointer"
        style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>
        <option value="All">{label}: All</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <Filter size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#64748b' }} />
    </div>
  );

  return (
    <div className="p-6 space-y-5">
      {/* Header + stats */}
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          {(['Critical', 'Warning', 'Healthy'] as AssetStatus[]).map(s => {
            const count = ASSETS.filter(a => a.status === s).length;
            const colors = { Critical: '#ef4444', Warning: '#f59e0b', Healthy: '#34d399' };
            return (
              <div key={s} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: colors[s] }} />
                <span className="text-sm font-semibold text-white">{count}</span>
                <span className="text-sm" style={{ color: '#64748b' }}>{s}</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs" style={{ color: '#64748b' }}>{filtered.length} of {ASSETS.length} assets shown</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-52">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} />
          <input
            type="text"
            placeholder="Search by name, tag or site…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-lg text-xs outline-none"
            style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
          />
        </div>
        <SelectFilter value={site}   onChange={setSite}   options={SITES}   label="Site" />
        <SelectFilter value={type}   onChange={setType}   options={TYPES}   label="Type" />
        <SelectFilter value={status} onChange={setStatus} options={['Critical', 'Warning', 'Healthy']} label="Status" />
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #243347' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#0a1220', borderBottom: '1px solid #243347' }}>
              {['Asset', 'Site', 'Type', 'Health Score', 'Status', 'RUL', 'Alerts', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: '#64748b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((asset, i) => (
              <tr key={asset.id}
                style={{ background: i % 2 === 0 ? '#0d1526' : '#111c2e', borderBottom: '1px solid #243347' }}
                className="hover:bg-slate-800 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: '#1e293b' }}>
                      <Cpu size={13} style={{ color: asset.status === 'Critical' ? '#ef4444' : asset.status === 'Warning' ? '#f59e0b' : '#34d399' }} />
                    </div>
                    <div>
                      <p className="font-medium text-white text-xs">{asset.name}</p>
                      <p className="text-xs" style={{ color: '#64748b' }}>{asset.tag}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: '#94a3b8' }}>{asset.site}</td>
                <td className="px-4 py-3 text-xs" style={{ color: '#94a3b8' }}>{asset.type}</td>
                <td className="px-4 py-3 w-36">{healthBar(asset.healthScore)}</td>
                <td className="px-4 py-3"><StatusBadge status={asset.status} pulse /></td>
                <td className="px-4 py-3">
                  <span className="text-xs font-mono font-bold" style={{ color: asset.rul <= 7 ? '#ef4444' : asset.rul <= 21 ? '#f59e0b' : '#94a3b8' }}>
                    {asset.rul}d
                  </span>
                </td>
                <td className="px-4 py-3">
                  {activeAlertsMap[asset.id] > 0 ? (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: '#450a0a', color: '#fca5a5' }}>
                      {activeAlertsMap[asset.id]}
                    </span>
                  ) : (
                    <span className="text-xs" style={{ color: '#334155' }}>—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Link to={`/assets/${asset.id}`}
                    className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors hover:text-white"
                    style={{ background: '#1e293b', color: '#94a3b8' }}>
                    View <ArrowRight size={11} />
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-xs" style={{ color: '#475569' }}>
                  No assets match your filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
