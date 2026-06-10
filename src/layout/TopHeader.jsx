import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Activity, User, RefreshCw } from 'lucide-react';

export const TopHeader = () => {
  const [apiStatus, setApiStatus] = useState('unknown');
  const [lastCheck, setLastCheck] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setApiStatus(useScoringStore.getState().apiStatus);
    setLastCheck(useScoringStore.getState().lastHealthCheck);

    const unsubscribe = useScoringStore.subscribe((state) => {
      setApiStatus(state.apiStatus);
      setLastCheck(state.lastHealthCheck);
    });
    return () => unsubscribe();
  }, []);

  const handleReconnect = async () => {
    setIsRefreshing(true);
    await useScoringStore.getState().checkApiStatus();
    await useScoringStore.getState().fetchCourses();
    setIsRefreshing(false);
  };

  return (
    <header className="h-16 bg-white/40 backdrop-blur-md border-b border-[#E7DED4] sticky top-0 z-30 flex items-center justify-between px-8 ml-64">
      <div className="flex items-center gap-3 text-xs">
        <Activity size={14} className={apiStatus === 'healthy' ? 'text-emerald-600 animate-pulse' : 'text-rose-500 animate-bounce'} />
        <span className="font-semibold text-[#6F4A2D]/80">System Health:</span>
        <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border ${
          apiStatus === 'healthy' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'
        }`}>
          {apiStatus === 'healthy' ? `CONNECTED (OK)` : `DISCONNECTED`}
        </span>
        
        {/* Tombol Reconnect Manual */}
        <button 
          onClick={handleReconnect}
          disabled={isRefreshing}
          className="p-1 hover:bg-[#E7DED4]/40 rounded-lg text-[#6F4A2D]/60 hover:text-[#3E2C23] transition-colors disabled:opacity-50"
          title="Sinkronisasi Ulang API"
        >
          <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
        </button>

        {lastCheck && <span className="text-[10px] text-[#6F4A2D]/50 font-mono">Check: {lastCheck}</span>}
      </div>
      
      <div className="flex items-center gap-3 border-l border-[#E7DED4] pl-4">
        <div className="text-right">
          <p className="text-xs font-bold text-[#3E2C23]">I Made Gede Sri Artha</p>
          <p className="text-[10px] text-[#6F4A2D]/70 font-medium">Lecturer / Reviewer</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#FCFAF7] border border-[#E3D9CE] flex items-center justify-center text-[#8B5E3C]">
          <User size={14} />
        </div>
      </div>
    </header>
  );
};