import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { BookOpen, CheckCircle, Layers, RefreshCw } from 'lucide-react';

export const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fungsi pembantu untuk memicu pemuatan data ulang dari API
  const handleReload = () => {
    const store = useScoringStore.getState();
    if (store && typeof store.fetchCourses === 'function') {
      store.fetchCourses();
    }
  };

  useEffect(() => {
    // 1. Picu sinkronisasi data dari API saat halaman diakses
    const store = useScoringStore.getState();
    setCourses(store.courses);
    setIsLoading(store.isLoadingCourses);

    // 2. Berlangganan perubahan state global Zustand secara aman
    const unsubscribe = useScoringStore.subscribe((state) => {
      setCourses(state.courses);
      setIsLoading(state.isLoadingCourses);
    });

    return () => unsubscribe();
  }, []);

  // Memastikan variabel tetap berbentuk array untuk menghindari crash .map()
  const safeCourses = Array.isArray(courses) ? courses : [];

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      {/* Bagian Judul Halaman */}
      <div className="flex justify-between items-center w-full">
        <div>
          <h2 className="text-xl font-bold text-[#3E2C23]">Manajemen Domain Kuliah</h2>
          <p className="text-xs text-[#6F4A2D]/70 mt-1">
            Daftar domain instruksional aktif yang didukung oleh penyeimbang korpus dataset AES hibrida.
          </p>
        </div>
        
        {/* Tombol Refresh Sinkronisasi */}
        <button
          onClick={handleReload}
          disabled={isLoading}
          className="mocha-btn !py-2 !px-4 text-xs flex items-center gap-2 tracking-wide disabled:opacity-50"
        >
          <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
          <span>Sinkronisasi</span>
        </button>
      </div>

      {/* Ringkasan Statistik Korpus */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
        <Card>
          <div className="flex items-center gap-3">
            <div className="bg-[#8B5E3C]/10 p-3 rounded-xl text-[#8B5E3C] border border-[#8B5E3C]/20">
              <Layers size={20} />
            </div>
            <div>
              <span className="text-[10px] text-[#6F4A2D]/60 uppercase font-mono font-bold block">Total Cakupan Korpus</span>
              <span className="text-2xl font-extrabold text-[#3E2C23] font-mono">
                {isLoading ? '...' : safeCourses.length} <span className="text-xs font-bold text-[#6F4A2D]/70">Domain MK</span>
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Grid Iterasi Tampilan Mata Kuliah */}
      <Card className="w-full">
        <SectionHeader 
          icon={<BookOpen size={18} />} 
          title="Mata Kuliah Aktif Terdaftar" 
          subtitle="Aplikasi otomatis mendeteksi kecocokan ekstraksi n-gram lokal berdasarkan model bahasa sub-domain ini" 
        />
        
        {isLoading ? (
          <div className="text-center py-12 text-xs text-[#8B5E3C] font-semibold animate-pulse">
            Mengunduh daftar mata kuliah dari core server score.ptov.my.id...
          </div>
        ) : safeCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 w-full">
            {safeCourses.map((course, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between p-4 bg-[#FCFAF7] border border-[#E3D9CE] hover:border-[#8B5E3C]/40 rounded-2xl transition-all shadow-sm group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle size={16} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#3E2C23] group-hover:text-[#8B5E3C] transition-colors block">
                      {course}
                    </span>
                    <span className="text-[10px] text-[#6F4A2D]/50 font-mono">
                      Status: Active Pipeline
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-[#C5A78A] rounded-2xl text-xs text-[#6F4A2D]/60 italic font-semibold">
            Tidak ada domain mata kuliah yang disalurkan dari API backend.
          </div>
        )}
      </Card>
    </div>
  );
};

export default CoursesPage;