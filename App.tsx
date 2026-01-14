
import React, { useState, useCallback, useEffect } from 'react';
import { APP_DATA } from './data';
import { ViewState, CategoryId, ContentItem } from './types';
import Layout from './components/Layout';
import Button from './components/Button';
import { 
  ChevronLeft, 
  Mic, 
  BookOpen, 
  Sparkles, 
  Activity, 
  Plus, 
  Minus, 
  Sun, 
  Moon, 
  Type, 
  Maximize2, 
  Minimize2,
  Eye,
  EyeOff,
  Flame,
  Ghost,
  History,
  Star
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.WELCOME);
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);

  // --- SETTINGS STATE ---
  const [fontSize, setFontSize] = useState<number>(34);
  const [fontFamily, setFontFamily] = useState<string>('Amiri');
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');
  const [showFontMenu, setShowFontMenu] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isImmersive, setIsImmersive] = useState<boolean>(false); // Distraction-free mode

  // Font Options Data
  const fontOptions = [
    { name: 'Amiri (Classic)', value: 'Amiri' },
    { name: 'Arial (Modern)', value: 'Arial' },
    { name: 'Lateef (Stylized)', value: 'Lateef' },
    { name: 'Reem Kufi', value: 'Reem Kufi' },
    { name: 'Scheherazade', value: 'Scheherazade New' },
  ];

  // --- FULLSCREEN HANDLER ---
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => {
        console.error(`Error attempting to enable fullscreen: ${e.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleStart = useCallback(() => {
    setView(ViewState.MAIN_MENU);
  }, []);

  const handleSelectCategory = useCallback((id: CategoryId) => {
    setSelectedCategoryId(id);
    if (id === CategoryId.SURAT_DOA || id === CategoryId.KOMPILASI_AYAT) {
      setView(ViewState.READING_MODE);
    } else {
      setView(ViewState.SUB_MENU);
    }
  }, []);

  // Fix: Added missing handleSelectContent to handle item clicks in sub-menu
  const handleSelectContent = useCallback((item: ContentItem) => {
    setSelectedContent(item);
    setView(ViewState.CONTENT);
  }, []);

  const handleBack = useCallback(() => {
    if (view === ViewState.CONTENT) {
      setView(ViewState.SUB_MENU);
      setSelectedContent(null);
    } else if (view === ViewState.READING_MODE) {
      setView(ViewState.MAIN_MENU);
      setSelectedCategoryId(null);
      setShowFontMenu(false);
      setIsImmersive(false);
    } else if (view === ViewState.SUB_MENU) {
      setView(ViewState.MAIN_MENU);
      setSelectedCategoryId(null);
    } else if (view === ViewState.MAIN_MENU) {
      setView(ViewState.WELCOME);
    }
  }, [view]);

  // --- SETTINGS HANDLERS ---
  const zoomIn = () => setFontSize(prev => Math.min(prev + 4, 84));
  const zoomOut = () => setFontSize(prev => Math.max(prev - 4, 18));
  const toggleTheme = () => setThemeMode(prev => prev === 'light' ? 'dark' : 'light');
  const toggleImmersive = () => setIsImmersive(prev => !prev);
  
  // --- RENDER HELPERS ---

  const renderWelcome = () => (
    <Layout variant="welcome">
      <div className="flex flex-col items-center justify-between h-full p-8 text-center animate-fade-in relative overflow-hidden">
        <button 
          onClick={toggleFullscreen}
          className="absolute top-6 right-6 p-3 text-white/50 hover:text-white transition-all hover:bg-white/10 rounded-full"
        >
          {isFullscreen ? <Minimize2 size={24} /> : <Maximize2 size={24} />}
        </button>

        <div className="mt-14 w-full">
          <div className="mb-12">
            <div className="flex items-center justify-center gap-1 mb-2 group">
              <span className="text-5xl font-black text-slate-900 tracking-tighter" style={{fontFamily: 'Arial'}}>Creativ</span>
              <span className="text-5xl font-black text-blue-600 tracking-tighter" style={{fontFamily: 'Arial'}}>X</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-blue-500/50"></span>
              <p className="text-[11px] text-slate-500 font-bold tracking-[0.3em] uppercase">Digital Studio</p>
              <span className="h-px w-8 bg-blue-500/50"></span>
            </div>
          </div>

          <div className="flex justify-center mb-12 relative">
            <div className="absolute inset-0 bg-blue-500/30 blur-[80px] rounded-full scale-110 animate-pulse"></div>
            <div className="relative p-8 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-[2.5rem] shadow-[0_20px_50px_rgba(37,99,235,0.4)] transform hover:scale-105 transition-transform duration-500 cursor-pointer group">
               <Mic size={64} className="text-white group-hover:rotate-12 transition-transform" strokeWidth={1.5} />
               <div className="absolute -top-2 -right-2">
                  <Flame size={28} className="text-orange-400 animate-bounce" />
               </div>
            </div>
          </div>

          <h1 className="text-2xl font-black text-slate-800 tracking-tight mb-2 uppercase" style={{fontFamily: 'Arial'}}>
            Materi Recording
          </h1>
          <p className="text-slate-500 text-sm font-medium flex items-center justify-center gap-2">
            <Star size={14} className="text-yellow-500 fill-yellow-500" /> 
            Talent Edition v3.0
            <Star size={14} className="text-yellow-500 fill-yellow-500" />
          </p>
        </div>

        <div className="w-full mb-10 space-y-4">
          <Button 
            onClick={handleStart} 
            fullWidth 
            className="text-lg py-6 tracking-[0.4em] font-black uppercase bg-slate-900 hover:bg-blue-700 shadow-[0_15px_40px_rgba(15,23,42,0.3)] border-none text-white rounded-[2rem] active:scale-95 transition-all overflow-hidden relative group"
          >
            <span className="relative z-10">[ BISMILLAH ]</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Button>
        </div>

        <div className="mb-4">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.5em] animate-pulse">
            Secure Asset Access
          </p>
        </div>
      </div>
    </Layout>
  );

  const renderMainMenu = () => (
    <Layout variant="menu" themeMode={themeMode}>
      <div className="flex flex-col h-full animate-fade-in relative">
        <div className="p-8 border-b border-slate-200/60 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl sticky top-0 z-10 flex justify-between items-start">
           <div>
             <div className="flex items-center gap-1 mb-2">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200" style={{fontFamily: 'Arial'}}>Creativ<span className="text-blue-600">X</span></span>
                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded-full uppercase">Pro</span>
             </div>
             <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter leading-tight" style={{fontFamily: 'Arial'}}>
              Katalog<br/>Materi
            </h2>
           </div>
           <div className="flex flex-col gap-3">
             <button onClick={toggleFullscreen} className="p-2.5 text-slate-500 hover:text-blue-500 transition-all bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md">
               {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
             </button>
             <button onClick={toggleTheme} className="p-2.5 text-slate-500 hover:text-yellow-500 transition-all bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md">
               {themeMode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
             </button>
           </div>
        </div>

        <div className="flex-1 p-6 flex flex-col justify-center space-y-6">
          {APP_DATA.map((category) => (
            <Button 
              key={category.id} 
              onClick={() => handleSelectCategory(category.id)} 
              variant="outline"
              fullWidth
              className="text-left flex justify-between items-center group py-8 px-6 hover:border-blue-500 hover:bg-white dark:hover:bg-slate-800 bg-white/70 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 shadow-lg rounded-3xl transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl shadow-xl shadow-blue-500/20 group-hover:rotate-6 transition-transform">
                    {category.id === CategoryId.SURAT_DOA ? <BookOpen size={28} /> : <Sparkles size={28} />}
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-slate-800 dark:text-white text-lg tracking-tight" style={{fontFamily: 'Arial'}}>{category.title}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Studio Ready</span>
                  </div>
                </div>
              </div>
              <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all">
                <ChevronLeft size={20} className="rotate-180" />
              </div>
            </Button>
          ))}
        </div>
        
        <div className="p-6">
          <Button onClick={handleBack} variant="ghost" fullWidth className="text-[11px] font-bold text-slate-400 hover:text-blue-500 tracking-[0.3em] uppercase transition-all">
            ← Logout Session
          </Button>
        </div>
      </div>
    </Layout>
  );

  const renderReadingMode = () => {
    const categoryData = APP_DATA.find(c => c.id === selectedCategoryId);
    if (!categoryData) return null;

    const isDark = themeMode === 'dark';
    const textColor = isDark ? 'text-slate-100' : 'text-slate-800';
    const subTextColor = isDark ? 'text-slate-400' : 'text-slate-500';
    const bgColor = isDark ? 'bg-slate-950' : 'bg-white';
    const borderColor = isDark ? 'border-slate-800' : 'border-slate-100';
    const iconColor = isDark ? 'text-slate-300' : 'text-slate-500';
    const sectionDivider = isDark ? 'bg-slate-800' : 'bg-slate-200';
    const labelBg = isDark ? 'bg-slate-800/80 text-blue-400' : 'bg-blue-50 text-blue-600';

    return (
      <Layout variant="reading" themeMode={themeMode}>
        <div className={`flex flex-col h-full animate-fade-in ${bgColor} relative transition-colors duration-500`}>
          
          {/* --- TOP BAR: Back & Font Settings (HIDDEN IN IMMERSIVE) --- */}
          {!isImmersive && (
            <div className={`p-4 border-b ${borderColor} flex items-center justify-between sticky top-0 ${bgColor} backdrop-blur-xl z-20 shadow-sm transition-all duration-500`}>
              <button onClick={handleBack} className={`p-2 transition-all rounded-xl ${iconColor} hover:bg-slate-100 dark:hover:bg-slate-800`}>
                <ChevronLeft size={24} />
              </button>
              
              <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 text-red-500 animate-pulse mb-0.5">
                      <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                      <span className="text-[10px] font-black tracking-widest uppercase">Recording</span>
                  </div>
                  <h2 className={`text-xs font-black uppercase tracking-widest ${textColor}`} style={{fontFamily: 'Arial'}}>
                  {categoryData.title}
                  </h2>
              </div>

              <div className="relative">
                <button 
                  onClick={() => setShowFontMenu(!showFontMenu)}
                  className={`p-2 transition-all rounded-xl ${iconColor} hover:bg-slate-100 dark:hover:bg-slate-800`}
                >
                  <Type size={22} />
                </button>

                {showFontMenu && (
                  <div className={`absolute right-0 top-full mt-3 w-52 rounded-2xl shadow-2xl border p-2 z-30 animate-in fade-in slide-in-from-top-2 ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
                    {fontOptions.map((font) => (
                      <button
                        key={font.value}
                        onClick={() => {
                          setFontFamily(font.value);
                          setShowFontMenu(false);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all mb-1 last:mb-0 ${
                          fontFamily === font.value 
                            ? 'bg-blue-600 text-white shadow-lg' 
                            : isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span style={{ fontFamily: font.value === 'Arial' ? 'Arial, sans-serif' : font.value }} className="text-base">
                          {font.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* --- MAIN CONTENT --- */}
          <div className={`flex-1 overflow-y-auto p-0 scroll-smooth no-scrollbar transition-all duration-500 ${isImmersive ? 'pt-12' : ''}`}>
            <div className="max-w-3xl mx-auto pb-32">
                
                {/* Intro Illustration */}
                {!isImmersive && (
                  <div className={`p-8 flex flex-col items-center justify-center border-b mb-10 transition-all duration-500 ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                      <div className="p-4 bg-white dark:bg-slate-800 rounded-3xl shadow-xl mb-4 text-blue-500">
                        <History size={32} strokeWidth={1.5} />
                      </div>
                      <p className={`text-xs ${subTextColor} text-center max-w-[240px] font-medium leading-relaxed uppercase tracking-wider`}>
                          Ready for studio take. Focus on breath control.
                      </p>
                  </div>
                )}

                {categoryData.items.map((item, index) => (
                    <div key={item.id} className={`mb-16 px-8 transition-all duration-700 ${isImmersive ? 'opacity-100 scale-100' : ''}`}>
                        {/* Judul Materi */}
                        <div className="flex items-center gap-5 mb-10">
                            <div className={`h-px flex-1 ${sectionDivider}`}></div>
                            <span className={`px-5 py-2 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-sm ${labelBg}`} style={{fontFamily: 'Arial'}}>
                                {item.title}
                            </span>
                            <div className={`h-px flex-1 ${sectionDivider}`}></div>
                        </div>

                        {/* Teks Arab dengan Efek Cahaya (Glow) */}
                        <div className="text-center relative">
                            {/* Suble background glow around text */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
                              <div className="w-[80%] h-[80%] bg-blue-500/5 blur-[60px] rounded-full"></div>
                            </div>

                            <p 
                              className={`leading-[2.4] ${textColor} transition-all duration-500 relative z-10`} 
                              dir="rtl"
                              style={{ 
                                fontFamily: fontFamily, 
                                fontSize: `${fontSize}px`,
                                textShadow: isDark ? '0 0 1px rgba(255,255,255,0.1)' : 'none'
                              }}
                            >
                                {item.arabic}
                            </p>
                        </div>
                        
                        {item.note && !isImmersive && (
                            <div className="mt-8 flex justify-center">
                              <div className={`px-4 py-2 rounded-xl text-[10px] ${isDark ? 'bg-slate-800/50 text-slate-500' : 'bg-slate-100 text-slate-400'} font-bold uppercase tracking-widest flex items-center gap-2`}>
                                <Activity size={12} /> Note: {item.note}
                              </div>
                            </div>
                        )}
                    </div>
                ))}

                <div className={`text-center py-16 border-t ${borderColor} mt-10`}>
                    <Ghost size={32} className={`${isDark ? 'text-slate-800' : 'text-slate-200'} mx-auto mb-4`} />
                    <p className={`text-[10px] font-black ${subTextColor} uppercase tracking-[0.5em]`}>End of Material</p>
                </div>
            </div>
          </div>

          {/* --- BOTTOM CONTROLS (Zoom, Theme, Immersive) --- */}
          <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 p-3 rounded-[2rem] shadow-2xl border backdrop-blur-2xl z-40 transition-all duration-500 ${isDark ? 'bg-slate-900/90 border-slate-700' : 'bg-white/90 border-slate-200'} ${isImmersive ? 'opacity-40 hover:opacity-100 scale-90' : ''}`}>
             
             {/* Zoom controls */}
             <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl">
                <button onClick={zoomOut} className={`p-2.5 rounded-xl transition-all ${isDark ? 'hover:bg-slate-700 text-white' : 'hover:bg-white text-slate-800 shadow-sm'}`}>
                  <Minus size={18} />
                </button>
                <span className={`text-xs font-black w-8 text-center ${textColor}`}>{fontSize}</span>
                <button onClick={zoomIn} className={`p-2.5 rounded-xl transition-all ${isDark ? 'hover:bg-slate-700 text-white' : 'hover:bg-white text-slate-800 shadow-sm'}`}>
                  <Plus size={18} />
                </button>
             </div>

             <div className={`w-px h-8 ${sectionDivider}`}></div>

             {/* Focus/Immersive Mode Toggle */}
             <button 
                onClick={toggleImmersive}
                className={`p-4 rounded-2xl transition-all shadow-lg ${isImmersive ? 'bg-blue-600 text-white shadow-blue-500/40' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}
                title={isImmersive ? "Exit Focus Mode" : "Focus Mode"}
             >
                {isImmersive ? <EyeOff size={20} /> : <Eye size={20} />}
             </button>

             {/* Theme Toggle */}
             <button 
                onClick={toggleTheme}
                className={`p-4 rounded-2xl transition-all shadow-lg ${isDark ? 'bg-yellow-500 text-white shadow-yellow-500/30' : 'bg-slate-800 text-white shadow-slate-900/30'}`}
             >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
             </button>
          </div>

        </div>
      </Layout>
    );
  };

  const renderSubMenu = () => {
    const category = APP_DATA.find(c => c.id === selectedCategoryId);
    if (!category) return null;

    return (
      <Layout variant="reading" themeMode="light">
        <div className="flex flex-col h-full animate-fade-in bg-slate-50">
          <div className="p-6 border-b border-slate-200 flex items-center bg-white sticky top-0 z-10">
            <button onClick={handleBack} className="p-3 text-slate-400 hover:text-blue-500 transition-all rounded-xl hover:bg-slate-50">
              <ChevronLeft size={24} />
            </button>
            <h2 className="flex-1 text-center font-black text-slate-800 pr-10 tracking-tight uppercase text-sm" style={{fontFamily: 'Arial'}}>
              {category.title}
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="text-center mb-6">
               <div className="inline-block p-4 bg-white rounded-3xl shadow-md text-blue-500 mb-2">
                  <Sparkles size={32} />
               </div>
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Pilih Sub Materi</p>
            </div>
            {category.items.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleSelectContent(item)}
                className="p-6 bg-white border border-slate-200 rounded-[2rem] hover:border-blue-500 hover:shadow-2xl cursor-pointer transition-all duration-300 group flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Star size={18} />
                  </div>
                  <h3 className="font-black text-slate-800 group-hover:text-blue-700 text-base" style={{fontFamily: 'Arial'}}>{item.title}</h3>
                </div>
                <ChevronLeft size={18} className="rotate-180 text-slate-300 group-hover:text-blue-500" />
              </div>
            ))}
          </div>
        </div>
      </Layout>
    );
  };

  const renderContent = () => {
    if (!selectedContent) return null;

    return (
      <Layout variant="reading" themeMode="light">
        <div className="flex flex-col h-full animate-fade-in bg-white">
          <div className="p-6 border-b border-slate-100 flex items-center sticky top-0 bg-white/80 backdrop-blur-md z-10">
            <button onClick={handleBack} className="p-3 text-slate-400 hover:text-blue-500 transition-all rounded-xl hover:bg-slate-50">
              <ChevronLeft size={24} />
            </button>
            <h2 className="flex-1 text-center font-black text-slate-800 pr-12 text-[10px] uppercase tracking-[0.4em]">
              Detail Materi
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 scroll-smooth no-scrollbar">
            <div className="text-center">
              <h1 className="text-2xl font-black text-slate-900 mb-3" style={{fontFamily: 'Arial'}}>{selectedContent.title}</h1>
              <div className="h-1.5 w-16 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
            </div>

            <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 relative overflow-hidden group">
              <div className="absolute top-4 right-4 text-blue-100 group-hover:text-blue-200 transition-colors">
                 <Sparkles size={48} />
              </div>
              <p className="text-3xl md:text-4xl font-arabic text-center leading-[2.6] text-slate-800 relative z-10" dir="rtl">
                {selectedContent.arabic}
              </p>
            </div>

            {selectedContent.latin && (
              <div className="text-center space-y-4 px-4">
                <span className="px-4 py-1.5 bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] rounded-full">Transliterasi</span>
                <p className="text-slate-600 italic text-base leading-relaxed font-serif">
                  {selectedContent.latin}
                </p>
              </div>
            )}

            <div className="text-center space-y-4 px-4">
              <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] rounded-full">Terjemahan</span>
              <p className="text-slate-800 text-base leading-relaxed font-medium">
                "{selectedContent.meaning}"
              </p>
            </div>
            
             <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 rounded-[2rem] mt-10 shadow-xl shadow-blue-500/20">
               <div className="flex items-center gap-2 mb-2 justify-center">
                  <Activity size={16} />
                  <p className="text-[10px] font-black uppercase tracking-[0.3em]">Recording Note</p>
               </div>
               <p className="text-sm font-light leading-relaxed text-blue-50">{selectedContent.note}</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  };

  return (
    <>
      {view === ViewState.WELCOME && renderWelcome()}
      {view === ViewState.MAIN_MENU && renderMainMenu()}
      {view === ViewState.READING_MODE && renderReadingMode()}
      {view === ViewState.SUB_MENU && renderSubMenu()}
      {view === ViewState.CONTENT && renderContent()}
    </>
  );
};

export default App;
