import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, CheckCheck, Filter } from 'lucide-react';
import { ALERTS, type Alert, type AlertStatus } from '../data/alerts';
import SeverityBadge from '../components/shared/SeverityBadge';

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>(ALERTS);
  const [filter, setFilter] = useState<'All' | 'Active' | 'Acknowledged' | 'Resolved'>('All');
  const [severity, setSeverity] = useState<'All' | 'P1' | 'P2' | 'P3'>('All');

  const filtered = alerts.filter(a => {
    const matchStatus   = filter === 'All' || a.status === filter;
    const matchSeverity = severity === 'All' || a.severity === severity;
    return matchStatus && matchSeverity;
  }).sort((a, b) => {
    const order = { P1: 0, P2: 1, P3: 2 };
    return order[a.severity] - order[b.severity];
  });

  function acknowledge(id: string) {
    setAlerts(prev => prev.map(a => a.id === id && a.status === 'Active' ? { ...a, status: 'Acknowledged' as AlertStatus } : a));
  }

  function resolve(id: string) {
    setAlerts(prev => prev.map(a => a.id === id && a.status !== 'Resolved' ? { ...a, status: 'Resolved' as AlertStatus } : a));
  }

  const counts = {
    active: alerts.filter(a => a.status === 'Active').length,
    p1: alerts.filter(a => a.severity === 'P1' && a.status === 'Active').length,
    ack: alerts.filter(a => a.status === 'Acknowledged').length,
    resolved: alerts.filter(a => a.status === 'Resolved').length,
  };

  const TABS = [
    { key: 'All',          label: 'All',         count: alerts.length },
    { key: 'Active',       label: 'Active',       count: counts.active  },
    { key: 'Acknowledged', label: 'Acknowledged', count: counts.ack     },
    { key: 'Resolved',     label: 'Resolved',     count: counts.resolved },
  ] as const;

  return (
    <div className="p-6 space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Active Alerts',      value: counts.active,   color: '#ef4444', bg: '#1f0808' },
          { label: 'P1 Critical',        value: counts.p1,       color: '#f87171', bg: '#1f0808' },
          { label: 'Acknowledged',       value: counts.ack,      color: '#fbbf24', bg: '#1a0f03' },
          { label: 'Resolved (session)', value: counts.resolved, color: '#34d399', bg: '#022c22' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className="rounded-xl p-4" style={{ background: bg, border: '1px solid #243347' }}>
            <p className="text-3xl font-bold" style={{ color }}>{value}</p>
            <p className="text-xs mt-1" style={{ color: '#64748b' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1" style={{ background: '#1e293b', padding: '4px', borderRadius: '10px' }}>
          {TABS.map(tab => (
            <button key={tab.key}
              onClick={() => setFilter(tab.key)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={filter === tab.key
                ? { background: '#0f172a', color: '#e2e8f0' }
                : { color: '#64748b' }}>
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-xs"
                  style={{ background: filter === tab.key ? '#334155' : '#2d3748', color: '#94a3b8' }}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Filter size={13} style={{ color: '#64748b' }} />
          <span className="text-xs" style={{ color: '#64748b' }}>Severity:</span>
          {(['All', 'P1', 'P2', 'P3'] as const).map(s => (
            <button key={s} onClick={() => setSeverity(s)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
              style={severity === s ? { background: '#334155', color: '#e2e8f0' } : { color: '#64748b', background: 'transparent' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div className="space-y-3">
        {filtered.map(alert => {
          const statusOpacity = alert.status === 'Resolved' ? 0.5 : 1;
          const borderColors = { Active: '#7f1d1d', Acknowledged: '#78350f', Resolved: '#1e293b' };
          return (
            <div key={alert.id}
              className="rounded-xl p-4"
              style={{
                background: '#0d1526',
                border: `1px solid ${borderColors[alert.status]}`,
                opacity: statusOpacity,
              }}>
              <div className="flex items-start gap-4">
                <SeverityBadge severity={alert.severity} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">{alert.message}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>
                        {alert.assetName} · {alert.site}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {alert.status === 'Active' && (
                        <>
                          <button onClick={() => acknowledge(alert.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                            style={{ background: '#1e293b', color: '#94a3b8' }}>
                            <CheckCheck size={12} /> Acknowledge
                          </button>
                          <button onClick={() => resolve(alert.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                            style={{ background: '#022c22', color: '#34d399' }}>
                            Resolve
                          </button>
                        </>
                      )}
                      {alert.status === 'Acknowledged' && (
                        <button onClick={() => resolve(alert.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                          style={{ background: '#022c22', color: '#34d399' }}>
                          Resolve
                        </button>
                      )}
                      {alert.status === 'Resolved' && (
                        <span className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                          style={{ background: '#022c22', color: '#34d399' }}>
                          ✓ Resolved
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs mt-2" style={{ color: '#94a3b8' }}>{alert.detail}</p>

                  <div className="flex items-center gap-4 mt-3 flex-wrap">
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: '#64748b' }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" />
                      Current: <span className="font-mono font-semibold text-red-300">{alert.currentValue}</span>
                    </div>
                    <div className="text-xs" style={{ color: '#64748b' }}>
                      Threshold: <span className="font-mono">{alert.threshold}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs" style={{ color: '#64748b' }}>
                      <Clock size={10} />
                      Detected: {new Date(alert.detectedAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {alert.status === 'Active' && (
                      <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#fca5a5' }}>
                        ⏱ Predicted failure in {alert.predictedFailureIn}h
                      </div>
                    )}
                    <Link to={`/assets/${alert.assetId}`}
                      className="flex items-center gap-1 text-xs font-medium hover:text-white transition-colors ml-auto"
                      style={{ color: '#38bdf8' }}>
                      View Asset <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="py-16 text-center rounded-xl" style={{ background: '#0d1526', border: '1px solid #243347' }}>
            <p className="text-sm text-white">No alerts match your filters</p>
            <p className="text-xs mt-1" style={{ color: '#475569' }}>Try changing the status or severity filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
