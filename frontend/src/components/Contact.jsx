import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Linkedin, 
  Copy, 
  CheckCircle 
} from 'lucide-react';
import { personalInfo } from '../data/mockData';

const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleLinkedInClick = () => {
    window.open(personalInfo.linkedin, '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${personalInfo.email}`;
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${personalInfo.phone}`;
  };

  const contactMethods = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: personalInfo.email,
      action: handleEmailClick,
      copyValue: personalInfo.email,
      color: 'text-blue-600'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Phone',
      value: personalInfo.phone,
      action: handlePhoneClick,
      copyValue: personalInfo.phone,
      color: 'text-green-600'
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: personalInfo.location,
      action: null,
      copyValue: personalInfo.location,
      color: 'text-purple-600'
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/vimal-devaraj',
      action: handleLinkedInClick,
      copyValue: personalInfo.linkedin,
      color: 'text-blue-700'
    }
  ];

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to discuss opportunities, collaborate on projects, or explore how 
            my experience can benefit your team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {contactMethods.map((method, index) => (
            <Card key={index} className="border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 bg-gray-100 rounded-lg ${method.color}`}>
                      {method.icon}
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">{method.label}</div>
                      <div className="font-medium text-gray-900">{method.value}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {method.action && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={method.action}
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                      >
                        {method.label === 'LinkedIn' ? 'Visit' : 'Contact'}
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(method.copyValue, method.label)}
                      className="text-gray-600 hover:text-blue-600"
                    >
                      {copiedField === method.label ? (
                        <CheckCircle size={16} className="text-green-600" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Let's Build Something Amazing Together
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Whether you're looking for a experienced team lead, a full-stack developer, 
              or someone to mentor your development team, I'd love to hear about your project.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                onClick={handleEmailClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
              >
                <Mail size={16} className="mr-2" />
                Send Email
              </Button>
              <Button 
                variant="outline" 
                onClick={handleLinkedInClick}
                className="border-blue-200 text-blue-600 hover:bg-blue-50 px-6 py-2"
              >
                <Linkedin size={16} className="mr-2" />
                Connect on LinkedIn
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Availability Status */}
        <div className="mt-8 text-center">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-4 py-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Currently Available for New Opportunities
          </Badge>
        </div>
      </div>
    </section>
  );
};

export default Contact;