import React from 'react';
    import { Code, FileText, Users, Award } from 'lucide-react';

    const Tasks = () => {
      const taskCategories = [
        {
          icon: Code,
          title: 'Hands-on Coding',
          description: 'Practice with real automation scripts and frameworks',
          tasks: [
            'Write your first Playwright test',
            'Implement page object model',
            'Create data-driven tests',
            'Build custom utilities'
          ],
          color: 'from-blue-500 to-blue-600'
        },
        {
          icon: FileText,
          title: 'Project Work',
          description: 'Work on industry-standard projects and case studies',
          tasks: [
            'E-commerce site automation',
            'Banking application testing',
            'API testing project',
            'Performance testing suite'
          ],
          color: 'from-green-500 to-green-600'
        },
        {
          icon: Users,
          title: 'Team Collaboration',
          description: 'Learn to work in agile teams and version control',
          tasks: [
            'Git workflow management',
            'Code review sessions',
            'Team project delivery',
            'Agile methodology practice'
          ],
          color: 'from-purple-500 to-purple-600'
        },
        {
          icon: Award,
          title: 'Assessments',
          description: 'Regular evaluations to track your progress',
          tasks: [
            'Weekly coding challenges',
            'Module completion tests',
            'Project presentations',
            'Final certification exam'
          ],
          color: 'from-orange-500 to-orange-600'
        }
      ];

      return (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Practical <span className="text-green-600">Learning Tasks</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Learn by doing with our comprehensive task-based approach that ensures you gain real-world experience
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {taskCategories.map((category, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                      <p className="text-gray-600">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {category.tasks.map((task, taskIndex) => (
                      <div key={taskIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                        <span className="text-gray-700">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Portfolio Development</h3>
                  <p className="text-blue-100 mb-6">
                    Build a comprehensive portfolio showcasing your automation testing skills with real projects that impress employers.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>GitHub repository with all projects</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>Detailed documentation and reports</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>Video demonstrations of test execution</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <img
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop"
                    alt="Portfolio development"
                    className="w-full h-48 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default Tasks;