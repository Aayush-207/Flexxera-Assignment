'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { UserSession, Student } from '@/lib/types';
import { BookOpen, LogOut, BarChart3 } from 'lucide-react';
import StudentTable from '@/components/StudentTable';
import PerformanceChart from '@/components/PerformanceChart';
import { dummyStudents } from '@/lib/students';

export default function TeacherDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [showChart, setShowChart] = useState(true);

  useEffect(() => {
    const sessionStr = localStorage.getItem('userSession');
    if (!sessionStr) {
      router.push('/');
      return;
    }

    const session = JSON.parse(sessionStr) as UserSession;
    if (session.type !== 'teacher') {
      router.push('/');
      return;
    }

    setUser(session);
    setStudents(dummyStudents);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    router.push('/');
  };

  const stats = {
    total: students.length,
    good: students.filter((s) => s.performanceLevel === 'good').length,
    needsAttention: students.filter((s) => s.performanceLevel === 'needs-attention').length,
    critical: students.filter((s) => s.performanceLevel === 'critical').length,
    averageScore: (students.reduce((sum, s) => sum + s.score, 0) / students.length).toFixed(1),
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-green-600" />
            <h1 className="text-2xl font-bold text-gray-800">ShikshaTrack AI</h1>
            <span className="ml-4 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">Teacher</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm text-gray-500">Logged in as</p>
              <p className="font-semibold text-gray-800">Teacher</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Teacher Dashboard 👨‍🏫</h2>
          <p className="text-gray-600 text-lg">Monitor your students' learning progress and identify areas of concern.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
            <p className="text-sm text-gray-600 font-medium">Total Students</p>
            <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
          </div>
          <div className="bg-green-50 rounded-lg shadow-md p-4 border border-green-200">
            <p className="text-sm text-green-700 font-medium">Good</p>
            <p className="text-3xl font-bold text-green-600">{stats.good}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg shadow-md p-4 border border-yellow-200">
            <p className="text-sm text-yellow-700 font-medium">Needs Attention</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.needsAttention}</p>
          </div>
          <div className="bg-red-50 rounded-lg shadow-md p-4 border border-red-200">
            <p className="text-sm text-red-700 font-medium">Critical</p>
            <p className="text-3xl font-bold text-red-600">{stats.critical}</p>
          </div>
          <div className="bg-blue-50 rounded-lg shadow-md p-4 border border-blue-200">
            <p className="text-sm text-blue-700 font-medium">Avg Score</p>
            <p className="text-3xl font-bold text-blue-600">{stats.averageScore}/10</p>
          </div>
        </div>

        {/* Chart Toggle */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setShowChart(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              showChart ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Show Chart
          </button>
          <button
            onClick={() => setShowChart(false)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              !showChart ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Show Table
          </button>
        </div>

        {/* Chart or Table */}
        {showChart ? (
          <PerformanceChart students={students} />
        ) : (
          <StudentTable students={students} />
        )}

        {/* Summary Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold text-gray-800 mb-2">Action Items</h3>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">{stats.critical}</span> students need immediate support with critical gaps.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
            <div className="text-4xl mb-3">📈</div>
            <h3 className="font-bold text-gray-800 mb-2">Progress Tracking</h3>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">{stats.good}</span> students are performing well and ready for advanced topics.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
            <div className="text-4xl mb-3">💡</div>
            <h3 className="font-bold text-gray-800 mb-2">Recommendations</h3>
            <p className="text-sm text-gray-600">
              Focus on Division and Word Problems as these are the most common weak concepts.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
