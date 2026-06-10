import React, { useState, useEffect } from 'react';
import rubrikMasterData from '../data/rubrik_master.json';

const DynamicScoringDashboard = () => {
  const [studentAnswer, setStudentAnswer] = useState('');
  const [referenceAnswer, setReferenceAnswer] = useState('');
  const [course, setCourse] = useState('Struktur Data');
  const [soalNo, setSoalNo] = useState(1);
  
  const [activeRubric, setActiveRubric] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (rubrikMasterData[soalNo]) {
      setActiveRubric(rubrikMasterData[soalNo]);
    } else {
      setActiveRubric({});
    }
  }, [soalNo]);

  const handleScoreSliderChange = (criteriaKey, newScore) => {
    setActiveRubric({
      ...activeRubric,
      [criteriaKey]: parseFloat(newScore)
    });
  };

  const handleCalculateScore = async () => {
    setIsLoading(true);
    setApiResponse(null);

    const payload = {
      student_answer: studentAnswer,
      reference_answer: referenceAnswer,
      course: course,
      soal_no: parseInt(soalNo),
      rubric_breakdown: activeRubric
    };

    try {
      const response = await fetch('https://score.ptov.my.id/v1/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      setApiResponse(data);
    } catch (error) {
      alert('Gagal terhubung ke API Server: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-10 p-8 glass-card">
      <h2 className="text-2xl font-bold text-center mb-8 tracking-tight">
        Sistem Penilaian Esai Hibrida (Evaluator Desk)
      </h2>
      
      {/* BARIS METADATA */}
      <div className="flex flex-wrap gap-6 mb-6">
        <div className="flex-1 min-w-[280px] flex flex-col gap-2">
          <label className="text-sm font-semibold">Mata Kuliah:</label>
          <input 
            type="text" className="mocha-input" 
            value={course} onChange={(e) => setCourse(e.target.value)} 
          />
        </div>

        <div className="flex-1 min-w-[280px] flex flex-col gap-2">
          <label className="text-sm font-semibold">ID Pertanyaan (Soal No):</label>
          {/* Peletakan tombol sejajar di sebelah kanan dropdown ID Soal */}
          <div className="mocha-row-right-container">
            <select 
              className="mocha-input mocha-select" 
              value={soalNo} onChange={(e) => setSoalNo(e.target.value)}
            >
              {[1, 2, 3, 4, 5].map(num => <option key={num} value={num}>Soal {num}</option>)}
            </select>
            
            <button 
              type="button" className="mocha-btn-info"
              onClick={() => setIsModalOpen(true)}
            >
              📋 Atur Rubrik Analitis
            </button>
          </div>
        </div>
      </div>

      {/* INPUT UTAMA TEXTAREA */}
      <div className="flex flex-col gap-2 mb-6">
        <label className="text-sm font-semibold">Jawaban Teks Mahasiswa (README.md):</label>
        <textarea 
          className="mocha-input min-h-[140px] resize-y" value={studentAnswer} 
          onChange={(e) => setStudentAnswer(e.target.value)}
          placeholder="Tempel isi file README.md hasil unduhan repositori mahasiswa..."
        />
      </div>

      <div className="flex flex-col gap-2 mb-8">
        <label className="text-sm font-semibold">Kunci Jawaban Acuan Dosen (Reference):</label>
        <textarea 
          className="mocha-input min-h-[80px] resize-y" value={referenceAnswer} 
          onChange={(e) => setReferenceAnswer(e.target.value)}
          placeholder="Tempel standar jawaban ideal dosen untuk nomor soal..."
        />
      </div>

      <button 
        onClick={handleCalculateScore} disabled={isLoading} className="w-full mocha-btn"
      >
        {isLoading ? 'Sedang Memproses Komputasi Fusi Hibrida...' : '🚀 Hitung Nilai Akhir Hibrida'}
      </button>

      {/* MODAL POPUP JENDELA RUBRIK */}
      {isModalOpen && (
        <div className="mocha-modal-overlay">
          <div className="mocha-modal-box">
            <div className="flex justify-between items-center border-b border-[#E7DED4] pb-3 mb-2">
              <h3 className="text-lg font-bold">Pengaturan Komponen Rubrik - Soal {soalNo}</h3>
              <span className="text-2xl font-bold cursor-pointer text-[#C5A78A] hover:text-[#8B5E3C]" onClick={() => setIsModalOpen(false)}>&times;</span>
            </div>
            
            <p className="text-xs text-gray-500 mb-6">Data ditarik secara dinamis dari berkas konfigurasi <code>rubrik_master.json</code>.</p>
            
            <div className="flex flex-col gap-5 py-2">
              {Object.keys(activeRubric).length > 0 ? (
                Object.keys(activeRubric).map((key) => (
                  <div key={key} className="flex items-center gap-4">
                    <label className="flex-[2] text-xs font-bold uppercase tracking-wider text-gray-600">
                      {key.replace(/_/g, ' ')}
                    </label>
                    <input 
                      type="range" min="0" max="100" className="mocha-slider flex-[3]"
                      value={activeRubric[key]}
                      onChange={(e) => handleScoreSliderChange(key, e.target.value)}
                    />
                    <span className="flex-[0.5] text-right font-bold text-[#8B5E3C] text-base">{activeRubric[key]}</span>
                  </div>
                ))
              ) : (
                <p className="text-red-500 text-sm">Tidak ada rubrik kustom untuk nomor soal ini.</p>
              )}
            </div>

            <div className="border-t border-[#E7DED4] pt-4 mt-6 flex justify-end">
              <button className="mocha-btn" onClick={() => setIsModalOpen(false)}>
                ✓ Terapkan ke Parameter Model
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HASIL KELUARAN API */}
      {apiResponse && (
        <div className="mt-8 border-2 border-[#8B5E3C] rounded-[28px] p-6 bg-[#FCFAF7]/60 backdrop-blur-md">
          <h3 className="text-lg font-bold text-[#8B5E3C] mb-4">Hasil Analisis Model Fusi Hibrida</h3>
          <div className="text-4xl font-extrabold text-[#6F4A2D] mb-4">
            Skor Akhir: <span className="text-green-700">{apiResponse.score}</span>
          </div>
          <p className="font-semibold text-sm mb-2">Breakdown Nilai Skenario 4 (40% DL, 30% Sem, 30% Rubrik):</p>
          <ul className="list-disc list-inside text-sm flex flex-col gap-1 text-gray-700 mb-4">
            <li>Skor Spasio-Sekuensial (CNN-BiLSTM): {apiResponse.breakdown.dl_score}</li>
            <li>Skor Kemiripan Makna (SBERT): {apiResponse.breakdown.semantic_score}</li>
            <li>Rata-rata Matrix Rubrik Dosen: {apiResponse.breakdown.rubric_score}</li>
          </ul>
          <div className="text-xs border-t border-[#E7DED4] pt-3 text-gray-600 whitespace-pre-line leading-relaxed">
            {apiResponse.static_feedback}
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicScoringDashboard;