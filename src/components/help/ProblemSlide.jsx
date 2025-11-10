import React from 'react';
import { FileSpreadsheet, Database, EyeOff, Wrench } from 'lucide-react';

const ProblemSlide = ({ currentSlide }) => {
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
        <h1 className="text-6xl font-bold text-gray-900 mb-12">Problem</h1>

        {/* Problem grid */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-12">
          {/* Problem 1 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
              <FileSpreadsheet className="w-9 h-9 text-orange-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Manual Repetitive Tasks</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Pricing forecasts rely on Excel spreadsheets and manual ticket creation every 3-6 months
            </p>
          </div>

          {/* Problem 2 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
              <Database className="w-9 h-9 text-purple-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Fragmented Systems</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Data scattered across Excel, Tableau, and duplicate documents with no single source of truth
            </p>
          </div>

          {/* Problem 3 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
              <EyeOff className="w-9 h-9 text-blue-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Limited Visibility</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              No audit trail or transparency into actions across teams and members
            </p>
          </div>

          {/* Problem 4 */}
          <div className="space-y-6 p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
              <Wrench className="w-9 h-9 text-green-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-4xl font-semibold text-gray-900">Tech Dependency</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Simple operational tasks require technical support instead of intuitive self-service
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSlide;

