import React from 'react';
    import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

    const Footer = () => {
      const branches = [
        {
          name: 'Adyar',
          address: 'No:11, First Street, Padmanabha Nagar, Adyar, Chennai-600 020'
        },
        {
          name: 'OMR',
          address: 'Plot No.19, Balamurugan Garden, OMR Road, Thoraipakkam, Chennai'
        },
        {
          name: 'Tambaram',
          address: 'No.1, Apparao Colony, Tambaram, Near HP Petrol Bunk, Chennai - 600047'
        },
        {
          name: 'Navalur',
          address: 'No: 12, Rajiv Gandhi Salai(OMR), Navalur, Chennai-600 035'
        }
      ];

      return (
        <footer className="bg-gray-900 text-white">
          <div className="container mx-auto px-4 py-12">
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">G</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Greens Technology</h3>
                    <p className="text-green-400 text-sm">Tambaram Branch</p>
                  </div>
                </div>
                <p className="text-gray-300">
                  Leading IT training institute with 15+ years of experience in transforming careers through quality education.
                </p>
                <div className="flex space-x-4">
                  <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                  <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                  <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Courses</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Placement</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">Popular Courses</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Playwright Testing</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Selenium Testing</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">API Testing</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Performance Testing</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Mobile Testing</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-green-400 mt-1" />
                    <p className="text-gray-300 text-sm">
                      No.1, Apparao Colony, Tambaram, Chennai - 600047
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-green-400" />
                    <p className="text-gray-300">+91 8939902300</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-green-400" />
                    <p className="text-gray-300 text-sm">greenstechnologyomrleads@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {branches.map((branch, index) => (
                  <div key={index} className="bg-gray-800 p-4 rounded-lg">
                    <h5 className="font-semibold text-green-400 mb-2">{branch.name} Branch</h5>
                    <p className="text-gray-300 text-sm">{branch.address}</p>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-400 text-sm">
                  © 2026 Greens Technology. All Rights Reserved.
                </p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Refund Policy</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;