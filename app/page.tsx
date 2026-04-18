'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, Users } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const demoCredentials = {
    student: { email: 'student@test.com', password: '123456' },
    teacher: { email: 'teacher@test.com', password: '123456' },
  };

  const handleLogin = () => {
    if (!selectedRole) return;

    const creds = demoCredentials[selectedRole];
    if (email === creds.email && password === creds.password) {
      // Store session in localStorage (simple demo)
      localStorage.setItem(
        'userSession',
        JSON.stringify({
          type: selectedRole,
          email: email,
          name: selectedRole === 'student' ? 'Student User' : 'Teacher User',
        })
      );

      // Redirect based on role
      if (selectedRole === 'student') {
        router.push('/student/dashboard');
      } else {
        router.push('/teacher/dashboard');
      }
    } else {
      alert('Invalid credentials. Please use the demo credentials shown.');
    }
  };

  const fillDemoCredentials = () => {
    if (!selectedRole) return;
    const creds = demoCredentials[selectedRole];
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">ShikshaTrack AI</h1>
          </div>
          <p className="text-lg text-gray-600">Foundational Learning Tracker</p>
          <p className="text-sm text-gray-500 mt-2">Identifying and addressing learning gaps in arithmetic</p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Student Login Card */}
          <div
            className={`rounded-2xl p-8 border-2 transition-all cursor-pointer ${
              selectedRole === 'student'
                ? 'bg-blue-50 border-blue-500 shadow-lg'
                : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
            }`}
            onClick={() => setSelectedRole('student')}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Student Login</h2>
            </div>

            {selectedRole === 'student' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@test.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    fillDemoCredentials();
                  }}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm mb-2"
                >
                  Use Demo Credentials
                </button>
              </div>
            )}

            {selectedRole !== 'student' && (
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Demo Credentials:</p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Email:</span> student@test.com
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Password:</span> 123456
                </p>
              </div>
            )}
          </div>

          {/* Teacher Login Card */}
          <div
            className={`rounded-2xl p-8 border-2 transition-all cursor-pointer ${
              selectedRole === 'teacher'
                ? 'bg-green-50 border-green-500 shadow-lg'
                : 'bg-white border-gray-200 hover:border-green-300 hover:shadow-md'
            }`}
            onClick={() => setSelectedRole('teacher')}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 p-3 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Teacher Login</h2>
            </div>

            {selectedRole === 'teacher' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@test.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    fillDemoCredentials();
                  }}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm mb-2"
                >
                  Use Demo Credentials
                </button>
              </div>
            )}

            {selectedRole !== 'teacher' && (
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Demo Credentials:</p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Email:</span> teacher@test.com
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Password:</span> 123456
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Login Button */}
        {selectedRole && (
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleLogin}
              disabled={!email || !password}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => {
                setSelectedRole(null);
                setEmail('');
                setPassword('');
              }}
              className="px-8 py-3 bg-gray-300 text-gray-800 rounded-lg font-bold hover:bg-gray-400 transition-colors"
            >
              Clear
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

