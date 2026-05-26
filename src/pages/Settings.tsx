import { useState } from 'react';
import { Bell, Shield, Users, Info, Check, ToggleLeft, ToggleRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/workOrders';
import { THRESHOLDS } from '../data/sensorData';

type Tab = 'thresholds' | 'notifications' | 'team' | 'system';

const TABS: { key: Tab; icon: typeof Bell; label: string }[] = [
  { key: 'thresholds',    icon: Shield,     label: 'Alert Thresholds' },
  { key: 'notifications', icon: Bell,       label: 'Notifications' },
  { key: 'team',          icon: Users,      label: 'Team Management' },
  { key: 'system',        icon: Info,       label: 'System' },
];

const ASSET_TYPES = ['Compressor', 'Pump', 'Heat Exchanger', 'Pipeline Segment', 'Gas Separator'] as const;

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className="transition-colors">
      {on
        ? <ToggleRight size={22} style={{ color: '#14b8a6' }} />
        : <ToggleLeft  size={22} style={{ color: '#475569' }} />
      }
    </button>
  );
}

export default function Settings() {
  const [tab, setTab] = useState<Tab>('thresholds');
  const [saved, setSaved] = useState(false);
  const [onCall, setOnCall] = useState<Record<string, boolean>>(
    Object.fromEntries(TEAM_MEMBERS.map(m => [m.name, m.onCall]))
  );

  const [notifSettings, setNotifSettings] = useState({
    P1: { email: true,  sms: true,  inApp: true  },
    P2: { email: true,  sms: false, inApp: true  },
    P3: { email: false, sms: false, inApp: true  },
  });

  const [thresholds, setThresholds] = useState<Record<string, Record<string, number>>>(
    Object.fromEntries(
      ASSET_TYPES.map(type => {
        const t = THRESHOLDS[type];
        return [type, {
          vibrationWarning:   ('warning' in t.vibration ? t.vibration.warning : 0),
          vibrationCritical:  ('critical' in t.vibration ? t.vibration.critical : 0),
          tempWarning:        ('warning' in t.temperature ? t.temperature.warning : 0),
          tempCritical:       ('critical' in t.temperature ? t.temperature.critical : 0),
          pressureMin:        t.pressure.min,
          pressureMax:        t.pressure.max,
        }];
      })
    )
  );

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const InputField = ({ label, value, onChange, unit }: { label: string; value: number; onChange: (v: number) => void; unit: string }) => (
    <div>
      <label className="text-xs mb-1 block" style={{ color: '#64748b' }}>{label}</label>
      <div className="flex items-center gap-1.5">
        <input type="number" value={value} onChange={e => onChange(+e.target.value)}
          className="w-20 px-2 py-1.5 rounded-lg text-xs font-mono outline-none"
          style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
        <span className="text-xs" style={{ color: '#475569' }}>{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-52 shrink-0 space-y-1">
          {TABS.map(({ key, icon: Icon, label }) => (
            <button key={key} onClick={() => setTab(key)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-all"
              style={tab === key
                ? { background: '#1e3a5f', color: '#38bdf8' }
                : { color: '#64748b' }}>
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 rounded-2xl p-6" style={{ background: '#0d1526', border: '1px solid #243347' }}>
          {/* Alert Thresholds */}
          {tab === 'thresholds' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white mb-1">Alert Thresholds</h3>
                <p className="text-xs" style={{ color: '#64748b' }}>
                  Configure warning and critical sensor thresholds per asset type. Changes take effect on next evaluation cycle.
                </p>
              </div>
              {ASSET_TYPES.map(type => {
                const t = thresholds[type];
                return (
                  <div key={type} className="rounded-xl p-4" style={{ background: '#0a1220', border: '1px solid #243347' }}>
                    <p className="text-sm font-semibold text-white mb-4">{type}</p>
                    <div className="grid grid-cols-3 gap-4">
                      <InputField label="Vibration Warning" value={t.vibrationWarning}
                        onChange={v => setThresholds(prev => ({ ...prev, [type]: { ...prev[type], vibrationWarning: v } }))}
                        unit="mm/s" />
                      <InputField label="Vibration Critical" value={t.vibrationCritical}
                        onChange={v => setThresholds(prev => ({ ...prev, [type]: { ...prev[type], vibrationCritical: v } }))}
                        unit="mm/s" />
                      <InputField label="Temp Warning" value={t.tempWarning}
                        onChange={v => setThresholds(prev => ({ ...prev, [type]: { ...prev[type], tempWarning: v } }))}
                        unit="°C" />
                      <InputField label="Temp Critical" value={t.tempCritical}
                        onChange={v => setThresholds(prev => ({ ...prev, [type]: { ...prev[type], tempCritical: v } }))}
                        unit="°C" />
                      <InputField label="Pressure Min" value={t.pressureMin}
                        onChange={v => setThresholds(prev => ({ ...prev, [type]: { ...prev[type], pressureMin: v } }))}
                        unit="bar" />
                      <InputField label="Pressure Max" value={t.pressureMax}
                        onChange={v => setThresholds(prev => ({ ...prev, [type]: { ...prev[type], pressureMax: v } }))}
                        unit="bar" />
                    </div>
                  </div>
                );
              })}
              <button onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{ background: saved ? '#022c22' : '#1e3a5f', color: saved ? '#34d399' : '#38bdf8' }}>
                {saved ? <><Check size={14} /> Saved!</> : 'Save Thresholds'}
              </button>
            </div>
          )}

          {/* Notifications */}
          {tab === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white mb-1">Notification Preferences</h3>
                <p className="text-xs" style={{ color: '#64748b' }}>Configure how alerts are delivered per severity level.</p>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #243347' }}>
                <table className="w-full">
                  <thead>
                    <tr style={{ background: '#0a1220', borderBottom: '1px solid #1e293b' }}>
                      {['Severity', 'Email', 'SMS', 'In-App'].map(h => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold" style={{ color: '#64748b' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(['P1', 'P2', 'P3'] as const).map((sev) => {
                      const colors = { P1: '#ef4444', P2: '#f59e0b', P3: '#a3e635' };
                      return (
                        <tr key={sev} style={{ borderBottom: '1px solid #1e293b' }}>
                          <td className="px-5 py-4">
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                              style={{ background: `${colors[sev]}22`, color: colors[sev] }}>
                              {sev} {sev === 'P1' ? 'Critical' : sev === 'P2' ? 'High' : 'Medium'}
                            </span>
                          </td>
                          {(['email', 'sms', 'inApp'] as const).map(ch => (
                            <td key={ch} className="px-5 py-4">
                              <Toggle on={notifSettings[sev][ch]}
                                onChange={() => setNotifSettings(prev => ({
                                  ...prev,
                                  [sev]: { ...prev[sev], [ch]: !prev[sev][ch] }
                                }))} />
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="rounded-xl p-4 space-y-3" style={{ background: '#0a1220', border: '1px solid #243347' }}>
                <p className="text-sm font-semibold text-white">Notification Channels</p>
                {[
                  { label: 'Email Recipients', value: 'ops-team@pttplc.com, maintenance@pttplc.com' },
                  { label: 'SMS Gateway', value: 'PTT Internal SMS (DTAC Business)' },
                  { label: 'In-App Alerts', value: 'All logged-in users' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="text-xs font-medium w-36 shrink-0" style={{ color: '#64748b' }}>{label}</span>
                    <span className="text-xs" style={{ color: '#94a3b8' }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team Management */}
          {tab === 'team' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-white mb-1">Team Management</h3>
                <p className="text-xs" style={{ color: '#64748b' }}>Manage field engineers, technicians, and their on-call status.</p>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #243347' }}>
                <table className="w-full">
                  <thead>
                    <tr style={{ background: '#0a1220', borderBottom: '1px solid #1e293b' }}>
                      {['Engineer', 'Role', 'Site', 'On Call'].map(h => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold" style={{ color: '#64748b' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TEAM_MEMBERS.map(member => (
                      <tr key={member.name} style={{ borderBottom: '1px solid #1e293b' }}
                        className="hover:bg-slate-800 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                              style={{ background: '#1e3a5f' }}>
                              {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <span className="text-sm font-medium text-white">{member.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-xs" style={{ color: '#94a3b8' }}>{member.role}</td>
                        <td className="px-5 py-3 text-xs" style={{ color: '#94a3b8' }}>{member.site}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <Toggle on={onCall[member.name]}
                              onChange={() => setOnCall(prev => ({ ...prev, [member.name]: !prev[member.name] }))} />
                            <span className="text-xs" style={{ color: onCall[member.name] ? '#34d399' : '#475569' }}>
                              {onCall[member.name] ? 'On Call' : 'Off Duty'}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* System */}
          {tab === 'system' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-white mb-1">System Information</h3>
                <p className="text-xs" style={{ color: '#64748b' }}>Platform configuration and data source status.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Platform', value: 'PredictIQ v1.0.0' },
                  { label: 'Environment', value: 'Production' },
                  { label: 'Last Data Sync', value: 'May 26, 2026 — 00:00 UTC+7' },
                  { label: 'Data Retention', value: '24-hour rolling window (72 pts @ 20min)' },
                  { label: 'ML Model Version', value: 'PTT-RUL-v2.3 (linear degradation)' },
                  { label: 'Wachel Standard', value: 'VDI 3842 / Energy Institute Guidelines' },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-xl p-3" style={{ background: '#0a1220', border: '1px solid #243347' }}>
                    <p className="text-xs mb-1" style={{ color: '#64748b' }}>{label}</p>
                    <p className="text-sm font-medium text-white">{value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl p-4" style={{ background: '#0a1220', border: '1px solid #243347' }}>
                <p className="text-sm font-semibold text-white mb-3">Connected Data Sources</p>
                <div className="space-y-2">
                  {[
                    { name: 'SCADA System',            status: 'Connected', color: '#34d399', detail: 'Chonburi Operations Center — OPC-UA v2.0' },
                    { name: 'Yokogawa CENTUM CS',       status: 'Connected', color: '#34d399', detail: 'GSP#4 Khanom DCS — Exaquantum historian' },
                    { name: 'Burckhardt Compression Remote', status: 'Connected', color: '#34d399', detail: 'K10-A compressor telemetry' },
                    { name: 'PTT Pipeline SCADA',       status: 'Connected', color: '#34d399', detail: 'OL-7, PL-14 pipeline segments' },
                    { name: 'SAP PM (ERP)',             status: 'Partial',   color: '#f59e0b', detail: 'Work order sync — polling every 15min' },
                    { name: 'CMMS (Infor EAM)',         status: 'Connected', color: '#34d399', detail: 'Asset register & maintenance history' },
                  ].map(src => (
                    <div key={src.name} className="flex items-center gap-3 py-2" style={{ borderBottom: '1px solid #1e293b' }}>
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: src.color }} />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-white">{src.name}</p>
                        <p className="text-xs" style={{ color: '#64748b' }}>{src.detail}</p>
                      </div>
                      <span className="text-xs font-semibold" style={{ color: src.color }}>{src.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
