import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Factory, Wrench, Clock, X, Plus, ChevronRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { SENSOR_DATA, THRESHOLDS } from '../data/sensorData';
import { ALERTS } from '../data/alerts';
import { WORK_ORDERS, TEAM_MEMBERS, type WOPriority } from '../data/workOrders';
import HealthGauge from '../components/shared/HealthGauge';
import StatusBadge from '../components/shared/StatusBadge';
import SeverityBadge from '../components/shared/SeverityBadge';
import SensorChart from '../components/shared/SensorChart';

const SENSOR_CONFIGS = [
  { channel: 'vibration' as const, label: 'Vibration',    unit: 'mm/s', color: '#ef4444', threshKey: 'vibration',   yUnit: 'warning'  },
  { channel: 'temperature' as const, label: 'Temperature', unit: '°C',   color: '#f59e0b', threshKey: 'temperature', yUnit: 'warning'  },
  { channel: 'pressure' as const,  label: 'Pressure',     unit: 'bar',  color: '#38bdf8', threshKey: 'pressure',    yUnit: 'min'      },
  { channel: 'flowRate' as const,  label: 'Flow Rate',    unit: 'MMSCFD', color: '#a78bfa', threshKey: 'flowRate', yUnit: 'min'      },
];

interface NewWO {
  title: string;
  description: string;
  assignedTo: string;
  priority: WOPriority;
}

