// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/PlanningLoader.tsx

import React, { useState, useEffect } from 'react';
import { Plane, Map, Calendar, Star, Clock } from 'lucide-react';

export default function PlanningLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { icon: Map, text: 'Analyzing destination data...' },
    { icon: Plane, text: 'Finding best flight options...' },
    { icon: Star, text: 'Curating personalized experiences...' },
    { icon: Calendar, text: 'Optimizing your itinerary...' },
    { icon: Clock, text: 'Finalizing travel plan...' }
  ];

  // Logic to simulate continuous visual progress while the actual API call is running
  useEffect(() => {
    let stepIndex = 0;
    
    // Simulate progress loop
    const stepInterval = setInterval(() => {
        stepIndex = (stepIndex + 1) % steps.length;
        setCurrentStep(stepIndex);
    }, 2000); // Change step every 2 seconds

    return () => clearInterval(stepInterval);
  }, []); // Only run once on mount

  // Simple progress bar simulation based on step index (visual only)
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-md mx-auto px-6 text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-blue-600 rounded-full animate-pulse"></div>
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                {React.createElement(steps[currentStep]?.icon || Plane, {
                  className: "h-8 w-8 text-blue-600"
                })}
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Creating Your Perfect Trip
            </h2>
            
            <p className="text-gray-600 mb-6">
              {steps[currentStep]?.text || 'Processing your preferences...'}
            </p>
          </div>

          {/* Progress Bar - Simulating loading */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Steps Indicator */}
          <div className="flex justify-center space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index <= currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              ></div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-500">
            {Math.round(progress * 0.9)}% Complete (Real-time data fetch in progress)
          </div>
        </div>
      </div>
    </div>
  );
}