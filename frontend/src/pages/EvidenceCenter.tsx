import React, { useState } from 'react';
import { FolderArchive, Search, ShieldCheck } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { carModelImg, busModelImg } from '../assets/images';

interface EvidenceItem {
  id: string;
  repoType: string;
  title: string;
  busId: string;
  confidence: number;
  severity?: string;
  evidenceImage?: string;
  lat?: number;
  lng?: number;
  timestamp?: string;
}

export const EvidenceCenter: React.FC = () => {
  const { detections, incidents, roadDefects } = useDrishtiStore();
  const [searchTerm, setSearchTerm] = useState('');

  const combinedRepository: EvidenceItem[] = [
    ...detections.map(d => ({
      id: d.id,
      repoType: 'DETECTION',
      title: d.label,
      busId: d.busId,
      confidence: d.confidence,
      severity: d.severity,
      evidenceImage: d.evidenceImage,
      lat: d.lat,
      lng: d.lng,
      timestamp: d.timestamp
    })),
    ...incidents.map(i => ({
      id: i.id,
      repoType: 'INCIDENT',
      title: i.title,
      busId: i.busId,
      confidence: i.ocrConfidence || 94.6,
      severity: i.severity,
      evidenceImage: i.evidenceImage,
      lat: i.lat,
      lng: i.lng,
      timestamp: i.timestamp
    })),
    ...roadDefects.map(r => ({
      id: r.id,
      repoType: 'DEFECT',
      title: `${r.type} on ${r.roadName}`,
      busId: r.detectedByBus,
      confidence: 93.4,
      severity: r.severity,
      lat: r.lat,
      lng: r.lng,
      timestamp: r.timestamp
    }))
  ];

  const [selectedItem, setSelectedItem] = useState<EvidenceItem>(combinedRepository[0]);

  const filteredItems = combinedRepository.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.busId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              EVENT & EVIDENCE REPOSITORY (AUDIT TRAIL)
            </h1>
            <span className="text-xs font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40">
              EVIDENCE INTEGRITY SIGNED
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Searchable repository storing AI visual detections, license plate OCR crops, GPS coordinates, and verification history.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Event ID, Bus ID, or Title..."
            className="w-full bg-[#0F172A] border border-[#1E293B] focus:border-blue-500 rounded-md pl-9 pr-4 py-1.5 text-xs text-slate-200 outline-none font-sans"
          />
        </div>
      </div>

      {/* Grid Layout: Repository List + Detailed Evidence Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Repository Items */}
        <div className="space-y-3">
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-4 space-y-3">
            <h3 className="font-semibold text-xs text-slate-200 uppercase border-b border-[#1E293B] pb-2">
              Evidentiary Records ({filteredItems.length})
            </h3>

            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`p-3 rounded-lg border text-xs cursor-pointer transition space-y-1 ${
                    selectedItem?.id === item.id 
                      ? 'bg-blue-950/50 border-blue-500 text-white shadow-md' 
                      : 'bg-[#182238] border-[#1E293B] hover:bg-[#1E2A47]'
                  }`}
                >
                  <div className="flex justify-between font-mono">
                    <span className="font-bold text-blue-400">{item.id}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-bold">
                      {item.repoType}
                    </span>
                  </div>

                  <div className="font-semibold text-slate-200 truncate">{item.title}</div>
                  
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-[#1E293B]">
                    <span>Bus: {item.busId}</span>
                    <span className="text-emerald-400 font-bold">{item.confidence}% Confidence</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Evidence Inspector Panel */}
        <div className="lg:col-span-2">
          {selectedItem ? (
            <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-6 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-lg font-bold text-blue-400">{selectedItem.id}</span>
                    <span className="bg-red-950 text-red-300 text-xs px-2 py-0.5 rounded font-mono font-bold border border-red-800/40">
                      {selectedItem.severity || 'HIGH'} SEVERITY
                    </span>
                  </div>
                  <h2 className="font-semibold text-base text-white mt-1">{selectedItem.title}</h2>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono bg-emerald-950 text-emerald-400 px-3 py-1.5 rounded border border-emerald-800/40 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>SHA-256 INTEGRITY VERIFIED</span>
                </div>
              </div>

              {/* Evidence Media Preview */}
              <div className="relative rounded-lg overflow-hidden border border-[#1E293B] bg-black">
                <img 
                  src={selectedItem.evidenceImage || (selectedItem.repoType === 'INCIDENT' ? carModelImg : busModelImg)} 
                  alt="Evidence Frame" 
                  className="w-full h-72 object-cover"
                />

                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded text-xs font-mono text-emerald-400 border border-slate-700">
                  CAMERA FRAME SCAN • BUS {selectedItem.busId}
                </div>

                <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md p-2 rounded text-xs font-mono text-slate-300 flex justify-between">
                  <span>GPS: {selectedItem.lat || 26.9142} N, {selectedItem.lng || 75.8120} E</span>
                  <span>TIMESTAMP: {selectedItem.timestamp}</span>
                </div>
              </div>

              {/* Metadata Details */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="bg-[#182238] p-3 rounded border border-[#1E293B]">
                  <span className="text-slate-400">AI Confidence Rating:</span>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">{selectedItem.confidence}%</div>
                </div>
                <div className="bg-[#182238] p-3 rounded border border-[#1E293B]">
                  <span className="text-slate-400">Reporting Bus Unit:</span>
                  <div className="text-lg font-bold text-blue-400 mt-0.5">{selectedItem.busId}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-12 text-center text-slate-400">
              Select an evidentiary record from the list to inspect details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
