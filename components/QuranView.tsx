
import React, { useState, useEffect } from 'react';
import { Search, Book, ArrowLeft, RefreshCw, Layers } from 'lucide-react';
import { Surah, Ayah } from '../types';

const QuranView: React.FC = () => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [readingMode, setReadingMode] = useState<'step-by-step' | 'full'>('full');

  useEffect(() => {
    fetchSurahs();
  }, []);

  const fetchSurahs = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.alquran.cloud/v1/surah');
      const data = await response.json();
      setSurahs(data.data);
    } catch (err) {
      console.error("Failed to fetch surahs", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAyahs = async (surahNumber: number) => {
    setLoading(true);
    try {
      const [arRes, bnRes] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`),
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/bn.bengali`)
      ]);
      const arData = await arRes.json();
      const bnData = await bnRes.json();

      const combined = arData.data.ayahs.map((ayah: any, index: number) => ({
        ...ayah,
        textBn: bnData.data.ayahs[index].text
      }));
      setAyahs(combined);
    } catch (err) {
      console.error("Failed to fetch ayahs", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSurahClick = (surah: Surah) => {
    setSelectedSurah(surah);
    fetchAyahs(surah.number);
  };

  const filteredSurahs = surahs.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.number.toString() === searchQuery
  );

  if (selectedSurah) {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex items-center justify-between mb-8 sticky top-16 bg-slate-50/90 backdrop-blur py-4 z-10">
          <button 
            onClick={() => setSelectedSurah(null)}
            className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>ফিরে যান</span>
          </button>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-800">{selectedSurah.name}</h2>
            <p className="text-slate-500">{selectedSurah.englishName} • {selectedSurah.englishNameTranslation}</p>
          </div>
          <button 
            onClick={() => setReadingMode(readingMode === 'full' ? 'step-by-step' : 'full')}
            className="p-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors"
            title="রিডিং মোড পরিবর্তন করুন"
          >
            <Layers className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="w-8 h-8 text-emerald-500 animate-spin" />
          </div>
        ) : (
          <div className="space-y-8">
            {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
              <div className="text-center py-8">
                <p className="quran-font text-4xl text-emerald-700">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
                <p className="text-slate-500 mt-2">শুরু করছি পরম দয়ালু অসীম দাতা আল্লাহর নামে</p>
              </div>
            )}
            
            <div className={readingMode === 'step-by-step' ? 'grid grid-cols-1 gap-6' : 'space-y-6'}>
              {ayahs.map((ayah: any) => (
                <div key={ayah.number} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-full font-mono">
                      {selectedSurah.number}:{ayah.numberInSurah}
                    </span>
                  </div>
                  <p className="quran-font text-3xl text-right leading-[1.8] text-slate-800 mb-4" dir="rtl">
                    {ayah.text}
                  </p>
                  <p className="text-slate-600 text-lg leading-relaxed border-t border-slate-50 pt-4">
                    {ayah.textBn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">কুরআন মাজীদ</h2>
        <p className="text-slate-500">অনলাইনে কুরআন পড়ুন এবং শিখুন</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input 
          type="text" 
          placeholder="সূরা খুঁজুন (নাম বা নম্বর)..."
          className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-emerald-500 text-lg outline-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading && surahs.length === 0 ? (
        <div className="flex justify-center items-center py-20">
          <RefreshCw className="w-8 h-8 text-emerald-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSurahs.map((surah) => (
            <button
              key={surah.number}
              onClick={() => handleSurahClick(surah)}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-500 hover:shadow-md transition-all group text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-emerald-50 text-emerald-700 rounded-xl font-bold group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  {surah.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{surah.name}</h3>
                  <p className="text-sm text-slate-500">{surah.englishName} • {surah.numberOfAyahs} আয়াত</p>
                </div>
                <Book className="ml-auto w-5 h-5 text-slate-300 group-hover:text-emerald-500" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuranView;
