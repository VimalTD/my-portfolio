import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { skills } from '../data/mockData';
import { 
  Smartphone, 
  Globe, 
  Server, 
  Users, 
  Briefcase, 
  Zap 
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Mobile Development",
      icon: <Smartphone className="w-5 h-5" />,
      skills: skills["Mobile Development"],
      color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
      title: "Frontend & UI", 
      icon: <Globe className="w-5 h-5" />,
      skills: skills["Frontend & UI"],
      color: "bg-green-100 text-green-700 border-green-200"
    },
    {
      title: "Backend & Cloud",
      icon: <Server className="w-5 h-5" />,
      skills: skills["Backend & Cloud"],
      color: "bg-purple-100 text-purple-700 border-purple-200"
    },
    {
      title: "Leadership & Management",
      icon: <Users className="w-5 h-5" />,
      skills: skills["Leadership & Management"],
      color: "bg-orange-100 text-orange-700 border-orange-200"
    },
    {
      title: "Project Management",
      icon: <Briefcase className="w-5 h-5" />,
      skills: skills["Project Management"],
      color: "bg-indigo-100 text-indigo-700 border-indigo-200"
    },
    {
      title: "Emerging Technologies",
      icon: <Zap className="w-5 h-5" />,
      skills: skills["Emerging Technologies"],
      color: "bg-red-100 text-red-700 border-red-200"
    }
  ];

  return (
    <section id="skills" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive technical skills spanning mobile development, web technologies, 
            team leadership, and emerging AI solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    {category.icon}
                  </div>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="outline"
                      className={`${category.color} text-xs font-medium px-3 py-1`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">8+</div>
              <div className="text-gray-600">Team Members Led</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">20+</div>
              <div className="text-gray-600">Technologies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Projects Delivered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;