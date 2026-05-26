interface HealthGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

function getColor(score: number) {
  if (score >= 75) return '#14b8a6';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

function getLabel(score: number) {
  if (score >= 75) return 'Healthy';
  if (score >= 50) return 'Warning';
  return 'Critical';
}

export default function HealthGauge({ score, size = 'md' }: HealthGaugeProps) {
  const clipped = Math.max(0, Math.min(100, score));
  const color = getColor(clipped);
  const label = getLabel(clipped);

  // SVG semicircle parameters
  const sizes = { sm: 80, md: 140, lg: 190 };
  const svgSize = sizes[size];
  const cx = svgSize / 2;
  const cy = svgSize / 2;
  const r = svgSize * 0.38;
  const strokeW = size === 'sm' ? 7 : size === 'md' ? 11 : 14;

  // Arc math: semicircle from 180° to 360° (left to right along bottom)
  const startAngle = -180;
  const endAngle = 0;
  const totalDeg = endAngle - startAngle; // 180
  const filledDeg = (clipped / 100) * totalDeg;
  const currentEndDeg = startAngle + filledDeg;

  function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
    const s = polarToCartesian(cx, cy, r, startDeg);
    const e = polarToCartesian(cx, cy, r, endDeg);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  }

  const trackPath = arcPath(cx, cy, r, startAngle, endAngle);
  const fillPath  = clipped > 0 ? arcPath(cx, cy, r, startAngle, currentEndDeg) : '';

  const textSize = size === 'sm' ? 14 : size === 'md' ? 26 : 36;

  return (
    <div className="flex flex-col items-center">
      <svg width={svgSize} height={svgSize * 0.58} viewBox={`0 0 ${svgSize} ${svgSize * 0.58}`}>
        {/* Track */}
        <path d={trackPath} fill="none" stroke="#1e293b" strokeWidth={strokeW} strokeLinecap="round" />
        {/* Fill */}
        {fillPath && (
          <path d={fillPath} fill="none" stroke={color} strokeWidth={strokeW} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 4px ${color}88)` }} />
        )}
        {/* Score text */}
        <text x={cx} y={svgSize * 0.50} textAnchor="middle" dominantBaseline="middle"
          fontSize={textSize} fontWeight="700" fill={color} fontFamily="system-ui">
          {clipped}
        </text>
      </svg>
      <p className="text-xs font-semibold mt-0.5" style={{ color }}>
        {label}
      </p>
      <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>Health Score</p>
    </div>
  );
}
