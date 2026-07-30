"use client";
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { LocateFixed, Crosshair, PlusSquare, Shield, Flame, Landmark, Target } from 'lucide-react'; 
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// 🛑 FULL REAL-WORLD BHOPAL DATASET INTEGRATED HERE
const mapService = {
  getEmergencyResources: async () => {
    return [
      // HOSPITALS
      { id: 1, type: 'hospital', name: 'AIIMS Bhopal', lat: 23.2045, lng: 77.4605, color: '#1d4ed8', border: '#60a5fa', capacity: '85% Full' },
      { id: 2, type: 'hospital', name: 'Hamidia Hospital', lat: 23.2628, lng: 77.3946, color: '#1d4ed8', border: '#60a5fa', capacity: '92% Full' },
      { id: 3, type: 'hospital', name: 'JP Hospital', lat: 23.2307, lng: 77.4011, color: '#1d4ed8', border: '#60a5fa', capacity: '75% Full' },
      { id: 4, type: 'hospital', name: 'Bansal Hospital', lat: 23.2030, lng: 77.4331, color: '#1d4ed8', border: '#60a5fa', capacity: 'Active Trauma' },
      { id: 5, type: 'hospital', name: 'Chirayu Medical College', lat: 23.2796, lng: 77.3204, color: '#1d4ed8', border: '#60a5fa', capacity: 'Beds Available' },
      
      // POLICE STATIONS
      { id: 6, type: 'police', name: 'TT Nagar Police Station', lat: 23.2323, lng: 77.3980, color: '#0f172a', border: '#64748b', capacity: 'Active Teams' },
      { id: 7, type: 'police', name: 'MP Nagar Police Station', lat: 23.2332, lng: 77.4300, color: '#0f172a', border: '#64748b', capacity: 'Patrol Deployed' },
      { id: 8, type: 'police', name: 'Kohefiza Police Station', lat: 23.2647, lng: 77.3820, color: '#0f172a', border: '#64748b', capacity: 'Active' },
      { id: 9, type: 'police', name: 'Habibganj Police Station', lat: 23.2120, lng: 77.4340, color: '#0f172a', border: '#64748b', capacity: 'Standby' },
      
      // FIRE & RESCUE
      { id: 10, type: 'fire', name: 'Fatehgarh Fire Station', lat: 23.2612, lng: 77.3930, color: '#b91c1c', border: '#f87171', capacity: '4 Trucks Available' },
      { id: 11, type: 'fire', name: 'Mata Mandir Fire Station', lat: 23.2355, lng: 77.3995, color: '#b91c1c', border: '#f87171', capacity: '2 Trucks Available' },
      { id: 12, type: 'fire', name: 'Govindpura Fire Station', lat: 23.2500, lng: 77.4500, color: '#b91c1c', border: '#f87171', capacity: 'Ops Live' },
      
      // GOVERNMENT / COMMAND
      { id: 13, type: 'collectorate', name: 'Bhopal Collectorate', lat: 23.2575, lng: 77.3831, color: '#581c87', border: '#c084fc', capacity: 'Command Center Live' },
      
      // CIVIL DEFENCE
      { id: 14, type: 'civilDefence', name: 'SDRF Headquarters Bhopal', lat: 23.2000, lng: 77.4200, color: '#c2410c', border: '#fb923c', capacity: 'Deploying Units' },
      { id: 15, type: 'civilDefence', name: 'NDRF Regional Camp', lat: 23.2450, lng: 77.4700, color: '#c2410c', border: '#fb923c', capacity: 'On Alert' }
    ];
  }
};

function MapCamera({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 13, { animate: true, duration: 1.5 });
  }, [center, map]);
  return null;
}

