import React from 'react';
import { GraduationCap } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white flex-col justify-center items-center p-12">
        <div className="max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-12 h-12 text-blue-400" />
            <h1 className="text-white">Chemistry@OCTET</h1>
          </div>
          <p className="text-white opacity-80 mb-8">
            Master CBSE Class 11 & 12 Chemistry through structured, topic-wise learning. 
            Track your progress and excel in your exams.
          </p>
          <div className="space-y-4 text-white opacity-60">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
              <p>Comprehensive video lectures for every topic</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
              <p>Track progress chapter by chapter</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
              <p>CBSE-aligned curriculum</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <GraduationCap className="w-10 h-10 text-blue-600" />
              <h1 className="text-black">Chemistry@OCTET</h1>
            </div>
            <p className="text-black opacity-60">CBSE Class 11 & 12 Chemistry</p>
          </div>

          <div className="mb-8">
            <h2 className="text-black mb-2">Welcome Back</h2>
            <p className="text-black opacity-60">Sign in to continue your learning journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-black mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                placeholder="student@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-black mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Login to Dashboard
            </button>
          </form>

          <p className="text-center text-black opacity-40 mt-8">
            Designed for focused topic-wise chemistry learning
          </p>
        </div>
      </div>
    </div>
  );
}
