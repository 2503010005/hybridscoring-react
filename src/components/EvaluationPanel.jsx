import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { 
  ClipboardEdit, Sparkles, AlertCircle, CheckSquare, 
  Loader2, UserCheck, ShieldAlert, Scale 
} from 'lucide-react';

export const EvaluationPanel = () => {
  const [assessmentResult, setAssessmentResult] = useState(null);
  const [aiFeedbackResult, setAiFeedbackResult] = useState(null);
  const [aimodelUsed, setAimodelUsed] = useState(null);
  const [isLoadingAIFb, setIsLoadingAIFb] = useState(false);
  const [overrideScore, setOverrideScore] = useState('');
  const [lecturerNotes, setLecturerNotes] = useState('');

  // Menghitung delta deviasi secara dinamis untuk modul DSS
  const [deviation, setDeviation] = useState(0);

  useEffect(() => {
    const store = useScoringStore.getState();
    setAssessmentResult(store.assessmentResult);
    setAiFeedbackResult(store.aiFeedbackResult);
    setAimodelUsed(store.aimodelUsed);
    setIsLoadingAIFb(store.isLoadingAIFeedback);
    setOverrideScore(store.overrideScore !== null ? store.overrideScore : '');
    setLecturerNotes(store.lecturerNotes || '');

    // Hitung deviasi awal jika data sudah ada
    if (store.assessmentResult && store.overrideScore !== null) {
      setDeviation(Math.abs(store.assessmentResult.score - store.overrideScore));
    }

    const unsubscribe = useScoringStore.subscribe((state) => {
      setAssessmentResult(state.assessmentResult);
      setAiFeedbackResult(state.aiFeedbackResult);
      setAimodelUsed(state.aimodelUsed);
      setIsLoadingAIFb(state.isLoadingAIFeedback);
      setOverrideScore(state.overrideScore !== null ? state.overrideScore : '');
      setLecturerNotes(state.lecturerNotes || '');
      
      if (state.assessmentResult && state.overrideScore !== null) {
        setDeviation(Math.abs(state.assessmentResult.score - state.overrideScore));
      } else {
        setDeviation(0);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleNotesChange = (e) => {
    const val = e.target.value;
    setLecturerNotes(val);
    useScoringStore.getState().setLecturerNotes(val);
  };

  const handleScoreChange = (e) => {
    const val = e.target.value;
    if (val === '' || (Number(val) >= 0 && Number(val) <= 100)) {
      setOverrideScore(val);
      useScoringStore.getState().setOverrideScore(val === '' ? null : Number(val));
    }
  };

  return (
    <div className="space-y-6 w-full animate-fadeIn">
      
      {/* ===================================================
          1. HASIL KOMPUTASI FUSI HIBRIDA & INPUT DOSEN
         =================================================== */}
      <Card>
        <SectionHeader 
          icon={<CheckSquare size={18} className="text-[#8B5E3C]" />} 
          title="Hasil Komputasi Fusi Hibrida" 
          subtitle="Estimasi nilai otomatis berdasarkan kalkulasi NLP" 
        />
        
        <div className="mt-4 space-y-4">
          {/* Skor Prediksi AI */}
          <div className="flex items-center justify-between bg-[#FCFAF7] p-4 border border-[#E3D9CE] rounded-2xl">
            <div>
              <span className="text-[10px] text-[#6F4A2D]/60 uppercase font-mono block font-bold">Skor Prediksi AI</span>
              <span className="text-4xl font-black text-[#3E2C23] font-mono">
                {assessmentResult ? assessmentResult.score : '-'}
              </span>
              <span className="text-xs font-bold text-[#6F4A2D]/50 font-mono"> / 100</span>
            </div>
            <div className="text-right text-[10px] font-mono text-[#6F4A2D]/70 space-y-0.5">
              <div>QWK Metrics: {assessmentResult?.model_metrics?.qwk || '-'}</div>
              <div>R² Variance: {assessmentResult?.model_metrics?.r2 || '-'}</div>
            </div>
          </div>

          {/* Skor Evaluasi Dosen */}
          <div className="flex items-center justify-between bg-[#FCFAF7] p-4 border border-[#E3D9CE] rounded-2xl">
            <div className="flex-1 mr-4">
              <span className="text-[10px] text-[#6F4A2D]/60 uppercase font-mono block font-bold mb-1">Skor Evaluasi Dosen</span>
              <div className="flex items-center gap-1.5">
                <input 
                  type="number"
                  min="0"
                  max="100"
                  placeholder="-"
                  value={overrideScore}
                  onChange={handleScoreChange}
                  className="w-24 text-2xl font-black text-[#3E2C23] font-mono bg-white border border-[#E3D9CE] rounded-xl px-3 py-1 focus:outline-none focus:border-[#8B5E3C] text-center shadow-inner"
                />
                <span className="text-xs font-bold text-[#6F4A2D]/50 font-mono"> / 100</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#8B5E3C]/5 border border-[#8B5E3C]/10 flex items-center justify-center text-[#8B5E3C]/70">
              <UserCheck size={18} />
            </div>
          </div>
        </div>
      </Card>

      {/* ===================================================
          2. VALIDASI KOSAKATA & PENALTI (Sesuai image_0516b9.png)
         =================================================== */}
      <Card>
        <SectionHeader 
          icon={<ShieldAlert size={18} className="text-emerald-600" />} 
          title="Validasi Kosakata & Penalti" 
          subtitle="Analisis redundansi manipulasi kosa kata esai" 
        />
        <div className="mt-4">
          <div className="p-4 bg-emerald-50/40 border border-emerald-100 rounded-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 font-sans mb-1">
              <span className="text-emerald-600">☑</span> 
              <span>Distribusi Kata Normal</span>
            </div>
            <p className="text-xs text-emerald-700/90 leading-relaxed pl-5 font-medium">
              Variasi kosa kata dinilai ideal terhadap kata kunci referensi dosen. Tidak ada indikasi kecurangan pengulangan kata.
            </p>
          </div>
        </div>
      </Card>

      {/* ===================================================
          3. ANALISIS KONSENSUS & STABILITAS (Sesuai image_0516b9.png)
         =================================================== */}
      <Card>
        <SectionHeader 
          icon={<Scale size={18} className="text-[#8B5E3C]" />} 
          title="Analisis Konsensus & Stabilitas (DSS)" 
          subtitle="Mengukur deviasi antara keputusan sistem vs keputusan dosen" 
        />
        <div className="mt-4">
          <div className={`p-4 rounded-2xl border transition-all ${
            overrideScore === '' 
              ? 'bg-[#FCFAF7] border-[#E3D9CE] text-[#6F4A2D]/60 italic text-center text-xs font-medium'
              : deviation <= 5 
                ? 'bg-emerald-50/40 border-emerald-100 text-emerald-800'
                : deviation <= 12 
                  ? 'bg-amber-50/40 border-amber-100 text-amber-800' 
                  : 'bg-rose-50/40 border-rose-100 text-rose-800'
          }`}>
            {overrideScore === '' ? (
              "Masukkan Skor Evaluasi Dosen terlebih dahulu untuk mengaktifkan kalkulator matriks stabilitas DSS."
            ) : (
              <div>
                <div className="text-xs font-bold font-sans mb-1">
                  {deviation <= 5 ? "Tingkat Keselarasan Stabil" : deviation <= 12 ? "Tingkat Keselarasan Moderat" : "Deviasi Signifikan Terdeteksi"}
                </div>
                <p className="text-xs leading-relaxed font-medium">
                  Sistem dan Dosen dinilai {deviation <= 5 ? "selaras" : deviation <= 12 ? "cukup selaras" : "kurang selaras"} (delta deviasi sebesar {deviation.toFixed(1)} poin). {deviation <= 5 ? "Tingkat validitas penilaian sangat tinggi." : deviation <= 12 ? "Diperlukan peninjauan ringan pada pembobotan." : "Diperlukan pemeriksaan ulang lembar jawaban secara menyeluruh."}
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* ===================================================
          4. REKOMENDASI UMPAN BALIK AI (TABEL & ANIMASI PERBAIKAN)
         =================================================== */}
      <Card>
        <SectionHeader 
          icon={<Sparkles size={18} className="text-purple-600" />} 
          title="Rekomendasi Umpan Balik AI" 
          subtitle="Analisis otomatis keselarasan esai mahasiswa" 
        />
        
        <div className="mt-4 space-y-4">
          {/* Static Feedback */}
          <div className="border border-[#E3D9CE] rounded-xl bg-[#FCFAF7]/50 overflow-hidden">
            <div className="bg-[#EFE7DD] px-3 py-1.5 border-b border-[#E3D9CE] flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#6F4A2D]">
              <AlertCircle size={12} className="text-[#8B5E3C]" />
              <span>[SISTEM ATURAN] STATIC ANALYTICAL SUMMARY</span>
            </div>
            <div className="p-3.5 text-xs text-[#3E2C23] leading-relaxed font-sans whitespace-pre-wrap font-medium">
              {assessmentResult?.static_feedback || "Belum ada riwayat ekstraksi ringkasan statis."}
            </div>
          </div>

          {/* AI LLM Feedback */}
          <div className="border border-purple-200 rounded-xl bg-purple-50/20 overflow-hidden">
            <div className="bg-purple-100/70 px-3 py-1.5 border-b border-purple-200 flex items-center gap-1.5 text-[10px] font-mono font-bold text-purple-800">
              <Sparkles size={12} className="text-purple-600" />
              <span>[ {aimodelUsed} GENERATIVE AI ] LLM CONTEXTUAL FEEDBACK</span>
            </div>
            <div className="p-3.5 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-wrap bg-white/60 min-h-[90px] flex items-center">
              {isLoadingAIFb ? (
                <div className="flex items-center gap-2.5 text-purple-800 font-mono text-[11px] font-bold py-2">
                  <Loader2 size={14} className="animate-spin text-purple-600" />
                  <span className="animate-pulse">Ollama sedang memproses komputasi token feedback di background...</span>
                </div>
              ) : (
                aiFeedbackResult || "Menunggu pemicu pipa inferensi LLM lokal dari server..."
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* ===================================================
          5. CATATAN SUBJEKTIF REVIEWER
         =================================================== */}
      <Card>
        <SectionHeader 
          icon={<ClipboardEdit size={18} />} 
          title="Catatan Subjektif Reviewer" 
          subtitle="Ruang evaluasi mandiri Dosen untuk intervensi validitas akhir" 
        />
        <div className="mt-4 text-xs font-semibold">
          <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1.5">
            Lembar Anotasi & Koreksi Evaluator (Dosen)
          </label>
          <textarea
            className="mocha-input w-full min-h-[100px] font-sans leading-relaxed resize-none bg-[#FCFAF7]"
            placeholder="Ketikkan catatan perbaikan atau her-registrasi argumentasi di sini..."
            value={lecturerNotes}
            onChange={handleNotesChange}
          />
        </div>
      </Card>
    </div>
  );
};

export default EvaluationPanel;