'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { UserSession, QuizAnswer, Question } from '@/lib/types';
import { BookOpen, LogOut, ChevronRight, ChevronLeft } from 'lucide-react';
import { quizQuestions } from '@/lib/quiz';

export default function QuizPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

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

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      const existingAnswerIndex = newAnswers.findIndex((a) => a.questionId === currentQuestion.id);

      if (existingAnswerIndex >= 0) {
        newAnswers[existingAnswerIndex].selectedAnswer = selectedAnswer;
      } else {
        newAnswers.push({
          questionId: currentQuestion.id,
          selectedAnswer: selectedAnswer,
        });
      }

      setAnswers(newAnswers);

      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const prevAnswer = answers.find((a) => a.questionId === quizQuestions[currentQuestionIndex - 1].id);
      setSelectedAnswer(prevAnswer?.selectedAnswer ?? null);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      const existingAnswerIndex = newAnswers.findIndex((a) => a.questionId === currentQuestion.id);

      if (existingAnswerIndex >= 0) {
        newAnswers[existingAnswerIndex].selectedAnswer = selectedAnswer;
      } else {
        newAnswers.push({
          questionId: currentQuestion.id,
          selectedAnswer: selectedAnswer,
        });
      }

      // Store quiz result
      const score = newAnswers.filter((answer) => {
        const question = quizQuestions.find((q) => q.id === answer.questionId);
        return question && question.correctAnswer === answer.selectedAnswer;
      }).length;

      const weakConcepts: string[] = [];
      const conceptCounts: { [key: string]: { total: number; wrong: number } } = {
        division: { total: 0, wrong: 0 },
        subtraction: { total: 0, wrong: 0 },
        wordproblems: { total: 0, wrong: 0 },
      };

      newAnswers.forEach((answer) => {
        const question = quizQuestions.find((q) => q.id === answer.questionId);
        if (question) {
          conceptCounts[question.concept].total++;
          if (question.correctAnswer !== answer.selectedAnswer) {
            conceptCounts[question.concept].wrong++;
          }
        }
      });

      // Determine weak concepts
      Object.entries(conceptCounts).forEach(([concept, counts]) => {
        const errorRate = counts.total > 0 ? counts.wrong / counts.total : 0;
        if (errorRate > 0.3) {
          if (concept === 'division') weakConcepts.push('Division weak');
          else if (concept === 'subtraction') weakConcepts.push('Subtraction weak');
          else if (concept === 'wordproblems') weakConcepts.push('Word problems weak');
        }
      });

      const result = {
        score,
        totalQuestions: quizQuestions.length,
        answers: newAnswers,
        weakConcepts,
        performanceLevel: score >= 8 ? 'good' : score >= 5 ? 'needs-attention' : 'critical',
      };

      localStorage.setItem('quizResult', JSON.stringify(result));
      router.push('/student/result');
    }
  };

  const isAnswered = answers.some((a) => a.questionId === currentQuestion.id);
  const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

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
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-gray-800">
              Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </h2>
            <span className="text-sm text-gray-800 font-medium">
              {Math.round(((currentQuestionIndex + 1) / quizQuestions.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-300"
              style={{
                width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">{currentQuestion.text}</h3>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full p-4 rounded-lg border-2 font-medium text-lg transition-all transform hover:scale-102 text-left ${
                  selectedAnswer === index
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-gray-300 bg-white text-gray-800 hover:border-blue-300'
                }`}
              >
                <span className="inline-block w-8 h-8 rounded-full border-2 border-current mr-3 flex items-center justify-center bg-white">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex gap-2">
              {quizQuestions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (selectedAnswer !== null || isAnswered) {
                      if (selectedAnswer !== null) {
                        const newAnswers = [...answers];
                        const existingAnswerIndex = newAnswers.findIndex(
                          (a) => a.questionId === currentQuestion.id
                        );

                        if (existingAnswerIndex >= 0) {
                          newAnswers[existingAnswerIndex].selectedAnswer = selectedAnswer;
                        } else {
                          newAnswers.push({
                            questionId: currentQuestion.id,
                            selectedAnswer: selectedAnswer,
                          });
                        }
                        setAnswers(newAnswers);
                      }
                      setCurrentQuestionIndex(index);
                      const prevAnswer = answers.find((a) => a.questionId === quizQuestions[index].id);
                      setSelectedAnswer(prevAnswer?.selectedAnswer ?? null);
                    }
                  }}
                  className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                    index === currentQuestionIndex
                      ? 'bg-blue-600 text-white'
                      : answers.some((a) => a.questionId === quizQuestions[index].id)
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-400 text-white hover:bg-gray-500'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {isLastQuestion ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-bold transition-colors"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={selectedAnswer === null}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Question Stats */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Answered:</span> {answers.length}/{quizQuestions.length} questions
          </p>
        </div>
      </main>
    </div>
  );
}
