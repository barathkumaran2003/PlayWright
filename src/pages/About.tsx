import React from 'react';
    import Header from '../components/Header';
    import Footer from '../components/Footer';

    export default function About() {
      return (
        <div className="min-h-screen">
          <Header />
          <main className="py-16">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-8">About Us</h1>
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-12">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Coming Soon</h2>
                <p className="text-gray-600 mb-6">
                  Learn more about our mission and values. Use Meku to generate content for this page.
                </p>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      );
    }