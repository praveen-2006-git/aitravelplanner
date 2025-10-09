// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/FlightCard.tsx

import React from 'react';
import { Plane, Clock, DollarSign } from 'lucide-react';
import { Flight } from '../types';
import { AppContent } from '../data/appContent'; // NEW IMPORT

interface FlightCardProps {
  flights: Flight[];
}

export const FlightCard: React.FC<FlightCardProps> = ({ flights }) => {
  const sortedFlights = [...flights].sort((a, b) => a.price - b.price);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <Plane className="w-5 h-5 mr-2 text-blue-500" />
        Available Flights
      </h3>
      
      <div className="space-y-4">
        {sortedFlights.map((flight, index) => (
          <div 
            key={flight.id} 
            className={`border rounded-lg p-4 transition-all hover:shadow-md ${
              index === 0 ? 'border-green-200 bg-green-50' : 'border-gray-200'
            }`}
          >
            {index === 0 && (
              <div className="flex items-center mb-2">
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                  Best Value
                </span>
              </div>
            )}
            
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-4">
                <div className="text-lg font-bold text-gray-900">{flight.airline}</div>
                <div className="text-sm text-gray-500">
                  {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  ${flight.price}
                </div>
                <div className="text-sm text-gray-500">per person</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-3">
              <div className="text-center">
                <div className="text-sm text-gray-500">Departure</div>
                <div className="font-medium">{flight.departure}</div>
                <div className="text-sm text-gray-600">{flight.departureTime}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Clock className="w-4 h-4 mr-1 text-gray-400" />
                  <span className="text-sm text-gray-600">{flight.duration}</span>
                </div>
                <div className="h-px bg-gray-300 relative">
                  <Plane className="w-4 h-4 text-blue-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500">Arrival</div>
                <div className="font-medium">{flight.arrival}</div>
                <div className="text-sm text-gray-600">{flight.arrivalTime}</div>
              </div>
            </div>

            <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
              Select Flight
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Booking Tip:</strong> {AppContent.cardTips.flights.tip.split(':').slice(1).join(':').trim()}
        </p>
      </div>
    </div>
  );
};