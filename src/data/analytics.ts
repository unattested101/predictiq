export const MONTHLY_COST_DATA = [
  { month: 'Dec 2025', planned: 1850000, emergency: 3200000 },
  { month: 'Jan 2026', planned: 2100000, emergency: 2400000 },
  { month: 'Feb 2026', planned: 2400000, emergency: 1800000 },
  { month: 'Mar 2026', planned: 2800000, emergency: 1200000 },
  { month: 'Apr 2026', planned: 3100000, emergency: 850000  },
  { month: 'May 2026', planned: 3400000, emergency: 520000  },
];

export const FAILURE_DISTRIBUTION = [
  { name: 'Compressor',       value: 38, fill: '#ef4444' },
  { name: 'Pump',             value: 27, fill: '#f59e0b' },
  { name: 'Pipeline Segment', value: 21, fill: '#8b5cf6' },
  { name: 'Heat Exchanger',   value: 10, fill: '#14b8a6' },
  { name: 'Gas Separator',    value: 4,  fill: '#3b82f6' },
];

export const SITE_MTBF_MTTR = [
  { site: 'GSP#4 Khanom',        mtbf: 42, mttr: 9.2  },
  { site: 'GSP#6 Rayong',        mtbf: 28, mttr: 14.8 },
  { site: 'Pipeline Chonburi',   mtbf: 35, mttr: 18.4 },
  { site: 'PTT Refinery Sriracha', mtbf: 58, mttr: 6.5  },
];

export const TOP_FAILING_ASSETS = [
  { name: 'K10-A Compressor',  site: 'GSP#6 Rayong',         failures: 4, trend: [1,1,0,1,1,0,0,1,1,1] },
  { name: 'E-302 Reboiler',    site: 'GSP#4 Khanom',         failures: 3, trend: [0,1,0,1,0,0,1,0,0,1] },
  { name: 'PL-14 Pipeline',    site: 'Pipeline Chonburi',    failures: 3, trend: [1,0,0,0,1,0,0,0,1,1] },
  { name: 'P-401 LPG Pump',    site: 'GSP#4 Khanom',         failures: 2, trend: [0,0,1,0,0,0,1,0,0,0] },
  { name: 'P-205 Stab. Pump',  site: 'PTT Refinery Sriracha', failures: 2, trend: [0,1,0,0,0,0,0,1,0,0] },
];

export const KPI_DATA = {
  oee: 78.4,
  oeeChange: +6.2,
  avgMtbf: 40.8,
  avgMtbfChange: +12.3,
  avgMttr: 12.2,
  avgMttrChange: -3.8,
  costSaved: 68,
  costSavedChange: +22,
};

export const FLEET_HEALTH_TREND = [
  { day: 'May 19', health: 58 },
  { day: 'May 20', health: 60 },
  { day: 'May 21', health: 59 },
  { day: 'May 22', health: 63 },
  { day: 'May 23', health: 62 },
  { day: 'May 24', health: 64 },
  { day: 'May 25', health: 63 },
  { day: 'May 26', health: 65 },
];
