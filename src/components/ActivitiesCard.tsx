// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/ActivitiesCard.tsx

import React, { useState } from 'react';
import { MapPin, Clock, Star, DollarSign } from 'lucide-react';
import { Activity } from '../types';
import { AppContent } from '../data/appContent'; // NEW IMPORT

interface ActivitiesCardProps {
  activities: Activity[];
}

export const ActivitiesCard: React.FC<ActivitiesCardProps> = ({ activities }) => {
  // NEW: Fallback Image
  const fallbackImage = 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg';

  const ActivityItem: React.FC<{ activity: Activity }> = ({ activity }) => {
    const [imgSrc, setImgSrc] = useState(activity.image);

    return (
      <div key={activity.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all">
        <div className="flex flex-col sm:flex-row">
          <img 
            src={imgSrc} 
            alt={activity.name}
            className="w-full sm:w-32 h-32 object-cover"
            onError={() => setImgSrc(fallbackImage)} // NEW: Image error handling
          />
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-semibold text-gray-900">{activity.name}</h4>
                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded mt-1">
                  {activity.category}
                </span>
              </div>
              <div className="text-right">
                <div className="font-bold text-orange-600">
                  ${activity.price}
                </div>
                <div className="text-xs text-gray-500">per person</div>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-3">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1 text-gray-400" />
                  <span className="text-gray-600">{activity.duration}</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                  <span className="text-gray-600">{activity.rating.toFixed(1)}</span>
                </div>
              </div>
              <button className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 transition-colors">
                Book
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
        <MapPin className="w-5 h-5 mr-2 text-orange-500" />
        Things to Do
      </h3>
      
      <div className="grid gap-4">
        {activities.map((activity) => (
          <ActivityItem key={activity.id} activity={activity} />
        ))}
      </div>

      <div className="mt-4 p-3 bg-orange-50 rounded-lg">
        <p className="text-sm text-orange-800">
          <strong>Activity Tip:</strong> {AppContent.cardTips.activities.tip.split(':').slice(1).join(':').trim()}
        </p>
      </div>
    </div>
  );
};