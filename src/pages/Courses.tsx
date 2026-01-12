import React from 'react';
    import Header from '../components/Header';
    import Footer from '../components/Footer';

    export default function Courses() {
      return (
        <div className="min-h-screen">
          <Header />
          <main className="py-16">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Courses</h1>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Coming Soon</h2>
                <p className="text-gray-600 mb-6">
                  We're working on expanding our course catalog. Use Meku to generate content for this page.
                </p>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      );
    }