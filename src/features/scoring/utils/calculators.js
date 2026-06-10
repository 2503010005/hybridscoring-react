/**
 * Menghitung skor akhir menggunakan metode Hybrid
 * S_hybrid = (w_sem * S_sem) + (w_rub * S_rub)
 */
export const calculateHybridScore = (semanticScore, rubricScore, weights) => {
  const { weightSemantic = 0.5, weightRubric = 0.5 } = weights;
  
  // Validasi input untuk mencegah NaN
  const sem = parseFloat(semanticScore) || 0;
  const rub = parseFloat(rubricScore) || 0;
  
  const finalScore = (weightSemantic * sem) + (weightRubric * rub);
  return parseFloat(finalScore.toFixed(2)); // Membatasi 2 angka di belakang koma
};

export const validateWeights = (weightSemantic, weightRubric) => {
  const total = parseFloat(weightSemantic) + parseFloat(weightRubric);
  return Math.abs(total - 1.0) < 0.0001; // Memastikan total beralih mendekati 1.0
};