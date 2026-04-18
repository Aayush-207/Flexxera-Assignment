'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { UserSession, StudentQuizResult } from '@/lib/types';
import { BookOpen, LogOut, Home } from 'lucide-react';
import ResultChart from '@/components/ResultChart';

export default function ResultPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [result, setResult] = useState<StudentQuizResult | null>(null);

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

    const resultStr = localStorage.getItem('quizResult');
    if (!resultStr) {
      router.push('/student/dashboard');
      return;
    }

    setResult(JSON.parse(resultStr) as StudentQuizResult);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    localStorage.removeItem('quizResult');
    router.push('/');
  };

  const handleRetakQuiz = () => {
    localStorage.removeItem('quizResult');
    router.push('/student/quiz');
  };

  const handleBackToDashboard = () => {
    localStorage.removeItem('quizResult');
    router.push('/student/dashboard');
  };

  if (!user || !result) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">ShikshaTrack AI</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Quiz Results 📊</h2>
          <p className="text-gray-800 font-medium">Here's your performance analysis</p>
        </div>

        {/* Results Display */}
        <ResultChart result={result} />

        {/* Performance Details */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {/* Correct vs Incorrect */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Attempt Breakdown</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <span className="text-gray-800 font-medium">Correct Answers</span>
                <span className="text-2xl font-bold text-green-600">{result.score}</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <span className="text-gray-800 font-medium">Incorrect Answers</span>
                <span className="text-2xl font-bold text-red-600">{result.totalQuestions - result.score}</span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-gray-800 font-semibold">Accuracy</span>
                <span className="text-2xl font-bold text-blue-600">
                  {Math.round((result.score / result.totalQuestions) * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Next Steps</h3>
            {result.performanceLevel === 'good' ? (
              <div className="space-y-2 text-sm text-gray-700">
                <p>✅ <span className="font-medium">Excellent work!</span> You've mastered the basics.</p>
                <p>✅ <span className="font-medium">Keep it up!</span> Move on to advanced concepts.</p>
                <p>✅ <span className="font-medium">Challenge yourself</span> with harder problems.</p>
              </div>
            ) : result.performanceLevel === 'needs-attention' ? (
              <div className="space-y-2 text-sm text-gray-700">
                <p>⚠️ <span className="font-medium">Good effort!</span> You're on the right track.</p>
                <p>⚠️ <span className="font-medium">Focus areas:</span> Review the weak concepts above.</p>
                <p>⚠️ <span className="font-medium">Practice more</span> to improve your accuracy.</p>
              </div>
            ) : (
              <div className="space-y-2 text-sm text-gray-700">
                <p>❌ <span className="font-medium">Don't give up!</span> Learning takes time.</p>
                <p>❌ <span className="font-medium">Review fundamentals:</span> Check weak areas above.</p>
                <p>❌ <span className="font-medium">Retake the quiz</span> after more practice.</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex gap-4 justify-center">
          <button
            onClick={handleRetakQuiz}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition-colors"
          >
            Retake Quiz
          </button>
          <button
            onClick={handleBackToDashboard}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-bold transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>
      </main>
    </div>
  );
}
