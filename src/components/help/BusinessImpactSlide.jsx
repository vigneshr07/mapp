import React from 'react';
import { DollarSign, Clock, AlertTriangle, TrendingDown } from 'lucide-react';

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
        <h1 className="text-6xl font-bold text-gray-900 mb-24">Business Impact</h1>

        {/* Impact grid */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-20">
          {/* Impact 1 */}
          <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-7 h-7 text-red-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">High Operational Costs</h3>
            <p className="text-gray-600 leading-relaxed">
              Manual processes drain resources and budget that could be invested in strategic initiatives
            </p>
          </div>

          {/* Impact 2 */}
          <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Clock className="w-7 h-7 text-amber-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Slow Response Time</h3>
            <p className="text-gray-600 leading-relaxed">
              3-6 month pricing cycles delay market response and competitive positioning
            </p>
          </div>

          {/* Impact 3 */}
          <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-orange-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Risk of Errors</h3>
            <p className="text-gray-600 leading-relaxed">
              Fragmented data and manual entry increase pricing errors and compliance issues
            </p>
          </div>

          {/* Impact 4 */}
          <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-7 h-7 text-rose-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Lost Productivity</h3>
            <p className="text-gray-600 leading-relaxed">
              Teams spend time on manual tasks instead of analysis and strategic decision-making
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessImpactSlide;

