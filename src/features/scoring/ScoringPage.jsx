import React, { useEffect } from 'react';
import { useHybridScoring } from './hooks/useHybridScoring';
import { ResultsTable } from './components/ResultsTable';

const ScoringPage = () => {
  const { weights, updateWeights, results, processScoring, isLoading } = useHybridScoring();

  // Jalankan proses scoring saat komponen dimuat (atau via trigger button)
  useEffect(() => {
    processScoring();
  }, [processScoring]);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <header className="border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Hybrid Scoring Dashboard</h1>
        <p className="text-sm text-gray-500">
          Sistem Penilaian Esai Otomatis berbasis Semantic Similarity dan Rubric-Based Scoring.
        </p>
      </header>

      {/* Kontrol Konfigurasi Bobot */}
      <div className="p-4 bg-white rounded-xl shadow-sm border space-y-3">
        <h3 className="font-semibold text-gray-800">Konfigurasi Bobot Algoritma</h3>
        <div className="flex gap-4">
          <label className="flex-1">
            <span className="text-xs text-gray-500 block mb-1">Bobot Semantic Similarity</span>
            <input 
              type="number" 
              step="0.1" 
              min="0" 
              max="1"
              value={weights.weightSemantic}
              onChange={(e) => updateWeights({ weightSemantic: parseFloat(e.target.value) })}
              className="w-full p-2 border rounded-md"
            />
          </label>
          <label className="flex-1">
            <span className="text-xs text-gray-500 block mb-1">Bobot Rubric-Based</span>
            <input 
              type="number" 
              step="0.1" 
              min="0" 
              max="1"
              value={weights.weightRubric}
              onChange={(e) => updateWeights({ weightRubric: parseFloat(e.target.value) })}
              className="w-full p-2 border rounded-md"
            />
          </label>
        </div>
      </div>

      {/* Tabel Hasil */}
      <section>
        <h3 className="font-semibold text-gray-800 mb-3">Hasil Penilaian Esai</h3>
        {isLoading ? (
          <div className="text-center py-6 text-gray-500">Memproses komputasi NLP AI...</div>
        ) : (
          <ResultsTable results={results} weights={weights} />
        )}
      </section>
    </div>
  );
};

export default ScoringPage;