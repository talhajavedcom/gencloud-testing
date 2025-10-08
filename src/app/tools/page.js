'use client';
import { Cpu, Database, Shield, Network, Code, BarChart } from 'lucide-react';
import AOSWrapper from '@/components/AOSWrapper';
import { awsTools } from '@/constants';

const iconMap = {
  Cpu,
  Database,
  Shield,
  Network,
  Code,
  BarChart,
};

const Tools = () => {
  return (
    <div className="min-h-screen">
      <AOSWrapper />
      <section className="relative pt-50 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-center" data-aos="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              AWS Tools & <span className="text-gn-primary dark:text-purple-400">Services</span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              Explore the comprehensive suite of AWS tools and services we leverage to build robust cloud solutions
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awsTools.map((category, index) => {
              const IconComponent = iconMap[category.icon];
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <IconComponent className="w-8 h-8 text-gn-primary dark:text-purple-400" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{category.category}</h2>
                  </div>
                  <div className="space-y-6">
                    {category.tools.map((tool, toolIndex) => (
                      <div key={toolIndex} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{tool.name}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-2">{tool.description}</p>
                        <p className="text-sm text-gn-primary dark:text-purple-400">
                          <span className="font-medium">Use Case:</span> {tool.useCase}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
