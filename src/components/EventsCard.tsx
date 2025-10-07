import React from 'react';
import { Calendar, MapPin, Music, Tag } from 'lucide-react';
import { Event } from '../types';

interface EventsCardProps {
  events: Event[];
}

export const EventsCard: React.FC<EventsCardProps> = ({ events }) => {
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
            <div key={event.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex">
                <img 
                  src={event.image} 
                  alt={event.name}
                  className="w-24 h-24 object-cover"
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
                  
                  <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                  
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
          ))}
        </div>
      )}

      <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
        <p className="text-sm text-indigo-800">
          <strong>Event Tip:</strong> Check event websites for any COVID-19 restrictions or requirements.
        </p>
      </div>
    </div>
  );
};