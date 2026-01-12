import React from 'react';
import { Play, Users, Award, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Master in <span className="text-green-600">Playwright</span> Automation Testing
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Join our comprehensive Playwright Course in Tambaram and become an expert in modern web automation testing with 100% placement support.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-green-600" />
                <span className="font-medium">25k+ Satisfied Learners</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                <span className="font-medium">Industry Certification</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="font-medium">200 Hours Training</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg">
                Book Free Demo
              </button>
              <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Overview
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">₹25,000</div>
                  <div className="text-sm text-gray-600">Course Price + GST</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">100%</div>
                  <div className="text-sm text-gray-600">Placement Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative lg:-translate-y-16">
            <div className="relative z-10">
              <img
                src="HeroImage.jpg"
                alt="Playwright automation testing training"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>

            <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-green-200 to-blue-200 rounded-2xl -z-10"></div>
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-gradient-to-tr from-purple-200 to-pink-200 rounded-2xl -z-20"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
