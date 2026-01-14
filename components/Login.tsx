import React, { useState } from 'react';
import { Sparkles, Lock, Mail, ArrowRight, ShieldCheck, Cpu, Users, UserCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'ADMIN' | 'TENANT', email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loginMode, setLoginMode] = useState<'ADMIN' | 'TENANT'>('ADMIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Set default values for quick testing
  React.useEffect(() => {
    if (loginMode === 'ADMIN') {
      setEmail('admin@arash.uz');
      setPassword('password');
    } else {
      setEmail('aziz@huawei.uz');
      setPassword('tenant123');
    }
  }, [loginMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onLogin(loginMode, email);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden font-sans p-4">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full animate-pulse transition-colors duration-1000 ${loginMode === 'ADMIN' ? 'bg-emerald-600' : 'bg-blue-600'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full animate-pulse delay-700 transition-colors duration-1000 ${loginMode === 'ADMIN' ? 'bg-blue-600' : 'bg-emerald-600'}`}></div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Toggle Mode */}
        <div className="flex bg-white/5 backdrop-blur-md p-1 rounded-2xl mb-8 border border-white/10">
          <button 
            onClick={() => setLoginMode('ADMIN')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${loginMode === 'ADMIN' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <ShieldCheck size={14} /> Ma'muriyat
          </button>
          <button 
            onClick={() => setLoginMode('TENANT')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${loginMode === 'TENANT' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <Users size={14} /> Mijoz Portali
          </button>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
          {/* Logo Section */}
          <div className="flex flex-col items-center mb-10">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-2xl mb-6 transition-all duration-500 ${loginMode === 'ADMIN' ? 'bg-emerald-600 shadow-emerald-600/40' : 'bg-blue-600 shadow-blue-600/40'}`}>
              <Sparkles size={28} />
            </div>
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Arash</h1>
            <p className={`text-[9px] font-black uppercase tracking-[0.4em] mt-3 ${loginMode === 'ADMIN' ? 'text-emerald-400' : 'text-blue-400'}`}>
              {loginMode === 'ADMIN' ? 'Enterprise Control' : 'Customer Workspace'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block">E-mail Manzil</label>
              <div className="relative group">
                <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors ${loginMode === 'ADMIN' ? 'group-focus-within:text-emerald-500' : 'group-focus-within:text-blue-500'}`} size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm outline-none focus:border-white/20 focus:bg-white/10 transition-all placeholder:text-slate-600"
                  placeholder="Ismingiz yoki email"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block">Maxfiy Parol</label>
              <div className="relative group">
                <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors ${loginMode === 'ADMIN' ? 'group-focus-within:text-emerald-500' : 'group-focus-within:text-blue-500'}`} size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm outline-none focus:border-white/20 focus:bg-white/10 transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-4 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 mt-4 ${isLoading ? 'opacity-50 cursor-wait' : ''} ${loginMode === 'ADMIN' ? 'bg-emerald-600 shadow-emerald-900/40 hover:bg-emerald-500' : 'bg-blue-600 shadow-blue-900/40 hover:bg-blue-500'}`}
            >
              {isLoading ? (
                <>
                  <Cpu className="animate-spin" size={16} /> Yuklanmoqda...
                </>
              ) : (
                <>
                  {loginMode === 'ADMIN' ? 'Tizimga Kirish' : 'Portalga Kirish'} <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col items-center gap-3">
             <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                <UserCheck size={12} className={loginMode === 'ADMIN' ? 'text-emerald-500' : 'text-blue-500'} /> 
                {loginMode === 'ADMIN' ? 'Xavfsiz Ma\'muriy Hudud' : 'Xavfsiz Mijoz Hududi'}
             </div>
          </div>
        </div>
        
        <p className="text-center text-slate-500 text-[8px] font-black uppercase tracking-widest mt-8 opacity-30">
           Arash AI Solutions &copy; 2024 • Version 3.1.2
        </p>
      </div>
    </div>
  );
};

export default Login;