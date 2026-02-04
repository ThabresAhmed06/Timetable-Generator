"use client";

import React, { useState, useEffect } from 'react';

// --- SELF-CONTAINED AUTH SERVICE ---
class AuthService {
    private static instance: AuthService;
    private readonly TOKEN_KEY = 'user-token';

    public static getInstance(): AuthService {
        if (!AuthService.instance) {
            AuthService.instance = new AuthService();
        }
        return AuthService.instance;
    }

    public isAuthenticated = (): boolean => {
        if (typeof window === 'undefined') return false;
        return !!localStorage.getItem(this.TOKEN_KEY);
    }

    public getCurrentUser = (): { name: string; email: string } | null => {
        if (typeof window === 'undefined') return null;
        const token = localStorage.getItem(this.TOKEN_KEY);
        if (!token) return null;
        try {
            return JSON.parse(token);
        } catch (error) {
            console.error("Failed to parse user token:", error);
            localStorage.removeItem(this.TOKEN_KEY);
            return null;
        }
    }

    public logout = (): void => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem(this.TOKEN_KEY);
            window.location.href = '/login';
        }
    }
}
// --- END AUTH SERVICE ---

type User = {
  name: string;
  email: string;
};

// --- NAVBAR COMPONENT WITH HYDRATION FIX AND CENTERED NAVIGATION ---
function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const currentUser = AuthService.getInstance().getCurrentUser();
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    AuthService.getInstance().logout();
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* THE FIX: The navbar is now a three-column grid for perfect centering */}
        <div className="flex justify-between items-center py-4">

          {/* Left Section: Logo */}
          <div className="flex-1 flex justify-start">
            <a href="/" className="text-2xl font-bold text-gray-900">
              Schedzilla
            </a>
          </div>
          
          {/* Center Section: Navigation Links */}
          <nav className="hidden md:flex items-center justify-center space-x-6">
            <a href="/" className="text-gray-600 hover:text-black font-medium transition-colors">Home</a>
            <a href="/generator" className="text-gray-600 hover:text-black font-medium transition-colors">Generator</a>
            <a href="/dashboard" className="text-gray-600 hover:text-black font-medium transition-colors">Dashboard</a>
            <a href="/about" className="text-gray-600 hover:text-black font-medium transition-colors">About</a>
          </nav>
          
          {/* Right Section: User Info / Auth Buttons */}
          <div className="flex-1 flex justify-end items-center space-x-4">
            {isClient ? (
              user ? (
                <>
                  <span className="hidden sm:inline text-gray-700 font-medium">Welcome, {user.name}!</span>
                  <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700">Logout</button>
                </>
              ) : (
                <>
                  <a href="/login" className="px-4 py-2 text-gray-700 font-semibold rounded-lg hover:bg-gray-100">Login</a>
                  <a href="/register" className="px-4 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800">Register</a>
                </>
              )
            ) : (
              <div className="h-10 w-48 bg-gray-200 rounded-lg animate-pulse"></div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}

// --- ROOT LAYOUT ---
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Schedzilla</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}

