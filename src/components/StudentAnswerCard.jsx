import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { FileText, Send } from 'lucide-react';

export const StudentAnswerCard = () => {
  const [studentAnswer, setStudentAnswerState] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const store = useScoringStore.getState();
    setStudentAnswerState(store.studentAnswer || '');
    setIsLoading(store.isLoadingPrediction || false);

    const unsubscribe = useScoringStore.subscribe((state) => {
      setStudentAnswerState(state.studentAnswer || '');
      setIsLoading(state.isLoadingPrediction || false);
    });
    return () => unsubscribe();
  }, []);

  const handleTextChange = (e) => {
    const val = e.target.value;
    setStudentAnswerState(val);
    useScoringStore.getState().setStudentAnswer(val);
  };

  // Fungsi eksekusi klik tombol dengan proteksi info taktis
  const handleProcess = () => {
    const store = useScoringStore.getState();
    
    // Validasi interaktif sebelum menembak endpoint /predict FastAPI
    if (!store.selectedCourse) {
      alert("⚠️ Mohon pilih domain 'Mata Kuliah Konteks' terlebih dahulu pada dropdown atas.");
      return;
    }
    if (!store.referenceAnswer.trim()) {
      alert("⚠️ Kolom 'Jawaban Referensi Acuan (Dosen)' masih kosong. Mohon diinputkan manual terlebih dahulu.");
      return;
    }
    if (!studentAnswer.trim()) {
      alert("⚠️ Kolom 'Lembar Jawaban Mahasiswa' masih kosong. Mohon diinputkan terlebih dahulu.");
      return;
    }

    // Jika seluruh parameter validasi terpenuhi, pemicu fungsi asinkronus store dijalankan
    store.submitAssessment();
  };

  return (
    <Card className="flex flex-col flex-1">
      <SectionHeader icon={<FileText size={18} />} title="Lembar Jawaban Mahasiswa" subtitle="Teks esai yang dievaluasi secara hibrida" />
      
      <div className="flex-1 flex flex-col mt-4">
        <textarea
          className="mocha-input w-full flex-1 min-h-[220px] font-mono text-sm leading-relaxed resize-none bg-[#FCFAF7]"
          placeholder="Tempel atau ketikkan berkas jawaban esai mahasiswa di sini..."
          value={studentAnswer}
          onChange={handleTextChange}
        />
        
        <button
          onClick={handleProcess}
          disabled={isLoading}
          className="mocha-btn w-full mt-4 flex items-center justify-center gap-2 text-sm tracking-wide disabled:opacity-60 transition-all py-3"
        >
          {isLoading ? (
            <span className="animate-pulse font-bold tracking-wider">Mengekstraksi Spatio-Sequential Jaringan & Semantik...</span>
          ) : (
            <>
              <Send size={15} />
              <span className="font-bold">Kirim & Nilai Otomatis</span>
            </>
          )}
        </button>
      </div>
    </Card>
  );
};

export default StudentAnswerCard;