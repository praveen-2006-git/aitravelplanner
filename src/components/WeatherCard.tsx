// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/WeatherCard.tsx

import React from 'react';
import { CloudRain, Sun, Wind, Droplets } from 'lucide-react';
import { WeatherData } from '../types';
import { AppContent } from '../data/appContent'; // NEW IMPORT

interface WeatherCardProps {
  weather: WeatherData;
  destination: string;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, destination }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <Sun className="w-5 h-5 mr-2 text-yellow-500" />
        Weather in {destination}
      </h3>
      
      {/* Current Weather */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold text-gray-900">
              {weather.current.temperature}°C
            </div>
            <div className="text-gray-600">{weather.current.description}</div>
          </div>
          <div className="text-4xl">{weather.current.icon}</div>
        </div>
        <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Droplets className="w-4 h-4 mr-1" />
            {weather.current.humidity}% Humidity
          </div>
          <div className="flex items-center">
            <Wind className="w-4 h-4 mr-1" />
            {weather.current.windSpeed} km/h
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="space-y-2">
        <h4 className="font-medium text-gray-700 mb-3">5-Day Forecast</h4>
        {weather.forecast.map((day, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
            <div className="flex items-center">
              <span className="text-lg mr-3">{day.icon}</span>
              <div>
                <div className="font-medium text-gray-900">
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </div>
                <div className="text-sm text-gray-600">{day.description}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-gray-900">
                {day.high}°/{day.low}°
              </div>
              {day.precipitation > 0 && (
                <div className="text-sm text-blue-600 flex items-center">
                  <CloudRain className="w-3 h-3 mr-1" />
                  {day.precipitation}%
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Weather Tips */}
      <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Travel Tip:</strong> {AppContent.cardTips.weather.tip.split(':').slice(1).join(':').trim()}
        </p>
      </div>
    </div>
  );
};