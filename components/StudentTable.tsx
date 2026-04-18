'use client';

import { Student } from '@/lib/types';
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

interface StudentTableProps {
  students: Student[];
}

export default function StudentTable({ students }: StudentTableProps) {
  const [sortBy, setSortBy] = useState<'name' | 'score' | 'performance'>('name');

  const sortedStudents = [...students].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'score') return b.score - a.score;
    if (sortBy === 'performance') {
      const performanceOrder = { good: 0, 'needs-attention': 1, critical: 2 };
      return performanceOrder[a.performanceLevel] - performanceOrder[b.performanceLevel];
    }
    return 0;
  });

  const getPerformanceIcon = (level: string) => {
    if (level === 'good') return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (level === 'needs-attention') return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    return <XCircle className="w-5 h-5 text-red-600" />;
  };

  const getPerformanceBgColor = (level: string) => {
    if (level === 'good') return 'bg-green-50 border-l-4 border-green-500';
    if (level === 'needs-attention') return 'bg-yellow-50 border-l-4 border-yellow-500';
    return 'bg-red-50 border-l-4 border-red-500';
  };

  const getPerformanceTextColor = (level: string) => {
    if (level === 'good') return 'text-green-700';
    if (level === 'needs-attention') return 'text-yellow-700';
    return 'text-red-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Student Performance</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('name')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              sortBy === 'name' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Sort by Name
          </button>
          <button
            onClick={() => setSortBy('score')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              sortBy === 'score' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Sort by Score
          </button>
          <button
            onClick={() => setSortBy('performance')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              sortBy === 'performance' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Sort by Performance
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Score</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Performance</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Concept Gaps</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map((student) => (
              <tr key={student.id} className={`border-b border-gray-200 hover:bg-gray-50 ${getPerformanceBgColor(student.performanceLevel)}`}>
                <td className="px-6 py-4 text-sm text-gray-800 font-medium">{student.name}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                    {student.score}/10
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    {getPerformanceIcon(student.performanceLevel)}
                    <span className={`font-semibold ${getPerformanceTextColor(student.performanceLevel)}`}>
                      {student.performanceLevel === 'needs-attention' ? 'Needs Attention' : student.performanceLevel.charAt(0).toUpperCase() + student.performanceLevel.slice(1)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  {student.weakConcepts.length > 0 ? (
                    <div className="space-y-1">
                      {student.weakConcepts.map((concept, idx) => (
                        <span key={idx} className="block text-xs bg-orange-200 text-orange-900 px-2 py-1 rounded w-fit font-medium">
                          {concept}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-gray-700 italic">No gaps</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
