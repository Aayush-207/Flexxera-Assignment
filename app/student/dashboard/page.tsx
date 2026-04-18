'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { UserSession } from '@/lib/types';
import { BookOpen, LogOut } from 'lucide-react';

export default function StudentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    const sessionStr = localStorage.getItem('userSession');
    if (!sessionStr) {
      router.push('/');
      return;
    }

    const session = JSON.parse(sessionStr) as UserSession;
    if (session.type !== 'student') {
      router.push('/');
      return;
    }

    setUser(session);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    router.push('/');
  };

  const handleStartQuiz = () => {
    router.push('/student/quiz');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">ShikshaTrack AI</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm text-gray-700 font-medium">Logged in as</p>
              <p className="font-semibold text-gray-800">Student</p>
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
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Welcome, Student! 👋</h2>
          <p className="text-gray-600 text-lg">Ready to test your arithmetic skills? Take the weekly quiz below.</p>
        </div>

        {/* Quiz Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden max-w-2xl">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-6">
            <h3 className="text-2xl font-bold text-white mb-2">Weekly Quiz</h3>
            <p className="text-blue-50">Challenge yourself with 10 arithmetic questions</p>
          </div>

          <div className="p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">10</span>
                </div>
                <div>
                  <p className="text-sm text-gray-800 font-medium">Total Questions</p>
                  <p className="font-semibold text-gray-800">Multiple Choice Format</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Topics:</span> Division, Subtraction, Word Problems
              </p>
            </div>

            <button
              onClick={handleStartQuiz}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 text-lg"
            >
              Start Quiz
            </button>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
            <div className="text-3xl mb-3">⏱️</div>
            <h4 className="font-bold text-gray-800 mb-2">Take Your Time</h4>
            <p className="text-sm text-gray-600">There's no time limit. Answer each question carefully.</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="font-bold text-gray-800 mb-2">Think Clearly</h4>
            <p className="text-sm text-gray-600">Read each question twice before selecting your answer.</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="font-bold text-gray-800 mb-2">Get Feedback</h4>
            <p className="text-sm text-gray-600">After submission, see your performance and weak areas.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
