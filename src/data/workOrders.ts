export type WOStatus = 'Open' | 'In Progress' | 'Closed';
export type WOPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export interface WorkOrder {
  id: string;
  assetId: string;
  assetName: string;
  site: string;
  title: string;
  description: string;
  status: WOStatus;
  priority: WOPriority;
  assignedTo: string;
  createdAt: string;
  updatedAt: string;
  estimatedHours: number;
  triggeredByAlert?: string;
}

export const WORK_ORDERS: WorkOrder[] = [
  {
    id: 'wo-001',
    assetId: 'asset-001',
    assetName: 'Hyper Compressor K10-A',
    site: 'GSP#6 Rayong',
    title: 'Emergency bearing inspection & replacement',
    description: 'Vibration levels at 10.8 mm/s — bearing race defect suspected. Inspect DE and NDE bearings. Replace if wear exceeds 0.3mm. Log findings in CMMS.',
    status: 'Open',
    priority: 'Critical',
    assignedTo: 'Somchai Pattana',
    createdAt: '2026-05-25T19:00:00',
    updatedAt: '2026-05-25T19:00:00',
    estimatedHours: 8,
    triggeredByAlert: 'alert-001',
  },
  {
    id: 'wo-002',
    assetId: 'asset-009',
    assetName: 'Onshore Pipeline Segment PL-14',
    site: 'Pipeline Chonburi',
    title: 'Pressure anomaly investigation — suspected corrosion',
    description: 'Deploy inline inspection team to PL-14 Bang Pakong junction. Perform ultrasonic wall thickness measurement. Check external coating condition. Issue clearance before re-pressurization.',
    status: 'In Progress',
    priority: 'Critical',
    assignedTo: 'Krit Wongsakul',
    createdAt: '2026-05-25T23:00:00',
    updatedAt: '2026-05-26T02:30:00',
    estimatedHours: 12,
    triggeredByAlert: 'alert-002',
  },
  {
    id: 'wo-003',
    assetId: 'asset-007',
    assetName: 'Deethanizer Reboiler E-302',
    site: 'GSP#4 Khanom',
    title: 'Tube-side chemical cleaning — fouling removal',
    description: 'Schedule acid cleaning of tube side during next planned shutdown window. Pre-inspect tube bundle. Post-clean performance test required to confirm restoration of heat transfer efficiency to >96%.',
    status: 'Open',
    priority: 'High',
    assignedTo: 'Nattapong Chaiya',
    createdAt: '2026-05-24T10:00:00',
    updatedAt: '2026-05-24T10:00:00',
    estimatedHours: 16,
    triggeredByAlert: 'alert-003',
  },
  {
    id: 'wo-004',
    assetId: 'asset-004',
    assetName: 'LPG Product Pump P-401',
    site: 'GSP#4 Khanom',
    title: 'Mechanical seal replacement',
    description: 'Seal leakage rate exceeding safe limit. Replace mechanical seal assembly. Check impeller clearances. Verify alignment post-installation. Conduct leak test before returning to service.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Pranee Suksombat',
    createdAt: '2026-05-23T15:00:00',
    updatedAt: '2026-05-25T08:00:00',
    estimatedHours: 6,
    triggeredByAlert: 'alert-005',
  },
  {
    id: 'wo-005',
    assetId: 'asset-002',
    assetName: 'Feed Gas Compressor C-201',
    site: 'GSP#4 Khanom',
    title: 'Lubrication system service — bearing protection',
    description: 'Flush and replace lube oil on DE bearing circuit. Inspect oil filter condition. Verify oil cooler performance. Check lube oil pressure and temperature transmitters for calibration.',
    status: 'Open',
    priority: 'Medium',
    assignedTo: 'Thanakorn Rungsit',
    createdAt: '2026-05-25T08:00:00',
    updatedAt: '2026-05-25T08:00:00',
    estimatedHours: 4,
    triggeredByAlert: 'alert-004',
  },
  {
    id: 'wo-006',
    assetId: 'asset-011',
    assetName: 'Condensate Stabilizer Feed Pump P-205',
    site: 'PTT Refinery Sriracha',
    title: 'Impeller inspection — vibration source investigation',
    description: 'Inspect impeller for wear, cavitation damage, and balance. Check pump casing wear rings. Verify alignment with motor. Vibration analysis to be conducted post-reassembly.',
    status: 'Closed',
    priority: 'Medium',
    assignedTo: 'Wiroj Thongdee',
    createdAt: '2026-05-22T12:00:00',
    updatedAt: '2026-05-24T17:00:00',
    estimatedHours: 5,
    triggeredByAlert: 'alert-006',
  },
];

export const TEAM_MEMBERS = [
  { name: 'Somchai Pattana',    role: 'Senior Rotating Equipment Engineer', site: 'GSP#6 Rayong',        onCall: true },
  { name: 'Krit Wongsakul',     role: 'Pipeline Integrity Engineer',         site: 'Pipeline Chonburi',   onCall: true },
  { name: 'Nattapong Chaiya',   role: 'Process Engineer',                    site: 'GSP#4 Khanom',        onCall: false },
  { name: 'Pranee Suksombat',   role: 'Mechanical Technician',               site: 'GSP#4 Khanom',        onCall: true },
  { name: 'Thanakorn Rungsit',  role: 'Instrumentation Technician',          site: 'GSP#4 Khanom',        onCall: false },
  { name: 'Wiroj Thongdee',     role: 'Maintenance Supervisor',              site: 'PTT Refinery Sriracha', onCall: true },
];
