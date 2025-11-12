import React from 'react';
import { FileSpreadsheet, RefreshCw, Network, DollarSign } from 'lucide-react';

const ManualTasksSlide = () => {
  const challenges = [
    {
      icon: FileSpreadsheet,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      title: 'Excel-Based Management',
      description: 'Department, Class and Subclass structure and relationship is managed in Excel files.'
    },
    {
      icon: RefreshCw,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      title: 'Ad Hoc Changes',
      description: 'Changes are done ad hoc based on the need.'
    },
    {
      icon: Network,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      title: 'System-Wide Impact',
      description: 'Changes to Master taxonomy will impact all the systems like EDS, Hybris, Oracle.'
    },
    {
      icon: DollarSign,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      title: 'Critical Pricing Data',
      description: 'All the DCS Margin Goals, POR%, Ship price is defined at this level.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Challenge 1: Managing Master Taxonomy
          </h1>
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

export default ManualTasksSlide;

