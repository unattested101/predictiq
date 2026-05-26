export interface SensorReading {
  time: string;
  vibration: number;  // mm/s
  temperature: number; // °C
  pressure: number;   // bar
  flowRate: number;   // MMSCFD
}

export interface SensorThresholds {
  vibration: { warning: number; critical: number };
  temperature: { warning: number; critical: number };
  pressure: { min: number; max: number };
  flowRate: { min: number; max: number };
}

function generateTimeSeries(
  points: number,
  base: { v: number; t: number; p: number; f: number },
  noise: { v: number; t: number; p: number; f: number },
  trend?: { v?: number; t?: number; p?: number; f?: number },
  spike?: { at: number; channel: 'v' | 't' | 'p'; magnitude: number }
): SensorReading[] {
  const now = new Date('2026-05-26T00:00:00');
  const readings: SensorReading[] = [];
  for (let i = 0; i < points; i++) {
    const ts = new Date(now.getTime() - (points - 1 - i) * 20 * 60 * 1000);
    const tFactor = i / points;
    const vTrend = trend?.v ? trend.v * tFactor : 0;
    const tTrend = trend?.t ? trend.t * tFactor : 0;
    const pTrend = trend?.p ? trend.p * tFactor : 0;
    const fTrend = trend?.f ? trend.f * tFactor : 0;
    const vSpike = spike?.channel === 'v' && Math.abs(i - spike.at) < 3 ? spike.magnitude * Math.exp(-0.5 * Math.pow(i - spike.at, 2)) : 0;
    const tSpike = spike?.channel === 't' && Math.abs(i - spike.at) < 3 ? spike.magnitude * Math.exp(-0.5 * Math.pow(i - spike.at, 2)) : 0;
    readings.push({
      time: ts.toISOString(),
      vibration: Math.max(0.1, +(base.v + vTrend + vSpike + (Math.random() - 0.5) * noise.v).toFixed(2)),
      temperature: Math.max(20, +(base.t + tTrend + tSpike + (Math.random() - 0.5) * noise.t).toFixed(1)),
      pressure: Math.max(1, +(base.p + pTrend + (Math.random() - 0.5) * noise.p).toFixed(2)),
      flowRate: Math.max(0, +(base.f + fTrend + (Math.random() - 0.5) * noise.f).toFixed(3)),
    });
  }
  return readings;
}

// asset-001: Critical — K10-A Compressor — rising vibration trend blowing past Wachel limit
const asset001Data = generateTimeSeries(72,
  { v: 4.2, t: 88, p: 245, f: 0 },
  { v: 0.6, t: 3, p: 8, f: 0 },
  { v: 6.8, t: 18, p: -15, f: 0 },
  { at: 65, channel: 'v', magnitude: 3.5 }
);

// asset-002: Warning — C-201 Feed Gas Compressor — temperature creeping up
const asset002Data = generateTimeSeries(72,
  { v: 2.1, t: 72, p: 65, f: 120 },
  { v: 0.3, t: 2, p: 3, f: 8 },
  { v: 0.8, t: 28, p: 0, f: -12 }
);

// asset-003: Healthy — C-301 Propane Compressor — stable
const asset003Data = generateTimeSeries(72,
  { v: 1.4, t: 55, p: 18, f: 85 },
  { v: 0.2, t: 1.5, p: 1.5, f: 4 }
);

// asset-004: Warning — P-401 LPG Pump — pressure fluctuations
const asset004Data = generateTimeSeries(72,
  { v: 2.8, t: 62, p: 12, f: 45 },
  { v: 0.5, t: 2, p: 3.5, f: 6 },
  { v: 1.2, t: 8, p: -4, f: -8 }
);

// asset-005: Healthy — P-102 Crude Oil Pump — nominal
const asset005Data = generateTimeSeries(72,
  { v: 1.1, t: 48, p: 8, f: 210 },
  { v: 0.2, t: 1, p: 1, f: 10 }
);

