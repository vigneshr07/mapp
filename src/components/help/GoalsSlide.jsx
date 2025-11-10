import React from 'react';
import { Calendar, Target, Rocket } from 'lucide-react';

const GoalsSlide = ({ currentSlide }) => {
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
        <h1 className="text-6xl font-bold text-gray-900 mb-12">Goals</h1>

        {/* Timeline */}
        <div className="space-y-6">
          {/* Short Term */}
          <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target className="w-9 h-9 text-green-600" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-4xl font-semibold text-gray-900">Short Term</h3>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-base font-medium">Next 2 Months</span>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">POR & DCS Goals management</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Taxonomy management module</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Cost & inventory data integration</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">ETL Prod & EDM database integration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Q1 2026 */}
          <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-9 h-9 text-blue-600" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-4xl font-semibold text-gray-900">Long Term</h3>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-base font-medium">Q1 2026</span>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Operational data & reporting</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">PowerBot NLP assistant</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Inventory integration</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Sales forecast data</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Q2 2026 */}
          <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Rocket className="w-9 h-9 text-purple-600" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-4xl font-semibold text-gray-900">Future Vision</h3>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-base font-medium">Q2 2026</span>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Advanced pricing rules engine</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-lg text-gray-600">Additional features based on feedback</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalsSlide;

