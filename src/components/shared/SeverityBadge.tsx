import type { AlertSeverity } from '../../data/alerts';

const CONFIG: Record<AlertSeverity, { bg: string; text: string; border: string; label: string }> = {
  P1: { bg: '#450a0a', text: '#fca5a5', border: '#7f1d1d', label: 'P1 Critical' },
  P2: { bg: '#451a03', text: '#fcd34d', border: '#78350f', label: 'P2 High'     },
  P3: { bg: '#1c1917', text: '#a3e635', border: '#365314', label: 'P3 Medium'   },
};

interface Props {
  severity: AlertSeverity;
  showLabel?: boolean;
}

export default function SeverityBadge({ severity, showLabel = true }: Props) {
  const c = CONFIG[severity];
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: c.text }} />
      {showLabel ? c.label : severity}
    </span>
  );
}
