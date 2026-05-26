export type AlertSeverity = 'P1' | 'P2' | 'P3';
export type AlertStatus = 'Active' | 'Acknowledged' | 'Resolved';

export interface Alert {
  id: string;
  assetId: string;
  assetName: string;
  site: string;
  severity: AlertSeverity;
  message: string;
  detail: string;
  detectedAt: string;
  predictedFailureIn: number; // hours
  status: AlertStatus;
  channel: 'vibration' | 'temperature' | 'pressure' | 'flowRate';
  currentValue: string;
  threshold: string;
}

export const ALERTS: Alert[] = [
  {
    id: 'alert-001',
    assetId: 'asset-001',
    assetName: 'Hyper Compressor K10-A',
    site: 'GSP#6 Rayong',
    severity: 'P1',
    message: 'Vibration exceeds Wachel critical threshold',
    detail: 'Vibration at 10.8 mm/s — 52% above critical limit (7.1 mm/s). Pattern consistent with bearing race defect. Unscheduled shutdown risk within 72 hours.',
    detectedAt: '2026-05-25T18:32:00',
    predictedFailureIn: 72,
    status: 'Active',
    channel: 'vibration',
    currentValue: '10.8 mm/s',
    threshold: '7.1 mm/s',
  },
  {
    id: 'alert-002',
    assetId: 'asset-009',
    assetName: 'Onshore Pipeline Segment PL-14',
    site: 'Pipeline Chonburi',
    severity: 'P1',
    message: 'Abnormal pressure drop — suspected corrosion perforation',
    detail: 'Sustained pressure drop of 18 bar over 6 hours across PL-14. Temperature anomaly of -4°C consistent with Joule-Thomson leak effect. Immediate inspection required.',
    detectedAt: '2026-05-25T22:10:00',
    predictedFailureIn: 24,
    status: 'Active',
    channel: 'pressure',
    currentValue: '32 bar',
    threshold: '40 bar min',
  },
  {
    id: 'alert-003',
    assetId: 'asset-007',
    assetName: 'Deethanizer Reboiler E-302',
    site: 'GSP#4 Khanom',
    severity: 'P2',
    message: 'Heat transfer efficiency degraded — fouling suspected',
    detail: 'Outlet temperature 22°C above baseline. Flow rate reduced by 25%. Fouling factor exceeds TEMA cleaning threshold. Scheduled clean recommended within 2 weeks.',
    detectedAt: '2026-05-24T09:15:00',
    predictedFailureIn: 288,
    status: 'Active',
    channel: 'temperature',
    currentValue: '200°C',
    threshold: '178°C warning',
  },
  {
    id: 'alert-004',
    assetId: 'asset-002',
    assetName: 'Feed Gas Compressor C-201',
    site: 'GSP#4 Khanom',
    severity: 'P2',
    message: 'Bearing temperature trending — lubrication degradation',
    detail: 'DE bearing temperature increased 28°C over last 12 hours. Trend analysis projects exceedance of critical threshold in ~22 days without intervention.',
    detectedAt: '2026-05-25T06:45:00',
    predictedFailureIn: 528,
    status: 'Active',
    channel: 'temperature',
    currentValue: '100°C',
    threshold: '90°C warning',
  },
  {
    id: 'alert-005',
    assetId: 'asset-004',
    assetName: 'LPG Product Pump P-401',
    site: 'GSP#4 Khanom',
    severity: 'P2',
    message: 'Discharge pressure fluctuation — seal degradation',
    detail: 'Pressure variance of ±3.5 bar detected on discharge side. Mechanical seal leakage rate increasing. Seal replacement recommended before next scheduled downtime.',
    detectedAt: '2026-05-23T14:00:00',
    predictedFailureIn: 432,
    status: 'Acknowledged',
    channel: 'pressure',
    currentValue: '8.5 bar',
    threshold: '5 bar min',
  },
  {
    id: 'alert-006',
    assetId: 'asset-011',
    assetName: 'Condensate Stabilizer Feed Pump P-205',
    site: 'PTT Refinery Sriracha',
    severity: 'P3',
    message: 'Vibration trending above warning threshold',
    detail: 'Vibration at 5.3 mm/s (warning threshold: 3.5 mm/s). Suspected impeller wear. Not yet critical. Monitor and schedule inspection at next opportunity.',
    detectedAt: '2026-05-22T11:30:00',
    predictedFailureIn: 744,
    status: 'Acknowledged',
    channel: 'vibration',
    currentValue: '5.3 mm/s',
    threshold: '3.5 mm/s warning',
  },
  {
    id: 'alert-007',
    assetId: 'asset-006',
    assetName: 'Gas-Gas Heat Exchanger E-201',
    site: 'GSP#6 Rayong',
    severity: 'P3',
    message: 'Minor fouling on tube side — efficiency at 92%',
    detail: 'Thermal efficiency dropped from 98% to 92% over last 30 days. Recommend tube side inspection during next maintenance window.',
    detectedAt: '2026-05-20T16:00:00',
    predictedFailureIn: 1152,
    status: 'Resolved',
    channel: 'temperature',
    currentValue: '155°C',
    threshold: '160°C warning',
  },
  {
    id: 'alert-008',
    assetId: 'asset-008',
    assetName: 'Offshore Pipeline Segment OL-7',
    site: 'Pipeline Chonburi',
    severity: 'P3',
    message: 'Slight flow variance — pigging residue suspected',
    detail: 'Flow rate 4% below baseline following recent pigging operation. Expected to normalise within 48 hours.',
    detectedAt: '2026-05-18T08:20:00',
    predictedFailureIn: 2160,
    status: 'Resolved',
    channel: 'flowRate',
    currentValue: '307 MMSCFD',
    threshold: '320 MMSCFD baseline',
  },
];
