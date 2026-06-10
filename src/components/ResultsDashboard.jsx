import React from 'react';
import useScoringStore from '../store/useScoringStore';
import { Sliders, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const ResultsDashboard = () => {
  const { scores, weights, setWeights } = useScoringStore();

  if (scores.length === 0) {
    return (
      <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl p-12 text-center text-slate-500">
        Belum ada data esai yang diproses untuk sesi ini.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pengatur Bobot Dinamis */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div className="flex items-center gap-2 mb-4">
          <Sliders className="text-emerald-500 w-5 h-5" />
          <h3 className="font-bold text-slate-200">Integrasi Parameter Hybrid Score</h3>
        </div>
        <div className="flex gap-6">
          <div className="flex-1">
            <span className="text-xs text-slate-400 block mb-2">Bobot Spatio-Sequential (CNN-BiLSTM): {weights.weightSpatioSequential * 100}%</span>
            <input 
              type="range" min="0" max="1" step="0.1"
              value={weights.weightSpatioSequential}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setWeights({ weightSpatioSequential: val, weightSemantic: parseFloat((1 - val).toFixed(1)) });
              }}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
          <div className="flex-1">
            <span className="text-xs text-slate-400 block mb-2">Bobot Semantic Feature Injection (SBERT): {weights.weightSemantic * 100}%</span>
            <input 
              type="range" min="0" max="1" step="0.1"
              value={weights.weightSemantic}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setWeights({ weightSemantic: val, weightSpatioSequential: parseFloat((1 - val).toFixed(1)) });
              }}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* List Hasil Penilaian Terkini */}
      <div className="space-y-4">
        {scores.map((score, index) => {
          // Rumus Konsensus Hybrid Score: (W_ss * S_cnn_bilstm) + (W_sem * S_sbert)
          const finalHybridScore = (
            (score.spatio_sequential_raw * weights.weightSpatioSequential) + 
            (score.semantic_raw * weights.weightSemantic)
          ).toFixed(2);

          // Pengecekan Konsistensi Delta Skor (Ambiguity Flag jika perbedaan > 15 poin)
          const isAmbiguous = Math.abs(score.spatio_sequential_raw - score.semantic_raw) > 15;

          return (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-slate-200">{score.student_name || 'Mahasiswa'}</h4>
                  <p className="text-xs text-slate-500">NIM: {score.student_id} | {score.course_metadata}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block uppercase font-semibold">Hybrid Final Score</span>
                  <span className="text-3xl font-extrabold text-emerald-500">{finalHybridScore}</span>
                </div>
              </div>

              {/* Rincian Fitur Ekstraksi Context-Aware */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800/50 text-xs">
                <div>
                  <span className="text-slate-500 block">Spatio-Sequential Subscore:</span>
                  <span className="text-slate-300 font-semibold">{score.spatio_sequential_raw} / 100</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Semantic Similarity (SBERT):</span>
                  <span className="text-slate-300 font-semibold">{score.semantic_raw} / 100</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Vocabulary Diversity Index:</span>
                  <span className="text-slate-300 font-semibold">{score.features?.vocabulary_diversity || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sentence / Word Count:</span>
                  <span className="text-slate-300 font-semibold">{score.features?.sentence_count || 0} Sntc / {score.features?.word_count || 0} Words</span>
                </div>
              </div>

              {/* Status Konsensus Pengecekan Manual */}
              <div className="flex items-center gap-2 text-sm p-3 rounded-xl bg-slate-950/40">
                {isAmbiguous ? (
                  <>
                    <ShieldAlert className="text-amber-500 w-5 h-5 flex-shrink-0" />
                    <span className="text-amber-400/90 font-medium">Flag: Perlu Peninjauan Dosen (Delta perbedaan skor AI dan Semantik melampaui ambang batas 15%).</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="text-emerald-500 w-5 h-5 flex-shrink-0" />
                    <span className="text-emerald-400/90 font-medium">Status: Konsensus Konsisten (Penilaian AI Spatio-Sequential dan Kemiripan Semantik Selaras).</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};