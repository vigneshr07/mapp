import React from 'react';
import { AlertCircle, Zap, CheckCircle } from 'lucide-react';

const ExecutiveSummarySlide = ({ currentSlide }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-5xl w-full">
        {/* Slide indicator */}
        <div className="flex gap-2 mb-16">
          {[0, 1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className={`w-8 h-1 rounded-full transition-colors ${
                index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            ></div>
          ))}
        </div>

        <div className="space-y-12">
          {/* THE CHALLENGE */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-9 h-9 text-red-600" strokeWidth={1.5} />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">THE CHALLENGE</h2>
            </div>
            <p className="text-2xl text-gray-700 leading-relaxed">
              Critical merchandising operations trapped in manual Excel processes,
              causing 2-3 week delays, data fragmentation, and zero visibility.
            </p>
          </div>

          {/* THE SOLUTION */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                <Zap className="w-9 h-9 text-blue-600" strokeWidth={1.5} />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">THE SOLUTION</h2>
            </div>
            <p className="text-2xl text-gray-700 leading-relaxed">
              <span className="font-semibold text-blue-600">PowerOPS</span>: A unified platform that automates workflows, centralizes data,
              and empowers teams with self-service capabilities.
            </p>
          </div>

          {/* THE ASK */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-green-600" strokeWidth={1.5} />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">THE ASK</h2>
            </div>
            <p className="text-2xl text-gray-700 leading-relaxed">
              Approve <span className="font-semibold">Complete ODE UX Revamp and Next 6 Weeks</span> initiative to deliver foundational capabilities.
              <br />
              Feedback and Approval on the other key modules.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveSummarySlide;

