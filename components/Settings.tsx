import React, { useState, useRef } from 'react';
import { 
  User, Globe, Bell, ShieldCheck, LogOut, Save, CheckCircle2, Moon, Sun, Mail, Palette, Upload, Image as ImageIcon
} from 'lucide-react';

interface SettingsProps {
  settings: {
    name: string;
    email: string;
    theme: string;
    language: string;
    currency: string;
    avatar: string | null;
  };
  onSave: (newSettings: any) => void;
  onLogout?: () => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onSave, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'PROFILE' | 'SYSTEM' | 'SECURITY'>('PROFILE');
  const [localData, setLocalData] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onSave(localData);
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 800);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalData({ ...localData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const TabButton = ({ id, icon: Icon, label }: { id: any, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-l-4
        ${activeTab === id 
          ? 'bg-emerald-600/5 border-emerald-600 text-emerald-600' 
          : 'border-transparent text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
    >
      <Icon size={16} /> {label}
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-72">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <nav className="flex flex-col">
              <TabButton id="PROFILE" icon={User} label="Profil Ma'lumotlari" />
              <TabButton id="SYSTEM" icon={Globe} label="Tizim Lokalizatsiyasi" />
              <TabButton id="SECURITY" icon={ShieldCheck} label="Xavfsizlik Markazi" />
            </nav>
          </div>
        </div>

        <div className="flex-1 bg-white border border-slate-200 rounded-3xl shadow-xl relative min-h-[600px] flex flex-col overflow-hidden">
           <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
              <div>
                 <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                    {activeTab === 'PROFILE' ? 'Profil Boshqaruvi' : activeTab === 'SYSTEM' ? 'Tizim va Interfeys' : 'Xavfsizlik'}
                 </h2>
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Shaxsiy afzalliklaringizni sozlang</p>
              </div>
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className={`flex items-center gap-2 px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all shadow-xl rounded-xl
                    ${showSuccess ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-emerald-600'} 
                    ${isSaving ? 'opacity-50' : ''}`}
              >
                {isSaving ? 'Saqlanmoqda...' : showSuccess ? <><CheckCircle2 size={16}/> Saqlandi</> : <><Save size={16}/> Saqlash</>}
              </button>
           </div>

           <div className="p-12 flex-1">
              {activeTab === 'PROFILE' && (
                <div className="max-w-xl space-y-12 animate-fade-in">
                   <div className="flex items-center gap-10">
                      <div className="relative group">
                          <div className="w-28 h-28 bg-slate-100 border-4 border-white shadow-2xl rounded-3xl flex items-center justify-center overflow-hidden">
                             {localData.avatar ? (
                               <img src={localData.avatar} className="w-full h-full object-cover" />
                             ) : (
                               <User size={48} className="text-slate-200" />
                             )}
                          </div>
                          <button 
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute -bottom-2 -right-2 p-2 bg-emerald-600 text-white rounded-lg shadow-lg hover:scale-110 transition-transform"
                          >
                             <Upload size={14} />
                          </button>
                          <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                      </div>
                      <div className="space-y-1">
                         <h4 className="text-sm font-black text-slate-900 uppercase">{localData.name}</h4>
                         <p className="text-[9px] text-slate-400 font-bold uppercase">Ma'muriyat va Moliyaviy Nazoratchi</p>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 gap-8">
                      <div>
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Ism va Familiya</label>
                         <input 
                            type="text" 
                            value={localData.name}
                            onChange={(e) => setLocalData({...localData, name: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-black uppercase outline-none focus:border-emerald-500 transition-all"
                         />
                      </div>
                      <div>
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Elektron Pochta</label>
                         <input 
                            type="email" 
                            value={localData.email}
                            onChange={(e) => setLocalData({...localData, email: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-black lowercase outline-none focus:border-emerald-500 transition-all"
                         />
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'SYSTEM' && (
                <div className="max-w-xl space-y-12 animate-fade-in">
                   <div className="grid grid-cols-2 gap-8">
                      <div>
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Interfeys Tili</label>
                         <select 
                            value={localData.language}
                            onChange={(e) => setLocalData({...localData, language: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black uppercase outline-none focus:border-emerald-500 appearance-none"
                         >
                            <option value="uz">O'zbek (UZ)</option>
                            <option value="en">English (US)</option>
                            <option value="ru">Русский (RU)</option>
                         </select>
                      </div>
                      <div>
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Valyuta Turi</label>
                         <select 
                            value={localData.currency}
                            onChange={(e) => setLocalData({...localData, currency: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black uppercase outline-none focus:border-emerald-500 appearance-none"
                         >
                            <option value="USD">AQSH Dollari ($)</option>
                            <option value="UZS">O'zbek So'mi (sum)</option>
                         </select>
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="flex items-center gap-2 mb-2">
                         <Palette size={16} className="text-emerald-600" />
                         <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Vizual Mavzu</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                         <button 
                            onClick={() => setLocalData({...localData, theme: 'light'})}
                            className={`flex items-center justify-between p-6 border-2 rounded-2xl transition-all ${localData.theme === 'light' ? 'border-emerald-600 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}
                         >
                            <div className="flex items-center gap-3">
                               <Sun size={18} className={localData.theme === 'light' ? 'text-emerald-600' : 'text-slate-400'} />
                               <span className="text-[10px] font-black uppercase tracking-widest">Yorug'lik</span>
                            </div>
                            {localData.theme === 'light' && <div className="w-2 h-2 bg-emerald-600 rounded-full" />}
                         </button>
                         <button 
                            onClick={() => setLocalData({...localData, theme: 'dark'})}
                            className={`flex items-center justify-between p-6 border-2 rounded-2xl transition-all ${localData.theme === 'dark' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-100 bg-slate-50'}`}
                         >
                            <div className="flex items-center gap-3">
                               <Moon size={18} className={localData.theme === 'dark' ? 'text-emerald-400' : 'text-slate-400'} />
                               <span className="text-[10px] font-black uppercase tracking-widest">Tun (Dark)</span>
                            </div>
                            {localData.theme === 'dark' && <div className="w-2 h-2 bg-emerald-400 rounded-full" />}
                         </button>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'SECURITY' && (
                <div className="max-w-xl space-y-12 animate-fade-in text-center py-20">
                   <ShieldCheck size={48} className="mx-auto text-slate-200 mb-4" />
                   <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest">Xavfsizlik Sozlamalari</h3>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Parolni o'zgartirish va ikki bosqichli autentifikatsiya (2FA)</p>
                   <button className="mt-8 px-10 py-4 bg-slate-100 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-not-allowed">Hozircha faol emas</button>
                </div>
              )}
           </div>

           <div className="px-12 py-8 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Arash v3.5.0 • So'nggi yangilanish: Bugun</p>
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 px-6 py-3 rounded-xl transition-all"
              >
                 <LogOut size={16} /> Tizimdan Chiqish
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;