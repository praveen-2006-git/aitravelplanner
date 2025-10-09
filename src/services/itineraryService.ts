// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/services/itineraryService.ts

import { Activity, Event, UserPreferences, WeatherData, ItineraryDay } from '../types';

export class ItineraryService {
  /**
   * Creates a structured daily itinerary from fetched activities and events.
   * This implementation provides a simple, interest-matched, and weather-aware plan.
   */
  static generateDailyItinerary(
    preferences: UserPreferences,
    weatherData: WeatherData,
    activities: Activity[],
    events: Event[]
  ): ItineraryDay[] {
    const itinerary: ItineraryDay[] = [];
    const startDate = new Date(preferences.startDate);
    const endDate = new Date(preferences.endDate);
    const timeDifference = endDate.getTime() - startDate.getTime();
    const numberOfDays = Math.ceil(timeDifference / (1000 * 3600 * 24)) + 1;
    
    // Combine activities and events into one pool, tagging events for easy filtering later
    const allAttractions = [
        ...activities.map(a => ({ ...a, type: 'activity' })),
        ...events.map(e => ({ 
            ...e, 
            price: e.price, 
            duration: '2-4 hours', // Mock duration for events
            rating: 4.0, // Mock rating for events
            coordinates: [0, 0] as [number, number], // Mock coordinates
            type: 'event' 
        })),
    ];

    for (let i = 0; i < numberOfDays; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      const dateString = currentDate.toISOString().split('T')[0];
      
      const dayWeather = weatherData.forecast[i] || weatherData.forecast[0];
      const maxDailyCost = preferences.budget * 0.75; // Aim to spend 75% of budget on activities
      let remainingCost = maxDailyCost;
      const dayActivities: Activity[] = [];

      // 1. Prioritize events on their scheduled day
      const scheduledEvents = allAttractions.filter(
        (attraction) => attraction.type === 'event' && attraction.date === dateString
      ) as Activity[];

      scheduledEvents.forEach(event => {
        if (event.price <= remainingCost) {
            dayActivities.push(event);
            remainingCost -= event.price;
        }
      });
      
      // Filter activities based on interests and remove scheduled events from the pool
      const filteredActivities = allAttractions
        .filter(attraction => attraction.type === 'activity')
        .filter(activity =>
          preferences.interests.some(interest => 
            activity.category.toLowerCase().includes(interest.toLowerCase())
          )
        )
        // Simple scoring: higher rating is better
        .sort((a, b) => b.rating - a.rating); 

      // 2. Add 2-3 top-rated, interest-matching activities
      for (const activity of filteredActivities) {
        if (dayActivities.length >= 4) break; // Limit to 4 items per day
        if (activity.price <= remainingCost) {
            dayActivities.push(activity);
            remainingCost -= activity.price;
        }
      }

      // Sort activities for the day (e.g., alphabetically, a simple heuristic)
      dayActivities.sort((a, b) => a.name.localeCompare(b.name));

      const totalCost = dayActivities.reduce((sum, activity) => sum + activity.price * preferences.groupSize, 0);

      itinerary.push({
        date: dateString,
        activities: dayActivities,
        weather: dayWeather,
        totalCost,
      });
    }

    return itinerary;
  }
}