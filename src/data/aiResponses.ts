export interface AIResponse {
  keywords: string[];
  response: string;
}

export const AI_RESPONSES: AIResponse[] = [
  {
    keywords: ['most at risk', 'highest risk', 'failing soon', 'about to fail', 'worst', 'critical asset'],
    response: `**Top 2 assets requiring immediate attention:**

**1. Onshore Pipeline PL-14** (Pipeline Chonburi) — Health: 29/100 — RUL: 3 days
Pressure has dropped 18 bar over the past 6 hours. Temperature signature consistent with a Joule-Thomson leak effect. This is a P1 incident. Work order WO-002 is currently In Progress.

**2. Hyper Compressor K10-A** (GSP#6 Rayong) — Health: 34/100 — RUL: 5 days
Vibration at 10.8 mm/s — 52% above the Wachel critical threshold of 7.1 mm/s. Bearing race defect pattern confirmed. Emergency inspection WO-001 is open and awaiting dispatch.

Both assets require intervention within the next 24–72 hours to prevent unplanned shutdown.`,
  },
  {
    keywords: ['gsp#4', 'gsp 4', 'khanom', 'gas separation plant 4'],
    response: `**GSP#4 Khanom — Site Health Summary:**

| Asset | Health | Status | RUL |
|---|---|---|---|
| Feed Gas Compressor C-201 | 61/100 | ⚠️ Warning | 22 days |
| Propane Refrigeration Compressor C-301 | 82/100 | ✅ Healthy | 74 days |
| LPG Product Pump P-401 | 55/100 | ⚠️ Warning | 18 days |
| Deethanizer Reboiler E-302 | 43/100 | ⚠️ Warning | 12 days |

**Active Alerts:** 3 (1× P2 on C-201, 1× P2 on E-302, 1× P2 on P-401)
**Open Work Orders:** 3 (WO-003, WO-004, WO-005)

Primary concern: E-302 reboiler has the shortest RUL at 12 days and is causing column efficiency loss. Recommend prioritising scheduled cleaning.`,
  },
  {
    keywords: ['gsp#6', 'gsp 6', 'rayong', 'gas separation plant 6'],
    response: `**GSP#6 Rayong — Site Health Summary:**

| Asset | Health | Status | RUL |
|---|---|---|---|
| Hyper Compressor K10-A | 34/100 | 🔴 Critical | 5 days |
| Gas-Gas HX E-201 | 72/100 | ✅ Healthy | 48 days |
| Gas Separator V-101 | 91/100 | ✅ Healthy | 180 days |
| Cold Box HX-501 | 84/100 | ✅ Healthy | 88 days |

**Active Alerts:** 1 critical (P1 on K10-A)
**Site Risk Level: HIGH** — K10-A failure would halt Line 3 production entirely.

Immediate action recommended on K10-A. The rest of the site is in good condition.`,
  },
  {
    keywords: ['pipeline', 'chonburi', 'pl-14', 'ol-7', 'pipeline segment'],
    response: `**Pipeline Chonburi — Site Health Summary:**

| Asset | Health | Status | RUL |
|---|---|---|---|
| Offshore Pipeline OL-7 | 77/100 | ✅ Healthy | 110 days |
| Onshore Pipeline PL-14 | 29/100 | 🔴 Critical | 3 days |

**Active Alerts:** 1 critical (P1 on PL-14)
**Work Order WO-002** is In Progress — inline inspection team deployed.

PL-14 is the most urgent asset across the entire PTT fleet right now. The pressure anomaly suggests a possible micro-perforation due to external corrosion. Isolation and bypass should be evaluated if pressure continues to drop.`,
  },
  {
    keywords: ['refinery', 'sriracha', 'refinery sriracha'],
    response: `**PTT Refinery Sriracha — Site Health Summary:**

| Asset | Health | Status | RUL |
|---|---|---|---|
| Crude Oil Transfer Pump P-102 | 88/100 | ✅ Healthy | 95 days |
| Condensate Stabilizer Pump P-205 | 66/100 | ⚠️ Warning | 31 days |

**Active Alerts:** 1 acknowledged (P3 on P-205)
**Overall Site Health: 77/100 — Moderate**

P-205 impeller wear is a known issue; WO-006 has been closed after inspection. Monitor vibration levels — if they exceed 6.0 mm/s, escalate to P1.`,
  },
  {
    keywords: ['compressor', 'compressors', 'k10', 'rotating equipment'],
    response: `**Compressor Fleet Status:**

| Compressor | Site | Health | Vibration | Status |
|---|---|---|---|---|
| K10-A | GSP#6 Rayong | 34/100 | 10.8 mm/s 🔴 | Critical |
| C-201 | GSP#4 Khanom | 61/100 | 2.9 mm/s ⚠️ | Warning |
| C-301 | GSP#4 Khanom | 82/100 | 1.4 mm/s ✅ | Healthy |

**Fleet vibration Wachel limit:** 7.1 mm/s (critical)

K10-A is the only compressor in the critical zone. C-201's bearing temperature has been trending up +28°C over 12 hours — keep watch. C-301 is running clean.`,
  },
  {
    keywords: ['vibration', 'wachel', 'bearing'],
    response: `**Vibration Analysis Across Fleet:**

Assets currently breaching vibration thresholds:

🔴 **K10-A** — 10.8 mm/s (Wachel critical: 7.1 mm/s) — **+52% over limit**
⚠️ **P-205** — 5.3 mm/s (warning: 3.5 mm/s) — 51% over warning
⚠️ **P-401** — 4.1 mm/s (warning: 3.5 mm/s) — 17% over warning
⚠️ **C-201** — 2.9 mm/s (warning: 4.5 mm/s) — within warning band, trending up

All other assets are within nominal vibration limits. PredictIQ recommends scheduling vibration analysis scans for P-205 and P-401 within the next 2 weeks.`,
  },
  {
    keywords: ['heat exchanger', 'fouling', 'e-302', 'reboiler', 'thermal'],
    response: `**Heat Exchanger Status:**

| Heat Exchanger | Site | Health | Temp | Status |
|---|---|---|---|---|
| E-302 Reboiler | GSP#4 Khanom | 43/100 | 200°C ⚠️ | Warning |
| E-201 Gas-Gas HX | GSP#6 Rayong | 72/100 | 155°C ✅ | Healthy |
| HX-501 Cold Box | GSP#6 Rayong | 84/100 | -42°C ✅ | Healthy |

**E-302** is the primary concern — fouling has reduced heat transfer efficiency causing outlet temperatures 22°C above baseline. This is reducing deethanizer column yield. WO-003 has been raised for acid cleaning.`,
  },
  {
    keywords: ['pump', 'pumps', 'p-401', 'p-102', 'p-205', 'seal'],
    response: `**Pump Fleet Status:**

| Pump | Site | Health | Vibration | Status |
|---|---|---|---|---|
| P-401 LPG Pump | GSP#4 Khanom | 55/100 | 4.1 mm/s ⚠️ | Warning |
| P-102 Crude Pump | PTT Refinery | 88/100 | 1.1 mm/s ✅ | Healthy |
| P-205 Condensate Pump | PTT Refinery | 66/100 | 5.3 mm/s ⚠️ | Warning |

P-401 has a confirmed mechanical seal leak (WO-004 in progress). P-205 has suspected impeller wear (WO-006 closed — monitor). P-102 is healthy after recent overhaul.`,
  },
  {
    keywords: ['fleet health', 'overall health', 'summary', 'overview', 'status of all', 'all assets'],
    response: `**PTT Fleet Health Summary — May 26, 2026:**

🔴 **Critical (2 assets):** K10-A, PL-14
⚠️ **Warning (5 assets):** C-201, P-401, E-302, P-205, PL-14
✅ **Healthy (5 assets):** C-301, P-102, E-201, OL-7, V-101, HX-501

**Average Fleet Health Score: 65.2 / 100**
**Active P1 Alerts: 2** | Active P2 Alerts: 3 | P3 Alerts: 2
**Open Work Orders: 3** | In Progress: 2 | Closed: 1

The fleet's most vulnerable segment is the **pipeline network and GSP#6 Rayong compressor bay**. If no intervention occurs on K10-A and PL-14 in the next 24–72 hours, PTT risks unplanned production loss across Line 3 and the Bang Pakong transmission corridor.`,
  },
  {
    keywords: ['work order', 'maintenance ticket', 'wo-001', 'wo-002', 'open work orders'],
    response: `**Open Work Orders:**

🔴 **WO-001** — K10-A Bearing Inspection (GSP#6 Rayong) — Priority: Critical — Assigned: Somchai Pattana — Status: Open
🔴 **WO-002** — PL-14 Pressure Investigation (Pipeline Chonburi) — Priority: Critical — Assigned: Krit Wongsakul — Status: In Progress
🟠 **WO-003** — E-302 Tube Cleaning (GSP#4 Khanom) — Priority: High — Assigned: Nattapong Chaiya — Status: Open
🟠 **WO-004** — P-401 Seal Replacement (GSP#4 Khanom) — Priority: High — Assigned: Pranee Suksombat — Status: In Progress
🟡 **WO-005** — C-201 Lube Oil Service (GSP#4 Khanom) — Priority: Medium — Assigned: Thanakorn Rungsit — Status: Open

WO-001 and WO-002 are highest priority — both address P1 alerts with sub-72hr failure windows.`,
  },
  {
    keywords: ['predict', 'prediction', 'when will', 'time to failure', 'rul', 'remaining useful life'],
    response: `**Remaining Useful Life (RUL) Predictions:**

| Asset | RUL | Predicted Date |
|---|---|---|
| PL-14 Pipeline | **3 days** 🔴 | May 29, 2026 |
| K10-A Compressor | **5 days** 🔴 | May 31, 2026 |
| E-302 Reboiler | **12 days** ⚠️ | Jun 7, 2026 |
| P-401 LPG Pump | **18 days** ⚠️ | Jun 13, 2026 |
| C-201 Compressor | **22 days** ⚠️ | Jun 17, 2026 |
| P-205 Pump | **31 days** ⚠️ | Jun 26, 2026 |

RUL estimates are computed from sensor trend extrapolation using a linear degradation model with 90% confidence intervals. Actual failure may occur sooner under peak load conditions.`,
  },
  {
    keywords: ['cost', 'savings', 'roi', 'maintenance cost', 'budget'],
    response: `**Maintenance Cost Intelligence:**

By detecting the K10-A bearing defect early, PredictIQ has prevented an estimated **unplanned shutdown cost of ฿8.2M** (emergency repair + lost production on Line 3 for 3–5 days).

**Cost comparison:**
- Planned bearing replacement (now): ~฿320,000
- Emergency repair after catastrophic failure: ~฿8,500,000
- Savings: **฿8,180,000 (96% reduction)**

Since platform deployment, estimated total maintenance cost avoidance: **฿24.7M** across 6 assets over 90 days. Emergency maintenance as % of total maintenance: down from 62% → 18%.`,
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'how are you'],
    response: `Hello! I'm **PredictIQ**, your AI maintenance intelligence assistant for PTT PLC's operational fleet.

I have real-time awareness of all 12 assets across your 4 sites. Right now, there are **2 critical assets** requiring immediate attention.

Here are some things you can ask me:
- *"Which assets are most at risk?"*
- *"What's the status of GSP#4 Khanom?"*
- *"Show me all vibration anomalies"*
- *"When will K10-A fail?"*
- *"What are the open work orders?"*

How can I help you today?`,
  },
  {
    keywords: ['k10', 'k10-a', 'asset-001'],
    response: `**Hyper Compressor K10-A — Deep Dive:**

**Current Status: 🔴 CRITICAL**
- Health Score: 34/100
- Remaining Useful Life: ~5 days
- Vibration: 10.8 mm/s (Wachel critical limit: 7.1 mm/s)
- Bearing temperature: 106°C (trending up +18°C over 24h)
- Installed: 2008 | Manufacturer: Burckhardt Compression

**Root Cause Analysis:**
The vibration frequency signature shows a dominant component at ~3.8× running speed — consistent with a bearing outer race defect (BPFO pattern). The progressive nature of vibration increase over 48 hours suggests the defect is propagating.

**Recommended Actions:**
1. Dispatch Somchai Pattana for bearing inspection (WO-001 already raised)
2. Consider reducing operating speed by 15% to extend safe operating window
3. Pre-order replacement bearings: Bearing SKF 6320/C3 × 2 units
4. If vibration exceeds 14 mm/s, initiate controlled shutdown`,
  },
  {
    keywords: ['pl-14', 'pipeline pl', 'asset-009', 'bang pakong'],
    response: `**Onshore Pipeline PL-14 — Deep Dive:**

**Current Status: 🔴 CRITICAL**
- Health Score: 29/100
- Remaining Useful Life: ~3 days
- Pressure: 32 bar (minimum threshold: 40 bar)
- Pressure drop rate: 3 bar/hour
- Temperature anomaly: -4°C at kilometre marker 14.2 (Joule-Thomson signature)

**Root Cause Analysis:**
The localised temperature drop at KM 14.2 combined with sustained pressure decline strongly indicates a micro-perforation or weld seam failure due to external corrosion. The pipe was installed in 2003 and last externally inspected in Dec 2025. Coating degradation was flagged as a risk at that inspection.

**Recommended Actions:**
1. Krit Wongsakul team is currently performing UT wall thickness checks (WO-002 In Progress)
2. Consider partial load reduction on this segment — re-route via OL-7 if possible
3. Prepare for isolation at nearest block valve stations
4. Alert PTTEP upstream production team of potential transmission constraint`,
  },
];

export const SUGGESTED_PROMPTS = [
  "Which assets are most at risk?",
  "GSP#4 Khanom status",
  "Show all vibration anomalies",
  "When will K10-A fail?",
  "Open work orders",
  "Fleet health summary",
  "Maintenance cost savings",
];

export const FALLBACK_RESPONSE = `I don't have a specific answer for that query in my knowledge base. Try asking about:

- A specific **site** (e.g., "GSP#4 Khanom status")
- A specific **asset** (e.g., "Tell me about K10-A")
- **Asset types** (e.g., "Compressor status", "Pump health")
- **Failure predictions** (e.g., "Which assets are failing soon?")
- **Work orders** (e.g., "Open work orders")
- **Maintenance costs** or **fleet summary**

You can also navigate directly to the Assets or Alerts pages for full detail views.`;
