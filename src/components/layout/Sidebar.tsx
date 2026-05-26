import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Map, Cpu, Bell, ClipboardList,
  BarChart3, Bot, Settings, Zap, ChevronRight,
} from 'lucide-react';
import { ALERTS } from '../../data/alerts';
import { WORK_ORDERS } from '../../data/workOrders';

const activeAlerts = ALERTS.filter(a => a.status === 'Active').length;
const openWOs = WORK_ORDERS.filter(w => w.status === 'Open' || w.status === 'In Progress').length;

const NAV = [
  { to: '/',            icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/map',         icon: Map,             label: 'Site Map' },
  { to: '/assets',      icon: Cpu,             label: 'Assets' },
  { to: '/alerts',      icon: Bell,            label: 'Alerts',      badge: activeAlerts },
  { to: '/work-orders', icon: ClipboardList,   label: 'Work Orders', badge: openWOs },
  { to: '/analytics',   icon: BarChart3,       label: 'Analytics' },
  { to: '/ai',          icon: Bot,             label: 'AI Assistant' },
  { to: '/settings',    icon: Settings,        label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 flex flex-col"
      style={{ background: '#0f172a', borderRight: '1px solid #1e293b' }}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: '1px solid #1e293b' }}>
        <div className="flex items-center justify-center w-9 h-9 rounded-lg"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)' }}>
          <Zap size={18} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-sm leading-tight">PredictIQ</p>
          <p className="text-xs" style={{ color: '#64748b' }}>PTT PLC Operations</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all group ${
                isActive
                  ? 'text-white font-medium'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`
            }
            style={({ isActive }) => isActive ? { background: '#1e3a5f', color: '#38bdf8' } : {}}
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <Icon size={16} style={{ color: isActive ? '#38bdf8' : undefined }} />
                  {label}
                </span>
                <span className="flex items-center gap-1">
                  {badge ? (
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: label === 'Alerts' ? '#ef4444' : '#f59e0b', color: '#fff', minWidth: '18px', textAlign: 'center' }}>
                      {badge}
                    </span>
                  ) : (
                    <ChevronRight size={12} className={isActive ? 'opacity-60' : 'opacity-0 group-hover:opacity-40'} />
                  )}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4" style={{ borderTop: '1px solid #1e293b' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: '#003087' }}>
            PT
          </div>
          <div>
            <p className="text-xs font-medium text-white">PTT Operations</p>
            <p className="text-xs" style={{ color: '#64748b' }}>Control Center, Chonburi</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
