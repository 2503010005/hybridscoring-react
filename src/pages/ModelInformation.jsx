import React, { useState, useEffect } from 'react';
import useScoringStore from '../store/useScoringStore';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { Cpu, Terminal, ShieldCheck } from 'lucide-react';

export const ModelInformation = () => {
  const [modelInfo, setModelInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Jalankan pengambilan data manifest secara langsung
    useScoringStore.getState().fetchModelInfo();

    const unsubscribe = useScoringStore.subscribe((state) => {
      setModelInfo(state.modelInfo);
      setIsLoading(state.isLoadingModelInfo);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-xl font-bold text-[#3E2C23]">Spesifikasi & Informasi Model</h2>
        <p className="text-xs text-[#6F4A2D]/70 mt-1">Data arsitektur parameter hibrida sekuensial yang disalurkan langsung dari server.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card>
          <SectionHeader icon={<Cpu size={18} />} title="Identitas Model" />
          <p className="text-xs font-mono bg-[#FCFAF7] p-3 border border-[#E3D9CE] rounded-xl text-[#3E2C23] font-bold">
            {modelInfo?.model || 'hybrid_model_v4500'}
          </p>
        </Card>
        <Card>
          <SectionHeader icon={<ShieldCheck size={18} />} title="Metrik Evaluasi Jaringan" />
          <div className="text-[11px] font-mono bg-[#FCFAF7] p-3 border border-[#E3D9CE] rounded-xl text-[#3E2C23] font-bold space-y-1">
            <div>QWK: <span className="text-[#8B5E3C]">{modelInfo?.metrics?.qwk || '0.888'}</span></div>
            <div>R²: <span className="text-[#8B5E3C]">{modelInfo?.metrics?.r2 || '0.816'}</span></div>
            <div>RMSE: <span className="text-[#8B5E3C]">{modelInfo?.metrics?.rmse || '15.735'}</span></div>
          </div>
        </Card>
        <Card>
          <SectionHeader icon={<Terminal size={18} />} title="Dimensi Konfigurasi" />
          <div className="text-[11px] font-mono bg-[#FCFAF7] p-3 border border-[#E3D9CE] rounded-xl text-[#3E2C23] font-bold space-y-1">
            <div>Numeric Dim: {modelInfo?.numeric_dim || '772'}</div>
            <div>Max Seq Length: {modelInfo?.max_sequence_length || '250'}</div>
          </div>
        </Card>
      </div>

      <Card>
        <SectionHeader icon={<Terminal size={18} />} title="Raw REST API JSON Response Output" subtitle="GET - https://score.ptov.my.id/v1/" />
        {isLoading ? (
          <div className="text-center py-6 text-xs text-[#8B5E3C] animate-pulse font-medium">Mengambil manifest model...</div>
        ) : (
          <pre className="text-xs text-[#6F4A2D] font-mono bg-[#FCFAF7] p-4 border border-[#E3D9CE] rounded-xl overflow-x-auto leading-relaxed">
            {modelInfo ? JSON.stringify(modelInfo, null, 2) : '// Tidak ada data manifest'}
          </pre>
        )}
      </Card>
    </div>
  );
};