import React from 'react';
import { Grid, Eye, Zap, UserCheck } from 'lucide-react';

const BusinessImpactSlide = ({ currentSlide }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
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

        {/* Title */}
        <h1 className="text-6xl font-bold text-gray-900 mb-12">Business Impact</h1>

        {/* Impact grid */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-12">
          {/* Impact 1 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center">
              <Grid className="w-9 h-9 text-amber-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Unified Platform</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              One stop solution for all merchandising and operations, eliminating data silos and streamlining workflows
            </p>
          </div>

          {/* Impact 2 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
              <Eye className="w-9 h-9 text-green-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Complete Visibility</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Full transparency across operations with real-time tracking and comprehensive audit trails for all activities
            </p>
          </div>

          {/* Impact 3 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
              <Zap className="w-9 h-9 text-orange-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Faster Decision-Making</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Instant access to data-driven insights enables quick strategic decisions and rapid market response
            </p>
          </div>

          {/* Impact 4 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-rose-100 rounded-xl flex items-center justify-center">
              <UserCheck className="w-9 h-9 text-rose-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Less Dependency</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Self-service capabilities and intuitive interfaces reduce reliance on technical teams for operational tasks
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessImpactSlide;

