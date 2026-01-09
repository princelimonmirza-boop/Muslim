
import React, { useState, useEffect } from 'react';
import { Flame, Calendar, History, PlusCircle, Award, Info, Star, Shield, Zap, Target, Crown, Gem } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface StreakData {
  startDate: string;
  history: { date: string; note: string }[];
}

const AWARD_LEVELS = [
  { day: 1, title: 'সূচনা', icon: Star, color: 'text-blue-500', bg: 'bg-blue-100' },
  { day: 3, title: 'ধৈর্য', icon: Shield, color: 'text-indigo-500', bg: 'bg-indigo-100' },
  { day: 7, title: 'শক্তি', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-100' },
  { day: 15, title: 'লক্ষ্যভেদ', icon: Target, color: 'text-rose-500', bg: 'bg-rose-100' },
  { day: 30, title: 'বিজয়ী', icon: Crown, color: 'text-emerald-500', bg: 'bg-emerald-100' },
  { day: 90, title: 'কিংবদন্তি', icon: Gem, color: 'text-purple-500', bg: 'bg-purple-100' },
];

const NoFapTracker: React.FC = () => {
  const [data, setData] = useState<StreakData>(() => {
    const saved = localStorage.getItem('nofap_data');
    return saved ? JSON.parse(saved) : { startDate: '', history: [] };
  });
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [currentNote, setCurrentNote] = useState('');

  useEffect(() => {
    localStorage.setItem('nofap_data', JSON.stringify(data));
  }, [data]);

  const startJourney = () => {
    const today = new Date().toISOString().split('T')[0];
    setData({ startDate: today, history: [] });
  };

  const resetJourney = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে রিলেপ্স করেছেন? আপনার প্রগ্রেস রিসেট হবে।')) {
      const today = new Date().toISOString().split('T')[0];
      const newHistory = [...data.history, { date: today, note: currentNote || 'Relapsed' }];
      setData({ startDate: today, history: newHistory });
      setCurrentNote('');
      setShowNoteInput(false);
    }
  };

  const calculateStreak = () => {
    if (!data.startDate) return 0;
    const start = new Date(data.startDate).getTime();
    const today = new Date().getTime();
    const diffTime = Math.abs(today - start);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const streak = calculateStreak();

  const getChartData = () => {
    if (!data.startDate) return [];
    const chartData = [];
    const start = new Date(data.startDate);
    for (let i = 0; i <= streak; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      chartData.push({
        day: i,
        score: i + 1,
        label: date.toLocaleDateString('bn-BD', { day: 'numeric', month: 'short' })
      });
    }
    return chartData.slice(-14);
  };

  const earnedAwards = AWARD_LEVELS.filter(a => streak >= a.day);
  const nextAward = AWARD_LEVELS.find(a => streak < a.day);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-1">নো ফ্যাপ জার্নি</h2>
          <p className="text-slate-500">নিজেকে উন্নত করার পথে এগিয়ে যান</p>
        </div>
        {!data.startDate && (
          <button 
            onClick={startJourney}
            className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition-all flex items-center gap-2"
          >
            <PlusCircle className="w-5 h-5" />
            যাত্রা শুরু করুন
          </button>
        )}
      </div>

      {data.startDate ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-gradient-to-br from-orange-500 to-rose-600 p-8 rounded-3xl shadow-xl shadow-orange-200 text-white relative overflow-hidden group">
              <div className="relative z-10 flex flex-col items-center justify-center py-10">
                <span className="text-xl font-medium opacity-80 mb-2">আপনার বর্তমান স্ট্রাইক</span>
                <div className="flex items-end gap-2">
                  <span className="text-8xl font-black leading-none group-hover:scale-110 transition-transform">{streak}</span>
                  <span className="text-2xl font-bold mb-2">দিন</span>
                </div>
                <div className="mt-8 flex gap-3">
                  <button 
                    onClick={() => setShowNoteInput(true)}
                    className="px-6 py-2 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full font-bold transition-all"
                  >
                    রিলেপ্স করেছেন?
                  </button>
                </div>
              </div>
              <Flame className="absolute -bottom-10 -right-10 w-64 h-64 text-white/10 group-hover:rotate-12 transition-transform duration-500" />
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">সেরা স্ট্রাইক</p>
                  <p className="text-xl font-bold text-slate-800">{Math.max(streak, ...data.history.map((_, idx) => 0))} দিন</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">শুরুর তারিখ</p>
                  <p className="text-lg font-bold text-slate-800">{new Date(data.startDate).toLocaleDateString('bn-BD')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Awards Section */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-500" />
                অর্জনসমূহ (Awards)
              </h3>
              {nextAward && (
                <span className="text-xs font-bold text-slate-400">পরবর্তী লক্ষ্য: {nextAward.day} দিন</span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {AWARD_LEVELS.map((award, idx) => {
                const isEarned = streak >= award.day;
                const Icon = award.icon;
                return (
                  <div 
                    key={idx} 
                    className={`flex flex-col items-center p-4 rounded-2xl transition-all duration-500 ${
                      isEarned 
                      ? `${award.bg} scale-100 opacity-100 shadow-sm` 
                      : 'bg-slate-50 scale-90 opacity-40 grayscale'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mb-2 ${isEarned ? award.color : 'text-slate-400'}`} />
                    <span className={`text-xs font-bold ${isEarned ? 'text-slate-700' : 'text-slate-400'}`}>
                      {award.title}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1">{award.day} দিন</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <History className="w-5 h-5 text-orange-500" />
              প্রগ্রেস চার্ট
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getChartData()}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ea580c" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#ea580c" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {data.history.length > 0 && (
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-4">অতীত ইতিহাস</h3>
              <div className="space-y-3">
                {data.history.slice().reverse().map((entry, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div>
                      <p className="font-bold text-slate-800">{new Date(entry.date).toLocaleDateString('bn-BD')}</p>
                      <p className="text-sm text-slate-500">{entry.note}</p>
                    </div>
                    <span className="text-rose-600 bg-rose-50 px-3 py-1 rounded-full text-xs font-bold">Relapsed</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl flex gap-4">
            <Info className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-bold text-emerald-800 mb-1">ছোট টিপস</h4>
              <p className="text-emerald-700 text-sm leading-relaxed">
                যত বেশি সময় আপনি নিজেকে সংযত রাখবেন, আপনার মস্তিষ্কের ডোপামিন রিসেপ্টরগুলো তত বেশি সুস্থ হবে। ব্যায়াম বা বই পড়ার মাধ্যমে নিজেকে ব্যস্ত রাখুন।
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center px-4">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-6 animate-bounce">
            <Flame className="w-12 h-12" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">যাত্রার সূচনা হোক আজই!</h3>
          <p className="text-slate-500 max-w-sm">
            আপনি কি নিজেকে পরিবর্তন করতে প্রস্তুত? আপনার যাত্রা ট্র্যাক করা শুরু করতে নিচের বাটনে ক্লিক করুন।
          </p>
        </div>
      )}

      {showNoteInput && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowNoteInput(false)} />
          <div className="relative bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">কেন এমন হলো?</h3>
            <p className="text-slate-500 mb-6">একটি ছোট নোট লিখে রাখুন যাতে ভবিষ্যতে এই একই ভুল না হয়।</p>
            <textarea 
              className="w-full bg-slate-50 rounded-2xl p-4 border-none focus:ring-2 focus:ring-orange-500 outline-none mb-6 min-h-[120px]"
              placeholder="আপনার অভিজ্ঞতা বা কারণ লিখুন..."
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
            />
            <div className="flex gap-4">
              <button 
                onClick={() => setShowNoteInput(false)}
                className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
              >
                বাদ দিন
              </button>
              <button 
                onClick={resetJourney}
                className="flex-1 py-3 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-700 shadow-lg shadow-orange-200 transition-all"
              >
                রিসেট করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoFapTracker;
