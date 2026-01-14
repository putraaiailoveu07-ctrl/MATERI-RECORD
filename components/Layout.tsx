import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  variant?: 'welcome' | 'menu' | 'reading';
  themeMode?: 'light' | 'dark';
}

const Layout: React.FC<LayoutProps> = ({ children, variant = 'welcome', themeMode = 'light' }) => {
  let bgStyles: React.CSSProperties = {};
  let cardClass = "";
  const isDark = themeMode === 'dark';

  // Specific Background logic for each page to make them unique and glowing
  switch (variant) {
    case 'welcome':
      bgStyles = {
        backgroundColor: '#020617',
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.2) 0%, transparent 50%),
          url("https://images.unsplash.com/photo-1597933534024-1649931b2721?q=80&w=2000&auto=format&fit=crop")
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
      cardClass = "bg-white/95 border-white/20 shadow-[0_0_60px_rgba(59,130,246,0.4)]";
      break;
    case 'menu':
      bgStyles = {
        backgroundColor: isDark ? '#0f172a' : '#f8fafc',
        backgroundImage: isDark 
          ? `radial-gradient(circle at 0% 0%, rgba(16, 185, 129, 0.1) 0%, transparent 40%),
             radial-gradient(circle at 100% 100%, rgba(59, 130, 246, 0.1) 0%, transparent 40%)`
          : `radial-gradient(circle at 0% 0%, rgba(16, 185, 129, 0.05) 0%, transparent 40%),
             radial-gradient(circle at 100% 100%, rgba(59, 130, 246, 0.05) 0%, transparent 40%)`,
      };
      cardClass = isDark 
        ? "bg-slate-900/90 border-slate-800 shadow-2xl" 
        : "bg-white/90 border-slate-200 shadow-xl";
      break;
    case 'reading':
      bgStyles = {
        backgroundColor: isDark ? '#020617' : '#f1f5f9',
        backgroundImage: isDark
          ? 'radial-gradient(ellipse at bottom, rgba(37, 99, 235, 0.15) 0%, transparent 70%)'
          : 'radial-gradient(ellipse at bottom, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
      };
      cardClass = isDark 
        ? "bg-slate-900/95 shadow-[0_0_40px_rgba(0,0,0,0.5)] border-slate-800 text-slate-100 h-[94vh]" 
        : "bg-white/95 shadow-2xl border-slate-200 h-[94vh]";
      break;
  }

  return (
    <div 
      className={`min-h-screen flex items-center justify-center p-2 sm:p-4 relative transition-all duration-1000 ease-in-out font-sans overflow-hidden`}
      style={{ ...bgStyles, fontFamily: 'Arial, sans-serif' }}
    >
      {/* Quranic Decorative Glow (Floating light particles effect) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className={`w-full max-w-md backdrop-blur-md rounded-3xl overflow-hidden flex flex-col border relative z-10 transition-all duration-500 ${cardClass} ${variant === 'reading' ? 'min-h-[88vh]' : 'min-h-[620px]'}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;