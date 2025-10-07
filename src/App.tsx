import React, { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { PreferencesForm } from './components/PreferencesForm';
import { TravelDashboard } from './components/TravelDashboard';
import { RealTimeTravelAPI } from './services/realTimeApi';
import { UserPreferences, TravelPlan } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'welcome' | 'form' | 'dashboard'>('welcome');
  const [loading, setLoading] = useState(false);
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);

  const handleGetStarted = () => {
    setCurrentView('form');
  };

  const handlePreferencesSubmit = async (preferences: UserPreferences) => {
    setLoading(true);
    
    try {
      // Create travel plan with real-time API data
      const plan = await RealTimeTravelAPI.createTravelPlan(preferences);
      setTravelPlan(plan);
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Error creating travel plan:', error);
      alert('Unable to create travel plan. Please check your API keys and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToForm = () => {
    setCurrentView('form');
    setTravelPlan(null);
  };

  if (currentView === 'dashboard' && travelPlan) {
    return <TravelDashboard travelPlan={travelPlan} onBack={handleBackToForm} />;
  }

  if (currentView === 'form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12">
        <PreferencesForm onSubmit={handlePreferencesSubmit} loading={loading} />
      </div>
    );
  }

  // Welcome Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center px-4">
        {/* Hero Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
            <Compass className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Hero Content */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          AI-Powered
          <span className="block text-transparent bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text">
            Travel Planner
          </span>
        </h1>
        
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Effortlessly craft personalized travel itineraries with real-time data, 
          smart recommendations, and optimized routes. Your perfect trip is just a few clicks away.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2">Smart Recommendations</h3>
            <p className="text-blue-100 text-sm">AI-powered suggestions based on your preferences and real-time data</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2">Real-Time Updates</h3>
            <p className="text-blue-100 text-sm">Live weather, flights, hotels, and local events for your destination</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15.586 13H14a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Optimized Routes</h3>
            <p className="text-blue-100 text-sm">Efficient itineraries that maximize your time and minimize travel stress</p>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleGetStarted}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
        >
          Start Planning Your Trip
        </button>

        <p className="text-blue-200 text-sm mt-6">
          No signup required • Instant results • Free to use
        </p>
      </div>
    </div>
  );
}

export default App;