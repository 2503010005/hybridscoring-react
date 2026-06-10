import { useState, useCallback, useMemo } from 'react';
import { calculateHybridScore } from '../utils/calculators';

export const useHybridScoring = (initialWeights = { weightSemantic: 0.4, weightRubric: 0.6 }) => {
  const [weights, setWeights] = useState(initialWeights);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateWeights = useCallback((newWeights) => {
    setWeights((prev) => ({ ...prev, ...newWeights }));
  }, []);

  const processScoring = useCallback(async (payload) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulasi fetch API ke backend Automated Essay Scoring
      // const response = await fetch('/api/score', { method: 'POST', body: JSON.stringify(payload) });
      // const result = await response.json();
      
      // Mock data hasil response API
      const mockResult = [
        { id: 1, studentName: "Mahasiswa A", semanticRaw: 80, rubricRaw: 85 },
        { id: 2, studentName: "Mahasiswa B", semanticRaw: 70, rubricRaw: 90 },
      ];

      setData(mockResult);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat memproses scoring.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Menggunakan useMemo untuk kalkulasi otomatis ketika data atau bobot berubah
  const computedResults = useMemo(() => {
    return data.map((item) => ({
      ...item,
      finalScore: calculateHybridScore(item.semanticRaw, item.rubricRaw, weights),
    }));
  }, [data, weights]);

  return {
    weights,
    updateWeights,
    results: computedResults,
    processScoring,
    isLoading,
    error,
  };
};