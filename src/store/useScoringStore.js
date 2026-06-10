import { create } from 'zustand';
import axios from 'axios';

// Base URL Core Server API score.ptov.my.id (Server Ginger)
const BASE_URL = 'https://score.ptov.my.id/v1';

const useScoringStore = create((set, get) => ({
  // =====================================================
  // 1. INITIAL STATE MANAGEMENT
  // =====================================================
  apiStatus: 'unknown',
  lastHealthCheck: null,
  modelInfo: null,
  isLoadingModelInfo: false,

  courses: [],
  selectedCourse: '',
  isLoadingCourses: false,

  // State Pertanyaan diperluas dengan penanda 'soalNo' demi lookup rubrik API
  currentQuestion: { id: 'Q1', soalNo: 1, text: '', maxScore: 100 },
  referenceAnswer: '',
  studentAnswer: '',

  // 🌟 BARU: State Manajemen Rubrik Dinamis Pasca-Prediksi (Pillar 3)
  rubricBreakdown: {}, 
  isLoadingAIFeedback: false,
  aiFeedbackResult: null,

  // Bobot Skenario 4 (Optimal) yang divalidasi di Bab IV
  weights: { weightDL: 0.4, weightSemantic: 0.3, weightRubric: 0.3 },

  isLoadingPrediction: false,
  assessmentResult: null,
  error: null,

  overrideScore: null,
  lecturerNotes: '',

  // =====================================================
  // 2. STATE ACTION SETTERS (MUTATORS)
  // =====================================================
  setStudentAnswer: (answer) => set({ studentAnswer: answer }),
  setReferenceAnswer: (answer) => set({ referenceAnswer: answer }),
  setOverrideScore: (score) => set({ overrideScore: score }),
  setLecturerNotes: (notes) => set({ lecturerNotes: notes }),
  
  // 🌟 ACTION KOREKSI KONSISTENSI MATA KULIAH & RESET RUBRIK OTOMATIS
  setSelectedCourse: (course) => {
    set({ selectedCourse: course });
    // Pemicu otomatis: Jika mata kuliah bergeser, hapus sisa matrix rubrik lama (Data Sanity)
    get().resetRubric();
  },

  // 🌟 BARU: Mutator Pengaturan Matrix Rubrik Dinamis dari Slider React
  setRubricBreakdown: (newRubric) => set({ rubricBreakdown: newRubric }),
  resetRubric: () => {
    set({ rubricBreakdown: {} });
    console.log("%c[SYSTEM SANITY] 📋 State matrix rubrik dikosongkan kembali.", "color: #C5A78A; font-weight: bold;");
  },
  
  setQuestionText: (text) => set((state) => ({
    currentQuestion: { ...state.currentQuestion, text: text }
  })),
  
  // 🌟 DIUBAH: Menyesuaikan nomor soal secara integer untuk trigger API
  setSoalNo: (num) => set((state) => ({
    currentQuestion: { ...state.currentQuestion, soalNo: parseInt(num) }
  })),
  
  setQuestionId: (id) => set((state) => ({
    currentQuestion: { ...state.currentQuestion, id: id }
  })),
  
  setWeights: (newWeights) => set({ weights: newWeights }),

  // =====================================================
  // 3. ASYNC CORE API PIPELINE OPERATIONS
  // =====================================================
  checkApiStatus: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/health`);
      if (response.data && response.data.status === 'healthy') {
        set({ 
          apiStatus: 'healthy', 
          lastHealthCheck: new Date().toLocaleTimeString() 
        });
      } else {
        set({ apiStatus: 'unhealthy', lastHealthCheck: new Date().toLocaleTimeString() });
      }
    } catch (err) {
      console.error("Health check handshake failed:", err);
      set({ apiStatus: 'unhealthy', lastHealthCheck: new Date().toLocaleTimeString() });
    }
  },

  fetchModelInfo: async () => {
    set({ isLoadingModelInfo: true });
    try {
      const response = await axios.get(`${BASE_URL}/`);
      if (response.data) {
        set({ 
          modelInfo: response.data, 
          isLoadingModelInfo: false 
        });
      }
    } catch (err) {
      console.error("Gagal memuat manifestasi spesifikasi model:", err);
      set({ modelInfo: null, isLoadingModelInfo: false });
    }
  },

  fetchCourses: async () => {
    const { courses } = get();
    if (courses && courses.length > 0) return; 

    set({ isLoadingCourses: true });
    try {
      const response = await axios.get(`${BASE_URL}/courses`);
      const courseList = response.data && Array.isArray(response.data.courses) 
        ? response.data.courses 
        : [];
        
      set({ 
        courses: courseList, 
        selectedCourse: '', 
        isLoadingCourses: false 
      });
    } catch (err) {
      console.error("Gagal menarik daftar pipelines korpus mata kuliah:", err);
      set({ courses: [], isLoadingCourses: false });
    }
  },

  /**
   * PIPA 1: HITUNG ESTIMASI FUSI SKOR AKHIR NYATA (SKENARIO 4 SINKRON)
   */
  submitAssessment: async () => {
    const { studentAnswer, referenceAnswer, selectedCourse, currentQuestion, rubricBreakdown } = get();
    
    console.log("%c[STORE] 🔍 Breakpoint 1: Memvalidasi parameter masukan...", "color: #8B5E3C; font-weight: bold;");
    if (!studentAnswer.trim() || !referenceAnswer.trim() || !selectedCourse) {
      console.warn("%c[STORE] ⚠️ Validasi Gagal: Ada parameter kosong!", "color: #D97706; font-weight: bold;");
      set({ error: 'Harap pastikan seluruh kolom masukan teks terisi lengkap.' });
      return;
    }

    set({ 
      isLoadingPrediction: true, 
      error: null, 
      assessmentResult: null, 
      aiFeedbackResult: null,
      isLoadingAIFeedback: false,
      aimodelUsed: null
    });
    
    // 🌟 SINKRONISASI PAYLOAD BARU: Memenuhi Kontrak Dokumentasi Swagger score.ptov.my.id
    const payload = {
      student_answer: studentAnswer,
      reference_answer: referenceAnswer,
      course: selectedCourse,
      soal_no: currentQuestion.soalNo,
      rubric_breakdown: rubricBreakdown // Menyuntikkan input objek JSON dari React Dosen
    };

    console.log("%c[STORE] 🚀 Breakpoint 2: Memicu transmisi ke /predict dengan payload:", "color: #2563EB; font-weight: bold;", payload);

    try {
      const response = await axios.post(`${BASE_URL}/predict`, payload);
      
      console.log("%c[STORE] ✅ Breakpoint 3: Respon fusi model sukses diterima:", "color: #16A34A; font-weight: bold;", response.data);
      
      const computedScore = response.data.score;

      set({ 
        assessmentResult: response.data, 
        isLoadingPrediction: false 
      });
      
      console.log(`%c[STORE] 🔗 Breakpoint 4: Mengalihkan pipa asinkronus ke fetchAIFeedback. Skor: ${computedScore}`, "color: #7C3AED; font-weight: bold;");
      
      // Pemicu Pipa 2 Nyata: Menggunakan makro-task delay (50ms) agar UI selesai merender visual skor numerik
      setTimeout(() => {
        get().fetchAIFeedback(computedScore);
      }, 50);

    } catch (err) {
      console.error("%c[STORE] ❌ Breakpoint Krisis pada Pipa 1 /predict:", "color: #DC2626; font-weight: bold;", err);
      set({ 
        error: err.response?.data?.detail || 'Gagal memproses kalkulasi estimasi fusi prediksi nilai.', 
        isLoadingPrediction: false 
      });
    }
  },

  /**
   * PIPA 2: KONEKSI SEKUENSIAL MANDIRI KE LLM ENDPOINT (OLLAMA FEEDBACK)
   * Menggunakan satu definisi fungsi yang bersih untuk menghindari loop ganda.
   */
  fetchAIFeedback: async (computedScore) => {
    const { studentAnswer, referenceAnswer, selectedCourse, isLoadingAIFeedback } = get();
    
    // Blokade re-entry jika statusnya memang sudah memproses (Safety Gate)
    if (isLoadingAIFeedback) return;

    console.log("%c[STORE] 🔮 Breakpoint 5: Mengaktifkan loader animasi putaran AI Feedback...", "color: #7C3AED; font-weight: bold;");
    set({ isLoadingAIFeedback: true, aiFeedbackResult: null });

    const payloadFeedback = {
      student_answer: studentAnswer,
      reference_answer: referenceAnswer,
      ai_score: computedScore,
      course: selectedCourse
    };

    console.log("%c[STORE] 📤 Breakpoint 6: Menembak sub-sistem Ollama /feedback...", "color: #9333EA; font-weight: bold;", payloadFeedback);
    
    try {
      const response = await axios.post(`${BASE_URL}/feedback`, payloadFeedback);
      
      console.log("%c[STORE] 🎉 Breakpoint 7: Respon narasi feedback sukses diekstrak:", "color: #059669; font-weight: bold;", response.data);
      
      set({ 
        aiFeedbackResult: response.data.ai_feedback, 
        aimodelUsed: response.data.model_used || 'Unknown Model', // Opsional: Menyimpan info model yang digunakan untuk feedback
        isLoadingAIFeedback: false 
      });
      
    } catch (err) {
      console.error("%c[STORE] 🚨 Breakpoint Krisis pada Pipa 2 /feedback:", "color: #E11D48; font-weight: bold;", err);
      set({ 
        aiFeedbackResult: `Umpan balik naratif gagal ditarik dari server Ollama: ${err.message}`, 
        aimodelUsed: null,
        isLoadingAIFeedback: false 
      });
    }
  }
}));

export default useScoringStore;