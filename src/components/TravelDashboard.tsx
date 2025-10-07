import React from 'react';
import { TravelPlan } from '../types';
import { WeatherCard } from './WeatherCard';
import { FlightCard } from './FlightCard';
import { HotelCard } from './HotelCard';
import { ActivitiesCard } from './ActivitiesCard';
import { EventsCard } from './EventsCard';
import { RecommendationsCard } from './RecommendationsCard';

interface TravelDashboardProps {
  travelPlan: TravelPlan;
  onBack: () => void;
}

export const TravelDashboard: React.FC<TravelDashboardProps> = ({ travelPlan, onBack }) => {
  const { preferences, weather, flights, hotels, activities, events, recommendations } = travelPlan;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <button
            onClick={onBack}
            className="text-blue-100 hover:text-white mb-4 text-sm"
          >
            ← Back to preferences
          </button>
          <h1 className="text-3xl font-bold mb-2">
            Your {preferences.destination} Travel Plan
          </h1>
          <p className="text-blue-100">
            {new Date(preferences.startDate).toLocaleDateString()} - {new Date(preferences.endDate).toLocaleDateString()} • {preferences.groupSize} {preferences.groupSize === 1 ? 'traveler' : 'travelers'} • ${preferences.budget}/day budget
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <WeatherCard weather={weather} destination={preferences.destination} />
            <FlightCard flights={flights} />
            <HotelCard hotels={hotels} />
            <ActivitiesCard activities={activities} />
            <EventsCard events={events} />
          </div>

          {/* Right Column - Recommendations */}
          <div className="space-y-8">
            <RecommendationsCard recommendations={recommendations} />
            
            {/* Trip Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Trip Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">
                    {Math.ceil((new Date(preferences.endDate).getTime() - new Date(preferences.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget per person:</span>
                  <span className="font-medium">${preferences.budget}/day</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Accommodation:</span>
                  <span className="font-medium">{preferences.accommodationType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Interests:</span>
                  <span className="font-medium">{preferences.interests.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};