'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-2 border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🏫 School Management System
            </h1>
            <nav className="flex space-x-4">
              <button
                onClick={() => router.push('/addSchool')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-bold transform transition-all duration-200 hover:scale-105 shadow-lg"
              >
                ➕ Add School
              </button>
              <button
                onClick={() => router.push('/showSchools')}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-bold transform transition-all duration-200 hover:scale-105"
              >
                📋 View Schools
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          {/* Hero Section */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <div className="text-8xl mb-6">🎓</div>
              <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                School Directory
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Management</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto font-medium leading-relaxed">
                🚀 Easily add, manage, and browse schools in your directory. A comprehensive platform
                for managing educational institutions with a clean, responsive interface.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 gap-10 mb-16">
            {/* Add School Card */}
            <div className="bg-white rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-all duration-300 border-2 border-blue-100 hover:border-blue-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-8">
                <div className="text-4xl">➕</div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Add New School</h3>
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                📝 Register a new school with comprehensive details including contact information,
                address, and school images. Form validation ensures data quality.
              </p>
              <button
                onClick={() => router.push('/addSchool')}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                🚀 Add School Now
              </button>
            </div>

            {/* View Schools Card */}
            <div className="bg-white rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-all duration-300 border-2 border-green-100 hover:border-green-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-8">
                <div className="text-4xl">👀</div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Browse Schools</h3>
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                🏫 View all registered schools in a beautiful grid layout. Each school displays
                key information including name, location, and images in a responsive design.
              </p>
              <button
                onClick={() => router.push('/showSchools')}
                className="w-full px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                📋 View Schools Now
              </button>
            </div>
          </div>

          {/* Features List */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Key Features</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Form Validation</h4>
                  <p className="text-gray-600 text-sm">Complete validation for all input fields including email and phone number formats.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Image Upload</h4>
                  <p className="text-gray-600 text-sm">Upload and store school images with automatic file handling and optimization.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Responsive Design</h4>
                  <p className="text-gray-600 text-sm">Works seamlessly on desktop, tablet, and mobile devices with adaptive layouts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 School Management System. Built with Next.js and MySQL.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
