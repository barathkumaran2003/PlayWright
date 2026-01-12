import React from 'react';
    import { Code, Zap, Shield, Globe } from 'lucide-react';

    const AboutPlaywright = () => {
      const features = [
        {
          icon: Zap,
          title: 'Fast & Reliable',
          description: 'Auto-wait for elements, no flaky tests, and parallel execution for faster test runs.'
        },
        {
          icon: Globe,
          title: 'Cross-Browser Testing',
          description: 'Test across Chromium, Firefox, and WebKit with a single API.'
        },
        {
          icon: Code,
          title: 'Modern Architecture',
          description: 'Built for modern web apps with support for SPAs, PWAs, and mobile web.'
        },
        {
          icon: Shield,
          title: 'Powerful Debugging',
          description: 'Rich debugging capabilities with trace viewer and inspector tools.'
        }
      ];

      return (
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Learn <span className="text-green-600">Playwright</span>?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Playwright is Microsoft's next-generation automation framework that's revolutionizing web testing with its powerful features and modern approach.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop"
                  alt="Playwright automation framework"
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-blue-600 bg-opacity-10 rounded-xl"></div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">The Future of Web Automation</h3>
                <p className="text-gray-700 leading-relaxed">
                  Playwright enables reliable end-to-end testing for modern web apps. It's designed to accommodate the needs of the modern web with support for all modern rendering engines including Chromium, WebKit, and Firefox.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">Auto-wait capabilities eliminate flaky tests</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">Parallel test execution for faster feedback</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">Built-in support for modern web features</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    };

    export default AboutPlaywright;