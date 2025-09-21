import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Phone, Mail, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/mockData';

const Hero = () => {
  const handleContactClick = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkedInClick = () => {
    window.open(personalInfo.linkedin, '_blank');
  };

  return (
    <section id="hero" className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="space-y-6">
              <div>
                <Badge variant="outline" className="mb-4 text-blue-600 border-blue-200">
                  Available for opportunities
                </Badge>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  {personalInfo.name}
                </h1>
                <h2 className="text-xl lg:text-2xl text-blue-600 font-semibold mb-6">
                  {personalInfo.title}
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {personalInfo.summary}
              </p>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>{personalInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>{personalInfo.email}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  onClick={handleContactClick}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
                >
                  Get In Touch
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleLinkedInClick}
                  className="border-blue-200 text-blue-600 hover:bg-blue-50 px-6 py-2"
                >
                  <Linkedin size={16} className="mr-2" />
                  LinkedIn
                </Button>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2">
            <div className="relative max-w-md mx-auto">
              <div className="relative">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-600/10 to-transparent"></div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-100 rounded-full opacity-60"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-200 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;