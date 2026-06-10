import React from 'react';

export const ResultsTable = ({ results, weights }) => {
  if (!results || results.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 bg-gray-50 rounded-lg border border-dashed">
        Belum ada data penilaian yang diproses.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
        <thead className="bg-gray-50 text-gray-700 font-semibold text-left">
          <tr>
            <th className="px-4 py-3">Nama Mahasiswa</th>
            <th className="px-4 py-3">Semantic Score ({weights.weightSemantic * 100}%)</th>
            <th className="px-4 py-3">Rubric Score ({weights.weightRubric * 100}%)</th>
            <th className="px-4 py-3 font-bold text-indigo-600">Hybrid Score (Akhir)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-gray-600">
          {results.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-medium text-gray-900">{row.studentName}</td>
              <td className="px-4 py-3">{row.semanticRaw}</td>
              <td className="px-4 py-3">{row.rubricRaw}</td>
              <td className="px-4 py-3 font-bold text-indigo-600">{row.finalScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};