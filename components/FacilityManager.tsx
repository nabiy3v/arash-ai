import React, { useState } from 'react';
import { Task, Staff, InventoryItem } from '../types';
import { CheckSquare, UserCog, Box, Plus, Search, MoreVertical, Clock, AlertCircle, DollarSign, Briefcase, Monitor, Armchair, Wrench, ThermometerSun, PackageOpen, AlertTriangle, UserPlus, X } from 'lucide-react';

interface FacilityManagerProps {
  tasks: Task[];
  staff: Staff[];
  inventory: InventoryItem[];
  onAddTask: (task: Partial<Task>) => void;
  onAddStaff?: (staff: Partial<Staff>) => void;
}

const FacilityManager: React.FC<FacilityManagerProps> = ({ tasks, staff, inventory, onAddTask, onAddStaff }) => {
  const [activeTab, setActiveTab] = useState<'TASKS' | 'STAFF' | 'INVENTORY'>('TASKS');
  
  // Tasks state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('O\'rta');

  // Staff state
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  const [newStaffSalary, setNewStaffSalary] = useState('');

  // Helper to count active tasks per staff
  const getActiveTaskCount = (staffName: string) => {
      return tasks.filter(t => t.assignee === staffName && t.status !== 'Yakunlandi').length;
  };

  // Calculate Total Payroll
  const totalPayroll = staff.reduce((acc, curr) => acc + curr.salary, 0);

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTask({
      title: newTaskTitle,
      assignee: newTaskAssignee,
      priority: newTaskPriority,
      status: 'Kutilmoqda',
      dueDate: new Date().toISOString().split('T')[0]
    });
    setIsTaskModalOpen(false);
    setNewTaskTitle('');
    setNewTaskAssignee('');
  };

  const handleSaveStaff = (e: React.FormEvent) => {
      e.preventDefault();
      if (onAddStaff) {
          onAddStaff({
              name: newStaffName,
              role: newStaffRole,
              salary: parseInt(newStaffSalary) || 0
          });
      }
      setIsStaffModalOpen(false);
      setNewStaffName('');
      setNewStaffRole('');
      setNewStaffSalary('');
  };

  // Icons helper for inventory categories
  const getCategoryIcon = (cat: string) => {
     switch(cat) {
        case 'Elektronika': return <Monitor size={16} />;
        case 'Mebel': return <Armchair size={16} />;
        case 'HVAC': return <ThermometerSun size={16} />;
        case 'Santexnika': return <Wrench size={16} />;
        default: return <Box size={16} />;
     }
  };

  const renderTabs = () => (
    <div className="flex border-b border-slate-200 mb-6">
      <button 
        onClick={() => setActiveTab('TASKS')}
        className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-colors ${activeTab === 'TASKS' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
      >
        Vazifalar
      </button>
      <button 
        onClick={() => setActiveTab('STAFF')}
        className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-colors ${activeTab === 'STAFF' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
      >
        Xodimlar va Oylik
      </button>
      <button 
        onClick={() => setActiveTab('INVENTORY')}
        className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-colors ${activeTab === 'INVENTORY' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
      >
        Inventar (Aktivlar)
      </button>
    </div>
  );

  const renderTasks = () => (
    <div className="space-y-4 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Joriy Vazifalar</h3>
        <button onClick={() => setIsTaskModalOpen(true)} className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 transition-all">
          <Plus size={16} /> Vazifa qo'shish
        </button>
      </div>
      <div className="grid gap-3">
        {tasks.map(task => (
          <div key={task.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${task.priority === 'Yuqori' ? 'bg-red-500' : task.priority === 'O\'rta' ? 'bg-amber-500' : 'bg-blue-500'}`} />
              <div>
                <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{task.title}</p>
                <div className="flex items-center gap-2 mt-2 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  <UserCog size={12} className="text-indigo-600" /> {task.assignee}
                  <span className="opacity-30">•</span>
                  <Clock size={12} className="text-indigo-600" /> {task.dueDate}
                </div>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border-2
              ${task.status === 'Yakunlandi' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                task.status === 'Bajarilmoqda' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-slate-50 text-slate-500 border-slate-100'}`}>
              {task.status}
            </span>
          </div>
        ))}
        {tasks.length === 0 && (
            <div className="p-12 text-center text-slate-300 border-2 border-dashed border-slate-200 rounded-3xl">
                <Plus size={48} className="mx-auto mb-4 opacity-10" />
                <p className="text-[10px] font-black uppercase tracking-widest">Hozircha vazifalar mavjud emas</p>
            </div>
        )}
      </div>
    </div>
  );

  const renderStaff = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
                <p className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Payroll Summary</p>
                <h3 className="text-4xl font-black tracking-tighter">${totalPayroll.toLocaleString()}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-2 tracking-widest">{staff.length} ta faol xodim uchun jami fond</p>
            </div>
            <div className="flex items-center gap-4 relative z-10">
                <button 
                    onClick={() => setIsStaffModalOpen(true)}
                    className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-900/40 flex items-center gap-3 transition-all"
                >
                    <UserPlus size={18} /> Yangi Xodim Qo'shish
                </button>
            </div>
            <DollarSign className="absolute -right-10 -bottom-10 w-48 h-48 text-white/5 pointer-events-none" />
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left enterprise-table min-w-[700px]">
                    <thead>
                    <tr>
                        <th className="px-8 py-5">Xodim Ismi</th>
                        <th className="px-8 py-5">Lavozim va Mas'uliyat</th>
                        <th className="px-8 py-5">Oylik Maosh</th>
                        <th className="px-8 py-5">Yuklama</th>
                        <th className="px-8 py-5 text-right">Status</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                    {staff.map(s => {
                        const taskCount = getActiveTaskCount(s.name);
                        return (
                            <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-8 py-5">
                                    <div className="font-black text-slate-900 text-[11px] uppercase tracking-tight">{s.name}</div>
                                    <div className="text-[8px] text-slate-400 font-bold uppercase mt-1">ID: {s.id}</div>
                                </td>
                                <td className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-tight">{s.role}</td>
                                <td className="px-8 py-5 font-black text-slate-900 text-sm tracking-tighter">${s.salary.toLocaleString()}</td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                                            <div 
                                                className={`h-full transition-all duration-1000 ${taskCount > 3 ? 'bg-red-500' : taskCount > 1 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                                                style={{width: `${Math.min(taskCount * 25, 100)}%`}}
                                            ></div>
                                        </div>
                                        <span className="text-[9px] font-black text-slate-400 uppercase">{taskCount} Vazifa</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border-2 ${s.status === 'Faol' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>
                                    {s.status}
                                    </span>
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );

  const renderInventory = () => {
    // Inventory Calculations
    const totalAssetValue = inventory.reduce((sum, item) => sum + item.purchaseCost, 0);
    const itemsInRepair = inventory.filter(i => i.status === 'Ta\'mirda').length;
    const itemsInStock = inventory.filter(i => i.status === 'Omborda').length;

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
           <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-between group hover:border-indigo-500 transition-all">
              <div>
                 <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-3">Jami Qiymat</p>
                 <h3 className="text-2xl font-black text-slate-900 tracking-tighter">${totalAssetValue.toLocaleString()}</h3>
              </div>
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:scale-110 transition-transform">
                 <DollarSign size={24} />
              </div>
           </div>
           
           <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-between group hover:border-blue-500 transition-all">
              <div>
                 <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-3">Ombordagi Aktivlar</p>
                 <h3 className="text-2xl font-black text-slate-900 tracking-tighter">{itemsInStock} ta</h3>
              </div>
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                 <PackageOpen size={24} />
              </div>
           </div>

           <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-between group hover:border-rose-500 transition-all">
              <div>
                 <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-3">Ta'mirtalab</p>
                 <h3 className="text-2xl font-black text-rose-600 tracking-tighter">{itemsInRepair} ta</h3>
              </div>
              <div className="p-4 bg-rose-50 text-rose-600 rounded-2xl group-hover:scale-110 transition-transform">
                 <Wrench size={24} />
              </div>
           </div>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center">
             <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Aktivlar Boshqaruvi</h3>
             <button className="text-[9px] font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all flex items-center gap-2">
                <Plus size={14} /> Yangi Aktiv Qo'shish
             </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left enterprise-table min-w-[800px]">
                <thead>
                <tr>
                    <th className="px-8 py-5">Buyum / SKU</th>
                    <th className="px-8 py-5">Kategoriya</th>
                    <th className="px-8 py-5">Joylashuv va Mas'ul</th>
                    <th className="px-8 py-5">Holati & Status</th>
                    <th className="px-8 py-5 text-right">Qiymat</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                {inventory.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                        <div className="font-black text-slate-900 text-[11px] uppercase tracking-tight">{item.name}</div>
                        <div className="text-[8px] text-slate-400 font-mono mt-1">{item.sku}</div>
                    </td>
                    <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase">
                            <span className="text-indigo-600">{getCategoryIcon(item.category)}</span> {item.category}
                        </div>
                    </td>
                    <td className="px-8 py-5">
                        <div className="text-[10px] font-black text-slate-700 uppercase">{item.location}</div>
                        {item.assignedTo && <div className="text-[8px] text-slate-400 font-bold uppercase mt-1">Mas'ul: {item.assignedTo}</div>}
                    </td>
                    <td className="px-8 py-5">
                        <div className="flex flex-col gap-2">
                        <span className={`inline-flex w-fit items-center px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border
                            ${item.status === 'Foydalanishda' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                                item.status === 'Omborda' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                            {item.status}
                        </span>
                        <div className="flex items-center gap-1.5 text-[8px] font-black uppercase text-slate-400 tracking-widest">
                            <div className={`w-1.5 h-1.5 rounded-full ${item.condition === 'Yaxshi' ? 'bg-emerald-500' : item.condition === 'O\'rtacha' ? 'bg-amber-500' : 'bg-red-500'}`}></div>
                            {item.condition}
                        </div>
                        </div>
                    </td>
                    <td className="px-8 py-5 text-right font-black text-slate-900 text-sm tracking-tighter">
                        ${item.purchaseCost.toLocaleString()}
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Obyekt Xizmati</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-2">Xodimlar, vazifalar va korporativ aktivlar monitoringi</p>
        </div>
      </div>
      
      {renderTabs()}

      {activeTab === 'TASKS' && renderTasks()}
      {activeTab === 'STAFF' && renderStaff()}
      {activeTab === 'INVENTORY' && renderInventory()}

      {/* Add Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden border-t-[8px] border-indigo-600">
             <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
                <span className="text-sm font-black text-slate-900 uppercase tracking-tighter">Vazifa Qo'shish</span>
                <button onClick={() => setIsTaskModalOpen(false)}><X size={20} className="text-slate-300 hover:text-rose-500 transition-colors" /></button>
             </div>
             <form onSubmit={handleSaveTask} className="p-8 space-y-6">
                <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Vazifa Nomi</label>
                    <input 
                        required 
                        value={newTaskTitle} 
                        onChange={e => setNewTaskTitle(e.target.value)} 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" 
                        placeholder="Masalan: B-2 Konditsioner ta'miri" 
                    />
                </div>
                <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Mas'ul Xodim</label>
                    <select 
                        required 
                        value={newTaskAssignee} 
                        onChange={e => setNewTaskAssignee(e.target.value)} 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[10px] font-black uppercase appearance-none outline-none focus:border-indigo-500 transition-all"
                    >
                        <option value="">Tanlang...</option>
                        {staff.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Prioritet</label>
                    <div className="grid grid-cols-3 gap-2">
                        {['Past', 'O\'rta', 'Yuqori'].map(p => (
                            <button 
                                key={p} 
                                type="button"
                                onClick={() => setNewTaskPriority(p as any)}
                                className={`py-3 text-[9px] font-black uppercase tracking-widest rounded-xl border-2 transition-all ${newTaskPriority === p ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-200'}`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
                <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 active:scale-95 transition-all">Vazifani Saqlash</button>
             </form>
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {isStaffModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden border-t-[8px] border-emerald-600">
             <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
                <span className="text-sm font-black text-slate-900 uppercase tracking-tighter">Yangi Xodim Qo'shish</span>
                <button onClick={() => setIsStaffModalOpen(false)}><X size={20} className="text-slate-300 hover:text-rose-500 transition-colors" /></button>
             </div>
             <form onSubmit={handleSaveStaff} className="p-8 space-y-6">
                <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Xodim FISH</label>
                    <input 
                        required 
                        value={newStaffName} 
                        onChange={e => setNewStaffName(e.target.value)} 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" 
                        placeholder="Masalan: Sobir Rahimov" 
                    />
                </div>
                <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Lavozimi (Mas'uliyati)</label>
                    <input 
                        required 
                        value={newStaffRole} 
                        onChange={e => setNewStaffRole(e.target.value)} 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" 
                        placeholder="Masalan: B-1 Qorovul" 
                    />
                </div>
                <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Oylik Maosh (USD)</label>
                    <input 
                        required 
                        type="number"
                        value={newStaffSalary} 
                        onChange={e => setNewStaffSalary(e.target.value)} 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" 
                        placeholder="Masalan: 800" 
                    />
                </div>
                <button type="submit" className="w-full py-5 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 active:scale-95 transition-all">Xodimni Bazaga Qo'shish</button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacilityManager;