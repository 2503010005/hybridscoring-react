import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { Award } from 'lucide-react';

export const SummaryCard = ({ result }) => {
  const [weights, setWeights] = useState({ weightSpatioSequential: 0.6, weightSemantic: 0.4 });
  const [overrideScore, setOverrideScore] = useState(null);

  useEffect(() => {
    const store = useScoringStore.getState();
    setWeights(store.weights);
    setOverrideScore(store.overrideScore);

    const unsubscribe = useScoringStore.subscribe((state) => {
      setWeights(state.weights);
      setOverrideScore(state.overrideScore);
    });
    return () => unsubscribe();
  }, []);

  const sCnnBilstm = result?.spatio_sequential_raw || 0;
  const calculatedHybrid = sCnnBilstm; // Menyesuaikan respons model tunggal dari API v1/predict
  const finalScore = overrideScore !== null ? overrideScore : calculatedHybrid.toFixed(1);

  return (
    <Card className="bg-gradient-to-br from-white to-[#FCFAF7] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-24 h-24 bg-[#8B5E3C]/5 rounded-full blur-2xl pointer-events-none" />
      <div className="flex justify-between items-center">
        <div>
          <span className="text-[10px] text-[#6F4A2D]/60 uppercase font-mono font-bold tracking-widest block mb-1">SKOR AKHIR PREDIKSI</span>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-extrabold text-[#8B5E3C] tracking-tight">{finalScore}</span>
            <span className="text-sm text-[#6F4A2D]/60 font-bold">/ 100</span>
          </div>
          {overrideScore !== null && (
            <span className="inline-block mt-2 text-[10px] bg-[#8B5E3C]/10 border border-[#8B5E3C]/20 text-[#8B5E3C] px-2 py-0.5 rounded-md font-bold">
              Diabaikan secara manual oleh Dosen
            </span>
          )}
        </div>
        <div className="bg-[#FCFAF7] border border-[#E3D9CE] px-4 py-3 rounded-2xl flex items-center gap-3">
          <Award className="text-[#8B5E3C] w-5 h-5" />
          <div className="text-right">
            <span className="text-[10px] text-[#6F4A2D]/60 block uppercase font-mono font-bold">Grade</span>
            <span className="text-lg font-bold text-[#3E2C23]">
              {finalScore >= 80 ? 'A' : finalScore >= 70 ? 'B' : finalScore >= 60 ? 'C' : 'D'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-5 border-t border-[#E7DED4]/60 pt-4 text-[11px] font-semibold">
        <div className="bg-[#FCFAF7] p-2.5 rounded-xl border border-[#E3D9CE]/60">
          <span className="text-[#6F4A2D]/60 block mb-0.5">Word Count</span>
          <span className="font-mono text-[#3E2C23] font-bold">{result?.features?.word_count || 0}</span>
        </div>
        <div className="bg-[#FCFAF7] p-2.5 rounded-xl border border-[#E3D9CE]/60">
          <span className="text-[#6F4A2D]/60 block mb-0.5">Sentence Count</span>
          <span className="font-mono text-[#3E2C23] font-bold">{result?.features?.sentence_count || 0}</span>
        </div>
        <div className="bg-[#FCFAF7] p-2.5 rounded-xl border border-[#E3D9CE]/60">
          <span className="text-[#6F4A2D]/60 block mb-0.5">Vocab Diversity</span>
          <span className="font-mono text-[#3E2C23] font-bold">{result?.features?.vocabulary_diversity || '0.00'}</span>
        </div>
      </div>
    </Card>
  );
};