const getSvgIcon = (type) => {
  switch(type) {
    case 'hospital': return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`;
    case 'police': return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    case 'fire': return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
    case 'collectorate': return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22h18 M6 18v-7 M10 18v-7 M14 18v-7 M18 18v-7 M12 2l8 5H4z"/></svg>`;
    case 'civilDefence': return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>`;
    default: return '';
  }
};

const createTacticalIcon = (type, bgColor, borderColor) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div style="background-color: ${bgColor}; border: 2px solid ${borderColor}; border-radius: 4px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 10px ${bgColor}80; color: white; padding: 4px;">
      ${getSvgIcon(type)}
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16]
  });
};

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconAnchor: [12, 41]
});

export default function EmergencyMap() {
  // Center roughly over Lower Lake / Bhopal central
  const defaultPosition = [23.2450, 77.4100];
  const [userLocation, setUserLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  
  const [resources, setResources] = useState([]);

  const [filters, setFilters] = useState({
    hospital: true, police: true, collectorate: true, civilDefence: true, fire: true,
  });

  useEffect(() => {
    const loadResources = async () => {
      const data = await mapService.getEmergencyResources();
      setResources(data);
    };
    loadResources();
  }, []);

  const toggleFilter = (type) => setFilters(prev => ({ ...prev, [type]: !prev[type] }));

  const handleLocateMe = () => {
    setIsLocating(true);
    if (!navigator.geolocation) return setIsLocating(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setUserLocation([pos.coords.latitude, pos.coords.longitude]); setIsLocating(false); },
      () => setIsLocating(false)
    );
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full min-h-[600px] p-4 bg-slate-950">
      <div className="w-full lg:w-72 bg-slate-900 border-2 border-slate-700 p-5 rounded-xl shadow-xl flex flex-col relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
          <Crosshair className="w-6 h-6 text-blue-500" />
          <h3 className="text-white font-black text-xl tracking-widest uppercase">Asset Layers</h3>
        </div>
        <div className="space-y-3 flex-1 font-mono text-sm">
          {[
            { id: 'hospital', label: 'HOSPITALS', Icon: PlusSquare, color: 'text-blue-400', border: 'border-blue-500/50' },
            { id: 'fire', label: 'FIRE & RESCUE', Icon: Flame, color: 'text-red-400', border: 'border-red-500/50' },
            { id: 'police', label: 'POLICE DEPTS', Icon: Shield, color: 'text-slate-300', border: 'border-slate-500/50' },
            { id: 'collectorate', label: 'COLLECTORATE', Icon: Landmark, color: 'text-purple-400', border: 'border-purple-500/50' },
            { id: 'civilDefence', label: 'CIVIL DEFENCE', Icon: Target, color: 'text-orange-400', border: 'border-orange-500/50' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => toggleFilter(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-md transition-all duration-200 border-l-4 ${
                filters[item.id] 
                  ? `bg-slate-800 ${item.border} ${item.color} shadow-lg shadow-black/20` 
                  : 'bg-slate-900 border-slate-800 text-slate-600 hover:bg-slate-800'
              }`}
            >
              <item.Icon className="w-5 h-5 drop-shadow-md" />
              <span className="font-bold tracking-wider">{item.label}</span>
              <div className="ml-auto">
                <div className={`w-2 h-2 rounded-full ${filters[item.id] ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 rounded-xl overflow-hidden border-2 border-slate-700 shadow-2xl relative z-0">
        <button 
          onClick={handleLocateMe}
          className="absolute top-4 right-4 z-[1000] bg-slate-900 hover:bg-slate-800 text-blue-500 p-3 rounded-lg shadow-lg border border-blue-500/50 transition-all font-mono text-xs font-bold uppercase flex items-center gap-2"
        >
          <LocateFixed className={`w-4 h-4 ${isLocating ? 'animate-spin' : ''}`} />
          {isLocating ? 'Scanning...' : 'Ping Location'}
        </button>

        <MapContainer center={defaultPosition} zoom={13} className="h-full w-full">
          <MapCamera center={userLocation} />
          <TileLayer url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}" attribution="&copy; Google Maps" maxZoom={20} />
          {userLocation && (
            <Marker position={userLocation} icon={defaultIcon}>
              <Popup><strong className="text-blue-600">UNIT DEPLOYED HERE</strong></Popup>
            </Marker>
          )}
          
          {resources.map((res) => {
            if (filters[res.type]) {
              return (
                <Marker key={res.id} position={[res.lat, res.lng]} icon={createTacticalIcon(res.type, res.color, res.border)}>
                  <Popup>
                    <strong style={{ color: res.border, fontSize: '16px' }}>{res.name}</strong><br/>
                    <span className="text-slate-600 font-medium font-mono text-xs">STATUS: {res.capacity}</span>
                  </Popup>
                </Marker>
              );
            }
            return null;
          })}
        </MapContainer>
      </div>
    </div>
  );
}