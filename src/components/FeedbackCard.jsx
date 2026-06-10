import React from 'react';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { MessageSquareText } from 'lucide-react';

export const FeedbackCard = ({ result }) => {
  const originalAiScore = (result?.normalized_score || 0) * 100;
  const finalAiScore = result?.score || 0;
  const hasPenalty = originalAiScore > finalAiScore;

  return (
    <Card>
      <SectionHeader icon={<MessageSquareText size={18} />} title="Feedback & Rubric Compliance" subtitle="Umpan balik deskriptif otomatis dari ekosistem CNN-BiLSTM" />
      <div className="bg-[#FCFAF7] p-4 border border-[#E3D9CE] rounded-xl text-xs font-semibold text-[#3E2C23] space-y-2.5">
        <div className="flex justify-between items-center border-b border-[#E7DED4]/40 pb-1.5">
          <span className="text-[#6F4A2D] font-medium">Model Konteks:</span>
          <span className="text-[#8B5E3C] font-mono font-bold uppercase">{result?.course || 'Umum'}</span>
        </div>
        <p className="leading-relaxed text-[#6F4A2D] font-medium">
          Model Jaringan Saraf Tiruan berhasil memetakan representasi n-gram lokal (CNN) dan dependensi sekuensial jangka panjang (BiLSTM) dari teks jawaban mahasiswa.
        </p>
        {hasPenalty && (
          <div className="mt-2 p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
            <strong>Catatan Evaluator:</strong> Nilai akhir diturunkan secara otomatis dari nilai murni model akibat rendahnya indeks variasi kosakata mahasiswa.
          </div>
        )}
      </div>
    </Card>
  );
};