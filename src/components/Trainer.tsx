import React from 'react';
    import { Star, Award, Users, Clock } from 'lucide-react';

    const Trainer = () => {
      return (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Meet Your <span className="text-green-600">Expert Trainer</span>
              </h2>
              <p className="text-xl text-gray-600">
                Learn from industry professionals with real-world experience
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 lg:p-12">
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                  <div className="lg:col-span-1">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
                        alt="Mr. Manoj - Playwright Trainer"
                        className="w-48 h-48 rounded-full object-cover mx-auto shadow-lg"
                      />
                      <div className="absolute -bottom-2 -right-2 bg-green-600 text-white p-2 rounded-full">
                        <Award className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Mr. Manoj</h3>
                      <p className="text-lg text-green-600 font-medium mb-4">
                        Senior FullStack Developer & Automation Testing Expert
                      </p>
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="ml-2 text-gray-600">(4.9/5 from 5000+ students)</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                        <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="font-bold text-gray-900">5000+</div>
                        <div className="text-sm text-gray-600">Students Trained</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                        <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="font-bold text-gray-900">10+</div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                        <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <div className="font-bold text-gray-900">400+</div>
                        <div className="text-sm text-gray-600">Batches Conducted</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900">Expertise:</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Playwright', 'Selenium', 'JavaScript', 'Python', 'Java', 'TestNG', 'Cucumber', 'API Testing'].map((skill) => (
                          <span key={skill} className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <p className="text-gray-700 italic">
                        "Empowering students to become industry-ready automation testing professionals with hands-on experience and real-world projects."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default Trainer;