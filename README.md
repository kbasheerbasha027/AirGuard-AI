# AirGuard AI — Next-Generation Urban Air Quality Intelligence Platform

> **PromptWars Challenge 6: Urban Air Quality Assistant**  
> *Breathe Smart. Stay Protected.*

![AirGuard AI Logo](/public/icon.svg)

---

## 🎯 Executive Summary & Problem Solved

Every winter across major urban basins and the Indo-Gangetic Plains (Delhi NCR, Hyderabad, Lahore, Beijing, Central Valley), millions of families are exposed to hazardous winter smog (AQI > 350+). Current air quality tools merely report numbers (`AQI: 384 — Hazardous`) without offering actionable, personalized advice or explaining the direct mathematical impact of protective choices.

**AirGuard AI** is a next-generation environmental intelligence platform that bridges this gap. It provides:
1. **AI Clean Air Route Planner:** Samples real-time particulate concentrations along transport corridors to find paths with up to 45% lower inhaled pollution dosage.
2. **AI Family Air Guardian:** Generates hour-by-hour diurnal protection regimens tailored to children, asthmatics, pregnant women, and elders, with a transparent **"AI Under the Hood"** inspection panel.
3. **What-If Impact Simulator:** Allows citizens and policymakers to model the direct health and emissions impact of habit shifts and municipal interventions in real time.
4. **Winter-Smog Stagnation Sentinel:** Detects surface cold-pool thermal inversions and calm boundary layers using live meteorology.
5. **Daily "Breath Budget":** A memorable 0–100 personal clean air resilience score that recalculates dynamically based on daily choices.
6. **Transparent Scientific Grounding:** Converts PM2.5 dosages into Berkeley Earth cigarette equivalents and CO2 kilograms saved with unit-tested formulas.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client ["Frontend Application (React 18 + Vite + Tailwind + Framer Motion)"]
        UI["Design System (Forest & Mint Palette, Dark Theme)"]
        Nav["Navigation & Command Palette (Ctrl+K)"]
        Onboarding["3-Step Onboarding (Location, Family, Lifestyle)"]
        
        subgraph Views ["12 Specialized Views"]
            V1["Overview & Breath Budget Ring"]
            V2["Live Air Quality & Smog Detector"]
            V3["Pollution Heatmap & Hotspots (Leaflet)"]
            V4["AI AirGuard Assistant (Voice & Multilingual)"]
            V5["Clean Air Route Planner (OSRM Corridor)"]
            V6["Family Air Guardian (GenAI Protocol)"]
            V7["Pollution Forecast & Best Window Planner"]
            V8["What-If Impact Simulator"]
            V9["Indoor Air Lab & AI Home Scan"]
            V10["Community Reports & Neighborhood Pledge"]
            V11["EcoGuard Challenges & Leaderboard"]
            V12["Settings & Backend AI Connection"]
        end
    end

    subgraph Server ["Backend API (Node.js + Express)"]
        HealthAPI["/api/health"]
        ReportsAPI["/api/reports (CRUD + Persistence)"]
        AIProxy["/api/ai/chat, family-plan and vision (OpenAI Responses API)"]
    end

    subgraph ExternalFeeds ["Real-Time Environmental Data Feeds"]
        OpenMeteoAQI["Open-Meteo Air Quality API (Hourly PM2.5, PM10, CO, NO2, O3, SO2)"]
        OpenMeteoWeather["Open-Meteo Weather API (Temp, Humidity, Wind, Pressure)"]
        Geocoding["Open-Meteo Geocoding (Global + Indian Metros)"]
        OSRM["OSRM Pathfinding Engine (Driving, Cycling, Walking)"]
        OpenAI["OpenAI Responses API (text and vision)"]
    end

    Client -->|REST / Direct CORS| OpenMeteoAQI
    Client -->|REST / Direct CORS| OpenMeteoWeather
    Client -->|REST / Direct CORS| Geocoding
    Client -->|REST / Direct CORS| OSRM
    Client -->|Backend proxy only| OpenAI
    Client <-->|REST API| Server
