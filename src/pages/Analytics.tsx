import { TrendingUp, TrendingDown } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line,
} from 'recharts';
import {
  MONTHLY_COST_DATA, FAILURE_DISTRIBUTION, SITE_MTBF_MTTR,
  TOP_FAILING_ASSETS, KPI_DATA, FLEET_HEALTH_TREND,
} from '../data/analytics';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-lg text-xs space-y-1" style={{ background: '#0f172a', border: '1px solid #334155' }}>
      <p style={{ color: '#64748b' }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value?.toLocaleString()}</p>
      ))}
    </div>
  );
};

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const w = 60, h = 20;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / (max || 1)) * h;
    return `${x},${y}`;
  });
  const hasSpike = data[data.length - 1] === 1;
  return (
    <svg width={w} height={h}>
      <polyline points={pts.join(' ')} fill="none" stroke={hasSpike ? '#ef4444' : '#f59e0b'} strokeWidth="1.5" />
    </svg>
  );
}

function formatBaht(val: number) {
  return `฿${(val / 1_000_000).toFixed(1)}M`;
}

export default function Analytics() {
  const kpis = [
    { label: 'Overall Equipment Effectiveness', value: `${KPI_DATA.oee}%`, change: KPI_DATA.oeeChange, good: true },
    { label: 'Avg MTBF',    value: `${KPI_DATA.avgMtbf} days`, change: KPI_DATA.avgMtbfChange, good: true },
    { label: 'Avg MTTR',    value: `${KPI_DATA.avgMttr} hrs`,  change: KPI_DATA.avgMttrChange, good: false },
    { label: 'Maintenance Cost Saved vs Baseline', value: `${KPI_DATA.costSaved}%`, change: KPI_DATA.costSavedChange, good: true },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* KPI strip */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map(({ label, value, change, good }) => {
          const positive = change > 0;
          const isImprovement = good ? positive : !positive;
          const color = isImprovement ? '#34d399' : '#f87171';
          const Icon = positive ? TrendingUp : TrendingDown;
          return (
            <div key={label} className="rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
              <p className="text-xs mb-2" style={{ color: '#64748b' }}>{label}</p>
              <p className="text-2xl font-bold text-white mb-2">{value}</p>
              <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color }}>
                <Icon size={12} />
                {change > 0 ? '+' : ''}{change} vs last quarter
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Cost trend + Failure distribution */}
      <div className="grid grid-cols-3 gap-4">
        {/* Cost trend bar chart */}
        <div className="col-span-2 rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <p className="text-sm font-semibold text-white mb-1">Maintenance Cost Trend</p>
          <p className="text-xs mb-4" style={{ color: '#64748b' }}>Planned vs Emergency (THB)</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_COST_DATA} margin={{ top: 4, right: 4, bottom: 0, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tickFormatter={formatBaht} tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              <Bar dataKey="planned"   name="Planned"   fill="#14b8a6" radius={[3,3,0,0]} />
              <Bar dataKey="emergency" name="Emergency" fill="#ef4444" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Failure distribution pie */}
        <div className="rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <p className="text-sm font-semibold text-white mb-1">Failure Distribution</p>
          <p className="text-xs mb-3" style={{ color: '#64748b' }}>By asset type (%)</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={FAILURE_DISTRIBUTION} dataKey="value" cx="50%" cy="50%" outerRadius={68} innerRadius={40} paddingAngle={3}>
                {FAILURE_DISTRIBUTION.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={({ active, payload }) => active && payload?.length ? (
                <div className="px-2 py-1.5 rounded text-xs" style={{ background: '#0f172a', border: '1px solid #334155' }}>
                  <p style={{ color: payload[0].payload.fill }}>{payload[0].name}: {payload[0].value}%</p>
                </div>
              ) : null} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-1">
            {FAILURE_DISTRIBUTION.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: item.fill }} />
                  <span style={{ color: '#94a3b8' }}>{item.name}</span>
                </div>
                <span className="font-bold text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: MTBF/MTTR per site + Fleet health trend */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <p className="text-sm font-semibold text-white mb-1">MTBF & MTTR by Site</p>
          <p className="text-xs mb-4" style={{ color: '#64748b' }}>Mean Time Between Failures (days) · Mean Time To Repair (hrs)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={SITE_MTBF_MTTR} layout="vertical" margin={{ top: 4, right: 30, bottom: 0, left: 120 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis dataKey="site" type="category" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} width={118} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              <Bar dataKey="mtbf" name="MTBF (days)" fill="#14b8a6" radius={[0,3,3,0]} />
              <Bar dataKey="mttr" name="MTTR (hrs)"  fill="#f59e0b" radius={[0,3,3,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <p className="text-sm font-semibold text-white mb-1">Fleet Health Trend</p>
          <p className="text-xs mb-4" style={{ color: '#64748b' }}>7-day rolling average</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={FLEET_HEALTH_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} domain={[50, 80]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="health" stroke="#14b8a6" strokeWidth={2} dot={{ r: 3, fill: '#14b8a6', strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 4: Top failing assets */}
      <div className="rounded-xl" style={{ background: '#0d1526', border: '1px solid #243347' }}>
        <div className="px-5 py-3" style={{ borderBottom: '1px solid #1e293b' }}>
          <p className="text-sm font-semibold text-white">Top Assets by Failure Frequency</p>
          <p className="text-xs" style={{ color: '#64748b' }}>Last 90 days — failure incidents counted</p>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b' }}>
              {['Rank', 'Asset', 'Site', 'Failures', 'Trend (90d)'].map(h => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold" style={{ color: '#64748b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TOP_FAILING_ASSETS.map((asset, i) => (
              <tr key={asset.name} style={{ borderBottom: '1px solid #1e293b' }}
                className="hover:bg-slate-800 transition-colors">
                <td className="px-5 py-3">
                  <span className="text-sm font-bold" style={{ color: i === 0 ? '#ef4444' : i === 1 ? '#f59e0b' : '#94a3b8' }}>
                    #{i + 1}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm font-medium text-white">{asset.name}</td>
                <td className="px-5 py-3 text-xs" style={{ color: '#64748b' }}>{asset.site}</td>
                <td className="px-5 py-3">
                  <span className="text-sm font-bold" style={{ color: asset.failures >= 4 ? '#ef4444' : '#f59e0b' }}>
                    {asset.failures}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <Sparkline data={asset.trend} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
