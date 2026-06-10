import React, { useState, useEffect } from "react";
import useScoringStore from "./store/useScoringStore";
import { Sidebar } from "./layout/Sidebar";
import { TopHeader } from "./layout/TopHeader";
import Dashboard from "./pages/Dashboard";
import { CoursesPage } from "./pages/CoursesPage";
import { ModelInformation } from "./pages/ModelInformation";

function App() {
  // 1. Inisialisasi state halaman aktif di level paling atas (Root)
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    const initApp = async () => {
      const store = useScoringStore.getState();
      if (store) {
        // 1. Jalankan pengecekan status API terlebih dahulu
        await store.checkApiStatus();
        
        // 2. Jika koneksi sehat, langsung load daftar mata kuliah untuk pertama kali
        if (useScoringStore.getState().apiStatus === 'healthy') {
          store.fetchModelInfo();
          store.fetchCourses();
        }
      }
    };

    initApp();

    // Polling berkala terisolasi (hanya cek status kesehatan server tanpa overload data)
    const healthInterval = setInterval(() => {
      const store = useScoringStore.getState();
      store.checkApiStatus();
      
      // Pengaman: Jika awalnya disconnect lalu sekarang menjadi healthy dan courses masih kosong, load data
      if (store.apiStatus === 'healthy' && store.courses.length === 0) {
        store.fetchCourses();
        store.fetchModelInfo();
      }
    }, 15000);

    return () => clearInterval(healthInterval);
  }, []);

  return (
    <div className="min-h-screen text-[#3E2C23] flex bg-gradient-to-br from-[#F5F1EB] to-[#EFE7DD] w-full">
      {/* 2. Operkan activePage dan setActivePage ke komponen Sidebar */}
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <TopHeader />
        
        {/* 3. Render halaman secara dinamis berdasarkan state activePage */}
        <main className="flex-1 p-8 ml-64">
          {activePage === "dashboard" && <Dashboard />}
          {activePage === "courses" && <CoursesPage />}
          {activePage === "modelInfo" && <ModelInformation />}
        </main>
      </div>
    </div>
  );
}

export default App;