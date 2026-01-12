import React, { useState } from 'react';
    import { ChevronDown, ChevronUp, Clock, BookOpen } from 'lucide-react';

    const Syllabus = () => {
      const [openModule, setOpenModule] = useState(0);

      const modules = [
        {
          title: 'Introduction to Playwright',
          duration: '20 hours',
          topics: [
            'What is Playwright and its advantages',
            'Playwright vs Selenium comparison',
            'Installation and setup',
            'Browser automation basics',
            'Understanding Playwright architecture'
          ]
        },
        {
          title: 'Core Playwright Concepts',
          duration: '30 hours',
          topics: [
            'Page object model implementation',
            'Locators and selectors',
            'Handling different element types',
            'Auto-waiting mechanisms',
            'Browser contexts and pages'
          ]
        },
        {
          title: 'Advanced Automation',
          duration: '40 hours',
          topics: [
            'Cross-browser testing',
            'Mobile web testing',
            'API testing with Playwright',
            'File uploads and downloads',
            'Network interception and mocking'
          ]
        },
        {
          title: 'Test Framework & CI/CD',
          duration: '35 hours',
          topics: [
            'Test organization and structure',
            'Parallel test execution',
            'Reporting and debugging',
            'Integration with CI/CD pipelines',
            'Docker containerization'
          ]
        },
        {
          title: 'Real-time Projects',
          duration: '40 hours',
          topics: [
            'E-commerce application testing',
            'Banking application automation',
            'Social media platform testing',
            'Performance testing basics',
            'Best practices and optimization'
          ]
        },
        {
          title: 'Interview Preparation',
          duration: '35 hours',
          topics: [
            'Common interview questions',
            'Technical coding challenges',
            'Resume building and optimization',
            'Mock interviews and feedback',
            'Industry trends and updates'
          ]
        }
      ];

      return (
        <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Comprehensive <span className="text-green-600 ">Course Syllabus</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Master Playwright automation testing with our structured curriculum designed by industry experts
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <BookOpen className="w-8 h-8" />
                      <div>
                        <h3 className="text-xl font-bold">Total Duration: 200 Hours</h3>
                        <p className="text-purple-100">6 comprehensive modules</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">₹20,000</div>
                      <div className="text-purple-100">+ GST</div>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {modules.map((module, index) => (
                    <div key={index} className="p-6">
                      <button
                        className="w-full flex items-center justify-between text-left"
                        onClick={() => setOpenModule(openModule === index ? -1 : index)}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            <span className="text-purple-600 font-bold">{index + 1}</span>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">{module.title}</h4>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span className="text-sm">{module.duration}</span>
                            </div>
                          </div>
                        </div>
                        {openModule === index ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>

                      {openModule === index && (
                        <div className="mt-4 ml-14 space-y-2">
                          {module.topics.map((topic, topicIndex) => (
                            <div key={topicIndex} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                              <span className="text-gray-700">{topic}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default Syllabus;