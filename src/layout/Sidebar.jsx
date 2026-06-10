import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { LayoutDashboard, BookOpen, Info, BrainCircuit } from 'lucide-react';

export const Sidebar = ({ activePage, setActivePage }) => {
  const [apiStatus, setApiStatus] = useState('unknown');
  const [modelVersion, setModelVersion] = useState('');

  useEffect(() => {
    // Membaca status awal secara aman
    const initialStore = useScoringStore.getState();
    setApiStatus(initialStore.apiStatus);
    if (initialStore.modelInfo?.modelversion) {
      setModelVersion(initialStore.modelInfo.modelversion.toUpperCase());
    }

    // Berlangganan perubahan status API untuk memberikan efek visual pada logo/icon jika diperlukan
    const unsubscribe = useScoringStore.subscribe((state) => {
      setApiStatus(state.apiStatus);
      if (state.modelInfo?.modelversion) {
        setModelVersion(state.modelInfo.modelversion.toUpperCase());
      }
    });
    return () => unsubscribe();
  }, []);

  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={18} />, label: "Dashboard Workspace" },
    { id: 'courses', icon: <BookOpen size={18} />, label: "Mata Kuliah" },
    { id: 'modelInfo', icon: <Info size={18} />, label: "Model Information" },
  ];

  return (
    <aside className="w-64 bg-white/60 backdrop-blur-md border-r border-[#E7DED4] flex flex-col h-screen fixed left-0 top-0 z-40">
      {/* Brand Logo & Versi Engine */}
      <div className="p-6 border-b border-[#E7DED4] flex items-center gap-3">
        <div className={`p-2.5 rounded-xl border transition-all ${
          apiStatus === 'healthy' 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
            : 'bg-[#8B5E3C]/10 border-[#8B5E3C]/20 text-[#8B5E3C]'
        }`}>
          <BrainCircuit size={22} className={apiStatus === 'healthy' ? 'animate-pulse' : ''} />
        </div>
        <div>
          <h1 className="text-sm font-bold text-[#3E2C23] tracking-tight">HybridScoring</h1>
          <p className="text-[10px] text-[#8B5E3C] uppercase font-mono font-bold tracking-wider">AES Engine {modelVersion}</p>
        </div>
      </div>

      {/* Menu Navigasi */}
      <nav className="flex-1 p-4 space-y-1.5">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activePage === item.id
                ? 'bg-gradient-to-br from-[#8B5E3C] to-[#6F4A2D] text-white shadow-md shadow-[#6F4A2D]/20' 
                : 'text-[#6F4A2D]/70 hover:bg-[#EFE7DD]/50 hover:text-[#3E2C23]'
            }`}
          >
            <div className={activePage === item.id ? 'text-white' : 'text-[#8B5E3C]'}>
              {item.icon}
            </div>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer info di bagian bawah Sidebar */}
      <div className="p-4 border-t border-[#E7DED4]/60 text-center">
        <p className="text-[10px] text-[#7C6A58] font-medium tracking-wide">
          Institut Bisnis dan Teknologi Indonesia
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;