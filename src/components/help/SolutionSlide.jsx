import React from 'react';
import { Zap } from 'lucide-react';

const SolutionSlide = ({ currentSlide }) => {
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
        <h1 className="text-6xl font-bold text-gray-900 mb-16">Solution</h1>

        {/* Solution content - centered */}
        <div className="flex flex-col items-center justify-center mt-20">
          {/* Visual representation */}
          <div className="relative mb-16">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 scale-150"></div>
            
            {/* Icon container */}
            <div className="relative w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Zap className="w-16 h-16 text-white" strokeWidth={2} fill="white" />
            </div>
          </div>

          {/* Product name */}
          <h2 className="text-7xl font-bold text-gray-900 mb-8 tracking-tight">
            PowerOPS
          </h2>

          {/* Tagline */}
          <p className="text-3xl text-gray-600 max-w-3xl text-center font-medium">
            Simple. Intuitive. Enterprise.
          </p>

          {/* Subtext */}
          <p className="text-xl text-gray-500 mt-6 max-w-2xl text-center">
            A unified platform to transform merchandising and pricing operations
          </p>
        </div>
      </div>
    </div>
  );
};

export default SolutionSlide;

