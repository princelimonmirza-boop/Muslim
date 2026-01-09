
import React, { useState, useEffect } from 'react';
import { Newspaper, ExternalLink, RefreshCw, Clock, Filter } from 'lucide-react';
import { NewsArticle } from '../types';

const NewsReader: React.FC = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'সব খবর' },
    { id: 'national', name: 'জাতীয়' },
    { id: 'sports', name: 'খেলাধুলা' },
    { id: 'tech', name: 'প্রযুক্তি' },
    { id: 'business', name: 'ব্যবসা' },
  ];

  // Simulated News for demonstration (since real Bengali news APIs often require keys/auth)
  const fetchNews = async () => {
    setLoading(true);
    // In a real app, you would fetch from a service or RSS feed
    // For now, let's simulate a delay and mock data
    setTimeout(() => {
      const mockData: NewsArticle[] = [
        {
          title: "ডিজিটাল অর্থনীতিতে বাংলাদেশের নতুন সম্ভাবনা",
          description: "তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ জানিয়েছে যে আগামী বছরে ডিজিটাল অর্থনীতিতে বাংলাদেশের প্রবৃদ্ধি ১৫ শতাংশ ছাড়িয়ে যেতে পারে।",
          url: "#",
          source: "দৈনিক সংবাদ",
          category: "national",
          publishedAt: new Date().toISOString()
        },
        {
          title: "বিপিএল ২০২৪: রোমাঞ্চকর ম্যাচে জয়ী শক্তিশালী দল",
          description: "শেষ ওভারের উত্তেজনা ছাপিয়ে শেষ হাসি হাসলো দলটি। চমৎকার ফিল্ডিং ও ব্যাটিং নৈপুণ্যে জয় নিশ্চিত করে তারা।",
          url: "#",
          source: "প্রথম আলো",
          category: "sports",
          publishedAt: new Date().toISOString()
        },
        {
          title: "নতুন প্রযুক্তির স্মার্টফোন বাজারে আনলো শীর্ষ কোম্পানি",
          description: "আর্টিফিশিয়াল ইন্টেলিজেন্স ও উন্নত ক্যামেরা ফিচারসহ নতুন এই ফোনটি গ্রাহকদের মাঝে ব্যাপক সাড়া ফেলেছে।",
          url: "#",
          source: "টেক রিভিউ",
          category: "tech",
          publishedAt: new Date().toISOString()
        },
        {
          title: "শেয়ার বাজারে সূচকের ঊর্ধ্বমুখী প্রবণতা",
          description: "সপ্তাহের প্রথম কার্যদিবসেই ঢাকা স্টক এক্সচেঞ্জে সূচকের বড় উত্থান লক্ষ্য করা গেছে। বিনিয়োগকারীদের মাঝে ফিরেছে স্বস্তি।",
          url: "#",
          source: "ব্যবসা বার্তা",
          category: "business",
          publishedAt: new Date().toISOString()
        },
        {
          title: "শিক্ষাক্ষেত্রে এআই প্রযুক্তির ব্যবহার নিয়ে সেমিনার",
          description: "দেশের স্বনামধন্য বিশ্ববিদ্যালয়গুলোতে শিক্ষার্থীদের মেধা বিকাশে কৃত্রিম বুদ্ধিমত্তার ভূমিকা নিয়ে আলোচনা করা হয়েছে।",
          url: "#",
          source: "শিক্ষা সংবাদ",
          category: "tech",
          publishedAt: new Date().toISOString()
        }
      ];
      setNews(category === 'all' ? mockData : mockData.filter(n => n.category === category));
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchNews();
  }, [category]);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-1 flex items-center gap-3">
            <Newspaper className="w-8 h-8 text-blue-600" />
            খবর পড়ুন
          </h2>
          <p className="text-slate-500">দেশের শীর্ষস্থানীয় পত্রিকার গুরুত্বপূর্ণ খবরগুলো একসাথে</p>
        </div>
        <button 
          onClick={fetchNews}
          className="p-3 bg-white text-blue-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-blue-50 transition-all flex items-center justify-center"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
              category === cat.id 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
              : 'bg-white text-slate-600 border border-slate-100 hover:border-blue-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white p-6 rounded-3xl animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-1/4 mb-4"></div>
              <div className="h-6 bg-slate-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {news.map((article, idx) => (
            <article 
              key={idx} 
              className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {article.source}
                </span>
                <div className="flex items-center gap-1 text-slate-400 text-xs">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(article.publishedAt).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                {article.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {article.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">ক্যাটেগরি: {categories.find(c => c.id === article.category)?.name}</span>
                <a 
                  href={article.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 font-bold hover:underline"
                >
                  বিস্তারিত পড়ুন
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
          {news.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-medium">এই ক্যাটেগরিতে কোন খবর পাওয়া যায়নি</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NewsReader;
