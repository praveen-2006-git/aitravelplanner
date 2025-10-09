// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/HotelCard.tsx

import React, { useState } from 'react';
import { Building2, Star, MapPin, Wifi } from 'lucide-react';
import { Hotel } from '../types';
import { AppContent } from '../data/appContent'; // NEW IMPORT

interface HotelCardProps {
  hotels: Hotel[];
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotels }) => {
  // NEW: Fallback Image
  const fallbackImage = 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg';

  const HotelItem: React.FC<{ hotel: Hotel }> = ({ hotel }) => {
    const [imgSrc, setImgSrc] = useState(hotel.image);

    return (
      <div key={hotel.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
        <div className="flex flex-col md:flex-row">
          <img 
            src={imgSrc} 
            alt={hotel.name}
            className="w-full md:w-48 h-48 object-cover"
            onError={() => setImgSrc(fallbackImage)} // NEW: Image error handling
          />
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="text-lg font-semibold text-gray-900">{hotel.name}</h4>
                <div className="flex items-center mb-1">
                  <div className="flex items-center mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < Math.floor(hotel.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`} 
                      />
                    ))}
                    <span className="ml-1 text-sm text-gray-600">({hotel.reviews})</span>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {hotel.distance}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">
                  ${hotel.price}
                </div>
                <div className="text-sm text-gray-500">per night</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {hotel.amenities.map((amenity, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded"
                >
                  {amenity === 'WiFi' && <Wifi className="w-3 h-3 mr-1" />}
                  {amenity}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-green-600 font-medium">
                Free cancellation
              </div>
              <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <Building2 className="w-5 h-5 mr-2 text-purple-500" />
        Recommended Hotels
      </h3>
      
      <div className="space-y-6">
        {hotels.map((hotel) => (
          <HotelItem key={hotel.id} hotel={hotel} />
        ))}
      </div>

      <div className="mt-4 p-3 bg-purple-50 rounded-lg">
        <p className="text-sm text-purple-800">
          <strong>Hotel Tip:</strong> {AppContent.cardTips.hotels.tip.split(':').slice(1).join(':').trim()}
        </p>
      </div>
    </div>
  );
};