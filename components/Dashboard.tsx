
import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, LineChart, Line
} from 'recharts';
import { 
  DollarSign, Users, AlertTriangle, Zap, TrendingUp, TrendingDown, 
  Wallet, BadgePercent, Send, Building as BuildingIcon, ArrowUpRight, ArrowRight,
  Sparkles, ChevronRight, Bell, Calendar, ArrowLeft, Info, ReceiptText, FileText, Filter, Download
} from 'lucide-react';
import { FinancialMetric, Alert, PropertyUnit, UnitStatus, Transaction, Building, ViewState } from '../types';

interface DashboardProps {
  buildings: Building[];
  financials: FinancialMetric[];
  alerts: Alert[];
  properties: PropertyUnit[];
  transactions: Transaction[];
  onNavigate: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ buildings, financials, alerts, properties, transactions, onNavigate }) => {
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('ALL');
  const [currentReport, setCurrentReport] = useState<'REVENUE' | 'OCCUPANCY' | 'EXPENSES' | 'PROFIT' | null>(null);

  const filteredProperties = selectedBuildingId === 'ALL' ? properties : properties.filter(p => p.buildingId === selectedBuildingId);
  const totalRevenue = filteredProperties.reduce((acc, curr) => acc + (curr.monthlyRevenue || 0), 0);
  const occupancyRate = filteredProperties.length > 0 ? Math.round((filteredProperties.filter(p => p.status === UnitStatus.OCCUPIED).length / filteredProperties.length) * 100) : 0;
  const totalExpenses = financials.length > 0 ? financials[financials.length-1].expenses : 12500;

  const kpis = [
    { id: 'revenue', label: 'Oylik Tushum', val: `$${totalRevenue.toLocaleString()}`, sub: 'Joriy oy', icon: Wallet, color: 'emerald', report: 'REVENUE' as const },
    { id: 'occupancy', label: 'Bandlik', val: `${occupancyRate}%`, sub: 'Portfel bo\'yicha', icon: Users, color: 'indigo', report: 'OCCUPANCY' as const },
    { id: 'expenses', label: 'Xarajatlar', val: `$${totalExpenses.toLocaleString()}`, sub: 'Operatsion', icon: TrendingDown, color: 'rose', report: 'EXPENSES' as const },
    { id: 'profit', label: 'Sof Foyda', val: `$${(totalRevenue - totalExpenses).toLocaleString()}`, sub: 'NOI', icon: TrendingUp, color: 'emerald', report: 'PROFIT' as const }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
         <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Boshqaruv Paneli</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Real vaqt rejimida global portfel analitikasi</p>
         </div>
         <div className="flex bg-white p-1 border border-slate-200 rounded-xl shadow-sm">
            {['ALL', ...buildings.map(b => b.id)].map(id => (
               <button 
                  key={id}
                  onClick={() => setSelectedBuildingId(id)}
                  className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-lg ${selectedBuildingId === id ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
               >
                  {id === 'ALL' ? 'Barchasi' : id}
               </button>
            ))}
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <button 
            key={i} 
            onClick={() => onNavigate('FINANCE')}
            className="bg-white p-8 border border-slate-200 rounded-3xl flex flex-col justify-between h-44 text-left hover:shadow-2xl hover:border-emerald-500 transition-all shadow-sm group relative overflow-hidden"
          >
            <div className="flex justify-between items-start relative z-10">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{kpi.label}</span>
              <div className={`p-3 rounded-xl bg-${kpi.color}-50 text-${kpi.color}-600 group-hover:scale-110 transition-transform`}>
                 <kpi.icon size={18} />
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{kpi.val}</h3>
              <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1">{kpi.sub}</p>
            </div>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"><ArrowUpRight size={14} className="text-emerald-600" /></div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm relative overflow-hidden">
           <div className="flex justify-between items-center mb-10 relative z-10">
              <div>
                 <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Portfel Dinamikasi</h3>
                 <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">Oylik tahliliy tushum va xarajatlar</p>
              </div>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Daromad</div>
                 <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest"><div className="w-2 h-2 rounded-full bg-rose-500" /> Xarajat</div>
              </div>
           </div>
           <div className="h-72 w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={financials}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                           <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#94a3b8'}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#94a3b8'}} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                      <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <div className="flex justify-between items-center mb-8">
                 <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Xabarlar Markazi</h3>
                 <Bell size={16} className="text-emerald-600" />
              </div>
              <div className="space-y-4">
                 {alerts.map(alert => (
                    <div key={alert.id} className={`p-5 rounded-2xl border-l-4 shadow-sm ${alert.type === 'CRITICAL' ? 'bg-rose-50 border-rose-600 text-rose-900' : 'bg-amber-50 border-amber-600 text-amber-900'}`}>
                       <div className="flex justify-between items-start mb-1">
                          <span className="text-[8px] font-black uppercase opacity-50 tracking-widest">{alert.category}</span>
                          <span className="text-[7px] font-bold opacity-40 uppercase">{alert.date}</span>
                       </div>
                       <div className="text-xs font-black uppercase leading-tight">{alert.message}</div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-emerald-600 rounded-lg"><Sparkles size={18} /></div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Arash AI Advisor</h3>
                 </div>
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/10 mb-6">
                    <p className="text-[10px] text-emerald-100/60 leading-relaxed font-medium uppercase italic">"Portfel daromadliligi barqaror. Xarajatlarni 5% ga optimallashtirish imkoniyati aniqlandi."</p>
                 </div>
                 <button onClick={() => onNavigate('AI_ADVISOR')} className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-emerald-900/40 flex items-center justify-center gap-2">AI Tahlil <ArrowRight size={14}/></button>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-5 w-48 h-48 bg-white rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
