import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { Sliders, Cpu } from 'lucide-react';

export const ScoreValidationCard = ({ result }) => {
  const [weights, setWeights] = useState({ weightSpatioSequential: 0.6, weightSemantic: 0.4 });

  useEffect(() => {
    setWeights(useScoringStore.getState().weights);
    const unsubscribe = useScoringStore.subscribe((state) => {
      setWeights(state.weights);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Card>
      <SectionHeader icon={<Sliders size={18} />} title="Feature Fusion Weight" subtitle="Pengaturan rasio bobot komponen hibrida" />
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-bold text-[#6F4A2D] mb-2.5">
            <span>Spatio-Sequential (CNN-BiLSTM): <strong className="text-[#8B5E3C]">{(weights.weightSpatioSequential * 100).toFixed(0)}%</strong></span>
            <span>Semantic Injection (SBERT): <strong className="text-[#8B5E3C]">{(weights.weightSemantic * 100).toFixed(0)}%</strong></span>
          </div>
          <input
            type="range" min="0" max="1" step="0.05"
            value={weights.weightSpatioSequential}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              useScoringStore.getState().setWeights({ weightSpatioSequential: val, weightSemantic: parseFloat((1 - val).toFixed(2)) });
            }}
            className="w-full h-1.5 bg-[#FCFAF7] border border-[#E3D9CE] rounded-lg appearance-none cursor-pointer accent-[#8B5E3C]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1 text-xs font-semibold">
          <div className="bg-[#FCFAF7] p-3 rounded-xl border border-[#E3D9CE] flex items-center justify-between">
            <div>
              <span className="text-[#6F4A2D]/60 block text-[10px] uppercase font-mono">Model Predict Score</span>
              <span className="font-bold text-[#3E2C23] text-sm">{result?.spatio_sequential_raw || result?.score || 0}</span>
            </div>
            <Cpu size={16} className="text-[#C5A78A]" />
          </div>
          <div className="bg-[#FCFAF7] p-3 rounded-xl border border-[#E3D9CE] flex items-center justify-between">
            <div>
              <span className="text-[#6F4A2D]/60 block text-[10px] uppercase font-mono">Semantic Raw Similarity</span>
              <span className="font-bold text-[#3E2C23] text-sm">{result?.semantic_raw || 0}</span>
            </div>
            <Cpu size={16} className="text-[#C5A78A]" />
          </div>
        </div>
      </div>
    </Card>
  );
};