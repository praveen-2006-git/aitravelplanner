import { UserPreferences, TravelPlan } from '../types';
import { WeatherAPI } from './weatherApi';
import { HotelsAPI } from './hotelsApi';
import { ActivitiesAPI } from './activitiesApi';
import { EventsAPI } from './eventsApi';
import { FlightsAPI } from './flightsApi';

export class RealTimeTravelAPI {
  static async createTravelPlan(preferences: UserPreferences): Promise<TravelPlan> {
    try {
      console.log('Fetching real-time travel data for:', preferences.destination);
      
      // Execute all API calls in parallel for better performance
      const [weather, flights, hotels, activities, events] = await Promise.allSettled([
        WeatherAPI.getWeatherData(preferences.destination),
        FlightsAPI.searchFlights(preferences),
        HotelsAPI.searchHotels(preferences),
        ActivitiesAPI.getActivities(preferences),
        EventsAPI.getEvents(preferences),
      ]);

      // Extract successful results or use fallbacks
      const weatherData = weather.status === 'fulfilled' ? weather.value : this.getFallbackWeather();
      const flightsData = flights.status === 'fulfilled' ? flights.value : [];
      const hotelsData = hotels.status === 'fulfilled' ? hotels.value : [];
      const activitiesData = activities.status === 'fulfilled' ? activities.value : [];
      const eventsData = events.status === 'fulfilled' ? events.value : [];

      const recommendations = this.generateSmartRecommendations(
        preferences,
        weatherData,
        hotelsData,
        activitiesData,
        eventsData
      );

      return {
        id: Date.now().toString(),
        preferences,
        weather: weatherData,
        flights: flightsData,
        hotels: hotelsData,
        activities: activitiesData,
        events: eventsData,
        recommendations,
      };
    } catch (error) {
      console.error('Error creating travel plan:', error);
      throw new Error('Unable to create travel plan. Please try again.');
    }
  }

  private static generateSmartRecommendations(
    preferences: UserPreferences,
    weather: any,
    hotels: any[],
    activities: any[],
    events: any[]
  ) {
    let score = 70; // Base score
    const reasons: string[] = [];
    const tips: string[] = [];

    // Weather-based scoring
    if (weather.current.temperature >= 15 && weather.current.temperature <= 25) {
      score += 10;
      reasons.push('Perfect weather conditions for outdoor activities');
    } else if (weather.current.temperature < 10) {
      tips.push('Pack warm clothing for cooler temperatures');
    } else if (weather.current.temperature > 30) {
      tips.push('Stay hydrated and seek shade during peak hours');
    }

    // Budget optimization
    const affordableHotels = hotels.filter(h => h.price <= preferences.budget);
    if (affordableHotels.length > 0) {
      score += 15;
      reasons.push(`${affordableHotels.length} hotels found within your budget`);
    }

    // Activity matching
    if (activities.length > 0) {
      score += 10;
      reasons.push('Activities perfectly match your interests');
    }

    // Events availability
    if (events.length > 0) {
      score += 5;
      reasons.push('Special events happening during your visit');
    }

    // Budget-specific tips
    if (preferences.budget < 150) {
      tips.push('Look for free walking tours and museum discount days');
      tips.push('Consider public transportation for cost savings');
    } else if (preferences.budget > 300) {
      tips.push('Premium experiences and fine dining options available');
    }

    // Weather-specific tips
    const rainDays = weather.forecast.filter((day: any) => day.precipitation > 30).length;
    if (rainDays > 0) {
      tips.push('Pack an umbrella - rain expected on some days');
    }

    // General travel tips
    tips.push('Book accommodations early for better rates');
    tips.push('Check local customs and tipping practices');
    tips.push('Download offline maps before traveling');

    return {
      score: Math.min(100, Math.max(60, score)),
      reasons: reasons.slice(0, 4),
      tips: tips.slice(0, 5),
    };
  }

  private static getFallbackWeather() {
    return {
      current: {
        temperature: 22,
        description: 'Pleasant weather',
        icon: '☀️',
        humidity: 60,
        windSpeed: 10,
      },
      forecast: Array.from({ length: 5 }, (_, i) => ({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        high: 25 - i,
        low: 15 - i,
        description: 'Partly cloudy',
        icon: '⛅',
        precipitation: 10,
      })),
    };
  }
}