```

---

## 🔬 Scientific Methodology & Impact Formulas

All metrics displayed in AirGuard AI are strictly formula-grounded and unit-tested:

### 1. Berkeley Earth Cigarette Equivalence Rule
*Source: Muller & Muller (Berkeley Earth, 2015).*  
Inhaling 22 µg/m³ of PM2.5 over 24 hours transfers an equivalent particulate toxicity burden comparable to smoking one commercial cigarette:
$$\text{Cigarettes Inhaled} = \frac{\text{PM2.5 } [\mu\text{g/m}^3] \times (\text{Hours} / 24)}{22}$$

### 2. Respiratory Dosage Avoided
Quantifies particulate matter prevented from depositing in deep bronchial capillaries when wearing an N95 (practical factor 85%) or taking a clean route:
$$\text{Dosage Avoided } [\mu\text{g/m}^3 \cdot \text{h}] = (\text{Baseline PM2.5} - \text{Mitigated PM2.5}) \times \text{Duration [h]}$$

### 3. Transport Modal Shift Emissions (ARAI & CPCB Baseline)
Shifting from a solo internal combustion car (150g $\text{CO}_2$/km) to urban metro transit (~15g $\text{CO}_2$/km):
$$\text{CO}_2 \text{ Saved [kg]} = \text{Distance [km]} \times 0.135$$
$$\text{Fuel \& Maintenance Saved [INR]} = \text{Distance [km]} \times \text{₹}8$$

### 4. Atmospheric Inversion & Stagnation Index
Boundary layer meteorology calculation:
- Calm surface winds ($< 6\text{ km/h}$)
- Low ambient temperature ($< 15^\circ\text{C}$)
- High relative humidity ($> 70\%$)
- Traps primary emissions below a thermal ceiling ($< 300\text{m}$), causing exponential surface accumulation.

---

## ⚡ Key Innovation Features

| Feature | Ordinary AQI Website | AirGuard AI Platform |
|---|---|---|
| **Data Scope** | Single raw AQI number | Multi-pollutant breakdown + live boundary meteorology (wind, pressure, humidity) |
| **Winter Smog** | No explanation | Automated Thermal Inversion Diagnostic explaining stagnation |
| **Navigation** | None | Real-time corridor sampling: Fastest vs Shortest vs Clean Air routes |
| **Family Protection** | Generic advice | Per-member thresholds, Zod-validated hour-by-hour diurnal routine |
| **Explainability** | Black box | "Show AI Under the Hood" inspector displaying injected prompt & raw JSON |
| **Ventilation** | "Stay indoors" | Best Window Planner pinpointing exact 90-minute solar aeration windows |
| **Citizen Science** | Static map | AI Pollution Detective (scene vision analysis) + Neighborhood Pledges |
| **Language** | English only | Trilingual: English, Hindi (हिन्दी), Telugu (తెలుగు) |
| **Accessibility** | Mouse only | Command palette (Ctrl+K), Web Speech voice input & read-aloud |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ (tested on Node v20/v24)
- npm or pnpm

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd airguard-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   ```bash
   cp .env.example .env
   ```
   Configure your OpenAI credentials on the backend (never in Vite or the browser):
   ```env
   OPENAI_API_KEY=
   OPENAI_MODEL=gpt-5.5
   PORT=3001
   ```
   > **Note:** AirGuard AI includes an intelligent fallback rule engine that produces rich, validated responses even without an external API key!

4. **Run Unit Tests:**
   ```bash
   npm test
   ```
   *Runs 7 test suites validating Berkeley Earth formulas, stagnation indexes, dosage metrics, and Zod schemas.*

5. **Start Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

6. **Start Full Full-Stack Mode (Backend + Frontend):**
   ```bash
   npm start
   ```

---

## 🎬 3:30 Hackathon Demonstration Script

Follow this structured flow for video demos or live presentations:

- **0:00 - 0:25 | The Problem:**
  - *"Every winter, 50 million citizens in urban basins inhale toxic smog. Ordinary dashboards display a scary red number—380 AQI—and leave families helpless. AirGuard AI turns passive anxiety into active environmental protection."*
- **0:25 - 0:55 | Live Intelligence & Inversion Sentinel:**
  - Open `http://localhost:5173`.
  - Point to the live **AqiGauge** and **Winter Smog Detector**.
  - Show the plain-language explanation: *"Surface temperature inversion ceiling is sealing tailpipe emissions under 3.4 km/h calm winds."*
- **0:55 - 1:35 | Signature Demo 1 — Clean Air Route Planner:**
  - Navigate to **Clean Air Routes**.
  - Toggle between Driving and Cycling.
  - Show the 3 computed corridors on the Leaflet map.
  - Highlight the route comparison table: *"The Clean Air route adds 6 minutes of travel time but cuts inhaled PM2.5 dosage by 42% by routing along tree canopies."*
- **1:35 - 2:20 | Signature Demo 2 — Family Air Guardian & "AI Under The Hood":**
  - Navigate to **Family Air Guardian**.
  - Show profiles for child *Aarav* (asthma) and grandmother *Meera* (hypertension).
  - Click **"Show AI Under The Hood"**: show the exact injected live telemetry and validated JSON.
  - Add or edit a member to demonstrate dynamic recomputation.
- **2:20 - 2:55 | Signature Demo 3 — What-If Impact Simulator & Breath Budget:**
  - Navigate to **Impact Simulator**.
  - Adjust sliders (Metro instead of Car, N95 mask, Bedroom Purifier).
  - Watch the **Breath Budget score jump live from 44 to 88**.
  - Point out the cigarette equivalent avoided and fuel savings.
- **2:55 - 3:20 | Community Watch & AI Pollution Detective:**
  - Open **Community Reports** -> **AI Detective**.
  - Upload an outdoor scene photo; watch AI classify the smoke plume and pre-fill a verified incident report.
- **3:20 - 3:30 | Conclusion & Share Card:**
  - Click **Report Card** in the top navigation.
  - Show the canvas-generated PNG card ready for WhatsApp/LinkedIn with 1-click download.
  - Conclude: *"AirGuard AI: Breathe Smart. Stay Protected."*

---

## 🌐 Deployment Guidelines

- **Frontend (Vercel / Netlify):**
  - Build command: `npm run build`
  - Output directory: `dist`
  - Zero API keys needed on frontend.
- **Backend (Render / Railway / Fly.io / Node Server):**
  - Start command: `node server/index.js`
  - Set `OPENAI_API_KEY` and `OPENAI_MODEL=gpt-5.5` in the backend environment. Keep credentials off Vercel.
  - Configure `VITE_API_URL` on Vercel to the deployed backend URL.

---

## 📜 License & Credits

Built for **PromptWars Challenge 6: Urban Air Quality Assistant**.
- Environmental Telemetry: [Open-Meteo Air Quality & Weather API](https://open-meteo.com/)
- Map Data & Tiles: [OpenStreetMap](https://www.openstreetmap.org/) & CartoDB
- Pathfinding: [Project OSRM](http://project-osrm.org/)
- AI Reasoning: OpenAI Responses API (official OpenAI SDK; backend only)
- Epidemiological Model: Berkeley Earth (Muller & Muller, 2015)

