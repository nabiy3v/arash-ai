
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Building2, Wallet, Users, BrainCircuit, Settings as SettingsIcon, 
   Bell, Search, Menu, X, LogOut, UserCheck, Wrench, ChevronDown, Sparkles
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import RentalManager from './components/RentalManager';
import AiAdvisor from './components/AiAdvisor';
import FacilityManager from './components/FacilityManager';
import FinancialReports from './components/FinancialReports';
import SettingsComponent from './components/Settings'; 
import CrmSystem from './components/CrmSystem';
import TenantPortal from './components/TenantPortal';
import Login from './components/Login';

import { 
  PropertyUnit, PropertyType, UnitStatus, FinancialMetric, Alert, ViewState, 
  Task, Staff, InventoryItem, Transaction, Building, Tenant, UserRole
} from './types';

const INITIAL_BUILDINGS: Building[] = [
  { id: 'B-1', name: 'Nexus Office Center', address: 'Amir Temur ko\'chasi, 15', totalFloors: 5 },
  { id: 'B-2', name: 'Sunrise Residential', address: 'Mustaqillik shoh ko\'chasi, 88', totalFloors: 5 },
  { id: 'B-3', name: 'IT Tech Innovation', address: 'Beruniy ko\'chasi, 12', totalFloors: 5 },
];

const INITIAL_ALERTS: Alert[] = [
  { 
    id: 'AL-101', 
    type: 'CRITICAL', 
    message: 'B-1 Nexus: Ofis 302 bo\'yicha 2 oylik qarzdorlik aniqlandi ($3,600)', 
    category: 'Moliya', 
    date: '23-May' 
  },
  { 
    id: 'AL-102', 
    type: 'WARNING', 
    message: 'Huawei Tech: Ijara shartnomasi 30 kundan keyin yakunlanadi', 
    category: 'Ijara', 
    date: '24-May' 
  }
];

const INITIAL_STAFF: Staff[] = [
  { id: 'S-1', name: 'Zarifa Karimova', role: 'Bosh Buxgalter (Global)', status: 'Faol', salary: 1500 },
  { id: 'S-2', name: 'Alisher Rahimov', role: 'Xavfsizlik (B-1)', status: 'Faol', salary: 600 },
  { id: 'S-3', name: 'Sanjar Karimov', role: 'Xavfsizlik (B-2)', status: 'Faol', salary: 600 },
  { id: 'S-4', name: 'Bekzod Shokirov', role: 'Bosh Texnik Muhandis', status: 'Faol', salary: 1100 },
  { id: 'S-5', name: 'Guli Ahmadova', role: 'Servis menejeri', status: 'Faol', salary: 550 },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'INV-001', name: 'Daikin VRV Konditsioner', sku: 'AC-DX-900', category: 'HVAC', location: 'Nexus B-1 • Ofis 101', condition: 'Yaxshi', status: 'Foydalanishda', purchaseDate: '2023-05-10', purchaseCost: 1200 },
  { id: 'INV-002', name: 'Cisco Catalyst Switch', sku: 'NET-SW-48', category: 'Elektronika', location: 'IT Tech B-3 • Server', condition: 'Yaxshi', status: 'Foydalanishda', purchaseDate: '2023-08-15', purchaseCost: 2500 },
  { id: 'INV-003', name: 'Herman Miller Kreslo', sku: 'FUR-CH-01', category: 'Mebel', location: 'Nexus B-1 • Ofis 204', condition: 'Yaxshi', status: 'Foydalanishda', purchaseDate: '2024-01-20', purchaseCost: 850 },
  { id: 'INV-004', name: 'APC Smart-UPS 5kVA', sku: 'PWR-UPS-05', category: 'Elektronika', location: 'IT Tech B-3 • Lab 102', condition: 'O\'rtacha', status: 'Ta\'mirda', purchaseDate: '2022-11-12', purchaseCost: 1800 },
  { id: 'INV-005', name: 'Smart Lock Samsung', sku: 'SEC-LCK-V2', category: 'Elektronika', location: 'Sunrise B-2 • Xona 105', condition: 'Yaxshi', status: 'Foydalanishda', purchaseDate: '2024-02-14', purchaseCost: 450 },
  { id: 'INV-006', name: 'Konferensiya Stoli', sku: 'FUR-TBL-XL', category: 'Mebel', location: 'Nexus B-1 • Ofis 302', condition: 'Yaxshi', status: 'Foydalanishda', purchaseDate: '2023-06-25', purchaseCost: 3200 },
];

