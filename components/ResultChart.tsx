'use client';

import { StudentQuizResult } from '@/lib/types';
import { CheckCircle, AlertCircle, XCircle, BarChart3 } from 'lucide-react';

interface ResultChartProps {
  result: StudentQuizResult;
}

export default function ResultChart({ result }: ResultChartProps) {
  const getPerformanceColor = () => {
    if (result.performanceLevel === 'good') return 'bg-green-100 border-green-500';
    if (result.performanceLevel === 'needs-attention') return 'bg-yellow-100 border-yellow-500';
    return 'bg-red-100 border-red-500';
  };

  const getPerformanceIcon = () => {
    if (result.performanceLevel === 'good') return <CheckCircle className="w-16 h-16 text-green-500" />;
    if (result.performanceLevel === 'needs-attention') return <AlertCircle className="w-16 h-16 text-yellow-500" />;
    return <XCircle className="w-16 h-16 text-red-500" />;
  };

  const getPerformanceText = () => {
    if (result.performanceLevel === 'good') return { label: 'Good', text: 'Excellent Performance!' };
    if (result.performanceLevel === 'needs-attention') return { label: 'Needs Attention', text: 'Keep Practicing!' };
    return { label: 'Critical', text: 'Needs More Focus' };
  };

  const performanceText = getPerformanceText();

  return (
    <div className="space-y-6">
      {/* Score Card */}
      <div className={`rounded-lg border-2 p-8 text-center ${getPerformanceColor()}`}>
        <div className="flex justify-center mb-4">{getPerformanceIcon()}</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{result.score}/10</h2>
        <p className="text-lg font-semibold text-gray-900 mb-2">{performanceText.label}</p>
        <p className="text-sm text-gray-800">{performanceText.text}</p>
      </div>

      {/* Concept Gaps Section */}
      {result.weakConcepts.length > 0 && (
        <div className="bg-blue-50 rounded-lg border-2 border-blue-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-blue-900">Concept-Level Gaps</h3>
          </div>
          <div className="space-y-2">
            {result.weakConcepts.map((concept, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-900 font-medium">
                <span className="inline-block w-2 h-2 bg-blue-900 rounded-full" />
                <span>{concept}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Perfect Score Message */}
      {result.weakConcepts.length === 0 && (
        <div className="bg-green-50 rounded-lg border-2 border-green-200 p-6 text-center">
          <p className="text-green-800 font-semibold">🌟 Perfect Score! No concept gaps detected.</p>
        </div>
      )}
    </div>
  );
}