export default function AssetDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const asset = ASSETS.find(a => a.id === id);
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<NewWO>({ title: '', description: '', assignedTo: TEAM_MEMBERS[0].name, priority: 'Medium' });

  if (!asset) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-64 gap-4">
        <p className="text-white">Asset not found</p>
        <Link to="/assets" className="text-sm text-sky-400 hover:underline">Back to Assets</Link>
      </div>
    );
  }

  const sensorData = SENSOR_DATA[asset.id];
  const thresholds = THRESHOLDS[asset.type];
  const assetAlerts = ALERTS.filter(a => a.assetId === asset.id);
  const assetWOs = WORK_ORDERS.filter(w => w.assetId === asset.id);
  const latestReading = sensorData[sensorData.length - 1];

  function handleSubmit() {
    if (!form.title.trim()) return;
    setSubmitted(true);
    setTimeout(() => { setShowModal(false); setSubmitted(false); setForm({ title: '', description: '', assignedTo: TEAM_MEMBERS[0].name, priority: 'Medium' }); }, 1500);
  }

  return (
    <div className="p-6 space-y-5">
      {/* Back + header */}
      <div>
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs mb-4 hover:text-white transition-colors"
          style={{ color: '#64748b' }}>
          <ArrowLeft size={13} /> Back
        </button>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-xl font-bold text-white">{asset.name}</h2>
              <StatusBadge status={asset.status} pulse />
              <span className="text-xs px-2 py-0.5 rounded font-mono" style={{ background: '#1e293b', color: '#94a3b8' }}>{asset.tag}</span>
            </div>
            <p className="text-sm" style={{ color: '#64748b' }}>{asset.site} · {asset.type}</p>
            <p className="text-xs mt-1 max-w-xl" style={{ color: '#475569' }}>{asset.description}</p>
          </div>
          <button onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            style={{ background: '#1e3a5f', color: '#38bdf8', border: '1px solid #1e4a8f' }}>
            <Plus size={15} /> Create Work Order
          </button>
        </div>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-5 gap-4">
        {/* Health gauge */}
        <div className="col-span-1 rounded-xl p-4 flex flex-col items-center justify-center"
          style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <HealthGauge score={asset.healthScore} size="md" />
        </div>

        {/* Metadata cards */}
        <div className="col-span-4 grid grid-cols-4 gap-3">
          {[
            { label: 'Remaining Useful Life', value: `${asset.rul} days`, icon: Clock, color: asset.rul <= 7 ? '#ef4444' : asset.rul <= 21 ? '#f59e0b' : '#34d399' },
            { label: 'Last Inspection',       value: asset.lastInspection, icon: Calendar,  color: '#94a3b8' },
            { label: 'Manufacturer',          value: asset.manufacturer,  icon: Factory,   color: '#94a3b8' },
            { label: 'Model',                 value: asset.model,         icon: Wrench,    color: '#94a3b8' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-xl p-3" style={{ background: '#0d1526', border: '1px solid #243347' }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon size={12} style={{ color: '#64748b' }} />
                <p className="text-xs" style={{ color: '#64748b' }}>{label}</p>
              </div>
              <p className="text-sm font-semibold" style={{ color }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live readings strip */}
      <div className="grid grid-cols-4 gap-3">
        {SENSOR_CONFIGS.map(({ channel, label, unit, color }) => {
          const val = latestReading[channel];
          const thresh = thresholds[channel];
          let status: 'normal' | 'warning' | 'critical' = 'normal';
          if ('critical' in thresh && val > thresh.critical) status = 'critical';
          else if ('warning' in thresh && val > thresh.warning) status = 'warning';
          else if ('min' in thresh && val < thresh.min) status = 'critical';
          const statusColor = status === 'critical' ? '#ef4444' : status === 'warning' ? '#f59e0b' : color;
          return (
            <div key={channel} className="rounded-xl p-3" style={{ background: '#0d1526', border: '1px solid #243347' }}>
              <p className="text-xs mb-1" style={{ color: '#64748b' }}>{label}</p>
              <p className="text-2xl font-mono font-bold" style={{ color: statusColor }}>{val}</p>
              <p className="text-xs" style={{ color: '#475569' }}>{unit}</p>
              {status !== 'normal' && (
                <p className="text-xs font-semibold mt-1" style={{ color: statusColor }}>
                  {status === 'critical' ? '▲ Above critical' : '⚠ Above warning'}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Sensor charts 2x2 */}
      <div className="grid grid-cols-2 gap-4">
        {SENSOR_CONFIGS.map(({ channel, label, unit, color }) => {
          const thresh = thresholds[channel];
          return (
            <SensorChart
              key={channel}
              data={sensorData}
              channel={channel}
              label={label}
              unit={unit}
              color={color}
              warningThreshold={'warning' in thresh ? thresh.warning : undefined}
              criticalThreshold={'critical' in thresh ? thresh.critical : undefined}
              minThreshold={'min' in thresh ? thresh.min : undefined}
              height={160}
            />
          );
        })}
      </div>

      {/* Bottom: alerts + work orders */}
      <div className="grid grid-cols-2 gap-4">
        {/* Alerts */}
        <div className="rounded-xl" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid #1e293b' }}>
            <p className="text-sm font-semibold text-white">Alert History</p>
            <Link to="/alerts" className="text-xs hover:text-white transition-colors flex items-center gap-1"
              style={{ color: '#38bdf8' }}>All alerts <ChevronRight size={12} /></Link>
          </div>
          {assetAlerts.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs" style={{ color: '#475569' }}>No alerts for this asset</p>
          ) : (
            <div className="divide-y" style={{ borderColor: '#1e293b' }}>
              {assetAlerts.map(alert => (
                <div key={alert.id} className="px-4 py-3 flex items-start gap-3">
                  <SeverityBadge severity={alert.severity} showLabel={false} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white">{alert.message}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{alert.detectedAt.split('T')[0]} · {alert.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Work Orders */}
        <div className="rounded-xl" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid #1e293b' }}>
            <p className="text-sm font-semibold text-white">Work Orders</p>
            <Link to="/work-orders" className="text-xs hover:text-white transition-colors flex items-center gap-1"
              style={{ color: '#38bdf8' }}>All WOs <ChevronRight size={12} /></Link>
          </div>
          {assetWOs.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs" style={{ color: '#475569' }}>No work orders for this asset</p>
          ) : (
            <div className="divide-y" style={{ borderColor: '#1e293b' }}>
              {assetWOs.map(wo => {
                const priColor = wo.priority === 'Critical' ? '#ef4444' : wo.priority === 'High' ? '#f59e0b' : '#94a3b8';
                const statusColor = wo.status === 'Closed' ? '#34d399' : wo.status === 'In Progress' ? '#38bdf8' : '#f59e0b';
                return (
                  <div key={wo.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-white flex-1">{wo.title}</p>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded shrink-0"
                        style={{ background: `${statusColor}22`, color: statusColor }}>
                        {wo.status}
                      </span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>
                      <span style={{ color: priColor }}>● {wo.priority}</span> · {wo.assignedTo}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Work Order Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="w-full max-w-lg rounded-2xl p-6 space-y-4"
            style={{ background: '#0f172a', border: '1px solid #334155' }}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Create Work Order</h3>
                <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{asset.name} · {asset.site}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-slate-700">
                <X size={15} style={{ color: '#94a3b8' }} />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ background: '#022c22' }}>
                  <span className="text-2xl">✓</span>
                </div>
                <p className="text-sm font-semibold text-white">Work Order Created</p>
                <p className="text-xs mt-1" style={{ color: '#64748b' }}>Assigned to {form.assignedTo}</p>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium mb-1 block" style={{ color: '#94a3b8' }}>Title *</label>
                    <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. Bearing inspection and replacement"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block" style={{ color: '#94a3b8' }}>Description</label>
                    <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe the work to be done…"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                      style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium mb-1 block" style={{ color: '#94a3b8' }}>Assign To</label>
                      <select value={form.assignedTo} onChange={e => setForm({ ...form, assignedTo: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none"
                        style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}>
                        {TEAM_MEMBERS.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block" style={{ color: '#94a3b8' }}>Priority</label>
                      <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value as WOPriority })}
                        className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none"
                        style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}>
                        {['Critical', 'High', 'Medium', 'Low'].map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-1">
                  <button onClick={() => setShowModal(false)}
                    className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors"
                    style={{ background: '#1e293b', color: '#94a3b8' }}>
                    Cancel
                  </button>
                  <button onClick={handleSubmit}
                    disabled={!form.title.trim()}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-40"
                    style={{ background: '#1e3a5f', color: '#38bdf8' }}>
                    Create Work Order
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
