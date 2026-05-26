import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer,
} from 'recharts';
import type { SensorReading } from '../../data/sensorData';

interface Props {
  data: SensorReading[];
  channel: 'vibration' | 'temperature' | 'pressure' | 'flowRate';
  label: string;
  unit: string;
  color: string;
  warningThreshold?: number;
  criticalThreshold?: number;
  minThreshold?: number;
  height?: number;
}

const CHANNEL_LABELS: Record<string, string> = {
  vibration: 'Vibration',
  temperature: 'Temperature',
  pressure: 'Pressure',
  flowRate: 'Flow Rate',
};

function formatTime(iso: string) {
  const d = new Date(iso);
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

// Sample every 6th point for display (show 12 ticks of 72)
function sampleData(data: SensorReading[], every = 6) {
  return data.filter((_, i) => i % every === 0);
}

const CustomTooltip = ({ active, payload, label, unit }: any) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div className="px-3 py-2 rounded-lg text-xs" style={{ background: '#0d1526', border: '1px solid #334155', color: '#e2e8f0' }}>
        <p style={{ color: '#64748b' }}>{label}</p>
        <p className="font-bold" style={{ color: payload[0].color }}>{val} {unit}</p>
      </div>
    );
  }
  return null;
};

export default function SensorChart({
  data, channel, label, unit, color,
  warningThreshold, criticalThreshold, minThreshold,
  height = 180,
}: Props) {
  const sampled = sampleData(data);
  const chartData = sampled.map(d => ({
    time: formatTime(d.time),
    value: d[channel],
  }));

  const allVals = data.map(d => d[channel]);
  const minVal = Math.min(...allVals);
  const maxVal = Math.max(...allVals);
  const padding = (maxVal - minVal) * 0.2 || 2;
  const yMin = Math.floor(minVal - padding);
  const yMax = Math.ceil(maxVal + padding);

  // Detect anomalies (values above critical threshold)
  const hasAnomaly = criticalThreshold && allVals.some(v => v > criticalThreshold);
  const hasBelowMin = minThreshold && allVals.some(v => v < minThreshold);

  return (
    <div className="rounded-xl p-4" style={{ background: '#0d1526', border: '1px solid #243347' }}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm font-semibold text-white">{label}</p>
          <p className="text-xs" style={{ color: '#64748b' }}>{CHANNEL_LABELS[channel]}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-mono font-bold" style={{ color }}>
            {data[data.length - 1][channel]}
          </p>
          <p className="text-xs" style={{ color: '#64748b' }}>{unit}</p>
        </div>
      </div>

      {(hasAnomaly || hasBelowMin) && (
        <div className="mb-2 px-2 py-1 rounded text-xs font-medium"
          style={{ background: '#450a0a', color: '#fca5a5', border: '1px solid #7f1d1d' }}>
          ⚠ Anomaly detected in last 24h readings
        </div>
      )}

      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="time" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
          <YAxis tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} domain={[yMin, yMax]} />
          <Tooltip content={<CustomTooltip unit={unit} />} />
          {warningThreshold && (
            <ReferenceLine y={warningThreshold} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1}
              label={{ value: `Warn ${warningThreshold}`, fill: '#f59e0b', fontSize: 9, position: 'right' }} />
          )}
          {criticalThreshold && (
            <ReferenceLine y={criticalThreshold} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1}
              label={{ value: `Crit ${criticalThreshold}`, fill: '#ef4444', fontSize: 9, position: 'right' }} />
          )}
          {minThreshold && (
            <ReferenceLine y={minThreshold} stroke="#8b5cf6" strokeDasharray="4 3" strokeWidth={1}
              label={{ value: `Min ${minThreshold}`, fill: '#8b5cf6', fontSize: 9, position: 'right' }} />
          )}
          <Line
            type="monotone" dataKey="value" stroke={color} strokeWidth={2}
            dot={false} activeDot={{ r: 4, fill: color, stroke: '#0d1526', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
