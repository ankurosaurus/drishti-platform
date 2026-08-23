import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { Bus, Incident, RoadDefect } from '../types';

// Custom Leaflet Icons using SVG strings
const createCustomIcon = (color: string, label: string, isPulsing = false) => {
  return L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div class="relative flex items-center justify-center">
        ${isPulsing ? `<div class="absolute w-8 h-8 rounded-full animate-ping opacity-75" style="background-color: ${color}"></div>` : ''}
        <div class="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shadow-lg text-[10px] font-bold text-white" style="background-color: ${color}">
          ${label}
        </div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

const busIcon = createCustomIcon('#2563EB', '🚌');
const criticalIncidentIcon = createCustomIcon('#C81B1C', '🚨', true);
const defectIcon = createCustomIcon('#F59E0B', '⚠️');
const trafficIcon = createCustomIcon('#EA580C', '🚗');
const pedestrianIcon = createCustomIcon('#8B5CF6', '🚸');

// Helper to re-center map dynamically
const MapRecenter = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], map.getZoom(), { animate: true, duration: 1 });
  }, [lat, lng, map]);
  return null;
};

interface LiveMapProps {
  height?: string;
  focusLocation?: { lat: number; lng: number };
}

export const LiveMap: React.FC<LiveMapProps> = ({ height = 'h-[540px]', focusLocation }) => {
  const { 
    buses, 
    incidents, 
    roadDefects, 
    trafficHotspots, 
    pedestrianZones, 
    selectedBus, 
    selectedIncident,
    selectBus, 
    selectIncident,
    triggerHitAndRunDemo,
    filterSeverity,
    filterType
  } = useDrishtiStore();

  const mapCenter: [number, number] = focusLocation 
    ? [focusLocation.lat, focusLocation.lng]
    : [26.9124, 75.7873]; // Jaipur City Center

  // Pursuit Vector for Hit-and-Run (MI Road to Ajmer Gate)
  const pursuitPolyline: [number, number][] = [
    [26.9142, 75.8120],
    [26.9160, 75.8140],
    [26.9180, 75.8160],
    [26.9210, 75.8190]
  ];

  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden border border-command-border shadow-2xl bg-command-card`}>
      {/* Map Header Overlay */}
      <div className="absolute top-3 left-3 z-[1000] bg-command-card/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-command-border flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>LIVE GIS MATRIX — JAIPUR URBAN SENSING</span>
        </div>
        <div className="h-4 w-px bg-command-border"></div>
        <span className="text-[11px] font-mono text-slate-400">CartoDB Dark Matter GIS</span>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-command-card/90 backdrop-blur-md p-2.5 rounded-lg border border-command-border flex items-center gap-4 text-xs font-mono text-slate-300">
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Bus (50)</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span> Hit & Run</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Defect</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Pedestrian</div>
      </div>

      <MapContainer
        center={mapCenter}
        zoom={13}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%', backgroundColor: '#060A12' }}
      >
        {/* CartoDB Dark Matter Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {focusLocation && <MapRecenter lat={focusLocation.lat} lng={focusLocation.lng} />}

        {/* 50 Buses Markers */}
        {buses.map((bus) => (
          <Marker
            key={bus.id}
            position={[bus.lat, bus.lng]}
            icon={busIcon}
            eventHandlers={{
              click: () => selectBus(bus)
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[200px] text-slate-900 font-sans">
                <div className="flex items-center justify-between border-b pb-1 mb-2">
                  <span className="font-bold text-sm text-blue-700">{bus.id}</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono">{bus.routeNumber}</span>
                </div>
                <div className="text-xs space-y-1">
                  <div><strong>Route:</strong> {bus.routeName}</div>
                  <div><strong>Speed:</strong> {bus.speed} km/h</div>
                  <div><strong>Status:</strong> <span className="text-emerald-600 font-bold">{bus.status}</span></div>
                  <div><strong>Bandwidth Saved:</strong> {bus.bandwidthSavedPercent}%</div>
                </div>
                <button
                  onClick={() => selectBus(bus)}
                  className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-1 rounded font-medium transition"
                >
                  View Bus Camera & Telemetry
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Critical Incidents (Hit and Run) */}
        {incidents.map((inc) => (
          <Marker
            key={inc.id}
            position={[inc.lat, inc.lng]}
            icon={criticalIncidentIcon}
            eventHandlers={{
              click: () => selectIncident(inc)
            }}
          >
            <Popup>
              <div className="p-2 min-w-[220px] text-slate-900 font-sans">
                <div className="flex items-center justify-between border-b pb-1 mb-2">
                  <span className="font-bold text-sm text-red-600">🚨 {inc.type}</span>
                  <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-mono">{inc.severity}</span>
                </div>
                <div className="text-xs space-y-1">
                  <div><strong>Plate Extracted:</strong> <span className="font-mono bg-yellow-100 px-1 py-0.5 rounded font-bold text-red-700">{inc.ocrPlate}</span></div>
                  <div><strong>Confidence:</strong> {inc.ocrConfidence}%</div>
                  <div><strong>Location:</strong> {inc.locationName}</div>
                  <div><strong>Detected By:</strong> {inc.busId}</div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Road Defects */}
        {roadDefects.map((def) => (
          <Marker
            key={def.id}
            position={[def.lat, def.lng]}
            icon={defectIcon}
          >
            <Popup>
              <div className="p-2 text-slate-900 text-xs font-sans">
                <div className="font-bold text-amber-700">{def.type} ({def.severity})</div>
                <div>{def.roadName}</div>
                <div>Priority Score: {def.priorityScore}/100</div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Traffic Hotspots */}
        {trafficHotspots.map((hot) => (
          <Marker
            key={hot.id}
            position={[hot.lat, hot.lng]}
            icon={trafficIcon}
          />
        ))}

        {/* Pedestrian Risk Zones */}
        {pedestrianZones.map((ped) => (
          <Marker
            key={ped.id}
            position={[ped.lat, ped.lng]}
            icon={pedestrianIcon}
          />
        ))}

        {/* Hit & Run Pursuit Line */}
        {selectedIncident?.type === 'HIT_AND_RUN' && (
          <Polyline
            positions={pursuitPolyline}
            pathOptions={{ color: '#C81B1C', weight: 4, dashArray: '8, 8' }}
          />
        )}
      </MapContainer>
    </div>
  );
};
