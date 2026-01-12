import React from 'react';
    import { Building2, Users, Award, Globe } from 'lucide-react';

    const AboutGreens = () => {
      const stats = [
        { icon: Users, label: 'Students Trained', value: '50,000+' },
        { icon: Building2, label: 'Branches', value: '21+' },
        { icon: Award, label: 'Years Experience', value: '18+' },
        { icon: Globe, label: 'Placement Rate', value: '100%' }
      ];

      return (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                About <span className="text-green-600">Greens Technologies</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Leading IT training and placement institute with a proven track record of transforming careers through quality education and industry-relevant skills.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Why Choose Greens Technologies?</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <p className="text-gray-700">Industry-experienced trainers with real-time project exposure</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <p className="text-gray-700">Comprehensive curriculum covering latest technologies and frameworks</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <p className="text-gray-700">100% placement assistance with interview preparation</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <p className="text-gray-700">Flexible timings including weekend batches</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <p className="text-gray-700">Hands-on practice with live projects and assignments</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                  alt="Greens Technologies training environment"
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <stat.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    };

    export default AboutGreens;