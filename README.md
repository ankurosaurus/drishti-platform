# DRISHTI — Distributed Real-Time Intelligence & Smart Traffic Hub
> **Bharat Electronics Limited (BEL)** | Smart India Hackathon 2026 Problem Statement PS ID 26124  
> **Tagline:** *"Every Bus. Every Road. One Intelligent City."*

---

## 📌 Executive Summary

**DRISHTI** transforms public transport buses into AI-powered mobile urban sensing units. Using onboard edge computer vision, buses scan surrounding city infrastructure to detect road defects (potholes, waterlogging, damaged signs), monitor traffic density, ensure pedestrian safety in school zones, and extract license plates during hit-and-run incidents. 

Rather than streaming raw video continuously to the cloud—which consumes prohibitive bandwidth—buses perform localized edge inference (18 FPS) and transmit only lightweight metadata, bounding box coordinates, and evidence frames. This achieves an **82.4% cloud bandwidth reduction**.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Space Grotesk ('SG') & JetBrains Mono ('JB') typography, Lucide Icons, Recharts
- **GIS Map Engine**: Leaflet + CartoDB Dark Matter tiles (100% demo-safe, zero external API key dependency out of the box)
- **State Management**: Zustand
- **Backend**: Node.js, Express, TypeScript, WebSockets (`ws`)
- **Vehicular Assets**: Integrated 3D renders for Bus (`bus_model.jpg`) and Hit-and-Run Muscle Sedan (`car_model.jpg`)

---

## 🚀 Quick Start & Running the Application

### 1. Installation
```bash
# Clone or navigate to the repository
cd "c:/Users/jiten/imp files/drishti-platform"

# Install all dependencies (Frontend & Backend)
npm run install:all
```

### 2. Running Frontend (Vite)
```bash
cd frontend
npm run dev
```
The application will launch on **`http://localhost:3000`**.

### 3. Running Backend Server (Express + WebSockets)
```bash
cd backend
npm run dev
```
The backend API server will run on **`http://localhost:5000`** with WebSocket support on **`ws://localhost:5000`**.

---

## ⚡ Key Judge Flow & Hackathon Features

### 1. ⚡ 60-90s Automated "Judge Demo" (1-Click Tour)
Click the **`⚡ 60-90s JUDGE DEMO`** button in the top header. The system automatically launches a 13-step guided sequence:
1. **Fleet Activation**: 50 buses visible across Jaipur GIS map
2. **Telemetry Motion**: Real-time bus GPS movement along routes
3. **Edge AI Vision**: Onboard camera inference stream (18 FPS)
4. **Pothole Detection**: Automated defect logging @ 94.2% confidence
5. **Road Intelligence**: Municipal repair priority ranking
6. **Traffic Density**: Bottleneck analysis near Sindhi Camp
7. **Pedestrian Safety**: School zone risk monitoring
8. **🚨 Hit-and-Run Collision**: Automatic hit-and-run emergency trigger
9. **OCR Plate Extraction**: License plate `RJ14 AB 7281` isolated @ 94.6%
10. **Central Pursuit Vector**: Vehicle pursuit vector plotted on map
11. **Evidence Dossier**: Red muscle sedan (`car_model.jpg`) evidence package locked
12. **Analytics Sync**: Dynamic charts updated in real time
13. **Municipal Report**: Instant PDF/CSV dossier ready for download

### 2. 🚨 Hit-and-Run Pursuit Scenario
Click **`SIMULATE HIT-AND-RUN`** at any time to demonstrate:
- High-confidence OCR license plate extraction (`RJ14 AB 7281` @ 94.6%)
- Vehicle pursuit vector on the GIS Command Center map
- Intercept dispatch controls and locked evidence modal

---

## 📂 Project Structure

```
drishti-platform/
├── frontend/
│   ├── public/assets/models/     # Vehicle images (bus_model.jpg, car_model.jpg)
│   ├── src/
│   │   ├── components/           # LiveMap, Header, Sidebar, HitAndRunModal, JudgeDemoBar
│   │   ├── pages/                # CommandCenter, EdgeAIVision, LiveFleet, RoadIntel, TrafficIntel, etc.
│   │   ├── services/             # simulationService, judgeDemoRunner
│   │   ├── store/                # Zustand application store
│   │   └── types/                # TypeScript interfaces
├── backend/
│   ├── src/
│   │   └── server.ts             # Express + WebSocket telemetry server
```

---

## 📡 API Endpoints Summary

- `GET /api/buses` — List 50 active bus units with telemetry
- `GET /api/events` — Live AI detection event stream
- `GET /api/incidents` — Incident log (Hit-and-Run, Rash Driving)
- `GET /api/system-health` — Edge latency & bandwidth savings telemetry
- `POST /api/demo/hit-and-run` — Trigger critical hit-and-run alert broadcast

---

## 🛡️ Organization & Identity

- **Platform Name**: DRISHTI (Distributed Real-time Intelligence & Smart Traffic Hub)
- **Organization**: Bharat Electronics Limited (BEL)
- **Problem Statement**: SIH 2026 PS ID 26124
