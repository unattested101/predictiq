import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, Clock, User, ChevronRight } from 'lucide-react';
import { WORK_ORDERS, TEAM_MEMBERS, type WorkOrder, type WOStatus, type WOPriority } from '../data/workOrders';
import { ASSETS } from '../data/assets';

const COLUMNS: { status: WOStatus; label: string; color: string; bg: string }[] = [
  { status: 'Open',        label: 'Open',        color: '#f59e0b', bg: '#1a0f03' },
  { status: 'In Progress', label: 'In Progress',  color: '#38bdf8', bg: '#0c1e30' },
  { status: 'Closed',      label: 'Closed',       color: '#34d399', bg: '#022c22' },
];

const PRIORITY_COLORS: Record<WOPriority, string> = {
  Critical: '#ef4444',
  High:     '#f59e0b',
  Medium:   '#94a3b8',
  Low:      '#475569',
};

function WOCard({ wo, onMove }: { wo: WorkOrder; onMove: (id: string, to: WOStatus) => void }) {
  const priColor = PRIORITY_COLORS[wo.priority];
  return (
    <div className="rounded-xl p-3 mb-3" style={{ background: '#131e2e', border: `1px solid #2d3f55` }}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-xs font-semibold leading-tight" style={{ color: '#e2e8f0' }}>{wo.title}</p>
        <span className="text-xs font-bold shrink-0 px-1.5 py-0.5 rounded" style={{ background: `${priColor}33`, color: priColor }}>
          {wo.priority}
        </span>
      </div>
      <p className="text-xs mb-2" style={{ color: '#64748b', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const }}>
        {wo.description}
      </p>

      <Link to={`/assets/${wo.assetId}`}
        className="text-xs flex items-center gap-1 hover:text-white transition-colors mb-2"
        style={{ color: '#38bdf8' }}>
        {wo.assetName} <ChevronRight size={10} />
      </Link>

      <div className="flex items-center gap-2 flex-wrap text-xs" style={{ color: '#475569' }}>
        <span className="flex items-center gap-1"><User size={10} />{wo.assignedTo.split(' ')[0]}</span>
        <span className="flex items-center gap-1"><Clock size={10} />{wo.estimatedHours}h est.</span>
        <span>{wo.createdAt.split('T')[0]}</span>
      </div>

      {/* Move buttons */}
      <div className="flex gap-1.5 mt-3 flex-wrap">
        {COLUMNS.filter(c => c.status !== wo.status).map(col => (
          <button key={col.status}
            onClick={() => onMove(wo.id, col.status)}
            className="flex-1 py-1 rounded text-xs font-medium transition-colors"
            style={{ background: '#1e2d3d', color: '#94a3b8', border: '1px solid #2d3f55' }}>
            → {col.status}
          </button>
        ))}
      </div>
    </div>
  );
}

interface NewWO {
  title: string;
  description: string;
  assetId: string;
  assignedTo: string;
  priority: WOPriority;
  estimatedHours: string;
}

export default function WorkOrders() {
  const [orders, setOrders] = useState<WorkOrder[]>(WORK_ORDERS);
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<NewWO>({
    title: '', description: '',
    assetId: ASSETS[0].id,
    assignedTo: TEAM_MEMBERS[0].name,
    priority: 'Medium',
    estimatedHours: '4',
  });

  function moveOrder(id: string, to: WOStatus) {
    setOrders(prev => prev.map(w => w.id === id ? { ...w, status: to, updatedAt: new Date().toISOString() } : w));
  }

  function handleSubmit() {
    if (!form.title.trim()) return;
    const asset = ASSETS.find(a => a.id === form.assetId)!;
    const newWO: WorkOrder = {
      id: `wo-${Date.now()}`,
      assetId: form.assetId,
      assetName: asset.name,
      site: asset.site,
      title: form.title,
      description: form.description,
      status: 'Open',
      priority: form.priority,
      assignedTo: form.assignedTo,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedHours: parseInt(form.estimatedHours) || 4,
    };
    setOrders(prev => [newWO, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      setSubmitted(false);
      setForm({ title: '', description: '', assetId: ASSETS[0].id, assignedTo: TEAM_MEMBERS[0].name, priority: 'Medium', estimatedHours: '4' });
    }, 1400);
  }

  const counts = { Open: 0, 'In Progress': 0, Closed: 0 };
  orders.forEach(w => counts[w.status]++);

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-5">
          {COLUMNS.map(col => (
            <div key={col.status} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: col.color }} />
              <span className="text-sm font-semibold text-white">{counts[col.status]}</span>
              <span className="text-sm" style={{ color: '#64748b' }}>{col.label}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold"
          style={{ background: '#1e3a5f', color: '#38bdf8', border: '1px solid #1e4a8f' }}>
          <Plus size={15} /> New Work Order
        </button>
      </div>

      {/* Kanban board */}
      <div className="grid grid-cols-3 gap-5">
        {COLUMNS.map(col => (
          <div key={col.status}>
            {/* Column header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                <span className="text-sm font-semibold" style={{ color: col.color }}>{col.label}</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                style={{ background: col.bg, color: col.color }}>
                {counts[col.status]}
              </span>
            </div>
            {/* Cards */}
            <div className="rounded-xl p-3" style={{ background: '#0a1220', border: '1px solid #1e293b', minHeight: '120px' }}>
              {orders
                .filter(w => w.status === col.status)
                .map(wo => <WOCard key={wo.id} wo={wo} onMove={moveOrder} />)
              }
              {counts[col.status] === 0 && (
                <div className="rounded-lg py-8 text-center text-xs"
                  style={{ border: '1px dashed #2d3f55', color: '#334155' }}>
                  No {col.label.toLowerCase()} orders
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New WO Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)' }}
          onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="w-full max-w-lg rounded-2xl p-6 space-y-4"
            style={{ background: '#0f172a', border: '1px solid #334155' }}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">New Work Order</h3>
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
                <p className="text-xs mt-1" style={{ color: '#64748b' }}>Added to Open column</p>
              </div>
            ) : (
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
                    placeholder="Describe the maintenance work…"
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                    style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                </div>
                <div>
                  <label className="text-xs font-medium mb-1 block" style={{ color: '#94a3b8' }}>Asset</label>
                  <select value={form.assetId} onChange={e => setForm({ ...form, assetId: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none"
                    style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}>
                    {ASSETS.map(a => <option key={a.id} value={a.id}>{a.name} ({a.site})</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-3 gap-3">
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
                  <div>
                    <label className="text-xs font-medium mb-1 block" style={{ color: '#94a3b8' }}>Est. Hours</label>
                    <input type="number" min="1" value={form.estimatedHours}
                      onChange={e => setForm({ ...form, estimatedHours: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                  </div>
                </div>
                <div className="flex gap-3 pt-1">
                  <button onClick={() => setShowModal(false)}
                    className="flex-1 py-2.5 rounded-lg text-sm font-medium"
                    style={{ background: '#1e293b', color: '#94a3b8' }}>
                    Cancel
                  </button>
                  <button onClick={handleSubmit} disabled={!form.title.trim()}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-40"
                    style={{ background: '#1e3a5f', color: '#38bdf8' }}>
                    Create Work Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
