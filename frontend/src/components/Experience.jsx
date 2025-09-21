import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Building, Calendar, MapPin } from 'lucide-react';
import { experience } from '../data/mockData';

const Experience = () => {
  return (
    <section id="experience" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A journey of progressive growth in software development and team leadership 
            across innovative technology companies.
          </p>
        </div>

        <div className="space-y-8">
          {experience.map((job, index) => (
            <Card key={job.id} className="border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-gray-900 mb-2">
                      {job.position}
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Building size={16} />
                        <span className="font-semibold">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{job.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className="w-fit text-blue-600 border-blue-200 bg-blue-50"
                  >
                    {index === 0 ? 'Current' : 'Previous'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {job.responsibilities.map((responsibility, respIndex) => (
                    <div key={respIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {responsibility}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Career Progression */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Career Progression
          </h3>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center">
              <div className="text-xl font-bold text-blue-600 mb-2">2013</div>
              <div className="text-gray-700">Started as Trainee</div>
            </div>
            <div className="hidden lg:block w-16 h-px bg-blue-300"></div>
            <div className="text-center">
              <div className="text-xl font-bold text-blue-600 mb-2">2014</div>
              <div className="text-gray-700">Junior Developer</div>
            </div>
            <div className="hidden lg:block w-16 h-px bg-blue-300"></div>
            <div className="text-center">
              <div className="text-xl font-bold text-blue-600 mb-2">2015</div>
              <div className="text-gray-700">Senior Engineer</div>
            </div>
            <div className="hidden lg:block w-16 h-px bg-blue-300"></div>
            <div className="text-center">
              <div className="text-xl font-bold text-blue-600 mb-2">Present</div>
              <div className="text-gray-700">Team Lead</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;