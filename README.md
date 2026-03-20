# GigShield — AI-Powered Parametric Income Insurance for Food Delivery Partners

> **Guidewire DEVTrails 2026 | Phase 1 Submission**
> Persona: Food Delivery Partners (Zomato / Swiggy)

---

## The Problem

India's food delivery partners are the last-mile backbone of the urban economy. But when a red-alert rain warning hits, when an AQI reading crosses 300, when a city-wide strike shuts down roads, or when the delivery app itself goes dark — these workers lose their entire day's income with zero recourse. No safety net. No appeal. Just lost wages.

GigShield changes that. We build a parametric income insurance platform that detects disruptions automatically, validates them against multiple independent signals, and pays out lost wages — instantly, without the worker ever filing a claim.

---

## Persona: Food Delivery Partner (Zomato / Swiggy)

**Who we protect:** Gig workers delivering food in Tier-1 Indian cities (Bengaluru, Mumbai, Delhi, Hyderabad, Chennai), operating on platforms like Zomato and Swiggy.

**Why food delivery specifically:**
- Income is hyper-sensitive to weather — rain directly halts outdoor deliveries
- Workers operate in predictable geographic zones, enabling hyperlocal risk modeling
- Earnings are entirely week-to-week with no employer buffer
- Disruption events (rain, AQI, curfew) are externally verifiable — perfect for parametric triggers

**Persona Scenarios:**

| Scenario | What Happens | GigShield Response |
|---|---|---|
| Red-alert rainfall in Bengaluru (Tuesday 2pm) | Worker cannot ride safely, platform order volume drops 80% | Trigger fires automatically, partial payout within minutes |
| AQI crosses 350 in Delhi (winter morning) | Platform restricts outdoor partner activity | System detects restriction + AQI threshold, auto-initiates claim |
| City-wide auto/cab strike (Pune) | Road access to pickup zones blocked | Social disruption trigger fires, worker receives coverage for blocked hours |
| Swiggy app outage (>45 min) | Worker online but cannot receive orders | Platform signal loss trigger activates, income loss quantified and paid |
| Severe network degradation in zone | Worker's device cannot maintain app connection | Network availability trigger fires after sustained signal failure |

---

## Application Workflow

```
Worker Onboarding
       │
       ▼
Risk Profiling (ML model scores worker's zone, history, platform, delivery segment)
       │
       ▼
Weekly Plan Recommendation (personalized, explained in plain language)
       │
       ▼
Policy Activation (weekly premium deducted, coverage active)
       │
       ▼
Real-Time Trigger Monitoring (continuous, passive — worker does nothing)
       │        [Mobile app runs in background, streaming device signals to backend]
       │
       ├── No disruption → week closes → worker continues
       │
       └── Disruption detected
                │
                ▼
         Multi-signal validation (weather API + device signals + platform activity)
                │
                ▼
         Fraud Risk Score computed
                │
                ├── Low risk  → Auto-approve → Instant payout
                ├── Medium    → Partial payout + async review
                └── High risk → Flagged → Manual review + worker notified
```

---

## Weekly Premium Model

GigShield operates entirely on a **weekly pricing cycle** to match the gig economy's earnings rhythm.

### Premium Calculation

```
Base Weekly Premium = 2.5% × Worker's Declared Weekly Earnings

Zone Risk Multiplier:
  - Low-risk zone (historically dry, low disruption): 0.85×
  - Medium-risk zone: 1.0×
  - High-risk zone (flood-prone, high AQI history): 1.25×

Platform Tier Adjustment:
  - Verified Zomato/Swiggy partner (6+ months): −₹5/week
  - New partner (<3 months): +₹8/week (higher uncertainty)

Final Weekly Premium = Base × Zone Multiplier + Platform Adjustment
```

**Example:** A Bengaluru Swiggy partner earning ₹4,000/week in a medium-risk zone pays approximately ₹100/week for coverage.

### Payout Structure

- **Maximum weekly payout:** 80% of the worker's average weekly earnings (rolling 4-week average)
- **Partial payouts:** Scaled to severity and verified disruption hours (not binary — see Partial Payout Logic section)
- **Cap rationale:** Prevents workers from deliberately operating in high-risk zones purely to claim insurance, while still providing meaningful income replacement

---

## Parametric Triggers

All triggers are **objective, threshold-based, and verifiable via public APIs or device signals.** No manual claim submission required from the worker.

### Trigger 1 — Extreme Rainfall

