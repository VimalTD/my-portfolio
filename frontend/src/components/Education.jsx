import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { education } from '../data/mockData';

const Education = () => {
  const getEducationIcon = (type) => {
    switch (type) {
      case 'Certification':
        return <Award size={20} />;
      case 'Masters':
        return <GraduationCap size={20} />;
      case 'Bachelors':
        return <GraduationCap size={20} />;
      default:
        return <GraduationCap size={20} />;
    }
  };

  const getEducationColor = (type) => {
    switch (type) {
      case 'Certification':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Masters':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Bachelors':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <section id="education" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Education & Certifications
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Continuous learning and professional development through formal education 
            and industry certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item) => (
            <Card key={item.id} className="border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        {getEducationIcon(item.type)}
                      </div>
                      <Badge 
                        variant="outline" 
                        className={getEducationColor(item.type)}
                      >
                        {item.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg text-gray-900 leading-tight">
                      {item.degree}
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Calendar size={16} />
                    <span className="text-sm">{item.year}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">
                  {item.institution}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Learning Philosophy */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Commitment to Learning
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
              Recently completed AI Generalist certification to stay ahead of technological trends. 
              Combines strong technical foundation with leadership expertise gained through progressive experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200 px-4 py-2">
                Continuous Learning
              </Badge>
              <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200 px-4 py-2">
                AI & Emerging Tech
              </Badge>
              <Badge variant="outline" className="bg-purple-50 text-purple-600 border-purple-200 px-4 py-2">
                Leadership Development
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;