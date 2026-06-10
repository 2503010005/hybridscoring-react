import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { FileQuestion } from 'lucide-react';

export const QuestionCard = () => {
  const [question, setQuestion] = useState({ id: 'Q1', text: '', maxScore: 100 });

  useEffect(() => {
    setQuestion(useScoringStore.getState().currentQuestion);
    const unsubscribe = useScoringStore.subscribe((state) => {
      setQuestion(state.currentQuestion);
    });
    return () => unsubscribe();
  }, []);

  const handleTextChange = (e) => {
    const text = e.target.value;
    useScoringStore.getState().setQuestionText(text);
  };

  const handleIdChange = (e) => {
    const id = e.target.value;
    useScoringStore.getState().setQuestionId(id);
  };

  return (
    <Card>
      <SectionHeader 
        icon={<FileQuestion size={18} />} 
        title="Butir Pertanyaan Esai" 
        subtitle="Inputkan manual butir soal evaluasi uji kompetensi mahasiswa" 
      />
      <div className="space-y-3 mt-2 text-xs font-semibold">
        <div className="w-1/3">
          <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1">ID Pertanyaan</label>
          <input 
            type="text"
            className="mocha-input font-mono !py-2"
            value={question?.id || ''}
            onChange={handleIdChange}
            placeholder="Misal: Q1"
          />
        </div>
        <div>
          <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1">Pertanyaan Soal Esai</label>
          <textarea
            className="mocha-input w-full min-h-[70px] leading-relaxed resize-none font-medium"
            placeholder="Ketikkan atau tempel soal esai di sini..."
            value={question?.text || ''}
            onChange={handleTextChange}
          />
        </div>
      </div>
    </Card>
  );
};