
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Flame, 
  Newspaper, 
  StickyNote, 
  Calculator,
  Menu,
  X,
  Heart
} from 'lucide-react';
import QuranView from './components/QuranView';
import NoFapTracker from './components/NoFapTracker';
import NewsReader from './components/NewsReader';
import NotesApp from './components/NotesApp';
import ScientificCalculator from './components/ScientificCalculator';
import { TabType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('quran');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const tabs = [
    { id: 'quran', label: 'কুরআন', icon: BookOpen, color: 'text-emerald-600' },
    { id: 'nofap', label: 'নো ফ্যাপ', icon: Flame, color: 'text-orange-600' },
    { id: 'news', label: 'খবর', icon: Newspaper, color: 'text-blue-600' },
    { id: 'notes', label: 'নোট', icon: StickyNote, color: 'text-amber-600' },
    { id: 'calc', label: 'গণিত', icon: Calculator, color: 'text-purple-600' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'quran': return <QuranView />;
      case 'nofap': return <NoFapTracker />;
      case 'news': return <NewsReader />;
      case 'notes': return <NotesApp />;
      case 'calc': return <ScientificCalculator />;
      default: return <QuranView />;
    }
  };

  // Check if current tab should hide header/footer (like full-screen calc)
  const isFullScreenMode = activeTab === 'calc';

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden relative">
      {/* Header - Hidden in full screen mode on mobile */}
      {!isFullScreenMode && (
        <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-lg md:hidden"
            >
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-1">
              <span className="text-emerald-600">সুপার</span> অ্যাপ
            </h1>
          </div>
          <div className="text-xs font-semibold px-3 py-1 bg-slate-100 rounded-full text-slate-500 md:block hidden">
            {tabs.find(t => t.id === activeTab)?.label}
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-y-auto ${isFullScreenMode ? 'p-0' : 'pb-24 md:pb-8'}`}>
        <div className="min-h-full flex flex-col">
          {renderContent()}
          
          {/* Footer - Only show when not in full screen and after content */}
          {!isFullScreenMode && (
            <footer className="mt-auto py-10 text-center border-t border-slate-100 bg-white/50">
              <p className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> in <span className="font-bold text-slate-600">Bangladesh</span>
              </p>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-medium">
                Developed by <span className="text-emerald-600">Limon mirja</span>
              </p>
            </footer>
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 flex justify-around py-3 px-1 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex flex-col items-center gap-1 flex-1 transition-all duration-300 ${
                isActive ? `${tab.color} scale-110` : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className={`p-1 rounded-xl ${isActive ? 'bg-slate-50' : ''}`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200 flex-col pt-16 z-30">
        <div className="px-4 py-4 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                  ? `${tab.color} bg-slate-50 font-bold border-r-4 border-emerald-500` 
                  : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[60] flex md:hidden">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
          <div className="relative w-72 bg-white h-full shadow-2xl flex flex-col p-6 space-y-6 animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center border-b pb-4">
              <h2 className="text-xl font-bold text-slate-800">মেনু</h2>
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-100 rounded-full"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex flex-col gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as TabType);
                    setIsSidebarOpen(false);
                  }}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                    activeTab === tab.id 
                    ? 'bg-emerald-50 text-emerald-700 font-bold shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          main { margin-left: 16rem; }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
