// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/components/EventsCard.tsx

import React, { useState } from 'react';
import { Calendar, MapPin, Music, Tag } from 'lucide-react';
import { Event } from '../types';
import { AppContent } from '../data/appContent'; // NEW IMPORT

interface EventsCardProps {
  events: Event[];
}

export const EventsCard: React.FC<EventsCardProps> = ({ events }) => {
  // NEW: Fallback Image
  const fallbackImage = 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg';

  const EventItem: React.FC<{ event: Event }> = ({ event }) => {
    const [imgSrc, setImgSrc] = useState(event.image);

    return (
      <div key={event.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
        <div className="flex">
          <img 
            src={imgSrc} 
            alt={event.name}
            className="w-24 h-24 object-cover"
            onError={() => setImgSrc(fallbackImage)} // NEW: Image error handling
          />
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-semibold text-gray-900">{event.name}</h4>
                <div className="flex items-center text-sm text-gray-600 mt-1">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(event.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
                <div className="flex items-center text-sm text-gray-600 mt-1">
                  <MapPin className="w-4 h-4 mr-1" />
                  {event.venue}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-indigo-600">
                  ${event.price}
                </div>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{event.description}</p>
            
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                <Tag className="w-3 h-3 mr-1" />
                {event.category}
              </span>
              <button className="bg-indigo-500 text-white px-3 py-1 rounded text-sm hover:bg-indigo-600 transition-colors">
                Get Tickets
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
        <Calendar className="w-5 h-5 mr-2 text-indigo-500" />
        Local Events
      </h3>
      
      {events.length === 0 ? (
        <div className="text-center py-8">
          <Music className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No events found for your travel dates</p>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <EventItem key={event.id} event={event} />
          ))}
        </div>
      )}

      <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
        <p className="text-sm text-indigo-800">
          <strong>Event Tip:</strong> {AppContent.cardTips.events.tip.split(':').slice(1).join(':').trim()}
        </p>
      </div>
    </div>
  );
};