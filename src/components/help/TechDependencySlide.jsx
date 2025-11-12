import React from 'react';
import { Wrench, FileText, Repeat, AlertCircle } from 'lucide-react';

const TechDependencySlide = () => {
  const challenges = [
    {
      icon: Wrench,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      title: 'Tech Intervention Required',
      description: 'Updating DCS Goals, POR%, Warranty Price require Tech intervention.'
    },
    {
      icon: FileText,
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      title: 'Semi-Automated Processes',
      description: 'POR% for Mirakl is semi-automated but still managed in sheets'
    },
    {
      icon: Repeat,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      title: 'Repetitive Ticketing',
      description: 'These are standard defined processes but still we create tickets and update it everytime.'
    }
  ];

  const steps = [
    'After business forecast and goal finalization',
    'Create a ticket in Data, assigned based on tech availability.',
    'Tech work is simple.',
    'Wait for tech release cycle to push changes; approval required if urgent update required.'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Challenge 3: Tech Dependency
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 ${challenge.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-9 h-9 ${challenge.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">{challenge.title}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">{challenge.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Example Box */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Example: Updating DCS Goals [Time: Approx 2-3weeks]</h2>
          </div>

          <div className="space-y-4 ml-14">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">{index + 1}</span>
                </div>
                <p className="text-lg text-gray-600 pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechDependencySlide;

