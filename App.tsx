
import React, { useState, useMemo } from 'react';
import { StudyCategory } from './types';
import { GREETINGS, VOCABULARY, VERBS, ADJECTIVES, KANJI, GRAMMAR } from './data';
import TTSButton from './components/TTSButton';
import SectionHeader from './components/SectionHeader';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StudyCategory>(StudyCategory.GREETINGS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMemorizeMode, setIsMemorizeMode] = useState(false);

  // Filter content based on search query
  const filteredContent = useMemo(() => {
    const q = searchQuery.toLowerCase();
    const filterFn = (item: any) => 
      item.jp.toLowerCase().includes(q) || 
      item.meaning.toLowerCase().includes(q) || 
      item.pronunciation.toLowerCase().includes(q);

    switch (activeCategory) {
      case StudyCategory.GREETINGS: return GREETINGS.filter(filterFn);
      case StudyCategory.VOCABULARY: return VOCABULARY.filter(filterFn);
      case StudyCategory.VERBS: return VERBS.filter(filterFn);
      case StudyCategory.ADJECTIVES: return ADJECTIVES.filter(filterFn);
      case StudyCategory.KANJI: return KANJI.filter(filterFn);
      default: return [];
    }
  }, [activeCategory, searchQuery]);

  const renderContent = () => {
    switch (activeCategory) {
      case StudyCategory.GREETINGS:
        return (
          <div className="animate-in fade-in duration-500">
            <SectionHeader title="১. সম্ভাষণ (Greetings - Aisatsu)" />
            <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">জাপানি</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">উচ্চারণ</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">বাংলা অর্থ</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">অডিও</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredContent.map((item: any) => (
                    <tr key={item.id} className="hover:bg-red-50/30 transition-colors group">
                      <td className="px-6 py-5 text-xl font-medium text-gray-800 japanese-text">{item.jp}</td>
                      <td className="px-6 py-5 text-gray-500 text-sm italic">{item.pronunciation}</td>
                      <td className="px-6 py-5">
                        <span className={`transition-all duration-300 ${isMemorizeMode ? 'opacity-0 blur-md group-hover:opacity-100 group-hover:blur-none cursor-help' : 'opacity-100'}`}>
                           {item.meaning}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <TTSButton text={item.jp} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case StudyCategory.VOCABULARY:
        const groups = Array.from(new Set(filteredContent.map((v: any) => v.subCategory)));
        return (
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
            <SectionHeader title="২. গুরুত্বপূর্ণ শব্দার্থ (Vocabulary - Kotoba)" />
            <div className="space-y-12">
              {groups.map(group => (
                <div key={group as string}>
                  <h3 className="text-xl font-bold text-gray-700 mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 flex items-center justify-center bg-gray-900 text-white rounded-lg text-xs">A</span>
                    {group as string}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredContent.filter((v: any) => v.subCategory === group).map((item: any) => (
                      <div key={item.id} className="group p-5 bg-white rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center hover:shadow-xl hover:border-red-100 transition-all">
                        <div>
                          <div className="text-2xl font-bold text-gray-800 japanese-text mb-1">{item.jp}</div>
                          <div className="text-xs text-gray-400 mb-2">{item.pronunciation}</div>
                          <div className={`text-gray-700 font-medium transition-all duration-300 ${isMemorizeMode ? 'opacity-0 blur-sm group-hover:opacity-100 group-hover:blur-none' : 'opacity-100'}`}>
                            {item.meaning}
                          </div>
                        </div>
                        <TTSButton text={item.jp} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case StudyCategory.KANJI:
        return (
          <div className="animate-in fade-in duration-500">
            <SectionHeader title="৫. কাঞ্জি (Kanji) - বেসিক কিছু" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredContent.map((item: any) => (
                <div key={item.id} className="group p-8 bg-white rounded-3xl border-2 border-gray-50 hover:border-red-500 hover:shadow-2xl hover:shadow-red-500/10 transition-all text-center relative overflow-hidden flex flex-col items-center">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <TTSButton text={item.jp} />
                  </div>
                  <div className="text-6xl font-bold text-gray-900 mb-4 japanese-text group-hover:scale-110 transition-transform">{item.jp}</div>
                  <div className="text-xs text-gray-400 mb-1">{item.pronunciation}</div>
                  <div className={`text-sm font-bold text-red-600 transition-all duration-300 ${isMemorizeMode ? 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100' : 'opacity-100'}`}>
                    {item.meaning}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case StudyCategory.GRAMMAR:
        return (
          <div className="max-w-4xl animate-in fade-in duration-500">
            <SectionHeader 
              title="৬. গ্রামার (Grammar - Bunpou)" 
              description="N5 এর মূল ভিত্তি হলো Particles। নিচে সহজ বাংলায় নিয়ম দেওয়া হলো:"
            />
            <div className="space-y-6">
              {GRAMMAR.map((rule, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gray-900 text-white font-bold text-lg">
                      {rule.particle?.split(' ')[0]}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-800">{rule.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed text-lg">{rule.explanation}</p>
                  <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100">
                    <div className="text-xs font-bold text-red-400 uppercase tracking-tighter mb-3">ব্যবহারের উদাহরণ</div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-2xl font-bold text-gray-800 japanese-text mb-2">{rule.example.jp}</div>
                        <div className="text-gray-700 font-medium italic">{rule.example.bn}</div>
                      </div>
                      <TTSButton text={rule.example.jp} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        // Fallback for others using standard list/grid
        return (
           <div className="animate-in fade-in duration-500">
            <SectionHeader title={activeCategory} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredContent.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-red-200 transition-all">
                  <div>
                    <span className="text-2xl font-bold text-gray-800 japanese-text">{item.jp}</span>
                    <div className="text-sm text-gray-400 mt-1 italic">{item.pronunciation}</div>
                    <div className={`text-red-600 font-bold mt-2 transition-all duration-300 ${isMemorizeMode ? 'opacity-0 blur-sm' : 'opacity-100'}`}>
                      {item.meaning}
                    </div>
                  </div>
                  <TTSButton text={item.jp} />
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAFAFA] text-gray-900">
      <ChatWidget />
      
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <h1 className="text-xl font-black text-red-600 flex items-center tracking-tighter">
          <span className="text-2xl mr-2">🇯🇵</span> NIHONGO N5
        </h1>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-900 bg-gray-100 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-0 z-40 transform lg:translate-x-0 transition-transform duration-300 ease-in-out bg-white lg:bg-gray-900 text-gray-900 lg:text-white w-72 lg:w-80 p-8 border-r lg:border-none
        ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:relative lg:translate-x-0'}
      `}>
        <div className="mb-12">
          <div className="text-3xl font-black flex items-center mb-2 tracking-tighter">
            <span className="text-4xl mr-3 text-red-600">🏯</span> 
            <span className="lg:text-white text-gray-900">NihonGo</span>
          </div>
          <div className="text-gray-400 text-[10px] uppercase font-bold tracking-[0.2em]">Bengali Master Guide</div>
        </div>

        <nav className="space-y-1">
          {Object.values(StudyCategory).map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setIsSidebarOpen(false);
                setSearchQuery('');
              }}
              className={`w-full text-left px-5 py-4 rounded-2xl transition-all flex items-center font-bold text-sm group ${
                activeCategory === cat 
                ? 'bg-red-600 text-white shadow-xl shadow-red-600/20 translate-x-1' 
                : 'text-gray-400 hover:bg-gray-100 lg:hover:bg-gray-800 hover:text-red-500 lg:hover:text-white'
              }`}
            >
              <div className={`w-2 h-2 rounded-full mr-4 transition-all ${activeCategory === cat ? 'bg-white scale-125' : 'bg-gray-300 lg:bg-gray-700 group-hover:bg-red-500'}`}></div>
              {cat}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-12 lg:opacity-60">
           <div className="bg-gray-100 lg:bg-gray-800/50 p-6 rounded-3xl">
            <h4 className="text-xs font-black uppercase tracking-widest mb-3 text-gray-500 lg:text-gray-400">Pro Tips</h4>
            <p className="text-sm leading-relaxed italic">
              "প্রতিদিন ১০ মিনিট করে ২ মাস পড়ুন, N5 আপনার হাতের মুঠোয় আসবে!"
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {/* Sticky Header with Search */}
        <div className="sticky top-0 lg:top-0 z-30 bg-[#FAFAFA]/80 backdrop-blur-md px-4 lg:px-12 py-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <input 
              type="text"
              placeholder="Search words, meaning or pronunciation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl px-12 py-4 shadow-sm focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all text-sm font-medium"
            />
            <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
            <button 
              onClick={() => setIsMemorizeMode(false)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${!isMemorizeMode ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-400 hover:text-gray-900'}`}
            >
              Study
            </button>
            <button 
              onClick={() => setIsMemorizeMode(true)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isMemorizeMode ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:text-red-600'}`}
            >
              Memorize
            </button>
          </div>
        </div>

        <div className="p-4 lg:p-12 max-w-7xl mx-auto pb-32">
          {renderContent()}
        </div>
      </main>

      {/* Background Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
