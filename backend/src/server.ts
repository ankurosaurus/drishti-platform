import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Database State for Backend API
let busesCount = 50;
let eventsCount = 1284;
let activeHitAndRun = false;

// Sample Jaipur buses backend state
const mockBuses = Array.from({ length: 50 }).map((_, i) => ({
  id: `BUS-${(i + 1).toString().padStart(3, '0')}`,
  routeNumber: `Route ${(i % 5 + 1) * 4}A`,
  lat: 26.9124 + (Math.sin(i) * 0.04),
  lng: 75.7873 + (Math.cos(i) * 0.04),
  speed: 24 + (i % 15),
  status: 'ACTIVE',
  cameraStatus: 'ONLINE',
  aiStatus: 'ACTIVE',
  bandwidthSavedPercent: 82.4
}));

// API Routes
app.get('/api/buses', (req, res) => {
  res.json({ success: true, total: mockBuses.length, buses: mockBuses });
});

app.get('/api/buses/:id', (req, res) => {
  const bus = mockBuses.find(b => b.id === req.params.id);
  if (!bus) return res.status(404).json({ success: false, error: 'Bus not found' });
  res.json({ success: true, bus });
});

app.get('/api/events', (req, res) => {
  res.json({
    success: true,
    totalEventsToday: eventsCount,
    detections: [
      { id: 'DET-001', type: 'POTHOLE', confidence: 94.2, busId: 'BUS-042', location: 'MG Road' },
      { id: 'DET-002', type: 'NUMBER_PLATE', plate: 'RJ14 AB 7281', confidence: 94.6, busId: 'BUS-042' }
    ]
  });
});

app.get('/api/incidents', (req, res) => {
  res.json({
    success: true,
    incidents: [
      {
        id: 'INC-2026-881',
        type: 'HIT_AND_RUN',
        severity: 'CRITICAL',
        title: 'Offending Vehicle Hit-and-Run Incident',
        locationName: 'MI Road near Panch Batti Circle',
        lat: 26.9142,
        lng: 75.8120,
        busId: 'BUS-042',
        ocrPlate: 'RJ14 AB 7281',
        ocrConfidence: 94.6,
        status: 'ACTIVE_TRACKING'
      }
    ]
  });
});

app.get('/api/system-health', (req, res) => {
  res.json({
    success: true,
    health: {
      aiEngineStatus: 'ONLINE',
      cameraNetworkPercent: 98.7,
      gpsPercent: 99.2,
      fleetConnectivityPercent: 96.4,
      avgEdgeLatencyMs: 42,
      bandwidthSavedPercent: 82.4
    }
  });
});

app.post('/api/demo/hit-and-run', (req, res) => {
  activeHitAndRun = true;
  eventsCount++;
  
  // Broadcast WebSocket alert to all clients
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        type: 'CRITICAL_HIT_AND_RUN',
        incident: {
          id: `INC-HIT-${Date.now()}`,
          ocrPlate: 'RJ14 AB 7281',
          ocrConfidence: 94.6,
          busId: 'BUS-042',
          location: 'MI Road, Jaipur'
        }
      }));
    }
  });

  res.json({ success: true, message: 'Hit-and-Run pursuit triggered', targetPlate: 'RJ14 AB 7281' });
});

// HTTP & WebSocket Server Setup
const server = createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'CONNECTED', message: 'DRISHTI WebSocket Server Live' }));

  // Telemetry ticker broadcast every 2 seconds
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'FLEET_TELEMETRY',
        activeBuses: 50,
        eventsToday: eventsCount++,
        timestamp: new Date().toISOString()
      }));
    }
  }, 2000);

  ws.on('close', () => clearInterval(interval));
});

server.listen(port, () => {
  console.log(`DRISHTI Backend Server running on port ${port}`);
  console.log(`WebSocket endpoint live on ws://localhost:${port}`);
});
