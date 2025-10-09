// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/TravelDashboard.tsx

import React, { useState } from 'react';
import { TravelPlan, Activity } from '../types';
import { WeatherCard } from './WeatherCard';
import { FlightCard } from './FlightCard';
import { HotelCard } from './HotelCard';
import { ActivitiesCard } from './ActivitiesCard';
import { EventsCard } from './EventsCard';
import { RecommendationsCard } from './RecommendationsCard';
import { MapPin, Clock, Star, DollarSign, Calendar, Sun, CloudRain } from 'lucide-react';

interface TravelDashboardProps {
  travelPlan: TravelPlan;
  onBack: () => void;
}

// Helper to render an activity/event item (re-used from previous change)
const ActivityItem: React.FC<{ item: Activity, index: number }> = ({ item, index }) => {
  // Use a fallback image if the source is missing or broken
  const [imgSrc, setImgSrc] = useState(item.image);
  const fallbackImage = 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800'; // Generic travel image

  return (
    <div className="flex bg-white rounded-lg shadow-sm border border-gray-100 p-4 relative">
      <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
        {index + 1}
      </div>
      <img 
        src={imgSrc} 
        alt={item.name}
        className="w-20 h-20 object-cover rounded-lg mr-4 flex-shrink-0"
        onError={() => setImgSrc(fallbackImage)}
      />
      <div className="flex-grow">
        <h4 className="font-semibold text-gray-900 mt-0.5">{item.name}</h4>
        <div className="flex items-center space-x-3 text-xs text-gray-500 mt-1">
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            <span>{item.duration || '2 hours'}</span>
          </div>
          <div className="flex items-center">
            <Star className="w-3 h-3 mr-1 text-yellow-500" />
            <span>{item.rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center text-blue-600 font-medium">
            <DollarSign className="w-3 h-3 mr-1" />
            <span>${item.price}</span>
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-2 line-clamp-2">{item.description}</p>
      </div>
    </div>
  );
}

// Helper for weather icons (re-used from previous change)
const getWeatherIcon = (condition: string) => {
    if (condition.toLowerCase().includes('rain')) return CloudRain;
    if (condition.toLowerCase().includes('cloud')) return CloudRain;
    return Sun;
};

export const TravelDashboard: React.FC<TravelDashboardProps> = ({ travelPlan, onBack }) => {
  const { preferences, weather, flights, hotels, activities, events, recommendations, itinerary, countryDetails } = travelPlan;
  const [selectedDay, setSelectedDay] = useState(0);

  const totalDays = itinerary.length;
  const selectedItineraryDay = itinerary[selectedDay];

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
            {countryDetails.flagEmoji} Your Trip to {countryDetails.name}
          </h1>
          <p className="text-blue-100">
            {new Date(preferences.startDate).toLocaleDateString()} - {new Date(preferences.endDate).toLocaleDateString()} • {preferences.groupSize} {preferences.groupSize === 1 ? 'traveler' : 'travelers'}
          </p>
          {/* NEW: Dynamic Country Data */}
          <div className="flex space-x-4 text-sm mt-2 text-blue-200">
            <span>
              Capital: <span className="font-medium">{countryDetails.capital}</span>
            </span>
            <span>
              Currency: <span className="font-medium">{countryDetails.currencyName} ({countryDetails.currencyCode})</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Itinerary & Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. Daily Itinerary */}
            {itinerary.length > 0 && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Calendar className="w-5 h-5 mr-2 text-indigo-500" />
                        Generated Itinerary
                    </h3>

                    <div className="flex space-x-3 overflow-x-auto pb-4 mb-4 border-b">
                        {itinerary.map((day, index) => (
                            <button
                                key={index}
                                onClick={() => setSelectedDay(index)}
                                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    index === selectedDay
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                Day {index + 1}
                            </button>
                        ))}
                    </div>

                    {selectedItineraryDay && (
                        <div className="space-y-4">
                            {/* Day Header */}
                            <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        {new Date(selectedItineraryDay.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Total Activity Cost: 
                                        <span className="font-bold text-indigo-600 ml-1">
                                            ${(selectedItineraryDay.totalCost).toFixed(0)} 
                                        </span>
                                        <span className="text-xs text-gray-500">(for {preferences.groupSize} people)</span>
                                    </p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center text-lg font-bold text-gray-900">
                                        {React.createElement(getWeatherIcon(selectedItineraryDay.weather.description), {
                                            className: "w-5 h-5 mr-1 text-yellow-500"
                                        })}
                                        {selectedItineraryDay.weather.high}°C
                                    </div>
                                    <div className="text-sm text-gray-500">{selectedItineraryDay.weather.description}</div>
                                </div>
                            </div>
                            
                            {/* Activities for the day */}
                            <div className="space-y-3">
                                {selectedItineraryDay.activities.map((item, index) => (
                                    <ActivityItem key={item.id} item={item} index={index} />
                                ))}
                                {selectedItineraryDay.activities.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">No activities scheduled for this day.</div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
            
            {/* Raw Data Cards (Original Content) */}
            <FlightCard flights={flights} />
            <HotelCard hotels={hotels} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ActivitiesCard activities={activities} />
                <EventsCard events={events} />
            </div>

          </div>

          {/* Right Column - Recommendations and Weather */}
          <div className="space-y-8">
            <RecommendationsCard recommendations={recommendations} />
            <WeatherCard weather={weather} destination={preferences.destination} />
            
            {/* Trip Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Trip Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">
                    {totalDays} {totalDays > 1 ? 'days' : 'day'}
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