const INITIAL_TASKS: Task[] = [
  { id: 'TK-1', title: 'Oylik moliyaviy hisobotni yopish', assignee: 'Zarifa Karimova', priority: 'Yuqori', status: 'Bajarilmoqda', dueDate: '2024-05-31' },
  { id: 'TK-2', title: 'B-1 binosi xavfsizlik auditi', assignee: 'Alisher Rahimov', priority: 'O\'rta', status: 'Kutilmoqda', dueDate: '2024-05-25' },
  { id: 'TK-3', title: 'B-2 lift paneli ta\'miri', assignee: 'Bekzod Shokirov', priority: 'Yuqori', status: 'Bajarilmoqda', dueDate: '2024-05-24' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'TR-1', date: '2024-05-01', description: 'Huawei Ijara to\'lovi', category: 'Ijara', amount: 4500, type: 'Kirim', unitId: 'B-1-1-7' },
  { id: 'TR-2', date: '2024-05-02', description: 'Elektr energiyasi (Global)', category: 'Kommunal', amount: 850, type: 'Chiqim' },
  { id: 'TR-3', date: '2024-05-03', description: 'EPAM Ijara to\'lovi', category: 'Ijara', amount: 3200, type: 'Kirim', unitId: 'B-1-2-1' },
  { id: 'TR-4', date: '2024-05-04', description: 'Lift materiallari', category: 'Texnik', amount: 1200, type: 'Chiqim' },
];

const INITIAL_FINANCIALS: FinancialMetric[] = [
  { month: 'Yan', revenue: 45000, expenses: 12000, noi: 33000 },
  { month: 'Feb', revenue: 48000, expenses: 13000, noi: 35000 },
  { month: 'Mar', revenue: 52000, expenses: 12500, noi: 39500 },
  { month: 'Apr', revenue: 51000, expenses: 14000, noi: 37000 },
  { month: 'May', revenue: 55000, expenses: 13500, noi: 41500 },
];

