import React from 'react';
import { Plane, User, Settings } from 'lucide-react';

interface HeaderProps {
  currentStep: 'preferences' | 'planning' | 'itinerary';
}

export default function Header({ currentStep }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Plane className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">TravelAI</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              currentStep === 'preferences' ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                currentStep === 'preferences' ? 'bg-blue-600' : 'bg-gray-300'
              }`} />
              <span className="font-medium">Preferences</span>
            </div>
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              currentStep === 'planning' ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                currentStep === 'planning' ? 'bg-blue-600' : 'bg-gray-300'
              }`} />
              <span className="font-medium">Planning</span>
            </div>
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              currentStep === 'itinerary' ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                currentStep === 'itinerary' ? 'bg-blue-600' : 'bg-gray-300'
              }`} />
              <span className="font-medium">Itinerary</span>
            </div>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}