// asset-006: Healthy — E-201 Heat Exchanger — slight temp elevation
const asset006Data = generateTimeSeries(72,
  { v: 0.4, t: 145, p: 42, f: 95 },
  { v: 0.1, t: 3, p: 2, f: 5 }
);

// asset-007: Warning — E-302 Reboiler — high temp, low flow due to fouling
const asset007Data = generateTimeSeries(72,
  { v: 0.5, t: 178, p: 3.5, f: 32 },
  { v: 0.1, t: 4, p: 0.5, f: 3 },
  { v: 0.1, t: 22, p: 0.2, f: -8 }
);

// asset-008: Healthy — Pipeline OL-7 — stable
const asset008Data = generateTimeSeries(72,
  { v: 0.3, t: 28, p: 68, f: 320 },
  { v: 0.05, t: 1, p: 2, f: 15 }
);

// asset-009: Critical — Pipeline PL-14 — pressure drop anomaly, rising
const asset009Data = generateTimeSeries(72,
  { v: 1.8, t: 32, p: 54, f: 180 },
  { v: 0.4, t: 1.5, p: 4, f: 12 },
  { v: 0.5, t: 3, p: -22, f: -45 },
  { at: 60, channel: 'p', magnitude: -12 }
);

// asset-010: Healthy — V-101 Gas Separator — nominal
const asset010Data = generateTimeSeries(72,
  { v: 0.2, t: 35, p: 72, f: 410 },
  { v: 0.05, t: 1, p: 1.5, f: 20 }
);

// asset-011: Warning — P-205 — rising vibration, borderline
const asset011Data = generateTimeSeries(72,
  { v: 3.2, t: 68, p: 15, f: 58 },
  { v: 0.4, t: 2, p: 2, f: 4 },
  { v: 2.1, t: 10, p: -2, f: -5 }
);

// asset-012: Healthy — HX-501 Cold Box — stable
const asset012Data = generateTimeSeries(72,
  { v: 0.3, t: -42, p: 38, f: 220 },
  { v: 0.05, t: 2, p: 1.5, f: 10 }
);

export const SENSOR_DATA: Record<string, SensorReading[]> = {
  'asset-001': asset001Data,
  'asset-002': asset002Data,
  'asset-003': asset003Data,
  'asset-004': asset004Data,
  'asset-005': asset005Data,
  'asset-006': asset006Data,
  'asset-007': asset007Data,
  'asset-008': asset008Data,
  'asset-009': asset009Data,
  'asset-010': asset010Data,
  'asset-011': asset011Data,
  'asset-012': asset012Data,
};

export const THRESHOLDS: Record<string, SensorThresholds> = {
  Compressor: {
    vibration:   { warning: 4.5, critical: 7.1 },
    temperature: { warning: 90,  critical: 120  },
    pressure:    { min: 10,  max: 300 },
    flowRate:    { min: 40,  max: 200 },
  },
  Pump: {
    vibration:   { warning: 3.5, critical: 6.0 },
    temperature: { warning: 75,  critical: 95   },
    pressure:    { min: 5,   max: 25  },
    flowRate:    { min: 20,  max: 300 },
  },
  'Heat Exchanger': {
    vibration:   { warning: 1.0, critical: 2.0  },
    temperature: { warning: 160, critical: 200  },
    pressure:    { min: 1,   max: 60  },
    flowRate:    { min: 10,  max: 150 },
  },
  'Pipeline Segment': {
    vibration:   { warning: 1.0, critical: 2.5  },
    temperature: { warning: 50,  critical: 65   },
    pressure:    { min: 40,  max: 85  },
    flowRate:    { min: 80,  max: 500 },
  },
  'Gas Separator': {
    vibration:   { warning: 0.8, critical: 1.5  },
    temperature: { warning: 55,  critical: 70   },
    pressure:    { min: 50,  max: 90  },
    flowRate:    { min: 150, max: 600 },
  },
};
