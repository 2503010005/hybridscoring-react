import React, { useState } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Brain, Send, BookOpen } from 'lucide-react';

export const ScoringForm = () => {
  const { submitAssessment, isLoading } = useScoringStore();
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    essayText: '',
    referenceAnswer: '',
    courseMetadata: 'Pemrograman Algoritma & Web'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.essayText || !formData.referenceAnswer) return;
    submitAssessment(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-5">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
        <Brain className="text-emerald-500 w-6 h-6" />
        <h2 className="text-xl font-bold text-slate-100">Input Jawaban & Konteks Esai</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">NIM Mahasiswa</label>
          <input 
            type="text" 
            placeholder="Contoh: 2503010005"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500"
            value={formData.studentId}
            onChange={(e) => setFormData({...formData, studentId: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Nama Mahasiswa</label>
          <input 
            type="text" 
            placeholder="Nama Lengkap"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500"
            value={formData.studentName}
            onChange={(e) => setFormData({...formData, studentName: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Metadata Mata Kuliah</label>
          <input 
            type="text" 
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500"
            value={formData.courseMetadata}
            onChange={(e) => setFormData({...formData, courseMetadata: e.target.value})}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Kunci Jawaban Referensi (Dosen)</label>
        <textarea 
          rows="3" 
          placeholder="Masukkan jawaban acuan atau kata kunci utama..."
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono text-sm"
          value={formData.referenceAnswer}
          onChange={(e) => setFormData({...formData, referenceAnswer: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Teks Esai Mahasiswa</label>
        <textarea 
          rows="6" 
          placeholder="Tulis atau tempel jawaban esai mahasiswa di sini..."
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono text-sm"
          value={formData.essayText}
          onChange={(e) => setFormData({...formData, essayText: e.target.value})}
        />
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <span className="animate-pulse text-slate-400">Memproses Fitur Spatio-Sequential AI...</span>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>Proses Penilaian Hybrid</span>
          </>
        )}
      </button>
    </form>
  );
};