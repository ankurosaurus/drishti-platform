import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { Bus, Incident, RoadDefect, MultiBusFusedEvent } from '../types';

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
const fusedIcon = createCustomIcon('#C81B1C', '🤝', true);
const trafficIcon = createCustomIcon('#EA580C', '🚗');
const pedestrianIcon = createCustomIcon('#8B5CF6', '🚸');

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
    roadSegments,
    fusedEvents,
    selectedIncident,
    selectBus, 
    selectIncident,
    selectFusedEvent,
    layerBusFleet,
    layerRoadDefects,
    layerCongestion,
    layerSafetyEvents,
    layerRoadHealth,
    toggleLayer
  } = useDrishtiStore();

  const mapCenter: [number, number] = focusLocation 
    ? [focusLocation.lat, focusLocation.lng]
    : [26.9124, 75.7873]; // Jaipur City Center

  const pursuitPolyline: [number, number][] = [
    [26.9142, 75.8120],
    [26.9160, 75.8140],
    [26.9180, 75.8160],
    [26.9210, 75.8190]
  ];

  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden border border-[#1E293B] shadow-2xl bg-[#090D16]`}>
      
      {/* Map Layer Controls Overlay */}
      <div className="absolute top-3 left-3 z-[1000] bg-[#0F172A]/90 backdrop-blur-md px-3 py-2 rounded-lg border border-[#1E293B] space-y-1 text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-mono text-[11px] font-bold border-b border-[#1E293B] pb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>GIS MAP LAYERS</span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
          <button 
            onClick={() => toggleLayer('fleet')} 
            className={`px-2 py-0.5 rounded border transition ${layerBusFleet ? 'bg-blue-600 border-blue-400 text-white font-bold' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            🚌 Fleet (247)
          </button>
          <button 
            onClick={() => toggleLayer('defects')} 
            className={`px-2 py-0.5 rounded border transition ${layerRoadDefects ? 'bg-amber-600 border-amber-400 text-white font-bold' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            ⚠️ Hazards
          </button>
          <button 
            onClick={() => toggleLayer('roadHealth')} 
            className={`px-2 py-0.5 rounded border transition ${layerRoadHealth ? 'bg-emerald-600 border-emerald-400 text-white font-bold' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            📊 Road Health
          </button>
          <button 
            onClick={() => toggleLayer('congestion')} 
            className={`px-2 py-0.5 rounded border transition ${layerCongestion ? 'bg-orange-600 border-orange-400 text-white font-bold' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            🚗 Congestion
          </button>
          <button 
            onClick={() => toggleLayer('safety')} 
            className={`px-2 py-0.5 rounded border transition ${layerSafetyEvents ? 'bg-purple-600 border-purple-400 text-white font-bold' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            🚸 Pedestrians
          </button>
        </div>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-[#0F172A]/90 backdrop-blur-md p-2 rounded-lg border border-[#1E293B] flex items-center gap-3 text-xs font-mono text-slate-300">
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Bus (247)</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span> Multi-Bus Fusion</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Defect</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> School Zone</div>
      </div>

      <MapContainer
        center={mapCenter}
        zoom={13}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%', backgroundColor: '#090D16' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {focusLocation && <MapRecenter lat={focusLocation.lat} lng={focusLocation.lng} />}

        {/* Road Segment Health Polylines */}
        {layerRoadHealth && roadSegments.map((seg) => {
          const color = seg.healthScore < 60 ? '#EF4444' : (seg.healthScore < 75 ? '#F59E0B' : '#10B981');
          return (
            <Polyline
              key={seg.segmentId}
              positions={seg.coordinates}
              pathOptions={{ color, weight: 6, opacity: 0.8 }}
            >
              <Popup>
                <div className="p-2 text-slate-900 text-xs font-sans">
                  <div className="font-bold border-b pb-1 mb-1">{seg.roadName}</div>
                  <div><strong>Road Health Score:</strong> <span className="font-bold text-red-600">{seg.healthScore}/100</span></div>
                  <div><strong>Potholes Count:</strong> {seg.potholesCount}</div>
                  <div><strong>Reporting Buses:</strong> {seg.reportingBusesCount} Buses</div>
                  <div><strong>Priority:</strong> {seg.maintenancePriority}</div>
                </div>
              </Popup>
            </Polyline>
          );
        })}

        {/* 260 Buses Markers (Filtered to display top active units) */}
        {layerBusFleet && buses.slice(0, 50).map((bus) => (
          <Marker
            key={bus.id}
            position={[bus.lat, bus.lng]}
            icon={busIcon}
            eventHandlers={{ click: () => selectBus(bus) }}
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
                  <div><strong>Driver Safety Score:</strong> <span className="font-bold text-emerald-700">{bus.driverSafetyScore}/100</span></div>
                  <div><strong>Status:</strong> <span className="text-emerald-600 font-bold">{bus.status}</span></div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Multi-Bus Fused Events */}
        {fusedEvents.map((fe) => (
          <Marker
            key={fe.id}
            position={[fe.lat, fe.lng]}
            icon={fusedIcon}
            eventHandlers={{ click: () => selectFusedEvent(fe) }}
          >
            <Popup>
              <div className="p-2 text-slate-900 text-xs font-sans min-w-[220px]">
                <div className="font-bold text-red-700 border-b pb-1 mb-1">
                  🤝 MULTI-BUS FUSED EVENT ({fe.status})
                </div>
                <div><strong>{fe.title}</strong></div>
                <div>Location: {fe.locationName}</div>
                <div><strong>Observations:</strong> {fe.observationsCount} across {fe.uniqueBusesCount} buses</div>
                <div><strong>Confidence:</strong> <span className="font-bold text-emerald-700">{fe.confidence}%</span></div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Incidents (Hit & Run) */}
        {incidents.map((inc) => (
          <Marker
            key={inc.id}
            position={[inc.lat, inc.lng]}
            icon={criticalIncidentIcon}
            eventHandlers={{ click: () => selectIncident(inc) }}
          />
        ))}

        {/* Defects */}
        {layerRoadDefects && roadDefects.map((def) => (
          <Marker
            key={def.id}
            position={[def.lat, def.lng]}
            icon={defectIcon}
          />
        ))}

        {/* Congestion */}
        {layerCongestion && trafficHotspots.map((hot) => (
          <Marker
            key={hot.id}
            position={[hot.lat, hot.lng]}
            icon={trafficIcon}
          />
        ))}

        {/* Pedestrians */}
        {layerSafetyEvents && pedestrianZones.map((ped) => (
          <Marker
            key={ped.id}
            position={[ped.lat, ped.lng]}
            icon={pedestrianIcon}
          />
        ))}

        {/* Hit & Run Pursuit Vector */}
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
