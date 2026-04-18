export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  concept: 'division' | 'subtraction' | 'wordproblems';
}

export interface QuizAnswer {
  questionId: number;
  selectedAnswer: number;
}

export interface StudentQuizResult {
  score: number;
  totalQuestions: number;
  answers: QuizAnswer[];
  weakConcepts: string[];
  performanceLevel: 'good' | 'needs-attention' | 'critical';
}

export interface Student {
  id: number;
  name: string;
  email: string;
  score: number;
  totalQuestions: number;
  weakConcepts: string[];
  performanceLevel: 'good' | 'needs-attention' | 'critical';
}

export interface UserSession {
  type: 'student' | 'teacher';
  email: string;
  name: string;
}
