import type { AssetStatus } from '../../data/assets';

const CONFIG: Record<AssetStatus, { bg: string; text: string; dot: string }> = {
  Healthy:  { bg: '#022c22', text: '#34d399', dot: '#10b981' },
  Warning:  { bg: '#451a03', text: '#fbbf24', dot: '#f59e0b' },
  Critical: { bg: '#450a0a', text: '#f87171', dot: '#ef4444' },
};

interface Props {
  status: AssetStatus;
  pulse?: boolean;
}

export default function StatusBadge({ status, pulse = false }: Props) {
  const c = CONFIG[status];
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: c.bg, color: c.text }}>
      <span className={`w-1.5 h-1.5 rounded-full inline-block ${pulse && status !== 'Healthy' ? 'animate-pulse' : ''}`}
        style={{ background: c.dot }} />
      {status}
    </span>
  );
}
