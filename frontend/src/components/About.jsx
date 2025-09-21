import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Users, Award, Code, Briefcase } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "10+ Years Experience",
      description: "Progressive experience in software development and team leadership"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Team Leadership",
      description: "Successfully managing and mentoring cross-functional teams of 6-8 members"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full-Stack Expertise",
      description: "Android, web frontend, backend, and cross-platform development"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "AI Certified",
      description: "Recently completed AI Generalist certification to stay current with emerging tech"
    }
  ];

  const achievements = [
    "Led development of ForkEdge platform enabling 5-minute website creation for restaurants",
    "Sole developer for Genome-One & Geniee applications from concept to deployment", 
    "Successfully managed cross-functional teams across multiple concurrent projects",
    "Mentored junior developers across Android, frontend, and backend technologies",
    "Delivered scalable solutions by collaborating directly with stakeholders"
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Passionate about building scalable digital solutions and leading high-performing teams 
            to deliver exceptional results.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {highlights.map((item, index) => (
            <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Key Achievements */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Key Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1 text-blue-600 border-blue-200">
                  {index + 1}
                </Badge>
                <p className="text-gray-700 flex-1">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;