import React from 'react';
import { FileX, Eye, Clock, Wrench } from 'lucide-react';

const NoVisibilitySlide = () => {
  const challenges = [
    {
      icon: FileX,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      title: 'No Audit Logs',
      description: 'No audit logs exist to track who made changes, when, or why.'
    },
    {
      icon: Eye,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      title: 'Unable to Track Changes',
      description: 'Business cannot track the changes done unless they keep the excel sheets.'
    },
    {
      icon: Clock,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      title: 'No Historical Analysis',
      description: 'No way to track changes overtime for reporting or analysis.'
    },
    {
      icon: Wrench,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      title: 'Tech Required for Insights',
      description: 'Even if they need it will require tech intervention.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Challenge 4: Limited or No Visibility on the changes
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

export default NoVisibilitySlide;

