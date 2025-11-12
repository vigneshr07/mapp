import React from 'react';
import { XCircle, Database, Network, Users } from 'lucide-react';

const FragmentedSystemsSlide = () => {
  const challenges = [
    {
      icon: XCircle,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      title: 'No Centralized System',
      description: 'No Centralized system in place to manage these Merch and Pricing Operations.'
    },
    {
      icon: Database,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      title: 'Scattered Data',
      description: 'Business critical data is scattered across Excel, Tableau, Other Systems. Excel + Tableau + Oracle + 2 other systems.'
    },
    {
      icon: Network,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      title: 'Multiple Systems Navigation',
      description: 'Team needs to navigate in all these systems to analyze and take decisions. Avg 4.5 hours/week wasted on system switching.'
    },
    {
      icon: Users,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      title: 'No Single Ownership',
      description: 'No single point of ownership, each team can have their own copy of data. 3 different versions of "truth" across teams.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Key Challenge: Data and Insights Fragmented in Multiple Systems
          </h1>
          <p className="text-2xl text-gray-600">
            5+ disconnected systems • 12+ hours/week context switching • 30% duplicate data
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 gap-8">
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
      </div>
    </div>
  );
};

export default FragmentedSystemsSlide;

