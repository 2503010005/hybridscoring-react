import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { PenSquare } from 'lucide-react';

export const LecturerNotesCard = () => {
  const [notes, setNotesState] = useState('');
  const [overrideScore, setOverrideScoreState] = useState(null);

  useEffect(() => {
    const store = useScoringStore.getState();
    setNotesState(store.lecturerNotes);
    setOverrideScoreState(store.overrideScore);

    const unsubscribe = useScoringStore.subscribe((state) => {
      setNotesState(state.lecturerNotes);
      setOverrideScoreState(state.overrideScore);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Card>
      <SectionHeader icon={<PenSquare size={18} />} title="Intervensi Catatan Dosen" subtitle="Override nilai final dan umpan balik subjektif penguji" />
      <div className="space-y-4 text-xs font-semibold">
        <div>
          <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1.5">Penyesuaian Skor Manual (Skala 1-100)</label>
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Kosongkan untuk mengikuti kalkulasi fusi AI"
            className="mocha-input font-mono !py-2.5"
            value={overrideScore || ''}
            onChange={(e) => {
              const val = e.target.value === '' ? null : parseFloat(e.target.value);
              setOverrideScoreState(val);
              useScoringStore.getState().setOverrideScore(val);
            }}
          />
        </div>
        <div>
          <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1.5">Catatan Evaluasi Tambahan</label>
          <textarea
            rows="2"
            placeholder="Ketikkan catatan peninjauan dosen di sini..."
            className="mocha-input resize-none leading-relaxed"
            value={notes}
            onChange={(e) => {
              const val = e.target.value;
              setNotesState(val);
              useScoringStore.getState().setLecturerNotes(val);
            }}
          />
        </div>
      </div>
    </Card>
  );
};