| Parameter | Source | Threshold |
|---|---|---|
| Rainfall intensity | IMD API / OpenWeatherMap | > 64.5 mm/day (IMD Red Alert) or > 15.6 mm/hr |
| Duration | Sustained measurement | ≥ 2 consecutive hours above threshold |
| Geographic scope | Worker's last known active zone | Zone-level, not city-wide |

**Payout scaling:** 100% of hourly rate × disrupted hours if Red Alert sustained. 60% if Orange Alert (35.5–64.4 mm/day).

---

### Trigger 2 — Extreme Heat

| Parameter | Source | Threshold |
|---|---|---|
| Temperature | IMD / OpenWeatherMap | ≥ 45°C (IMD heat wave declaration) |
| Duration | Sustained measurement | ≥ 3 consecutive hours |

**Payout scaling:** 70% coverage (heat reduces but doesn't eliminate delivery activity).

---

### Trigger 3 — Severe Air Quality (AQI)

| Parameter | Source | Threshold |
|---|---|---|
| AQI reading | CPCB API / IQAir | ≥ 301 (Severe category) |
| Platform restriction signal | Simulated platform API | Platform issues outdoor partner advisory |
| Duration | ≥ 4 hours in Severe band | — |

**Payout scaling:** 80% if platform advisory confirmed. 50% if AQI threshold only (no platform signal).

---

### Trigger 4 — Social Disruption (Curfew / Strike)

| Parameter | Source | Threshold |
|---|---|---|
| Curfew / shutdown order | Government RSS feeds, NDMA alerts | Official government-declared disruption |
| Zone accessibility | Traffic API (TomTom / HERE mock) | Average zone speed < 5 km/h sustained |
| Platform order volume drop | Simulated platform signal | > 70% drop in zone order volume vs baseline |

**Payout scaling:** 90% coverage — social disruptions are binary and externally confirmed.

---

### Trigger 5 — Platform Outage

| Parameter | Source | Threshold |
|---|---|---|
| App availability | Simulated Zomato/Swiggy API health signal | API response failure ≥ 45 minutes |
| Worker app status | Device signal | Worker app active, logged in, but no orders received |
| Downdetector signal | Public outage reports (mock) | Widespread report spike in worker's city |

**Payout scaling:** 85% for full outage duration. Must correlate worker's active status with outage window.

---

### Trigger 6 — Severe Network Degradation

| Parameter | Source | Threshold |
|---|---|---|
| Signal strength | Device network API (simulated) | RSSI < −100 dBm or packet loss > 40% sustained |
| Duration | Continuous measurement | ≥ 30 minutes of degraded connectivity |
| Zone corroboration | Multiple workers in zone reporting same | ≥ 3 workers in the same 500m grid cell showing degradation |

**Rationale:** This trigger is unique to our platform. A worker with no data connection cannot receive delivery requests even if physically present and willing. Zone-level corroboration prevents individual device issues from triggering payouts — it must be a network-level event.

**Payout scaling:** 60% — partial coverage since the disruption is infrastructure-level, not weather-declared.

---

## AI & ML Integration

### 1. Dynamic Risk Profiling (Premium Calculation)

**Model type:** Gradient Boosted Trees (XGBoost / scikit-learn)

**Features:**
- Worker's operating zone (lat/long cluster)
- Historical disruption frequency in that zone (past 12 months)
- Seasonal risk score (monsoon months weighted higher)
- Worker's tenure on platform
- Average weekly earnings (4-week rolling)
- Delivery segment (food vs grocery affects sensitivity differently)

**Output:** Zone risk score (0–1) → feeds into premium multiplier

---

### 2. Fraud Detection — Anomaly Detection Model

**Model type:** Isolation Forest + rule-based override layer

**Features analyzed per claim:**
- GPS coordinates + movement velocity (from device accelerometer)
- Route continuity score (is the GPS path physically plausible?)
- App activity status at time of trigger
- Network signal variation (real workers show signal fluctuation; spoofers on static devices show constant strong signal)
- Historical claim frequency for this worker
- Cluster density (how many workers claiming from the same 500m cell)
- Time-since-last-claim

**Output:** Fraud Risk Score (0–100) → routes to auto-approve / partial / flagged

---

### 3. Hyperlocal Risk Heatmap

A live, zone-level map updated weekly showing:
- **Risk layer:** flood probability, historical AQI, curfew frequency by zone
- **Demand-supply layer:** ratio of active delivery partners to estimated order volume per zone

The demand-supply layer is our differentiator. As workers naturally migrate toward low-risk zones during disruptions, some zones become underserved. Workers willing to operate in higher-risk zones can see this gap and make an informed decision — knowing GigShield covers them if a trigger fires.

---

### 4. Personalized Plan Recommendation Engine

**Model type:** Rule-based scoring + simple collaborative filtering

When a worker onboards, the system:
1. Identifies their operating zone cluster
2. Pulls that zone's historical disruption profile
3. Scores 3 plan tiers (Basic / Standard / Plus) against their earnings and zone risk
4. Recommends the best-fit plan with a plain-language explanation: *"Your zone sees an average of 4 red-alert rain days per monsoon month. The Standard plan covers you for up to ₹3,200/week during these events at ₹110/week."*

This removes the financial literacy barrier — workers don't need to understand parametric insurance to benefit from it.

---

## Smart Partial Payout Logic

Payouts are never binary (full or nothing). Our model weighs:

| Factor | Weight |
|---|---|
| Trigger severity (Red vs Orange vs advisory) | 40% |
| Duration of verified disruption | 30% |
| Worker's active status during disruption window | 20% |
| Zone corroboration (other workers affected) | 10% |

**Example:** Rain trigger fires (Orange Alert, 2.5 hours). Worker was active on app. 4 other workers in zone also affected. → Payout = 68% of hourly rate × 2.5 hours.

---

## Adversarial Defense & Anti-Spoofing Strategy

> *This section addresses the coordinated GPS spoofing attack scenario identified in the Market Crash compliance update.*

### The Attack Pattern

A syndicate of workers uses GPS spoofing apps to fake their location inside a red-alert weather zone while physically staying home, triggering false parametric payouts at scale. Simple GPS verification is insufficient against this attack because the coordinates look legitimate.

### Our Defense: Multi-Layer Signal Fusion

We do not trust any single signal. Every claim is validated against **six independent data layers** — an attacker must spoof all six simultaneously, which is practically infeasible.

**Layer 1 — Movement Physics**
Real delivery workers show continuous, physically plausible movement. Our accelerometer-based movement validator checks:
- Is the device actually moving? (static device = spoofer flag)
- Is the movement speed consistent with riding a two-wheeler in the reported conditions?
- Are there GPS coordinate jumps that violate physical travel time? (teleportation detection)

**Layer 2 — Network Signal Fingerprinting**
A spoofed GPS location on a static device at home shows a stable, strong network signal from a fixed cell tower. A real worker in a disrupted zone shows:
- Signal fluctuation as they move between towers
- Possible degradation consistent with the weather event
- Cell tower ID changes over time

Our system logs cell tower ID sequences. A worker claiming to be in Zone A but whose device is pinging a tower in Zone B is immediately flagged.

**Layer 3 — Platform Activity Correlation**
We correlate with simulated platform signals:
- Was the worker's app receiving delivery requests (or attempting to) during the disruption window?
- Did the worker's acceptance rate drop to zero before the trigger fired, or only after? (pre-emptive spoofing = suspicious)
- Is there a mismatch between the claimed disruption hours and the worker's last logged delivery attempt?

**Layer 4 — Behavioral Baseline Deviation**
Each worker builds a behavioral profile over time: typical working hours, usual zones, average delivery frequency. Our Isolation Forest model flags claims that deviate significantly from this baseline.

Example flags:
- Worker who never operates in North Bengaluru suddenly claims from a North Bengaluru flood zone
- Worker claims during hours they have never historically worked
- Sudden first-time claim immediately after onboarding (no baseline established)

**Layer 5 — Coordinated Fraud Ring Detection**
The most powerful defense against syndicate attacks. We monitor:
- **Spatial clustering:** > 5 claims from workers within a 200m radius in the same 30-minute window triggers a cluster review
- **Temporal synchronization:** Claims filed within seconds of each other across a zone suggest coordinated triggering (real workers experience disruption at different moments)
- **Social graph analysis:** Workers who onboarded within the same 48-hour window, or share a device fingerprint component, are flagged as a potential coordinated group

**Layer 6 — External Verification Cross-Check**
Every claim is cross-checked against:
- IMD / weather API data for the specific zone and time window
- Traffic API showing actual road conditions
- CPCB AQI readings for the zone
- (For platform outage claims) The outage window must be confirmed by the platform health signal

A worker claiming rain disruption in a zone that recorded 0mm rainfall during that window is automatically rejected regardless of GPS.

---

### Fraud Risk Scoring

Each claim receives a **Fraud Risk Score (FRS)** from 0–100 computed by the Isolation Forest model weighted with the rule-based layer:

| FRS Range | Classification | Action |
|---|---|---|
| 0–30 | Low risk | Auto-approve → instant payout |
| 31–60 | Medium risk | Partial payout (70%) released immediately + async human review within 24h |
| 61–80 | High risk | Payout held → worker notified → 48h review window |
| 81–100 | Fraud detected | Claim rejected → worker flagged → repeat offenders suspended |

---

### UX Balance: Protecting Honest Workers

Our most important design principle: **an honest worker experiencing a genuine disruption must never feel punished by our fraud detection.**

**Grace thresholds for real-world messiness:**
- GPS drift of up to 150m is accepted (cheap smartphones have poor GPS accuracy)
- Network signal can drop briefly without triggering a spoofer flag (30-second grace window)
- A worker who moves out of the disrupted zone mid-event still gets prorated coverage for the time they were in it

**Partial payout as default for uncertainty:**
When signals are mixed — rain confirmed but GPS slightly inconsistent — we default to a partial payout rather than rejection. The worker gets something immediately. The review happens asynchronously without blocking their payment.

**Worker-facing transparency:**
Every payout (or reduction) comes with a plain-language explanation: *"Your claim was partially approved. Rain was confirmed in your zone. We detected a brief GPS inconsistency which reduced your payout by 20%. If you believe this is an error, tap here to raise a review."*

**Appeal mechanism:**
Any flagged or rejected claim can be appealed. A human reviewer is assigned within 48 hours. Workers are never permanently blocked without human review confirmation.

---

## Tech Stack

GigShield uses a split-surface architecture: a **React Native mobile app** for workers (required for native sensor access) and an **Angular web dashboard** for insurers and admins.

| Layer | Technology | Rationale |
|---|---|---|
| Worker app | React Native (iOS + Android) | Native access to accelerometer, GPS, cell tower ID, network signal strength — all required for fraud detection and trigger validation |
| Admin / insurer dashboard | Angular (TypeScript, web) | Policy oversight, loss ratios, predictive analytics, claim review queue — no sensor access needed |
| Backend | Python + FastAPI | REST APIs consumed by both the mobile app and web dashboard |
| ML / AI | scikit-learn (XGBoost, Isolation Forest), TensorFlow (future phases) | Risk profiling, dynamic premium calculation, fraud scoring |
| Database | PostgreSQL (worker profiles, policies, claims) | — |
| External APIs | OpenWeatherMap (weather triggers), CPCB API (AQI), TomTom / HERE mock (traffic), IMD feeds | — |
| Payment (mock) | Razorpay test mode / UPI simulator | — |
| Platform signals | Simulated Zomato/Swiggy API (mock server) | — |
| DevOps | GitHub (this repo), Docker (Phase 2+) | — |

---

## Repository Structure (Planned)

```
gigshield/
├── backend/
│   ├── main.py                   # FastAPI entry point
│   ├── routers/
│   │   ├── workers.py            # Onboarding, profiles
│   │   ├── policies.py           # Plan management
│   │   ├── claims.py             # Trigger monitoring, claim processing
│   │   └── payouts.py            # Payout engine
│   ├── ml/
│   │   ├── risk_model.py         # XGBoost premium calculator
│   │   ├── fraud_model.py        # Isolation Forest + rule layer
│   │   └── heatmap.py            # Zone risk scoring
│   └── services/
│       ├── weather.py            # OpenWeatherMap integration
│       ├── aqi.py                # CPCB API integration
│       └── platform_mock.py      # Simulated Zomato/Swiggy signals
│
├── mobile/                       # React Native — worker-facing app
│   └── src/
│       ├── screens/
│       │   ├── Onboarding/
│       │   ├── Dashboard/        # Active coverage, payout status
│       │   ├── Policy/           # View/manage weekly plan
│       │   └── Claims/           # Claim status + appeal
│       ├── sensors/
│       │   ├── accelerometer.ts  # Movement validation
│       │   ├── gps.ts            # Location + route continuity
│       │   └── network.ts        # Signal strength + cell tower ID
│       └── services/
│           └── api.ts            # FastAPI client
│
├── dashboard/                    # Angular — admin/insurer web app
│   └── src/app/
│       ├── policies/             # Active policy overview
│       ├── claims/               # Claim review queue + FRS scores
│       ├── analytics/            # Loss ratios, heatmap, predictions
│       └── fraud/                # Flagged claims + syndicate alerts
│
└── README.md
```

---

## Demo Video

https://drive.google.com/file/d/1FlkcfdBvSvGOHDnQs9K8a5vWXxGHqFk3/view?usp=sharing

The video covers:
1. The problem (30s) — real income loss scenario for a Swiggy partner
2. GigShield's approach (30s) — parametric triggers + zero-touch claims
3. The hyperlocal heatmap concept (20s) — risk zones + demand gaps
4. The anti-spoofing strategy (20s) — why multi-signal validation matters
5. Tech stack and phase plan (20s)

---
