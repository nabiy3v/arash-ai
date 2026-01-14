import React, { useState } from 'react';
import { PropertyUnit, UnitStatus, PropertyType } from '../types';
import { 
  X, Map as MapIcon, List, ZoomIn, ZoomOut, 
  ChevronRight, ArrowUpRight, 
  Layers, Camera, ChevronLeft, MapPin, Info,
  Printer, Share2, Layout, Building2, MousePointer2,
  UserCheck, ChevronDown, RotateCcw, ChevronLeftSquare, ChevronRightSquare, Maximize2
} from 'lucide-react';

interface RentalManagerProps {
  properties: PropertyUnit[];
  onUpdateStatus: (unitId: string, status: UnitStatus) => void;
}

const RentalManager: React.FC<RentalManagerProps> = ({ properties, onUpdateStatus }) => {
  const [viewMode, setViewMode] = useState<'LIST' | 'MAP'>('MAP');
  const [selectedRoom, setSelectedRoom] = useState<PropertyUnit | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('B-1');
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(0.85);

  const buildings = [
    { id: 'B-1', name: 'Nexus Office (HQ)' },
    { id: 'B-2', name: 'Sunrise Home (Res)' },
    { id: 'B-3', name: 'IT Tech (Innovation)' }
  ];
  const floors = [1, 2, 3, 4, 5];

  const filteredProperties = properties.filter(p => p.buildingId === selectedBuildingId && p.floor === selectedFloor);

  const getRoomImages = (type: PropertyType) => {
    switch(type) {
      case PropertyType.RETAIL: return [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200"
      ];
      case PropertyType.OFFICE: return [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1200",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200"
      ];
      default: return [
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200",
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200"
      ];
    }
  };

  const handleStatusToggle = (unit: PropertyUnit) => {
      const newStatus = unit.status === UnitStatus.AVAILABLE ? UnitStatus.OCCUPIED : UnitStatus.AVAILABLE;
      onUpdateStatus(unit.id, newStatus);
      setSelectedRoom(prev => prev ? {...prev, status: newStatus} : null);
  };

  const renderThematicInterior = (unit: PropertyUnit) => {
    const { width: w, height: h } = unit.coordinates;
    const stroke = "#cbd5e1";
    return (
      <g opacity="0.3">
        <rect x="20" y="20" width={w-40} height={h-40} fill="none" stroke={stroke} strokeWidth="1" />
        <circle cx={w/2} cy={30} r="5" fill="none" stroke={stroke} />
      </g>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6 bg-white p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
           <div className="p-3 bg-blue-600 text-white shadow-lg">
              <Building2 className="w-6 h-6" />
           </div>
           <div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Arxitektura Boshqaruvi</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                 {buildings.find(b => b.id === selectedBuildingId)?.name} • {selectedFloor}-qavat • {filteredProperties.length} ta xona
              </p>
           </div>
        </div>

        <div className="flex items-center gap-3">
            <div className="relative">
                <select value={selectedBuildingId} onChange={(e) => setSelectedBuildingId(e.target.value)} className="pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 font-black uppercase text-[10px] tracking-widest outline-none focus:border-blue-600 appearance-none min-w-[200px]">
                    {buildings.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
            <div className="flex bg-slate-100 p-1 border border-slate-200">
                <button onClick={() => setViewMode('LIST')} className={`flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'LIST' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}><List size={14} /> Ro'yxat</button>
                <button onClick={() => setViewMode('MAP')} className={`flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'MAP' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}><Layers size={14} /> Arxitektura</button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-2 space-y-4">
           <div className="bg-white border border-slate-200 p-5 shadow-sm">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 block text-center">Qavatni tanlang</label>
              <div className="grid grid-cols-1 gap-1.5">
                 {floors.map(f => (
                    <button key={f} onClick={() => setSelectedFloor(f)} className={`py-2 text-[10px] font-black uppercase border transition-all ${selectedFloor === f ? 'bg-slate-900 border-slate-900 text-white' : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-white hover:text-slate-900'}`}>Qavat {f}</button>
                 ))}
              </div>
           </div>
           
           <div className="bg-slate-900 p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                 <span className="text-[9px] font-black text-white uppercase tracking-widest">Bo'sh xona</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                 <span className="text-[9px] font-black text-white uppercase tracking-widest">Band xona</span>
              </div>
              <div className="flex items-center gap-3 opacity-50">
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                 <span className="text-[9px] font-black text-white uppercase tracking-widest">Servis zonasi</span>
              </div>
           </div>
        </div>

        <div className="lg:col-span-10 bg-white border border-slate-200 shadow-sm h-[700px] relative overflow-hidden flex flex-col">
           {viewMode === 'MAP' ? (
             <div className="flex-1 bg-[#fcfcfc] relative p-4 flex items-center justify-center overflow-auto">
                <div className="transition-transform duration-500 ease-out" style={{ transform: `scale(${zoomLevel})` }}>
                   <svg width="1200" height="700" viewBox="0 0 1200 700" className="bg-white">
                      <rect width="100%" height="100%" fill="#fcfcfc" />
                      
                      {/* Yo'lak (Corridor) */}
                      <rect x="50" y="280" width="1100" height="100" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1" />
                      <text x="600" y="335" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="black" letterSpacing="15" className="uppercase">YO'LAK</text>

                      {/* Xonalar chizmasi */}
                      {filteredProperties.map((unit, idx) => {
                         const isAvailable = unit.status === UnitStatus.AVAILABLE;
                         return (
                           <g key={unit.id} onClick={() => { setSelectedRoom(unit); setActiveImgIdx(0); }} className="cursor-pointer group">
                              <rect 
                                 x={unit.coordinates.x} y={unit.coordinates.y} 
                                 width={unit.coordinates.width} height={unit.coordinates.height} 
                                 fill={isAvailable ? '#f0f7ff' : '#ecfdf5'} 
                                 stroke={isAvailable ? '#3b82f6' : '#10b981'} 
                                 strokeWidth="3"
                                 className="transition-all duration-300 group-hover:fill-slate-100"
                              />
                              <g transform={`translate(${unit.coordinates.x}, ${unit.coordinates.y})`}>{renderThematicInterior(unit)}</g>
                              <text x={unit.coordinates.x + unit.coordinates.width/2} y={unit.coordinates.y + unit.coordinates.height/2} textAnchor="middle" className={`text-[11px] font-black uppercase ${isAvailable ? 'fill-blue-600' : 'fill-emerald-700'}`}>{unit.name}</text>
                              <text x={unit.coordinates.x + unit.coordinates.width/2} y={unit.coordinates.y + unit.coordinates.height/2 + 20} textAnchor="middle" className="text-[9px] font-bold fill-slate-300 uppercase">{unit.sqm} m²</text>
                           </g>
                         );
                      })}

                      {/* Servis zonasi: LIFT va WC (Pastki qator 4-blok) */}
                      <g transform="translate(850, 450)">
                         <rect x="0" y="0" width="110" height="200" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 2" />
                         <rect x="15" y="15" width="80" height="80" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
                         <path d="M45 45 L55 35 L65 45 M45 65 L55 75 L65 65" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                         <text x="55" y="125" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="black" className="uppercase">LIFT</text>
                         
                         <rect x="120" y="0" width="110" height="200" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 2" />
                         <circle cx="175" cy="55" r="30" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
                         <path d="M165 45 L185 45 M165 55 L185 55 M175 45 L175 65" fill="none" stroke="#64748b" strokeWidth="2" />
                         <text x="175" y="125" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="black" className="uppercase">WC</text>
                      </g>
                   </svg>
                </div>
                <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                   <button onClick={() => setZoomLevel(p => Math.min(1.5, p+0.1))} className="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center shadow-md hover:bg-slate-50 transition-colors"><ZoomIn size={16}/></button>
                   <button onClick={() => setZoomLevel(p => Math.max(0.5, p-0.1))} className="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center shadow-md hover:bg-slate-50 transition-colors"><ZoomOut size={16}/></button>
                </div>
             </div>
           ) : (
             <div className="flex-1 overflow-auto bg-white">
                <table className="w-full text-left enterprise-table">
                   <thead><tr><th className="px-10 py-5">Obyekt</th><th className="px-10 py-5">Holati</th><th className="px-10 py-5 text-right">Tushum</th><th className="px-10 py-5"></th></tr></thead>
                   <tbody className="divide-y divide-slate-100">
                      {filteredProperties.map(p => (
                         <tr key={p.id} className="hover:bg-slate-50 cursor-pointer group" onClick={() => setSelectedRoom(p)}>
                            <td className="px-10 py-5 font-black text-slate-900 uppercase text-xs">{p.name}</td>
                            <td className="px-10 py-5"><span className={`px-3 py-1 text-[8px] font-black uppercase border-2 ${p.status === UnitStatus.AVAILABLE ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>{p.status}</span></td>
                            <td className="px-10 py-5 text-right font-black text-slate-900 text-xs">${p.monthlyRevenue.toLocaleString()}</td>
                            <td className="px-10 py-5 text-right"><ChevronRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100" /></td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
           )}
        </div>
      </div>

      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-900/70 backdrop-blur-md animate-fade-in overflow-y-auto">
           <div className="bg-white w-full max-w-[1100px] shadow-2xl border-t-[10px] border-blue-600 overflow-hidden flex flex-col md:flex-row relative">
             <button onClick={() => setSelectedRoom(null)} className="absolute top-4 right-4 z-[60] p-2 bg-black/50 text-white rounded-full hover:bg-black transition-colors md:hidden"><X size={20}/></button>
             
             {/* Galereya Qismi */}
             <div className="flex-1 bg-slate-100 relative group overflow-hidden">
                <div 
                  className={`w-full h-[300px] md:h-full transition-transform duration-300 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'}`}
                  onClick={() => setIsZoomed(!isZoomed)}
                >
                   <img 
                    src={getRoomImages(selectedRoom.type)[activeImgIdx]} 
                    className="w-full h-full object-cover" 
                    alt="Xona ko'rinishi" 
                   />
                </div>

                {/* Navigatsiya Tugmalari */}
                {!isZoomed && (
                  <>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveImgIdx(p => (p === 0 ? 2 : p - 1)); }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/90 text-white hover:text-black rounded-xl backdrop-blur-md transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeftSquare size={24}/>
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveImgIdx(p => (p === 2 ? 0 : p + 1)); }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/90 text-white hover:text-black rounded-xl backdrop-blur-md transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRightSquare size={24}/>
                    </button>
                    <div className="absolute bottom-6 left-6 flex gap-2">
                       {getRoomImages(selectedRoom.type).map((img, i) => (
                          <button 
                            key={i} 
                            onClick={(e) => { e.stopPropagation(); setActiveImgIdx(i); }}
                            className={`w-16 h-12 border-2 rounded-lg overflow-hidden transition-all ${activeImgIdx === i ? 'border-blue-500 scale-110' : 'border-white/50 opacity-60'}`}
                          >
                             <img src={img} className="w-full h-full object-cover" />
                          </button>
                       ))}
                    </div>
                    <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md shadow-lg rounded-lg border border-white">
                       <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter flex items-center gap-2">
                          <Camera size={14} className="text-blue-600" /> {selectedRoom.name} Galereyasi
                       </h3>
                    </div>
                  </>
                )}
                {isZoomed && (
                   <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 text-white text-[9px] font-black uppercase tracking-widest rounded-full backdrop-blur-sm">
                      Kattalashtirish rejasi (Zoom)
                   </div>
                )}
             </div>

             {/* Ma'lumot Qismi */}
             <div className="w-full md:w-[400px] p-8 md:p-12 flex flex-col justify-between bg-white border-l border-slate-100">
                <div className="space-y-8">
                   <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">{selectedRoom.name}</h2>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">{selectedRoom.type} • {selectedRoom.floor}-qavat</p>
                      </div>
                      <button onClick={() => setSelectedRoom(null)} className="hidden md:block p-2 text-slate-300 hover:text-slate-900 transition-colors"><X size={24}/></button>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                         <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Umumiy Maydon</label>
                         <div className="text-xl font-black text-slate-900">{selectedRoom.sqm} m²</div>
                      </div>
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                         <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Obyekt Holati</label>
                         <div className={`text-[10px] font-black uppercase flex items-center gap-1 ${selectedRoom.status === UnitStatus.AVAILABLE ? 'text-blue-600' : 'text-emerald-600'}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${selectedRoom.status === UnitStatus.AVAILABLE ? 'bg-blue-600' : 'bg-emerald-600'}`}></div>
                            {selectedRoom.status}
                         </div>
                      </div>
                   </div>

                   <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-xl">
                      <label className="text-[9px] font-black uppercase tracking-[0.3em] mb-2 block text-slate-400">Oylik Ijara To'lovi</label>
                      <div className="flex items-baseline gap-2">
                         <span className="text-3xl font-black tracking-tighter text-blue-400">${(selectedRoom.monthlyRevenue || selectedRoom.sqm * selectedRoom.ratePerSqm).toLocaleString()}</span>
                         <span className="text-[10px] font-bold uppercase text-slate-500">USD / OY</span>
                      </div>
                   </div>

                   <div className="space-y-3">
                      <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-1">Xususiyatlar</h4>
                      <div className="grid grid-cols-2 gap-2">
                         {['WiFi 6 Pro', 'Konditsioner', 'Smart Lock', 'Panoramik'].map((tag, i) => (
                            <div key={i} className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-tight text-slate-500 bg-slate-50 px-3 py-2 rounded-lg">
                               <div className="w-1 h-1 bg-blue-500 rounded-full"></div> {tag}
                            </div>
                         ))}
                      </div>
                   </div>
                </div>

                <div className="mt-12 space-y-4">
                   <button 
                    onClick={() => handleStatusToggle(selectedRoom)} 
                    className={`w-full py-5 text-white text-[10px] font-black uppercase tracking-widest shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 rounded-2xl ${selectedRoom.status === UnitStatus.AVAILABLE ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'}`}
                   >
                      <UserCheck size={18} />
                      {selectedRoom.status === UnitStatus.AVAILABLE ? 'Shartnoma Tuzish' : 'Bandlikni Bekor Qilish'}
                   </button>
                   <button onClick={() => setSelectedRoom(null)} className="w-full py-4 border border-slate-200 text-slate-400 text-[9px] font-black uppercase tracking-widest hover:bg-slate-50 rounded-2xl transition-all">Yopish</button>
                </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default RentalManager;