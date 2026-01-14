
import React, { useState } from 'react';
import { PropertyUnit, Transaction, InventoryItem } from '../types';
import { 
  LogOut, 
  FileText, 
  CreditCard as CardIcon, 
  Zap, 
  Package, 
  Download, 
  Clock, 
  AlertCircle,
  Home,
  Droplets,
  Key,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  Printer,
  FileSearch,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Sparkles
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';

interface TenantPortalProps {
  tenantName: string;
  unit: PropertyUnit;
  transactions: Transaction[];
  inventory: InventoryItem[];
  onLogout: () => void;
}

const TenantPortal: React.FC<TenantPortalProps> = ({ tenantName, unit, transactions, inventory, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'FINANCE' | 'UTILITY' | 'INVENTORY' | 'CONTRACT' | 'KEY'>('OVERVIEW');
  const [keyActive, setKeyActive] = useState(false);

  // Utility Data Preparation
  const utilityData = [
    { name: 'Yan', val: 450 }, { name: 'Feb', val: 380 }, { name: 'Mar', val: 520 }, 
    { name: 'Apr', val: 410 }, { name: 'May', val: unit.monthlyRevenue * 0.15 }
  ];

  const NavButton = ({ id, icon: Icon, label }: { id: typeof activeTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex flex-col items-center gap-1 p-4 rounded-2xl transition-all w-full md:w-auto md:flex-row md:gap-3 md:px-6
        ${activeTab === id 
          ? 'bg-blue-600 text-white shadow-xl scale-105' 
          : 'bg-white text-slate-500 hover:bg-blue-50 hover:text-blue-700 shadow-sm border border-slate-100'}`}
    >
      <Icon size={18} />
      <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 md:pb-10">
      {/* Top Header */}
      <header className="bg-slate-900 text-white p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full"></div>
        <div className="max-w-6xl mx-auto flex justify-between items-center relative z-10">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-lg">A</div>
             <div>
                <h1 className="text-xl font-black uppercase tracking-tighter">Arash Portal</h1>
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.3em]">Mijoz Ishchi Hududi</p>
             </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden lg:block text-right">
                <div className="font-black text-xs uppercase tracking-tight">{tenantName}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Obyekt: {unit.name}</div>
             </div>
             <button onClick={onLogout} className="p-3 bg-white/10 hover:bg-rose-500/20 hover:text-rose-400 rounded-xl text-white transition-all">
                <LogOut size={20} />
             </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 md:p-8">
        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 md:flex gap-3 md:gap-4 mb-8">
           <NavButton id="OVERVIEW" icon={Home} label="Asosiy" />
           <NavButton id="FINANCE" icon={CardIcon} label="Moliya" />
           <NavButton id="UTILITY" icon={Zap} label="Kommunal" />
           <NavButton id="INVENTORY" icon={Package} label="Inventar" />
           <NavButton id="CONTRACT" icon={FileText} label="Hujjat" />
           <NavButton id="KEY" icon={Key} label="Kalit" />
        </div>

        <div className="animate-fade-in space-y-8">
           {/* OVERVIEW TAB */}
           {activeTab === 'OVERVIEW' && (
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-8">
                    {/* Welcome Card */}
                    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-slate-200 relative overflow-hidden group">
                       <div className="relative z-10">
                          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-4">Xush kelibsiz, {tenantName.split(' ')[0]}!</h2>
                          <p className="text-sm text-slate-500 max-w-md leading-relaxed">
                             Sizning Nexus Office dagi ofisingiz bo'yicha barcha ma'lumotlar va xizmatlar shu yerda jamlangan.
                          </p>
                          <div className="mt-8 flex flex-wrap gap-4">
                             <div className="px-5 py-3 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-3">
                                <ShieldCheck className="text-blue-600" size={18} />
                                <span className="text-[10px] font-black uppercase tracking-widest text-blue-900">Himoyalangan Hisob</span>
                             </div>
                             <div className="px-5 py-3 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3">
                                <CheckCircle2 className="text-emerald-600" size={18} />
                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Xizmatlar Faol</span>
                             </div>
                          </div>
                       </div>
                       <CardIcon className="absolute -right-10 -bottom-10 w-48 h-48 text-slate-50 opacity-10 group-hover:rotate-12 transition-transform duration-700" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Navbatdagi To'lov</h3>
                          <div className="flex items-end gap-2 mb-2">
                             <span className="text-4xl font-black text-slate-900 tracking-tighter">$1,800</span>
                             <span className="text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-widest">USD</span>
                          </div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Muddati: 01-Iyun, 2024</p>
                          <button className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10">To'lovni Amalga Oshirish</button>
                       </div>
                       <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Xizmat Ko'rsatish</h3>
                          <div className="space-y-4">
                             <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all cursor-pointer">
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-white rounded-lg text-blue-600"><Wrench size={16} /></div>
                                   <span className="text-[10px] font-black uppercase tracking-widest">Ta'mir So'rovi</span>
                                </div>
                                <ChevronRight size={14} className="text-slate-300" />
                             </div>
                             <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all cursor-pointer">
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-white rounded-lg text-blue-600"><Smartphone size={16} /></div>
                                   <span className="text-[10px] font-black uppercase tracking-widest">WiFi Sozlash</span>
                                </div>
                                <ChevronRight size={14} className="text-slate-300" />
                             </div>
                          </div>
                       </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                   <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
                      <div className="relative z-10">
                         <h3 className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] mb-10">Raqamli Kalit Kartasi</h3>
                         <div className="flex flex-col items-center py-10">
                            <div className={`p-6 bg-white/10 rounded-full border-4 border-white/20 mb-6 transition-all duration-500 ${keyActive ? 'scale-110 border-blue-400' : ''}`}>
                               <Key size={48} className={keyActive ? 'text-blue-400' : 'text-white'} />
                            </div>
                            <p className="text-center text-[10px] font-black uppercase tracking-widest opacity-60">ID: AR-9902-X</p>
                         </div>
                         <button 
                            onClick={() => { setKeyActive(true); setTimeout(() => setKeyActive(false), 2000); }}
                            className="w-full py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl"
                         >
                            {keyActive ? 'Eshik Ochildi' : 'Ochish (NFC)'}
                         </button>
                      </div>
                      <ShieldCheck className="absolute -left-10 -bottom-10 w-40 h-40 text-white/5" />
                   </div>

                   <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Xabarnomalar</h3>
                      <div className="space-y-6">
                         <div className="flex gap-4 items-start">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><AlertTriangle size={16}/></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-slate-900">Profilaktika ishlari</p>
                               <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">Bugun, 22:00 da elektr o'chadi</p>
                            </div>
                         </div>
                         <div className="flex gap-4 items-start">
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><Clock size={16}/></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-slate-900">Shartnoma yangilandi</p>
                               <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">Ma'muriyat tomonidan tasdiqlandi</p>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {/* KEY CARD TAB - Separate focused view for mobile */}
           {activeTab === 'KEY' && (
             <div className="max-w-md mx-auto py-10 space-y-8 animate-fade-in">
                <div className="bg-gradient-to-br from-slate-900 to-blue-900 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white flex flex-col items-center">
                   <div className="w-full flex justify-between items-center mb-12">
                      <h3 className="text-sm font-black uppercase tracking-widest">ARASH KEY</h3>
                      <Sparkles size={20} className="text-blue-400" />
                   </div>
                   <div className={`p-10 rounded-full border-8 border-white/5 bg-white/5 mb-10 transition-all duration-700 ${keyActive ? 'scale-110 shadow-[0_0_50px_rgba(59,130,246,0.5)]' : ''}`}>
                      <Smartphone size={64} className={keyActive ? 'text-blue-400' : 'text-slate-400'} />
                   </div>
                   <div className="text-center space-y-2 mb-12">
                      <h4 className="text-2xl font-black uppercase tracking-tighter">Nexus Office</h4>
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Ofis: {unit.name}</p>
                   </div>
                   <button 
                      onClick={() => { setKeyActive(true); setTimeout(() => setKeyActive(false), 2000); }}
                      className="w-full py-5 bg-white text-slate-900 rounded-3xl text-[11px] font-black uppercase tracking-widest shadow-2xl transition-all active:scale-95"
                   >
                      {keyActive ? 'ULANMOQDA...' : 'ESHIKNI OCHISH'}
                   </button>
                   <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-200 flex items-center gap-6">
                   <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl"><ShieldCheck size={28}/></div>
                   <div>
                      <p className="text-xs font-black text-slate-900 uppercase">Xavfsiz Kirish</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Sizning kirish huquqingiz 2025-yilgacha amal qiladi</p>
                   </div>
                </div>
             </div>
           )}

           {/* CONTRACT TAB */}
           {activeTab === 'CONTRACT' && (
             <div className="space-y-8 animate-fade-in">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10 flex flex-col md:flex-row justify-between items-center gap-8">
                   <div className="flex items-center gap-8">
                      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center shadow-inner"><FileSearch size={32}/></div>
                      <div>
                         <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Ijara Shartnomasi #AR-{unit.id}</h3>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Holati: Faol • Tugash sanasi: {unit.leaseEnd}</p>
                      </div>
                   </div>
                   <div className="flex gap-4 w-full md:w-auto">
                      <button className="flex-1 md:flex-none px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-600 transition-all"><Download size={16}/> Yuklash (PDF)</button>
                      <button className="p-4 border border-slate-200 text-slate-400 rounded-2xl hover:text-blue-600 hover:border-blue-500 transition-all"><Printer size={20}/></button>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {[
                     { label: 'Oylik Ijara', val: `$${unit.monthlyRevenue}`, icon: CardIcon },
                     { label: 'Depozit', val: '$3,600', icon: ShieldCheck },
                     { label: 'Umumiy Maydon', val: `${unit.sqm} m²`, icon: Home }
                   ].map((item, i) => (
                     <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex items-center justify-between">
                        <div>
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
                           <p className="text-xl font-black text-slate-900">{item.val}</p>
                        </div>
                        <div className="p-3 bg-slate-50 text-slate-400 rounded-xl"><item.icon size={20}/></div>
                     </div>
                   ))}
                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
                   <div className="px-10 py-6 border-b border-slate-50 font-black text-xs text-slate-900 uppercase tracking-widest bg-slate-50/30 flex justify-between items-center">
                      Hujjatlar Arvixi
                   </div>
                   <div className="divide-y divide-slate-50">
                      {[
                        { name: 'Ijara Shartnomasi v1.2', date: '15.01.2024', size: '2.4 MB' },
                        { name: 'Ichki tartib qoidalari', date: '20.01.2024', size: '1.1 MB' },
                        { name: 'Xona topshirish dalolatnomasi', date: '16.01.2024', size: '0.8 MB' }
                      ].map((doc, i) => (
                        <div key={i} className="px-10 py-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                           <div className="flex items-center gap-4">
                              <FileText className="text-blue-600" size={20} />
                              <div>
                                 <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{doc.name}</p>
                                 <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">{doc.date} • {doc.size}</p>
                              </div>
                           </div>
                           <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors"><Download size={18}/></button>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
           )}

           {/* FINANCE TAB */}
           {activeTab === 'FINANCE' && (
              <div className="space-y-8 animate-fade-in">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
                       <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8">Balans Tahlili</h3>
                       <div className="h-48">
                          <ResponsiveContainer width="100%" height="100%">
                             <AreaChart data={utilityData}>
                                <defs>
                                   <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                   </linearGradient>
                                </defs>
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }} />
                                <Area type="monotone" dataKey="val" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
                             </AreaChart>
                          </ResponsiveContainer>
                       </div>
                    </div>
                    <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200 flex flex-col justify-between">
                        <div>
                           <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Umumiy To'lovlar</h3>
                           <p className="text-4xl font-black text-slate-900 tracking-tighter">$22,400</p>
                        </div>
                        <div className="space-y-4">
                           <div className="flex justify-between items-center text-[10px] font-black uppercase">
                              <span className="text-slate-400">Yillik Limit</span>
                              <span className="text-slate-900">75%</span>
                           </div>
                           <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div className="bg-blue-600 h-full w-[75%] transition-all duration-1000"></div>
                           </div>
                        </div>
                    </div>
                 </div>

                 <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="px-10 py-6 border-b border-slate-50 font-black text-xs text-slate-900 uppercase tracking-widest bg-slate-50/30">To'lovlar Tarixi</div>
                    <div className="overflow-x-auto">
                       <table className="w-full text-left enterprise-table">
                          <thead>
                             <tr>
                                <th className="px-10 py-5">Sana</th>
                                <th className="px-10 py-5">Tavsif</th>
                                <th className="px-10 py-5 text-right">Summa</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50 text-sm">
                             {transactions.map(t => (
                                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                                   <td className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase">{t.date}</td>
                                   <td className="px-10 py-5 font-black text-slate-900 text-[11px] uppercase tracking-tight">{t.description}</td>
                                   <td className={`px-10 py-5 text-right font-black text-xs ${t.type === 'Kirim' ? 'text-emerald-600' : 'text-slate-900'}`}>${t.amount.toLocaleString()}</td>
                                </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </div>
              </div>
           )}

           {/* UTILITY TAB */}
           {activeTab === 'UTILITY' && (
              <div className="space-y-8 animate-fade-in">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
                       <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-10 flex items-center gap-3">
                          <Zap className="text-amber-500" /> Kommunal Tahlil
                       </h2>
                       <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                             <BarChart data={utilityData}>
                                <XAxis dataKey="name" stroke="#cbd5e1" fontSize={10} axisLine={false} tickLine={false} />
                                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '10px' }} />
                                <Bar dataKey="val" radius={[6, 6, 0, 0]} barSize={30}>
                                   {utilityData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={index === 4 ? '#3b82f6' : '#e2e8f0'} />
                                   ))}
                                </Bar>
                             </BarChart>
                          </ResponsiveContainer>
                       </div>
                    </div>
                    <div className="grid grid-cols-1 gap-8">
                       <div className="bg-amber-50 border border-amber-100 p-8 rounded-3xl flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-6">
                             <div className="p-4 bg-white rounded-2xl text-amber-500 shadow-md"><Zap size={28} /></div>
                             <div>
                                <p className="text-[10px] font-black uppercase tracking-widest mb-1">Elektr Energiyasi</p>
                                <p className="text-3xl font-black text-amber-900 tracking-tighter">4,250 kW</p>
                             </div>
                          </div>
                          <ChevronRight size={20} className="text-amber-300" />
                       </div>
                       <div className="bg-blue-50 border border-blue-100 p-8 rounded-3xl flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-6">
                             <div className="p-4 bg-white rounded-2xl text-blue-500 shadow-md"><Droplets size={28} /></div>
                             <div>
                                <p className="text-[10px] font-black uppercase tracking-widest mb-1">Suv Ta'minoti</p>
                                <p className="text-3xl font-black text-blue-900 tracking-tighter">125 m³</p>
                             </div>
                          </div>
                          <ChevronRight size={20} className="text-blue-300" />
                       </div>
                    </div>
                 </div>
              </div>
           )}

           {/* INVENTORY TAB */}
           {activeTab === 'INVENTORY' && (
              <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in">
                 <div className="px-10 py-8 border-b border-slate-50">
                    <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Xona Inventarlari</h2>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Sizga biriktirilgan aktivlar va jihozlar ro'yxati</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-100">
                    {[
                      { name: 'Daikin AC Control', sku: 'DK-009', cond: 'Ideal', icon: Zap },
                      { name: 'Executive Desk Set', sku: 'FUR-881', cond: 'Yaxshi', icon: Home },
                      { name: 'Cisco IP Phone', sku: 'TEL-45', cond: 'Yaxshi', icon: Smartphone },
                      { name: 'Ergonomic Chair', sku: 'CHR-992', cond: 'Yangi', icon: UserCog }
                    ].map((item, i) => (
                       <div key={i} className="bg-white p-8 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-6">
                             <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 shadow-inner">
                                <item.icon size={24} />
                             </div>
                             <div>
                                <h3 className="text-xs font-black text-slate-900 uppercase tracking-tight">{item.name}</h3>
                                <p className="text-[9px] text-slate-400 font-mono mt-1">SN: {item.sku}</p>
                             </div>
                          </div>
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[8px] font-black uppercase tracking-widest rounded-lg border border-emerald-100">
                             {item.cond}
                          </span>
                       </div>
                    ))}
                 </div>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

// Mocking UserCog as it might be missing
const UserCog = ({ size }: { size: number }) => <Package size={size} />;

export default TenantPortal;
