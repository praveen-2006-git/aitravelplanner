import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Star, Clock, Sun, CloudRain, Wind, Users, Plane, Hotel, Navigation, Phone } from 'lucide-react';
import { TravelPlan, UserPreferences } from '../types/travel';

interface TravelItineraryProps {
  travelPlan: TravelPlan;
  preferences: UserPreferences;
  onStartOver: () => void;
}

export default function TravelItinerary({ travelPlan, preferences, onStartOver }: TravelItineraryProps) {
  const [selectedDay, setSelectedDay] = useState(0);
  const [activeTab, setActiveTab] = useState('itinerary');

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return Sun;
      case 'rainy': return CloudRain;
      case 'cloudy': return Wind;
      default: return Sun;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-4">
                Your Trip to {travelPlan.destination}
              </h1>
              <p className="text-xl opacity-90 mb-6">
                {travelPlan.dateRange} • {preferences.travelers} travelers
              </p>
              <div className="flex items-center space-x-6 text-lg">
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  <span>Budget: {formatCurrency(travelPlan.totalBudget)}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span>{travelPlan.itinerary.length} days</span>
                </div>
              </div>
            </div>
            <button
              onClick={onStartOver}
              className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition-colors backdrop-blur-sm"
            >
              Plan Another Trip
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['itinerary', 'flights', 'hotels', 'tips'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'itinerary' && (
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Day Selector */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h3 className="font-semibold text-gray-900 mb-4">Trip Timeline</h3>
                <div className="space-y-2">
                  {travelPlan.itinerary.map((day, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedDay(index)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedDay === index
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-medium">Day {index + 1}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(day.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {day.activities.length} activities
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Day Details */}
            <div className="lg:col-span-3">
              {travelPlan.itinerary[selectedDay] && (
                <div className="space-y-6">
                  {/* Weather & Date Header */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Day {selectedDay + 1}
                        </h2>
                        <p className="text-gray-600">
                          {new Date(travelPlan.itinerary[selectedDay].date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          {React.createElement(getWeatherIcon(travelPlan.itinerary[selectedDay].weather.condition), {
                            className: "h-8 w-8 text-yellow-500"
                          })}
                          <div>
                            <div className="text-2xl font-bold text-gray-900">
                              {travelPlan.itinerary[selectedDay].weather.temperature.high}°
                            </div>
                            <div className="text-sm text-gray-500">
                              Low {travelPlan.itinerary[selectedDay].weather.temperature.low}°
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600">
                          {travelPlan.itinerary[selectedDay].weather.condition}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Activities */}
                  <div className="space-y-4">
                    {travelPlan.itinerary[selectedDay].activities.map((activity, actIndex) => (
                      <div key={activity.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="md:flex">
                          <div className="md:w-1/3">
                            <img
                              src={activity.image}
                              alt={activity.name}
                              className="w-full h-48 object-cover"
                            />
                          </div>
                          <div className="md:w-2/3 p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                  {activity.name}
                                </h3>
                                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                                  <div className="flex items-center">
                                    <Clock className="h-4 w-4 mr-1" />
                                    {activity.duration}
                                  </div>
                                  <div className="flex items-center">
                                    <Star className="h-4 w-4 mr-1 text-yellow-500" />
                                    {activity.rating}
                                  </div>
                                  <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                    {activity.category}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-gray-900">
                                  {formatCurrency(activity.price)}
                                </div>
                                <div className="text-sm text-gray-500">per person</div>
                              </div>
                            </div>
                            <p className="text-gray-600 mb-4">{activity.description}</p>
                            <div className="flex space-x-3">
                              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                                Book Now
                              </button>
                              <button className="border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg transition-colors">
                                <Navigation className="h-4 w-4 inline mr-2" />
                                Directions
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Daily Summary */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Daily Summary</h3>
                    <div className="flex justify-between items-center">
                      <div className="text-gray-600">
                        Total activities: {travelPlan.itinerary[selectedDay].activities.length}
                      </div>
                      <div className="text-xl font-semibold text-gray-900">
                        Daily cost: {formatCurrency(travelPlan.itinerary[selectedDay].totalCost)}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'flights' && (
          <div className="space-y-6">
            {travelPlan.flights.map((flight) => (
              <div key={flight.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <Plane className="h-8 w-8 text-blue-600" />
                    <div>
                      <div className="font-semibold text-lg">{flight.airline}</div>
                      <div className="text-gray-600">
                        {flight.departure} → {flight.arrival}
                      </div>
                      <div className="text-sm text-gray-500">
                        {flight.duration} • {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stops`}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">
                      {formatCurrency(flight.price)}
                    </div>
                    <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
                      Select Flight
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'hotels' && (
          <div className="grid md:grid-cols-2 gap-6">
            {travelPlan.hotels.map((hotel) => (
              <div key={hotel.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{hotel.name}</h3>
                      <div className="flex items-center mt-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < hotel.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-gray-600">({hotel.rating}/5)</span>
                      </div>
                      <div className="text-gray-600 mt-1">
                        <MapPin className="h-4 w-4 inline mr-1" />
                        {hotel.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(hotel.pricePerNight)}
                      </div>
                      <div className="text-sm text-gray-500">per night</div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {hotel.amenities.slice(0, 3).map((amenity) => (
                        <span
                          key={amenity}
                          className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded"
                        >
                          {amenity}
                        </span>
                      ))}
                      {hotel.amenities.length > 3 && (
                        <span className="text-gray-500 text-xs">
                          +{hotel.amenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors">
                      Book Now
                    </button>
                    <button className="border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg transition-colors">
                      <Phone className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Travel Tips for {travelPlan.destination}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {travelPlan.tips.map((tip, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <p className="text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}