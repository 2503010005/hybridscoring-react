import React, { useState, useEffect, useRef } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from './Card';
import { SectionHeader } from './SectionHeader';
import { GraduationCap, ClipboardList, Upload } from 'lucide-react'; // Tambah ikon Upload
import rubrikMasterData from '../data/rubrik_master.json';

export const CourseContextCard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // State Manajemen Modal & Rubrik Lokal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [localRubric, setLocalRubric] = useState({});
  
  // Ref untuk menjangkau input file HTML yang tersembunyi
  const fileInputRef = useRef(null);
  
  const soalNo = useScoringStore((state) => state.currentQuestion?.soalNo || 1);
  const rubricBreakdown = useScoringStore((state) => state.rubricBreakdown);
  const setRubricBreakdown = useScoringStore((state) => state.setRubricBreakdown);

  useEffect(() => {
    const store = useScoringStore.getState();
    setCourses(store.courses || []);
    setSelectedCourse(store.selectedCourse || '');
    setIsLoading(store.isLoadingCourses || false);

    const unsubscribe = useScoringStore.subscribe((state) => {
      setCourses(state.courses || []);
      setSelectedCourse(state.selectedCourse || '');
      setIsLoading(state.isLoadingCourses || false);
    });
    return () => unsubscribe();
  }, []);

  // Sinkronisasi otomatis saat nomor soal berganti (Fallback ke default JSON RPS)
  useEffect(() => {
    // Jika di Zustand store belum ada rubrik kustom yang diupload, load data dari master RPS
    if (Object.keys(rubricBreakdown).length === 0 && rubrikMasterData[soalNo]) {
      setLocalRubric(rubrikMasterData[soalNo]);
      setRubricBreakdown(rubrikMasterData[soalNo]);
    } else {
      setLocalRubric(rubricBreakdown);
    }
  }, [soalNo, selectedCourse, rubricBreakdown, setRubricBreakdown]);

  const handleCourseChange = (e) => {
    const val = e.target.value;
    setSelectedCourse(val);
    useScoringStore.getState().setSelectedCourse(val);
  };

  const handleSliderChange = (criteriaKey, newScore) => {
    const updatedRubric = { ...localRubric, [criteriaKey]: parseFloat(newScore) };
    setLocalRubric(updatedRubric);
    setRubricBreakdown(updatedRubric);
  };

  // 🌟 JALUR FUNGSI BARU: MEMPROSES UPLOAD FILE JSON RUBRIK
  const handleJsonUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Proteksi ekstensi file wajib .json
    if (file.type !== "application/json" && !file.name.endsWith('.json')) {
      alert("❌ Format file salah! Harap unggah berkas dengan ekstensi .json");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsedJson = JSON.parse(event.target.result);
        
        // Konversi tipe data value ke float/number untuk memastikan keamanan hitung API
        const cleanedRubric = {};
        Object.keys(parsedJson).forEach(key => {
          cleanedRubric[key] = parseFloat(parsedJson[key]) || 0.0;
        });

        // Update state lokal dan kirim ke global Zustand secara instan
        setLocalRubric(cleanedRubric);
        setRubricBreakdown(cleanedRubric);
        alert(`🎉 Sukses memuat ${Object.keys(cleanedRubric).length} kriteria rubrik baru dari file JSON!`);
      } catch (error) {
        alert("❌ Gagal membaca file. Pastikan struktur sintaks JSON Anda sudah valid.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <Card>
      <SectionHeader 
        icon={<GraduationCap size={18} />} 
        title="Konteks Mata Kuliah" 
        subtitle="Pilih domain korpus dataset latih untuk penyeimbang bobot model" 
      />
      <div className="mt-4 text-xs font-semibold">
        <label className="block text-[10px] text-[#6F4A2D]/70 uppercase font-mono mb-1.5">
          Spesifikasi Domain Keilmuan
        </label>
        
        <div className="mocha-row-right-container flex items-center gap-3 w-full">
          <select
            className="mocha-input mocha-select flex-[0.4] bg-[#FCFAF7] cursor-pointer"
            value={selectedCourse}
            onChange={handleCourseChange}
            disabled={isLoading}
          >
            <option value="">-- Pilih mata kuliah --</option>
            {courses.map((course, idx) => (
              <option key={idx} value={course}><option>{course}</option></option>
            ))}
          </select>
          
          <button
            type="button"
            className="mocha-btn-info flex-[0.6] flex items-center justify-center gap-2 h-full text-center"
            disabled={!selectedCourse || isLoading}
            onClick={() => setIsModalOpen(true)}
            style={{ opacity: selectedCourse ? 1 : 0.5, cursor: selectedCourse ? 'pointer' : 'not-allowed' }}
          >
            <ClipboardList size={14} />
            <span>Atur Rubrik Analitis</span>
          </button>
        </div>
      </div>

      {/* JENDELA POPUP MODAL RUBRIK */}
      {isModalOpen && (
        <div className="mocha-modal-overlay">
          <div className="mocha-modal-box max-w-xl w-full">
            <div className="flex justify-between items-center border-b border-[#E7DED4] pb-3 mb-4">
              <h3 className="text-sm font-bold text-[#3E2C23]">
                Komponen Rubrik Penilaian — Soal {soalNo}
              </h3>
              <span className="text-xl font-bold cursor-pointer text-[#C5A78A] hover:text-[#8B5E3C]" onClick={() => setIsModalOpen(false)}>&times;</span>
            </div>

            {/* 🌟 ACTION SECTION BARU: TOMBOL UNTUK UPLOAD FILE JSON */}
            <div className="bg-[#EFE7DD]/40 border border-[#E7DED4] p-4 rounded-xl mb-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-[#3E2C23]">Punya file rubrik kustom sendiri?</p>
                <p className="text-[9px] text-gray-500 font-mono mt-0.5">Format pendukung: Map Object (.json)</p>
              </div>
              
              {/* Input HTML disembunyikan agar tampilan luar bisa di-styling bebas */}
              <input 
                type="file" accept=".json" ref={fileInputRef} className="hidden" 
                onChange={handleJsonUpload} 
              />
              <button
                type="button"
                className="mocha-btn text-[10px] py-2 px-4 flex items-center gap-1.5"
                onClick={() => fileInputRef.current.click()}
              >
                <Upload size={12} />
                <span>Upload JSON</span>
              </button>
            </div>
            
            {/* CONTAINER CONTAINER ROW SLIDER */}
            <div className="flex flex-col gap-4 py-2 max-h-[250px] overflow-y-auto pr-1">
              {Object.keys(localRubric).length > 0 ? (
                Object.keys(localRubric).map((key) => (
                  <div key={key} className="flex items-center gap-4">
                    <label className="flex-[2] text-[10px] font-bold uppercase tracking-wider text-[#6F4A2D]/80 font-mono break-all">
                      {key.replace(/_/g, ' ')}
                    </label>
                    <input 
                      type="range" min="0" max="100" className="mocha-slider flex-[3]"
                      value={localRubric[key]}
                      onChange={(e) => handleSliderChange(key, e.target.value)}
                    />
                    <span className="flex-[0.5] text-right font-bold text-[#8B5E3C] text-xs w-8">{localRubric[key]}</span>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 text-[11px] font-mono py-4">Belum ada kriteria. Silakan upload file JSON di atas.</p>
              )}
            </div>

            <div className="border-t border-[#E7DED4] pt-4 mt-5 flex justify-end">
              <button className="mocha-btn text-xs py-2 px-5" onClick={() => setIsModalOpen(false)}>
                ✓ Terapkan ke Model Fusi
              </button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default CourseContextCard;