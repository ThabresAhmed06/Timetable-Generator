"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AuthService } from '@/lib/auth';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(AuthService.getInstance().isAuthenticated());
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-2">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-gray-900">
            SCHEDZILLA
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed max-w-3xl mx-auto">
            The Apex Predator of Timetabling. Tame the chaos of scheduling 
            with monstrously powerful solutions. Stop the clashes. End the 
            mayhem. Unleash the perfect schedule.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href={isAuthenticated ? "/generator" : "/login"}
              className="bg-white hover:bg-gray-200 text-gray-900 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 border border-gray-300"
            >
              Unleash The Beast
            </Link>
            
            {!isAuthenticated && (
              <Link
                href="/register"
                className="border-2 border-gray-900 hover:bg-gray-900 text-gray-900 hover:text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Create Account
              </Link>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-20 px-4">
          <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-gray-400 shadow transition-all duration-300">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Lightning Fast</h3>
            <p className="text-gray-600">Generate optimized timetables in seconds with our advanced AI algorithms.</p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-gray-400 shadow transition-all duration-300">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">NEP 2020 Aligned</h3>
            <p className="text-gray-600">Fully compliant with National Education Policy 2020 requirements and structures.</p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-gray-400 shadow transition-all duration-300">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Smart Analytics</h3>
            <p className="text-gray-600">Advanced conflict resolution and resource optimization for perfect scheduling.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
