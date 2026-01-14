
import React, { useState } from 'react';
import { Transaction, FinancialMetric, PropertyUnit } from '../types';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, LineChart, Line } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, FileText, Download, Wallet, ArrowLeft, ChevronRight, Filter, ReceiptText, PieChart as PieIcon, Sparkles, Zap, ShieldCheck, Building2, Users, Wrench } from 'lucide-react';

interface FinancialReportsProps {
  transactions: Transaction[];
  financials: FinancialMetric[];
  properties: PropertyUnit[];
  settings: any;
}

const FinancialReports: React.FC<FinancialReportsProps> = ({ transactions, financials, properties, settings }) => {
  const [detailView, setDetailView] = useState<'SUMMARY' | 'INCOME' | 'EXPENSE' | 'NOI'>('SUMMARY');
  
  const totalIncome = properties.reduce((sum, p) => sum + (p.monthlyRevenue || 0), 0);
  const latestFinancial = financials[financials.length - 1] || { expenses: 12500, revenue: 55000, noi: 42500 };
  const totalExpense = latestFinancial.expenses;
  const netProfit = totalIncome - totalExpense;

  const formatMoney = (val: number) => {
    if (settings.currency === 'UZS') return `${(val * 12600).toLocaleString()} sum`;
    return `$${val.toLocaleString()}`;
  };

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];

  // Sub-view: INCOME DETAILS
  const renderIncomeDetails = () => {
    const buildingIncome = [
        { name: 'Nexus Office', val: properties.filter(p => p.buildingId === 'B-1').reduce((a,c) => a+c.monthlyRevenue, 0) },
        { name: 'Sunrise Res', val: properties.filter(p => p.buildingId === 'B-2').reduce((a,c) => a+c.monthlyRevenue, 0) },
        { name: 'IT Tech Center', val: properties.filter(p => p.buildingId === 'B-3').reduce((a,c) => a+c.monthlyRevenue, 0) },
    ];

    return (
      <div className="space-y-8 animate-fade-in">
          <button onClick={() => setDetailView('SUMMARY')} className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft size={16} /> Auditga qaytish
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-8">Obyektlar bo'yicha tushum</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={buildingIncome}>
                         <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#94a3b8'}} />
                         <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px rgba(0,0,0,0.05)'}} />
                         <Bar dataKey="val" fill="#10b981" radius={[10, 10, 0, 0]} barSize={50} />
                      </BarChart>
                   </ResponsiveContainer>
                </div>
             </div>
             <div className="bg-emerald-600 text-white p-10 rounded-[2.5rem] shadow-xl flex flex-col justify-between">
                <div>
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-200 mb-2">Jami Oylik Kirim</p>
                   <h2 className="text-4xl font-black tracking-tighter">{formatMoney(totalIncome)}</h2>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between text-[10px] font-black uppercase opacity-60">
                      <span>Yig'ish darajasi</span>
                      <span>98.2%</span>
                   </div>
                   <div className="w-full h-1.5 bg-emerald-500 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-[98%]"></div>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
             <div className="px-10 py-6 border-b border-slate-50 font-black text-[10px] uppercase tracking-widest text-slate-400">Xonalar kesimida tushumlar (Top 10)</div>
             <table className="w-full enterprise-table text-left">
                <thead>
                   <tr>
                      <th className="px-10 py-5">Xona</th>
                      <th className="px-10 py-5">Ijarachi</th>
                      <th className="px-10 py-5 text-right">Summa</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {properties.filter(p => p.monthlyRevenue > 0).slice(0, 10).map(p => (
                      <tr key={p.id} className="hover:bg-slate-50">
                         <td className="px-10 py-5 font-black text-slate-900 text-xs uppercase">{p.name}</td>
                         <td className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase">{p.tenantName}</td>
                         <td className="px-10 py-5 text-right font-black text-emerald-600 text-xs">{formatMoney(p.monthlyRevenue)}</td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
      </div>
    );
  };

  // Sub-view: EXPENSE DETAILS
  const renderExpenseDetails = () => {
    const expenseBreakdown = [
        { name: 'Oyliklar', amount: totalExpense * 0.45, icon: Users, color: '#3b82f6' },
        { name: 'Kommunal', amount: totalExpense * 0.3, icon: Zap, color: '#f59e0b' },
        { name: 'Texnik xizmat', amount: totalExpense * 0.25, icon: Wrench, color: '#ef4444' },
    ];

    return (
      <div className="space-y-8 animate-fade-in">
          <button onClick={() => setDetailView('SUMMARY')} className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft size={16} /> Auditga qaytish
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {expenseBreakdown.map((ex, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col justify-between h-48">
                   <div className="flex justify-between items-start">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{ex.name}</span>
                      <div className="p-3 bg-slate-50 rounded-xl text-slate-900"><ex.icon size={18} /></div>
                   </div>
                   <h3 className="text-2xl font-black text-slate-900 tracking-tighter">{formatMoney(ex.amount)}</h3>
                </div>
             ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-8">Xarajatlar o'sish tendensiyasi</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={financials}>
                         <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                         <Tooltip />
                         <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={4} dot={{r: 6, fill: '#ef4444', strokeWidth: 3, stroke: '#fff'}} />
                      </LineChart>
                   </ResponsiveContainer>
                </div>
             </div>
             <div className="bg-rose-50 border border-rose-100 p-10 rounded-[2.5rem] flex flex-col justify-center text-center">
                <AlertCircle className="text-rose-500 mx-auto mb-6" size={48} />
                <h3 className="text-lg font-black text-rose-900 uppercase tracking-tight">Xarajatlar Nazorati</h3>
                <p className="text-sm text-rose-700/60 mt-2 max-w-xs mx-auto">Kommunal to'lovlar o'tgan oyga nisbatan 12% ga oshgan. Optimallashtirish choralari talab etiladi.</p>
                <button className="mt-8 px-8 py-4 bg-rose-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-rose-600/20">Audit Hisoboti</button>
             </div>
          </div>
      </div>
    );
  };

  if (detailView === 'INCOME') return renderIncomeDetails();
  if (detailView === 'EXPENSE') return renderExpenseDetails();

  if (detailView === 'NOI') {
    return (
      <div className="space-y-8 animate-fade-in">
          <button onClick={() => setDetailView('SUMMARY')} className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft size={16} /> Auditga qaytish
          </button>
          
          <div className="bg-slate-900 text-white rounded-[2.5rem] p-12 relative overflow-hidden shadow-2xl">
             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-emerald-500 rounded-lg shadow-lg shadow-emerald-500/20"><TrendingUp size={20}/></div>
                        <h2 className="text-xl font-black uppercase tracking-[0.2em]">Net Operating Income</h2>
                    </div>
                    <p className="text-4xl font-black tracking-tighter mb-4">{formatMoney(netProfit)}</p>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                        Ushbu ko'rsatkich barcha operatsion xarajatlar chiqarib tashlanganidan keyingi sof foydani anglatadi. Portfel rentabelligi: <span className="text-emerald-400">{( (netProfit / totalIncome) * 100).toFixed(1)}%</span>
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all">
                        <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2">Daromadlik Marjasi</p>
                        <p className="text-2xl font-black text-white">{((netProfit/totalIncome)*100).toFixed(1)}%</p>
                    </div>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all">
                        <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2">Barqarorlik</p>
                        <p className="text-2xl font-black text-emerald-400">YUKSAK</p>
                    </div>
                </div>
             </div>
             <AreaChart 
                data={financials.map(f => ({ v: f.noi }))} 
                width={800} height={300} 
                className="absolute -right-20 -bottom-20 opacity-20 pointer-events-none"
             >
                 <Area type="monotone" dataKey="v" stroke="#10b981" fill="#10b981" />
             </AreaChart>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                { title: 'Yillik Prognoz', val: netProfit * 12, sub: 'Hisoblangan', icon: Zap, color: 'blue' },
                { title: 'Soliqdan keyin', val: netProfit * 0.88, sub: 'Amaldagi', icon: ShieldCheck, color: 'emerald' },
                { title: 'Zaxira jamg\'armasi', val: netProfit * 0.1, sub: 'Amortizatsiya', icon: TrendingDown, color: 'rose' },
              ].map((card, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm group hover:border-emerald-500 transition-all">
                    <div className={`p-4 bg-${card.color}-50 text-${card.color}-600 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                        <card.icon size={24}/>
                    </div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{card.title}</p>
                    <h4 className="text-2xl font-black text-slate-900 tracking-tighter">{formatMoney(card.val)}</h4>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-2">{card.sub}</p>
                </div>
              ))}
          </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Moliyaviy Audit</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Barcha operatsiyalar va sof daromad monitoringi</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl hover:border-emerald-500 text-[10px] font-black uppercase tracking-widest text-slate-900 transition-all shadow-sm">
              <Download size={16} /> Excel Eksport
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <button 
            onClick={() => setDetailView('INCOME')}
            className="bg-white p-8 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm group hover:border-emerald-500 transition-all text-left"
        >
             <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Jami Kirim</p>
                <h3 className="text-3xl font-black tracking-tighter text-emerald-600">+{formatMoney(totalIncome)}</h3>
                <span className="text-[8px] font-black text-emerald-400 uppercase mt-2 block">Tahlilni ko'rish <ChevronRight size={10} className="inline ml-1" /></span>
             </div>
             <div className="p-5 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:rotate-12 transition-all">
                <TrendingUp size={28} />
             </div>
        </button>

        <button 
            onClick={() => setDetailView('EXPENSE')}
            className="bg-white p-8 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm group hover:border-rose-500 transition-all text-left"
        >
             <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Jami Chiqim</p>
                <h3 className="text-3xl font-black tracking-tighter text-rose-600">-{formatMoney(totalExpense)}</h3>
                <span className="text-[8px] font-black text-rose-400 uppercase mt-2 block">Tahlilni ko'rish <ChevronRight size={10} className="inline ml-1" /></span>
             </div>
             <div className="p-5 bg-rose-50 text-rose-600 rounded-2xl group-hover:rotate-12 transition-all">
                <TrendingDown size={28} />
             </div>
        </button>

        <button 
            onClick={() => setDetailView('NOI')}
            className="bg-slate-900 p-8 rounded-[2.5rem] flex items-center justify-between shadow-2xl group relative overflow-hidden text-left hover:scale-[1.02] transition-transform"
        >
             <div className="relative z-10">
                <p className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.4em] mb-3">Sof Daromad (NOI)</p>
                <h3 className="text-3xl font-black tracking-tighter text-white">{formatMoney(netProfit)}</h3>
                <div className="flex items-center gap-2 mt-4">
                   <div className="px-2 py-0.5 bg-emerald-500 text-white text-[8px] font-black rounded-full">+7.2%</div>
                   <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">O'sish sur'ati</p>
                </div>
             </div>
             <div className="p-6 bg-white/10 text-emerald-400 rounded-3xl group-hover:scale-110 transition-all relative z-10 backdrop-blur-md border border-white/10 shadow-xl">
                <Wallet size={32} />
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm relative overflow-hidden">
           <div className="flex justify-between items-center mb-10 relative z-10">
              <div>
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Audit Balansi</h3>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Global moliyaviy oqimlar dinamikasi</p>
              </div>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase"><div className="w-2 h-2 rounded-full bg-emerald-500"/> Kirim</div>
                 <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase"><div className="w-2 h-2 rounded-full bg-rose-500"/> Chiqim</div>
              </div>
           </div>
           <div className="h-80 relative z-10">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={financials}>
                    <defs>
                       <linearGradient id="colorR" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                       <linearGradient id="colorE" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/><stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#94a3b8'}} />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#colorR)" strokeWidth={4} />
                    <Area type="monotone" dataKey="expenses" stroke="#f43f5e" fill="url(#colorE)" strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        <div className="lg:col-span-4 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col justify-center text-center">
           <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-10">Xarajatlar Strukturasi</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie data={[
                      { name: 'Ijara', amount: totalIncome },
                      { name: 'Kommunal', amount: totalExpense * 0.4 },
                      { name: 'Oylik', amount: totalExpense * 0.4 },
                      { name: 'Texnik', amount: totalExpense * 0.2 },
                  ]} innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="amount">
                     {COLORS.map((col, i) => <Cell key={i} fill={col} />)}
                  </Pie>
                  <Tooltip />
               </PieChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

// Fixed missing icon import within local scope if needed, but they are imported above.
const AlertCircle = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

export default FinancialReports;
