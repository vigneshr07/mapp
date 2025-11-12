import React from 'react';
import { Bot, LineChart, BarChart3, Link, Grid3x3 } from 'lucide-react';

const ScopeSlide = ({ currentSlide }) => {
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
        <h1 className="text-6xl font-bold text-gray-900 mb-12">Scope</h1>

        {/* Scope sections */}
        <div className="space-y-6">
          {/* Core Features */}
          <div className="grid grid-cols-2 gap-6">
            {/* PowerBot */}
            <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Bot className="w-9 h-9 text-blue-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-4xl font-semibold text-gray-900 mb-3">PowerBot</h3>
                  <p className="text-2xl text-gray-600">Intuitive NLP bot for natural language queries and commands</p>
                </div>
              </div>
            </div>

            {/* Pricing Analysis */}
            <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <LineChart className="w-9 h-9 text-purple-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-4xl font-semibold text-gray-900 mb-3">Pricing Engine</h3>
                  <p className="text-2xl text-gray-600">Advanced pricing analysis with built-in rules engine</p>
                </div>
              </div>
            </div>

            {/* Reporting */}
            <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-9 h-9 text-green-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-4xl font-semibold text-gray-900 mb-3">Operational Reporting</h3>
                  <p className="text-2xl text-gray-600">Real-time dashboards and comprehensive analytics</p>
                </div>
              </div>
            </div>

            {/* Integrations */}
            <div className="p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Link className="w-9 h-9 text-orange-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-4xl font-semibold text-gray-900 mb-3">Smart Integrations</h3>
                  <p className="text-2xl text-gray-600">Seamless connectivity with inventory and sales forecast systems</p>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Features */}
          <div className="p-10 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-sm border border-red-200">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Grid3x3 className="w-9 h-9 text-red-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-4xl font-semibold text-gray-900 mb-4">Unified Platform</h3>
                <p className="text-2xl text-gray-600 mb-5">
                  Single centralized application with SSO authentication
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-white text-red-700 rounded-full text-base font-medium">Backtraq</span>
                  <span className="px-4 py-2 bg-white text-red-700 rounded-full text-base font-medium">PPC Core</span>
                  <span className="px-4 py-2 bg-white text-red-700 rounded-full text-base font-medium">ODP</span>
                  <span className="px-4 py-2 bg-white text-red-700 rounded-full text-base font-medium">Module Switcher</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScopeSlide;

