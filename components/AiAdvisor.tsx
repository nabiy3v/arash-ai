import React, { useState, useEffect } from 'react';
import { getStrategicAnalysisStream } from '../services/geminiService';
import { PropertyUnit, FinancialMetric, Transaction } from '../types';
import { Sparkles, Send, Loader2, BrainCircuit, TrendingUp, Zap, Split, Users, BarChart3, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AiAdvisorProps {
  properties: PropertyUnit[];
  financials: FinancialMetric[];
  transactions?: Transaction[];
}

const AiAdvisor: React.FC<AiAdvisorProps> = ({ properties, financials, transactions }) => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<string | null>(null);

  const handleAnalysis = async (query: string, analysisType?: string) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setResponse(""); // Clear previous response
    if (analysisType) setActiveAnalysis(analysisType);
    setInput(query);
    
    try {
      const stream = getStrategicAnalysisStream(query, properties, transactions);
      setLoading(false); // We stop the big loader because text starts appearing

      let fullText = "";
      for await (const chunk of stream) {
        fullText += chunk;
        setResponse(fullText);
      }
    } catch (error) {
      console.error("Streaming error:", error);
      setResponse("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAnalysis(input);
  };

  const AnalysisButton = ({ icon: Icon, title, query, type }: { icon: any, title: string, query: string, type: string }) => (
    <button
        onClick={() => handleAnalysis(query, type)}
        className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 group
            ${activeAnalysis === type 
                ? 'bg-indigo-50 border-indigo-200 shadow-inner' 
                : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-md'}`}
    >
        <div className={`p-3 rounded-full mb-3 transition-colors ${activeAnalysis === type ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-50 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
            <Icon size={24} />
        </div>
        <span className={`text-[10px] font-black uppercase tracking-tight text-center ${activeAnalysis === type ? 'text-indigo-900' : 'text-slate-700'}`}>
            {title}
        </span>
    </button>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8rem)]">
      {/* LEFT: Analysis Tools & Context */}
      <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-black uppercase tracking-tighter">Arash AI Advisor</h2>
          </div>
          <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-widest opacity-80">
            O'ta tezkor tahlil va bashorat tizimi
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-[10px] font-black text-slate-900 mb-4 uppercase tracking-[0.2em]">Strategik Modullar</h3>
            <div className="grid grid-cols-2 gap-3">
                <AnalysisButton 
                    icon={Split} 
                    title="Split vs Whole" 
                    type="SPLIT"
                    query="Eng katta bo'sh ofisni olib tahlil qiling: uni butunligicha ijaraga berish foydalimi yoki kichik ofislarga bo'lishmi?" 
                />
                <AnalysisButton 
                    icon={BarChart3} 
                    title="Bandlik" 
                    type="OCCUPANCY"
                    query="Keyingi 6 oy uchun bino bandlik darajasi prognozini bering." 
                />
                <AnalysisButton 
                    icon={Users} 
                    title="Churn Risk" 
                    type="CHURN"
                    query="Qaysi mijozning ketish ehtimoli yuqori? Texnik muammolarga qarang." 
                />
                <AnalysisButton 
                    icon={TrendingUp} 
                    title="Xarajatlar" 
                    type="COST"
                    query="Xarajatlar trendini tahlil qiling." 
                />
            </div>
        </div>
      </div>

      {/* RIGHT: Chat & Output */}
      <div className="lg:col-span-8 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-full">
        <div className="flex-1 p-8 overflow-y-auto bg-slate-50/30">
            {!response && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-slate-300">
                    <Sparkles size={48} className="mb-4 opacity-20" />
                    <p className="text-center text-[10px] font-black uppercase tracking-[0.2em]">Savolingizni pastga yozing</p>
                </div>
            )}
            
            {loading && !response && (
                <div className="h-full flex flex-col items-center justify-center text-indigo-600">
                    <Loader2 className="w-10 h-10 animate-spin mb-4" />
                    <p className="text-[10px] font-black uppercase tracking-widest animate-pulse">Arash AI bog'lanmoqda...</p>
                </div>
            )}

            {response && (
                 <div className="prose prose-slate max-w-none animate-fade-in">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                        <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-lg">
                            <BrainCircuit size={18} />
                        </div>
                        <div>
                            <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Real-vaqt tahlili</span>
                            <span className="font-black text-indigo-900 text-sm uppercase tracking-tight">
                                {activeAnalysis ? `${activeAnalysis} Tahlili` : 'Strategik Javob'}
                            </span>
                        </div>
                    </div>
                    <ReactMarkdown 
                        components={{
                            h3: ({...props}) => <h3 className="text-indigo-900 font-black text-sm uppercase tracking-tight mt-6 mb-3" {...props} />,
                            strong: ({...props}) => <span className="font-black text-slate-900 bg-indigo-50 px-1 rounded" {...props} />,
                            ul: ({...props}) => <ul className="list-disc pl-5 space-y-2 text-[11px] font-medium text-slate-700" {...props} />,
                            p: ({...props}) => <p className="text-[11px] leading-relaxed text-slate-600 mb-4" {...props} />
                        }}
                    >
                        {response}
                    </ReactMarkdown>
                    
                    {!loading && (
                        <div className="mt-12 pt-4 border-t border-slate-50 flex justify-end">
                            <button onClick={() => { setResponse(null); setActiveAnalysis(null); }} className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 flex items-center gap-2 transition-colors">
                                Yangi Savol <ArrowRight size={14} />
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>

        <div className="p-6 bg-white border-t border-slate-100">
            <form onSubmit={handleSubmit} className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Strategik savolingizni yozing..."
                    className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-500 text-xs font-bold uppercase tracking-tight shadow-inner transition-all"
                />
                <button 
                    type="submit" 
                    disabled={loading || !input.trim()}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-30 shadow-lg shadow-indigo-600/20 transition-all"
                >
                    <Send size={18} />
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default AiAdvisor;