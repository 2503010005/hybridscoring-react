import React from 'react';
// Hapus atau komentari baris impor TopHeader di sini jika ada:
// import { TopHeader } from '../layout/TopHeader'; 
import { CourseContextCard } from '../components/CourseContextCard';
import { QuestionCard } from '../components/QuestionCard';
import { ReferenceCard } from '../components/ReferenceCard';
import { StudentAnswerCard } from '../components/StudentAnswerCard';
import { EvaluationPanel } from '../components/EvaluationPanel';

export const Dashboard = () => {
  return (
    // Pastikan tidak ada komponen <TopHeader /> lagi di dalam return block ini!
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      {/* Sisi Kiri (Komponen Pengisian Esai) */}
      <div className="lg:col-span-7 space-y-6 flex flex-col">
        <CourseContextCard />
        <QuestionCard />
        <ReferenceCard />
        <StudentAnswerCard />
      </div>

      {/* Sisi Kanan (Panel Evaluasi & Human-in-the-loop) */}
      <div className="lg:col-span-5">
        <EvaluationPanel />
      </div>
    </div>
  );
};

export default Dashboard;