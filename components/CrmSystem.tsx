
import React, { useState } from 'react';
import { Tenant, PropertyUnit } from '../types';
import { 
  Building2, 
  Crown, 
  Users, 
  Phone, 
  Mail, 
  Briefcase, 
  ChevronRight, 
  ChevronDown, 
  Star,
  Zap,
  Tag,
  Gift,
  Search,
  Filter,
  Plus,
  TrendingUp,
  Activity,
  Sparkles,
  EllipsisVertical,
  PieChart as PieIcon,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Target,
  Heart,
  CalendarDays,
  ShieldCheck
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid } from 'recharts';

interface CrmSystemProps {
  tenants: Tenant[];
  properties: PropertyUnit[];
}

const CrmSystem: React.FC<CrmSystemProps> = ({ tenants, properties }) => {
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(tenants[0]?.id || null);
  const [expandedParents, setExpandedParents] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStat, setActiveStat] = useState<string | null>(null);

  const parentCompanies = tenants.filter(t => t.type === 'PARENT' || t.type === 'INDEPENDENT')
    .filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));
  
  const getSubsidiaries = (parentId: string) => tenants.filter(t => t.parentId === parentId);

  const toggleExpand = (id: string) => {
    setExpandedParents(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const selectedTenant = tenants.find(t => t.id === selectedTenantId) || tenants[0];
  
  const relatedTenantIds = selectedTenant.type === 'PARENT' 
    ? [selectedTenant.id, ...getSubsidiaries(selectedTenant.id).map(s => s.id)]
    : [selectedTenant.id];

  const tenantProperties = properties.filter(p => p.tenantId && relatedTenantIds.includes(p.tenantId));
  const totalSpend = tenantProperties.reduce((acc, curr) => acc + curr.monthlyRevenue, 0);

  const getTierColor = (tier: string) => {
    switch(tier) {
        case 'PLATINUM': return 'from-emerald-600 to-emerald-800 text-white border-emerald-500';
        case 'GOLD': return 'from-amber-400 to-amber-600 text-white border-amber-300';
        case 'SILVER': return 'from-slate-400 to-slate-500 text-white border-slate-300';
        default: return 'from-slate-600 to-slate-700 text-white border-slate-500';
    }
  };

  const getTierIcon = (tier: string) => {
      switch(tier) {
          case 'PLATINUM': return <Crown size={18} className="text-emerald-200" />;
          case 'GOLD': return <Star size={18} className="text-yellow-100" fill="currentColor" />;
          default: return <Star size={18} className="text-white/50" />;
      }
  };

  // Portfolio Data for Charts
  const portfolioData = [
      { name: 'B-1', val: properties.filter(p => p.buildingId === 'B-1').reduce((a,c) => a+c.monthlyRevenue, 0), count: properties.filter(p => p.buildingId === 'B-1' && p.tenantId).length },
      { name: 'B-2', val: properties.filter(p => p.buildingId === 'B-2').reduce((a,c) => a+c.monthlyRevenue, 0), count: properties.filter(p => p.buildingId === 'B-2' && p.tenantId).length },
      { name: 'B-3', val: properties.filter(p => p.buildingId === 'B-3').reduce((a,c) => a+c.monthlyRevenue, 0), count: properties.filter(p => p.buildingId === 'B-3' && p.tenantId).length }
  ];

  const industryData = tenants.reduce((acc: any[], t) => {
      const idx = acc.findIndex(i => i.name === t.industry);
      if (idx > -1) acc[idx].value += 1;
      else acc.push({ name: t.industry, value: 1 });
      return acc;
  }, []);

  const activityData = [
    { name: 'Dush', val: 85 }, { name: 'Sesh', val: 92 }, { name: 'Chor', val: 78 },
    { name: 'Pay', val: 95 }, { name: 'Jum', val: 88 }, { name: 'Shan', val: 65 }, { name: 'Yak', val: 40 }
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in">
      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
         {[
           { id: 'total', label: 'Jami Mijozlar', val: tenants.length, icon: Users, color: 'emerald' },
           { id: 'contracts', label: 'Faol Shartnomalar', val: properties.filter(p => p.tenantId).length, icon: Building2, color: 'indigo' },
           { id: 'portfolio', label: 'Oylik Portfel', val: `$${properties.reduce((a, b) => a + (b.monthlyRevenue || 0), 0).toLocaleString()}`, icon: TrendingUp, color: 'emerald' },
           { id: 'activity', label: 'Mijozlar Faolligi', val: '98%', icon: Activity, color: 'blue' }
         ].map((stat) => (
           <button 
             key={stat.id} 
             onClick={() => setActiveStat(activeStat === stat.id ? null : stat.id)}
             className={`bg-white p-6 rounded-2xl border flex items-center justify-between hover:shadow-xl transition-all group relative overflow-hidden text-left
                ${activeStat === stat.id ? 'border-emerald-600 ring-2 ring-emerald-600/10' : 'border-slate-200 shadow-sm'}`}
           >
              <div>
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                 <h4 className="text-xl font-black text-slate-900 tracking-tighter">{stat.val}</h4>
              </div>
              <div className={`p-3 rounded-xl transition-all ${activeStat === stat.id ? 'bg-emerald-600 text-white' : `bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110`}`}>
                 <stat.icon size={20} />
              </div>
              {activeStat === stat.id && <div className="absolute top-1 right-1"><ArrowUpRight size={10} className="text-emerald-600" /></div>}
           </button>
         ))}
      </div>

      {/* DRILL DOWN SECTION */}
      {activeStat && (
          <div className="animate-fade-in bg-white border border-emerald-100 rounded-3xl p-8 shadow-2xl overflow-hidden relative">
              <Sparkles className="absolute top-4 right-4 text-emerald-100 w-12 h-12" />
              {activeStat === 'total' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                      <div>
                          <h3 className="text-xs font-black text-emerald-900 uppercase tracking-widest mb-2">Mijozlar Segmentatsiyasi</h3>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">Sohalar bo'yicha mijozlar taqsimoti</p>
                          <div className="space-y-4">
                              {industryData.map((item, i) => (
                                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                      <div className="flex items-center gap-3">
                                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                          <span className="text-[10px] font-black uppercase text-slate-600">{item.name}</span>
                                      </div>
                                      <span className="text-[10px] font-black text-slate-900">{item.value} mijoz</span>
                                  </div>
                              ))}
                          </div>
                      </div>
                      <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                  <Pie data={industryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                      {industryData.map((entry, index) => (
                                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                      ))}
                                  </Pie>
                                  <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                              </PieChart>
                          </ResponsiveContainer>
                      </div>
                  </div>
              )}
              {activeStat === 'portfolio' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                      <div>
                          <h3 className="text-xs font-black text-emerald-900 uppercase tracking-widest mb-2">Bino Daromadliligi</h3>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">Oylik tushumning binolar kesimidagi ulushi</p>
                          <div className="space-y-4">
                              {portfolioData.map((item, i) => (
                                  <div key={i}>
                                      <div className="flex justify-between text-[9px] font-black uppercase mb-1.5 text-slate-600">
                                          <span>{item.name} Binosi</span>
                                          <span>${item.val.toLocaleString()}</span>
                                      </div>
                                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                          <div className="h-full bg-emerald-500" style={{ width: `${(item.val / properties.reduce((a,c) => a+c.monthlyRevenue, 0)) * 100}%` }}></div>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>
                      <div className="h-64">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={portfolioData}>
                               <Bar dataKey="val" fill="#10b981" radius={[10, 10, 0, 0]} />
                               <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} />
                               <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ fontSize: '10px', borderRadius: '10px' }} />
                            </BarChart>
                         </ResponsiveContainer>
                      </div>
                  </div>
              )}
              {activeStat === 'contracts' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="md:col-span-2 overflow-hidden bg-slate-50 rounded-2xl p-6">
                        <h3 className="text-xs font-black text-indigo-900 uppercase tracking-widest mb-4">Shartnomalar Strukturasi</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {portfolioData.map((item, i) => (
                                <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.name} Binosi</p>
                                    <h4 className="text-2xl font-black text-indigo-600">{item.count} <span className="text-[10px] text-slate-400 font-bold uppercase">ta</span></h4>
                                    <p className="text-[8px] font-bold text-slate-500 uppercase mt-2">O'rtacha muddat: 1.5 yil</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 p-4 bg-indigo-900 text-white rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <CalendarDays className="text-indigo-300" />
                                <div>
                                    <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Keyingi Tugash Sanasi</p>
                                    <p className="text-[10px] font-black uppercase">EPAM Systems - 31.12.2024</p>
                                </div>
                            </div>
                            {/* Fixed missing ArrowRight icon */}
                            <ArrowRight size={14} className="opacity-40" />
                        </div>
                      </div>
                      <div className="bg-white border border-slate-100 p-6 rounded-2xl flex flex-col justify-center items-center text-center">
                          <PieIcon size={48} className="text-indigo-100 mb-4" />
                          <h4 className="text-[10px] font-black uppercase text-indigo-900 tracking-widest mb-2">94% Retention Rate</h4>
                          <p className="text-[9px] text-slate-400 font-bold uppercase leading-relaxed">Mijozlarning katta qismi shartnomani uzaytirishga moyil.</p>
                      </div>
                  </div>
              )}
              {activeStat === 'activity' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                       <div>
                          <h3 className="text-xs font-black text-blue-900 uppercase tracking-widest mb-2">Mijozlar Faolligi Trendi</h3>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">Haftalik loginlar va tizimdan foydalanish darajasi</p>
                          <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={activityData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }} />
                                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '10px' }} />
                                    <Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
                                </LineChart>
                            </ResponsiveContainer>
                          </div>
                      </div>
                      <div className="space-y-4">
                          <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl">
                             <div className="flex items-center gap-4 mb-4">
                                <div className="p-2 bg-white rounded-lg text-blue-600"><ShieldCheck size={20} /></div>
                                <h4 className="text-[10px] font-black text-blue-900 uppercase tracking-widest">Xavfsizlik Monitoringi</h4>
                             </div>
                             <p className="text-[9px] text-blue-800/70 font-bold uppercase leading-relaxed mb-4">Mijozlarimizning 85% i NFC kalitlaridan foydalanmoqda. Fizik kontakt 3.5 barobar kamaygan.</p>
                             <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-[8px] font-black text-blue-400 uppercase tracking-widest mb-1">Eng Faol Hudud</p>
                                    <p className="text-[10px] font-black text-blue-900 uppercase">Nexus Office Center</p>
                                </div>
                                <Heart size={14} className="text-rose-500 fill-current" />
                             </div>
                          </div>
                      </div>
                  </div>
              )}
          </div>
      )}

      {/* CRM MAIN LAYOUT */}
      <div className="flex flex-col lg:flex-row h-auto lg:h-[750px] gap-6 md:gap-8">
        <div className="w-full lg:w-80 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden h-[400px] lg:h-full">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <Filter size={14} className="text-emerald-600" /> Mijozlar
                 </h2>
                 <button className="p-1.5 bg-emerald-600 text-white rounded-lg shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all">
                    <Plus size={14} />
                 </button>
              </div>
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                 <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Qidiruv..." 
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-tight outline-none focus:border-emerald-500 transition-all"
                 />
              </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {parentCompanies.map(parent => {
                  const subsidiaries = getSubsidiaries(parent.id);
                  const hasSubs = subsidiaries.length > 0;
                  const isExpanded = expandedParents.includes(parent.id);
                  const isSelected = selectedTenant?.id === parent.id;

                  return (
                      <div key={parent.id}>
                          <div 
                              className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer transition-all border
                                  ${isSelected 
                                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/10' 
                                    : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                              onClick={() => setSelectedTenantId(parent.id)}
                          >
                              <div className="flex items-center gap-2.5 overflow-hidden">
                                  {hasSubs && (
                                      <button onClick={(e) => { e.stopPropagation(); toggleExpand(parent.id); }}>
                                          {isExpanded ? <ChevronDown size={14} className={isSelected ? 'text-white' : 'text-slate-400'} /> : <ChevronRight size={14} className={isSelected ? 'text-white' : 'text-slate-400'} />}
                                      </button>
                                  )}
                                  {!hasSubs && <span className="w-3.5"></span>}
                                  <div className="overflow-hidden">
                                      <div className={`font-black text-[10px] uppercase tracking-tight truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>{parent.name}</div>
                                      <div className={`text-[8px] font-bold uppercase tracking-widest mt-0.5 ${isSelected ? 'text-emerald-100/60' : 'text-slate-400'}`}>
                                          {parent.type === 'PARENT' ? 'Guruh' : 'Mustaqil'}
                                      </div>
                                  </div>
                              </div>
                              {parent.loyalty.tier === 'PLATINUM' && <Crown size={12} className={isSelected ? 'text-emerald-200' : 'text-emerald-600'} />}
                          </div>

                          {isExpanded && hasSubs && (
                              <div className="ml-8 mt-2 space-y-1 border-l-2 border-slate-100 pl-4 py-1">
                                  {subsidiaries.map(sub => (
                                      <div 
                                          key={sub.id}
                                          onClick={() => setSelectedTenantId(sub.id)}
                                          className={`p-2.5 rounded-xl cursor-pointer text-[9px] font-black uppercase tracking-widest flex items-center gap-2 transition-all
                                              ${selectedTenant?.id === sub.id ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
                                      >
                                          <div className={`w-1.5 h-1.5 rounded-full ${selectedTenant?.id === sub.id ? 'bg-emerald-600' : 'bg-slate-300'}`}></div>
                                          {sub.name}
                                      </div>
                                  ))}
                              </div>
                          )}
                      </div>
                  );
              })}
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-6 md:gap-8 overflow-y-auto pr-0 lg:pr-2">
           {selectedTenant ? (
               <div className="animate-fade-in space-y-6 md:space-y-8">
                  {/* FULL WHITE HEADER (AS REQUESTED) */}
                  <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden relative group">
                      <div className="h-24 bg-white border-b border-slate-50 relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/30 to-transparent"></div>
                         <Sparkles className="absolute -right-10 -top-10 text-slate-100 w-32 h-32" />
                      </div>
                      <div className="px-8 pb-6 -mt-10 relative z-10">
                          <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                              <div className="flex items-end gap-4">
                                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black bg-gradient-to-br border-4 border-white shadow-xl ${getTierColor(selectedTenant.loyalty.tier)}`}>
                                      {selectedTenant.name.charAt(0)}
                                  </div>
                                  <div className="mb-1">
                                      <h1 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-none">{selectedTenant.name}</h1>
                                      <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">
                                          <Briefcase size={10} className="text-emerald-600" /> {selectedTenant.industry}
                                          <span className="opacity-30">•</span>
                                          <span className="text-slate-900">ID: {selectedTenant.id}</span>
                                      </div>
                                  </div>
                              </div>
                              <div className="flex gap-2 w-full md:w-auto">
                                  <button className="flex-1 md:flex-none px-5 py-2.5 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-widest rounded-xl shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                                     <Mail size={12} /> Aloqa
                                  </button>
                                  <button className="p-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-emerald-600 hover:border-emerald-500 transition-all">
                                     <EllipsisVertical size={16} />
                                  </button>
                              </div>
                          </div>
                      </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                      <div className={`rounded-3xl p-8 shadow-xl border bg-gradient-to-br ${getTierColor(selectedTenant.loyalty.tier)} relative overflow-hidden group min-h-[250px]`}>
                          <div className="relative z-10 flex flex-col justify-between h-full">
                              <div>
                                  <div className="flex justify-between items-start mb-4">
                                     <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-80">Premium Portal</p>
                                     <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                                        {getTierIcon(selectedTenant.loyalty.tier)}
                                     </div>
                                  </div>
                                  <h3 className="text-3xl font-black tracking-tighter uppercase mb-6">{selectedTenant.loyalty.tier}</h3>
                                  
                                  <div className="space-y-3">
                                      {selectedTenant.loyalty.discountRate > 0 && (
                                          <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest bg-white/20 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                                              <Tag size={14} /> {selectedTenant.loyalty.discountRate}% Chegirma
                                          </div>
                                      )}
                                      <div className="grid grid-cols-1 gap-1.5">
                                         {selectedTenant.loyalty.benefits.slice(0, 2).map((benefit, i) => (
                                             <div key={i} className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-wider bg-black/10 p-2.5 rounded-lg">
                                                 <div className="w-1 h-1 bg-white rounded-full"></div> {benefit}
                                             </div>
                                         ))}
                                      </div>
                                  </div>
                              </div>

                              <div className="pt-6 mt-6 border-t border-white/20 flex justify-between items-end">
                                  <div>
                                      <p className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-1">Ballar</p>
                                      <p className="text-xl font-black tracking-tighter">{selectedTenant.loyalty.points.toLocaleString()}</p>
                                  </div>
                                  <div className="text-right">
                                      <p className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-1">Hamkor</p>
                                      <p className="text-[10px] font-black uppercase">{selectedTenant.joinedDate}</p>
                                  </div>
                              </div>
                          </div>
                          <Crown className="absolute -right-12 -bottom-12 opacity-5 w-40 h-40 group-hover:scale-110 transition-transform" />
                      </div>

                      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 flex flex-col justify-between">
                          <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6">Moliyaviy Ko'rsatkichlar</h3>
                          <div className="space-y-6">
                              <div className="grid grid-cols-2 gap-4">
                                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Oylik To'lov</p>
                                      <p className="text-lg font-black text-slate-900 tracking-tighter">${totalSpend.toLocaleString()}</p>
                                  </div>
                                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Aktiv Joylar</p>
                                      <p className="text-lg font-black text-emerald-600 tracking-tighter">{tenantProperties.length} ta</p>
                                  </div>
                              </div>
                              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                                  <div className="flex justify-between items-center mb-3">
                                     <p className="text-[8px] font-black text-emerald-800 uppercase tracking-widest">Intizom</p>
                                     <p className="text-[9px] font-black text-emerald-600">95%</p>
                                  </div>
                                  <div className="w-full bg-emerald-200 h-1.5 rounded-full overflow-hidden">
                                      <div className="bg-emerald-600 h-full w-[95%]"></div>
                                  </div>
                              </div>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-4 mt-6 pt-6 border-t border-slate-50">
                             <div className="flex items-center gap-2 text-slate-500">
                                <Phone size={14} className="text-emerald-600" /> <span className="text-[9px] font-black uppercase truncate">{selectedTenant.phone}</span>
                             </div>
                             <div className="flex items-center gap-2 text-slate-500">
                                <Users size={14} className="text-emerald-600" /> <span className="text-[9px] font-black uppercase truncate">{selectedTenant.contactPerson}</span>
                             </div>
                          </div>
                      </div>
                  </div>

                  <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
                      <div className="px-8 py-5 border-b border-slate-50 font-black text-[10px] text-slate-900 uppercase tracking-widest bg-slate-50/30 flex justify-between items-center">
                          <span>Shartnomalar</span>
                          <span className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-[8px]">FAOL</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left enterprise-table min-w-[600px]">
                            <thead>
                                <tr>
                                    <th className="px-8 py-4">Obyekt</th>
                                    <th className="px-8 py-4">Ijarachi</th>
                                    <th className="px-8 py-4 text-right">Maydon</th>
                                    <th className="px-8 py-4 text-right">Summa</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {tenantProperties.map(prop => (
                                    <tr key={prop.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-8 py-4">
                                            <div className="font-black text-slate-900 text-[10px] uppercase tracking-tight flex items-center gap-2">
                                                <Building2 size={12} className="text-emerald-600" />
                                                {prop.name}
                                            </div>
                                            <div className="text-[8px] text-slate-400 font-bold uppercase mt-1">Bino: {prop.buildingId}</div>
                                        </td>
                                        <td className="px-8 py-4 text-[9px] font-black text-slate-500 uppercase">{prop.tenantName}</td>
                                        <td className="px-8 py-4 text-right font-black text-slate-900 text-[10px]">{prop.sqm} m²</td>
                                        <td className="px-8 py-4 text-right font-black text-emerald-600 text-[10px]">${prop.monthlyRevenue.toLocaleString()}</td>
                                    </tr>
                                ))}
                                {tenantProperties.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12 text-center">
                                            <p className="text-[10px] font-black uppercase text-slate-300">Shartnomalar yo'q</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                      </div>
                  </div>
               </div>
           ) : (
               <div className="h-full flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-slate-300 min-h-[400px]">
                   <Users size={48} className="text-slate-200 mb-4" />
                   <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Mijozni tanlang</h3>
               </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default CrmSystem;
