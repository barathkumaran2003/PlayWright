import React from 'react';
    import { Calendar, Clock, Users } from 'lucide-react';

    const Schedule = () => {
      const batches = [
        { date: '31', day: 'Wednesday', month: 'Dec, 2025', time: '10:00 AM - 12:00 PM', type: 'Weekday Batch' },
        { date: '01', day: 'Thursday', month: 'Jan, 2026', time: '2:00 PM - 4:00 PM', type: 'Afternoon Batch' },
        { date: '02', day: 'Friday', month: 'Jan, 2026', time: '6:00 PM - 8:00 PM', type: 'Evening Batch' },
        { date: '03', day: 'Saturday', month: 'Jan, 2026', time: '9:00 AM - 1:00 PM', type: 'Weekend Batch' }
      ];

      return (
        <section className="py-16 bg-gradient-to-br from-indigo-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Upcoming <span className="text-green-600">Batch Schedule</span>
              </h2>
              <p className="text-xl text-gray-600">
                Choose from flexible timings that suit your schedule
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {batches.map((batch, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-indigo-100 rounded-lg flex flex-col items-center justify-center">
                          <span className="text-2xl font-bold text-indigo-600">{batch.date}</span>
                          <span className="text-xs text-indigo-500 uppercase">{batch.month.split(',')[0]}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{batch.type}</h4>
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{batch.day}, {batch.month}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{batch.time}</span>
                        </div>
                      </div>
                      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        Register
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <Users className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Batch Size</h4>
                    <p className="text-gray-600">Maximum 15 students per batch for personalized attention</p>
                  </div>
                  <div>
                    <Clock className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Duration</h4>
                    <p className="text-gray-600">200 hours of comprehensive training over 18 weeks</p>
                  </div>
                  <div>
                    <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Flexibility</h4>
                    <p className="text-gray-600">Weekday, evening, and weekend batches available</p>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-gray-600 mb-4">Can't find a suitable batch timing?</p>
                  <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
                    Request Custom Schedule
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default Schedule;