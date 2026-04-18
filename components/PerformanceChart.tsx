'use client';

import { Student } from '@/lib/types';

interface PerformanceChartProps {
  students: Student[];
}

export default function PerformanceChart({ students }: PerformanceChartProps) {
  const goodCount = students.filter((s) => s.performanceLevel === 'good').length;
  const needsAttentionCount = students.filter((s) => s.performanceLevel === 'needs-attention').length;
  const criticalCount = students.filter((s) => s.performanceLevel === 'critical').length;

  const total = students.length;
  const maxHeight = 300;

  const getBarHeight = (count: number) => (count / Math.max(goodCount, needsAttentionCount, criticalCount, 1)) * maxHeight;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-xl font-bold mb-6 text-gray-800">Performance Distribution</h3>

      <div className="flex items-end justify-around gap-8 mb-6" style={{ height: `${maxHeight + 60}px` }}>
        {/* Good Bar */}
        <div className="flex flex-col items-center">
          <div
            className="w-20 bg-green-500 rounded-t-lg transition-all hover:bg-green-600"
            style={{ height: `${getBarHeight(goodCount)}px` }}
          ></div>
          <div className="text-center mt-4">
            <p className="text-2xl font-bold text-green-600">{goodCount}</p>
            <p className="text-sm text-gray-800 font-medium">Good</p>
            <p className="text-xs text-gray-700 font-semibold">{((goodCount / total) * 100).toFixed(0)}%</p>
          </div>
        </div>

        {/* Needs Attention Bar */}
        <div className="flex flex-col items-center">
          <div
            className="w-20 bg-yellow-500 rounded-t-lg transition-all hover:bg-yellow-600"
            style={{ height: `${getBarHeight(needsAttentionCount)}px` }}
          ></div>
          <div className="text-center mt-4">
            <p className="text-2xl font-bold text-yellow-600">{needsAttentionCount}</p>
            <p className="text-sm text-gray-800 font-medium">Needs Attention</p>
            <p className="text-xs text-gray-700 font-semibold">{((needsAttentionCount / total) * 100).toFixed(0)}%</p>
          </div>
        </div>

        {/* Critical Bar */}
        <div className="flex flex-col items-center">
          <div
            className="w-20 bg-red-500 rounded-t-lg transition-all hover:bg-red-600"
            style={{ height: `${getBarHeight(criticalCount)}px` }}
          ></div>
          <div className="text-center mt-4">
            <p className="text-2xl font-bold text-red-600">{criticalCount}</p>
            <p className="text-sm text-gray-800 font-medium">Critical</p>
            <p className="text-xs text-gray-700 font-semibold">{((criticalCount / total) * 100).toFixed(0)}%</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-gray-800 font-medium">Good (8-10)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span className="text-gray-800 font-medium">Needs Attention (5-7)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-gray-800 font-medium">Critical (&lt;5)</span>
        </div>
      </div>
    </div>
  );
}
