import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ManualTasksSlide from './help/ManualTasksSlide';
import DCSGoalsSlide from './help/DCSGoalsSlide';
import TechDependencySlide from './help/TechDependencySlide';
import NoVisibilitySlide from './help/NoVisibilitySlide';
import FragmentedSystemsSlide from './help/FragmentedSystemsSlide';
import SolutionSlide from './help/SolutionSlide';
import ScopeSlide from './help/ScopeSlide';
import BusinessImpactSlide from './help/BusinessImpactSlide';
import GoalsSlide from './help/GoalsSlide';
import ExecutiveSummarySlide from './help/ExecutiveSummarySlide';
import Sidebar from './Sidebar';

const Help = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 10;

  // Ensure sidebar is collapsed when Help page loads
  useEffect(() => {
    if (!isCollapsed) {
      toggleCollapse();
    }
  }, []); // Run only on mount

  const slides = [
    <ManualTasksSlide key="manual-tasks" currentSlide={currentSlide} />,
    <DCSGoalsSlide key="dcs-goals" currentSlide={currentSlide} />,
    <TechDependencySlide key="tech-dependency" currentSlide={currentSlide} />,
    <NoVisibilitySlide key="no-visibility" currentSlide={currentSlide} />,
    <FragmentedSystemsSlide key="fragmented-systems" currentSlide={currentSlide} />,
    <SolutionSlide key="solution" currentSlide={currentSlide} />,
    <ScopeSlide key="scope" currentSlide={currentSlide} />,
    <BusinessImpactSlide key="impact" currentSlide={currentSlide} />,
    <GoalsSlide key="goals" currentSlide={currentSlide} />,
    <ExecutiveSummarySlide key="executive-summary" currentSlide={currentSlide} />,
  ];

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        navigateToPage={navigateToPage}
        currentPage={currentPage}
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />
      
      {/* Main Content Area */}
      <div className="relative flex-1 h-screen overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Slides */}
        <div className="h-full">
          {slides[currentSlide]}
        </div>

      {/* Navigation Arrows */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-3 rounded-full bg-white shadow-lg transition-all ${
            currentSlide === 0
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-gray-50 hover:scale-110'
          }`}
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        {/* Slide Indicators */}
        <div className="flex gap-3 px-6 py-3 bg-white rounded-full shadow-lg">
          {[...Array(totalSlides)].map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all ${
                index === currentSlide
                  ? 'w-8 h-2 bg-blue-600 rounded-full'
                  : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className={`p-3 rounded-full bg-white shadow-lg transition-all ${
            currentSlide === totalSlides - 1
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-gray-50 hover:scale-110'
          }`}
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>

        {/* Keyboard hint */}
        <div className="fixed top-8 right-8 text-sm text-gray-500 bg-white px-4 py-2 rounded-lg shadow-sm">
          Use ← → arrow keys to navigate
        </div>
      </div>
    </div>
  );
};

export default Help;

