import React from 'react';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { ShieldCheck, ShieldAlert } from 'lucide-react';

export const AgreementCard = ({ result }) => {
  // Menghitung skor sebelum dikenakan pinalti redundansi kosa kata
  const originalAiScore = (result?.normalized_score || 0) * 100;
  const finalAiScore = result?.score || 0;
  
  // Jika skor akhir lebih kecil dari skor normalisasi, berarti penalti aktif di backend
  const isPenalized = originalAiScore > finalAiScore;
  const penaltyPoints = (originalAiScore - finalAiScore).toFixed(1);

  return (
    <Card>
      <SectionHeader 
        icon={isPenalized ? <ShieldAlert size={18} className="text-amber-600" /> : <ShieldCheck size={18} className="text-emerald-600" />} 
        title="Analisis Konsensus & Validasi Teks" 
        subtitle="Sistem Pendukung Keputusan (DSS) Pengecekan Redundansi" 
      />
      
      <div className={`p-4 rounded-xl border flex items-start gap-3 text-xs font-medium ${
        isPenalized 
          ? 'bg-amber-500/5 border-amber-500/20 text-amber-800' 
          : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-800'
      }`}>
        <div className="space-y-1">
          <p className="font-bold text-sm">
            {isPenalized ? `⚠️ Penalti Manipulasi Redundansi Aktif (-${penaltyPoints} Poin)` : '✅ Diversitas Distribusi Kata Stabil'}
          </p>
          <p className="leading-relaxed text-[#6F4A2D]">
            {isPenalized 
              ? `Lapisan validator mendeteksi rasio repetisi (repetition_ratio) esai mahasiswa melampaui batas toleransi 0.55. Sistem otomatis memotong nilai sebesar ${penaltyPoints} poin demi menjaga keandalan dan objektivitas asesmen.`
              : "Tingkat keragaman kata (vocabulary diversity) dinilai natural dan proporsional terhadap kata kunci acuan. Tidak ada indikasi trik pengulangan teks."}
          </p>
        </div>
      </div>
    </Card>
  );
};