import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { BookmarkCheck } from 'lucide-react';

export const ReferenceCard = () => {
  // Menggunakan local state untuk performa pengetikan yang mulus (bebas lag)
  const [reference, setReferenceState] = useState('');

  useEffect(() => {
    // Membaca nilai awal dari store saat komponen pertama kali dimuat
    const initialReference = useScoringStore.getState().referenceAnswer;
    setReferenceState(initialReference || '');

    // Berlangganan (subscribe) jika ada perubahan state dari luar secara eksternal
    const unsubscribe = useScoringStore.subscribe((state) => {
      setReferenceState(state.referenceAnswer || '');
    });

    return () => unsubscribe();
  }, []);

  // Menangani perubahan teks secara real-time dan meneruskannya ke Zustand store
  const handleReferenceChange = (e) => {
    const val = e.target.value;
    setReferenceState(val);
    useScoringStore.getState().setReferenceAnswer(val);
  };

  return (
    <Card>
      <SectionHeader 
        icon={<BookmarkCheck size={18} />} 
        title="Jawaban Referensi Acuan (Dosen)" 
        subtitle="Kunci acuan instruksional untuk ekstraksi fitur semantik SBERT" 
      />
      <div className="mt-4 text-xs font-semibold">
        <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1.5">
          Standar Kunci Jawaban Ideal
        </label>
        <textarea
          className="mocha-input w-full min-h-[120px] font-mono text-sm leading-relaxed resize-none bg-[#FCFAF7]"
          placeholder="Masukkan paragraf kunci jawaban ideal dari Dosen di sini sebagai acuan komparasi..."
          value={reference}
          onChange={handleReferenceChange}
        />
        <div className="text-[10px] text-[#6F4A2D]/50 font-mono mt-1 text-right">
          Karakter: {reference.length}
        </div>
      </div>
    </Card>
  );
};

export default ReferenceCard;