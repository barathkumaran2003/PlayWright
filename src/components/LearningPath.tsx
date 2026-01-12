import React from 'react';
    import { ArrowRight, CheckCircle } from 'lucide-react';

    const LearningPath = () => {
      const steps = [
        {
          title: 'Foundation',
          description: 'Learn automation testing basics and Playwright fundamentals',
          duration: '2 weeks',
          color: 'from-blue-500 to-blue-600'
        },
        {
          title: 'Core Skills',
          description: 'Master locators, page objects, and test organization',
          duration: '4 weeks',
          color: 'from-green-500 to-green-600'
        },
        {
          title: 'Advanced Topics',
          description: 'Cross-browser testing, API automation, and CI/CD integration',
          duration: '6 weeks',
          color: 'from-purple-500 to-purple-600'
        },
        {
          title: 'Real Projects',
          description: 'Work on live projects and build your portfolio',
          duration: '4 weeks',
          color: 'from-orange-500 to-orange-600'
        },
        {
          title: 'Job Ready',
          description: 'Interview preparation and placement assistance',
          duration: '2 weeks',
          color: 'from-pink-500 to-pink-600'
        }
      ];

      return (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Your <span className="text-green-600">Learning Journey</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Follow our structured learning path from beginner to job-ready automation tester
              </p>
            </div>

            <div className="max-w-6xl mx-auto">
              <div className="relative">
                {/* Desktop Timeline */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-8">
                    {steps.map((step, index) => (
                      <div key={index} className="flex items-center">
                        <div className="relative">
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg`}>
                            <CheckCircle className="w-8 h-8 text-white" />
                          </div>
                          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium text-gray-600">
                            {step.duration}
                          </div>
                        </div>
                        {index < steps.length - 1 && (
                          <ArrowRight className="w-8 h-8 text-gray-300 mx-4" />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-5 gap-4">
                    {steps.map((step, index) => (
                      <div key={index} className="text-center">
                        <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Timeline */}
                <div className="lg:hidden space-y-6">
                  {steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg`}>
                          <CheckCircle className="w-6 h-6 text-white" />
                        </div>
                        {index < steps.length - 1 && (
                          <div className="w-0.5 h-16 bg-gray-200 mt-4"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{step.title}</h4>
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Your Journey?</h3>
                  <p className="text-gray-600 mb-6">Join thousands of successful automation testers who started their career with us</p>
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default LearningPath;