const INITIAL_TENANTS: Tenant[] = [
  { id: 'T-1', name: 'Huawei Tech Uzbekistan', type: 'PARENT', contactPerson: 'Aziz Toshmatov', email: 'aziz@huawei.uz', phone: '+998 90 123 45 67', industry: 'Telekom', joinedDate: '2023-01-15', loyalty: { tier: 'PLATINUM', points: 12500, benefits: ['VIP Tozalash', 'Parkovka'], discountRate: 10 } },
  { id: 'T-2', name: 'EPAM Systems', type: 'PARENT', contactPerson: 'Oleg Petrov', email: 'oleg@epam.com', phone: '+998 97 777 00 11', industry: 'IT Services', joinedDate: '2022-11-20', loyalty: { tier: 'GOLD', points: 8000, benefits: ['Tezkor internet'], discountRate: 5 } },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole>('ADMIN');
  const [currentUserEmail, setCurrentUserEmail] = useState<string>('');
  const [activeView, setActiveView] = useState<ViewState>('DASHBOARD');
  
  const [userSettings, setUserSettings] = useState({
    name: 'Javohir Sobirov',
    email: 'j.sobirov@arash.uz',
    theme: 'light',
    language: 'uz',
    currency: 'USD',
    avatar: null as string | null
  });

  const [properties, setProperties] = useState<PropertyUnit[]>([]);
  const [staff, setStaff] = useState<Staff[]>(INITIAL_STAFF);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [inventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [transactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [financials] = useState<FinancialMetric[]>(INITIAL_FINANCIALS);
  const [alerts] = useState<Alert[]>(INITIAL_ALERTS);

  useEffect(() => {
    const all: PropertyUnit[] = [];
    INITIAL_BUILDINGS.forEach(b => {
      const type = b.id === 'B-1' ? PropertyType.OFFICE : b.id === 'B-2' ? PropertyType.RETAIL : PropertyType.COWORKING;
      for (let f = 1; f <= 5; f++) {
        for (let i = 0; i < 7; i++) {
          const isOccupied = (f + i) % 3 === 0;
          all.push({
            id: `${b.id}-${f}-${i+1}`,
            buildingId: b.id,
            name: `${type === PropertyType.RETAIL ? 'Xona' : type === PropertyType.OFFICE ? 'Ofis' : 'Lab'} ${f}0${i+1}`,
            type,
            sqm: 55,
            ratePerSqm: 25,
            status: isOccupied ? UnitStatus.OCCUPIED : UnitStatus.AVAILABLE,
            floor: f,
            maintenanceTickets: 0,
            monthlyRevenue: isOccupied ? 1800 : 0,
            coordinates: { x: 100 + (i % 4) * 250, y: i < 4 ? 50 : 450, width: 230, height: 200 },
            paymentStatus: (f + i) % 4 === 0 ? 'UNPAID' : 'PAID',
            debtAmount: (f + i) % 4 === 0 ? 1800 : 0,
            tenantName: isOccupied ? (i % 2 === 0 ? "Huawei Tech" : "EPAM Systems") : undefined,
            tenantId: isOccupied ? (i % 2 === 0 ? "T-1" : "T-2") : undefined,
            leaseEnd: '2025-12-31'
          });
        }
      }
    });
    setProperties(all);
  }, []);

  const handleUpdateStatus = (unitId: string, status: UnitStatus) => {
    setProperties(prev => prev.map(p => p.id === unitId ? { ...p, status } : p));
  };

  const handleAddTask = (taskData: Partial<Task>) => {
    const newTask: Task = {
      id: `TK-${tasks.length + 1}`,
      title: taskData.title || '',
      assignee: taskData.assignee || '',
      priority: taskData.priority || 'O\'rta',
      status: 'Kutilmoqda',
      dueDate: new Date().toISOString().split('T')[0]
    };
    setTasks([newTask, ...tasks]);
  };

  const handleAddStaff = (newStaffData: Partial<Staff>) => {
    const newStaff: Staff = {
      id: `S-${staff.length + 1}`,
      name: newStaffData.name || 'Noma\'lum',
      role: newStaffData.role || 'Xodim',
      salary: newStaffData.salary || 0,
      status: 'Faol'
    };
    setStaff([...staff, newStaff]);
  };

  const handleLogin = (role: UserRole, email: string) => {
    setUserRole(role);
    setCurrentUserEmail(email);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) return <Login onLogin={handleLogin} />;

  if (userRole === 'TENANT') {
    const currentTenant = INITIAL_TENANTS.find(t => t.email === currentUserEmail) || INITIAL_TENANTS[0];
    const tenantUnit = properties.find(p => p.tenantId === currentTenant.id) || properties.find(p => p.status === UnitStatus.OCCUPIED)!;
    const tenantTransactions = transactions.filter(tr => tr.unitId === tenantUnit.id || tr.category === 'Ijara');
    const tenantInventory = inventory.filter(inv => inv.location.includes(tenantUnit.name));

    return (
      <TenantPortal 
        tenantName={currentTenant.name} 
        unit={tenantUnit} 
        transactions={tenantTransactions} 
        inventory={tenantInventory} 
        onLogout={() => setIsAuthenticated(false)} 
      />
    );
  }

  const isDark = userSettings.theme === 'dark';

  return (
    <div className={`min-h-screen flex transition-all duration-500 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <aside className={`fixed md:relative w-64 h-full border-r z-40 transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="p-8 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white shadow-lg"><Sparkles size={18}/></div>
            <h1 className="text-xl font-black uppercase tracking-tighter">Arash</h1>
        </div>
        <nav className="flex-1 space-y-1">
           {[
             { id: 'DASHBOARD', icon: LayoutDashboard, label: 'Boshqaruv' },
             { id: 'RENTAL', icon: Building2, label: 'Obyektlar' },
             { id: 'CRM', icon: Users, label: 'Mijozlar' },
             { id: 'AI_ADVISOR', icon: BrainCircuit, label: 'AI Tahlil' },
             { id: 'FACILITY', icon: Wrench, label: 'Xizmatlar' },
             { id: 'FINANCE', icon: Wallet, label: 'Moliya' },
             { id: 'SETTINGS', icon: SettingsIcon, label: 'Sozlamalar' },
           ].map(item => (
             <button 
                key={item.id}
                onClick={() => setActiveView(item.id as ViewState)}
                className={`w-full flex items-center gap-3 px-6 py-4 transition-all border-l-4 
                    ${activeView === item.id 
                      ? 'bg-emerald-600/10 border-emerald-600 text-emerald-500 font-black' 
                      : `border-transparent ${isDark ? 'text-slate-500 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-50'}`}`}
             >
               <item.icon size={18} /> <span className="text-[10px] uppercase tracking-widest">{item.label}</span>
             </button>
           ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className={`h-16 border-b flex items-center justify-between px-8 z-20 transition-colors ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
           <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
             ARASH ENTERPRISE <span className="mx-2">•</span> {userSettings.language.toUpperCase()} <span className="mx-2">•</span> {userSettings.currency}
           </div>
           <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                 <div className={`text-[10px] font-black uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>{userSettings.name}</div>
                 <div className="text-[8px] text-slate-400 font-bold uppercase">{userRole}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shadow-sm">
                 {userSettings.avatar ? <img src={userSettings.avatar} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-300 font-black">JS</div>}
              </div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-10">
          <div className="max-w-7xl mx-auto">
             {activeView === 'DASHBOARD' && <Dashboard buildings={INITIAL_BUILDINGS} properties={properties} financials={financials} alerts={alerts} transactions={transactions} onNavigate={setActiveView} />}
             {activeView === 'RENTAL' && <RentalManager properties={properties} onUpdateStatus={handleUpdateStatus} />}
             {activeView === 'CRM' && <CrmSystem tenants={INITIAL_TENANTS} properties={properties} />}
             {activeView === 'AI_ADVISOR' && <AiAdvisor properties={properties} financials={financials} transactions={transactions} />}
             {activeView === 'FACILITY' && <FacilityManager tasks={tasks} staff={staff} inventory={inventory} onAddTask={handleAddTask} onAddStaff={handleAddStaff} />}
             {activeView === 'FINANCE' && <FinancialReports transactions={transactions} financials={financials} properties={properties} settings={userSettings} />}
             {activeView === 'SETTINGS' && <SettingsComponent settings={userSettings} onSave={setUserSettings} onLogout={() => setIsAuthenticated(false)} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
