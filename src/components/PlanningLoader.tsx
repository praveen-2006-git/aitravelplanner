import React, { useEffect, useState } from 'react';
import { Plane, Map, Calendar, Star, Clock } from 'lucide-react';

interface PlanningLoaderProps {
  onComplete: () => void;
}

export default function PlanningLoader({ onComplete }: PlanningLoaderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    { icon: Map, text: 'Analyzing destination data...', duration: 1500 },
    { icon: Plane, text: 'Finding best flight options...', duration: 2000 },
    { icon: Star, text: 'Curating personalized experiences...', duration: 1800 },
    { icon: Calendar, text: 'Optimizing your itinerary...', duration: 1600 },
    { icon: Clock, text: 'Finalizing travel plan...', duration: 1000 }
  ];

  useEffect(() => {
    const totalDuration = steps.reduce((sum, step) => sum + step.duration, 0);
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += 50;
      const newProgress = (elapsed / totalDuration) * 100;
      setProgress(Math.min(newProgress, 100));

      // Update current step
      let cumulativeDuration = 0;
      for (let i = 0; i < steps.length; i++) {
        cumulativeDuration += steps[i].duration;
        if (elapsed <= cumulativeDuration) {
          setCurrentStep(i);
          break;
        }
      }

      if (elapsed >= totalDuration) {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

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

          {/* Progress Bar */}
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
            {Math.round(progress)}% Complete
          </div>
        </div>
      </div>
    </div>
  );
}