// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/services/realTimeApi.ts

import { UserPreferences, TravelPlan, WeatherData, Hotel, Activity, Event, CountryDetails } from '../types';
import { WeatherAPI } from './weatherApi';
import { HotelsAPI } from './hotelsApi';
import { ActivitiesAPI } from './activitiesApi';
import { EventsAPI } from './eventsApi';
import { FlightsAPI } from './flightsApi';
import { ItineraryService } from './itineraryService';
import { CountryAPI } from './countryApi';
import { AppContent } from '../data/appContent'; // NEW IMPORT

export class RealTimeTravelAPI {
  static async createTravelPlan(preferences: UserPreferences): Promise<TravelPlan> {
    try {
      console.log('Fetching real-time travel data for:', preferences.destination);
      
      // Execute all API calls in parallel for better performance
      const [weather, flights, hotels, activities, events, countryDetailsPromise] = await Promise.allSettled([
        WeatherAPI.getWeatherData(preferences.destination),
        FlightsAPI.searchFlights(preferences),
        HotelsAPI.searchHotels(preferences),
        ActivitiesAPI.getActivities(preferences),
        EventsAPI.getEvents(preferences),
        CountryAPI.getCountryDetails(preferences.destination),
      ]);

      // Extract successful results or use fallbacks
      const weatherData: WeatherData = weather.status === 'fulfilled' ? weather.value : this.getFallbackWeather();
      const flightsData = flights.status === 'fulfilled' ? flights.value : [];
      const hotelsData: Hotel[] = hotels.status === 'fulfilled' ? hotels.value : [];
      const activitiesData: Activity[] = activities.status === 'fulfilled' ? activities.value : [];
      const eventsData: Event[] = events.status === 'fulfilled' ? events.value : [];
      const countryDetails: CountryDetails = countryDetailsPromise.status === 'fulfilled' ? countryDetailsPromise.value : this.getFallbackCountryDetails(preferences.destination);

      // Generate the full daily itinerary
      const itinerary = ItineraryService.generateDailyItinerary(
        preferences,
        weatherData,
        activitiesData,
        eventsData
      );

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
        itinerary,
        countryDetails,
        recommendations,
      };
    } catch (error) {
      console.error('Error creating travel plan:', error);
      throw new Error('Unable to create travel plan. Please try again.');
    }
  }

  private static generateSmartRecommendations(
    preferences: UserPreferences,
    weather: WeatherData,
    hotels: Hotel[],
    activities: Activity[],
    events: Event[]
  ) {
    let score = 70; // Base score
    const reasons: string[] = [];
    const tips: string[] = [];

    // --- Weather-based scoring and tips (NOW DYNAMIC) ---
    if (weather.current.temperature >= 15 && weather.current.temperature <= 25) {
      score += 10;
      reasons.push('Perfect weather conditions for outdoor activities');
    } else if (weather.current.temperature < 10) {
      tips.push(AppContent.recommendationTips.weather.cold);
    } else if (weather.current.temperature > 30) {
      tips.push(AppContent.recommendationTips.weather.hot);
    }

    // --- Hotel/Budget optimization ---
    const affordableHotels = hotels.filter(h => h.price <= preferences.budget);
    if (affordableHotels.length > 0) {
      score += 15;
      reasons.push(`${affordableHotels.length} hotels found within your budget`);
    }

    // --- Activity matching ---
    if (activities.length > 0) {
      score += 10;
      reasons.push('Activities perfectly match your interests');
    }

    // --- Events availability ---
    if (events.length > 0) {
      score += 5;
      reasons.push('Special events happening during your visit');
    }

    // --- Budget-specific tips (NOW DYNAMIC) ---
    if (preferences.budget < 150) {
      tips.push(...AppContent.recommendationTips.budget.low);
    } else if (preferences.budget > 300) {
      tips.push(...AppContent.recommendationTips.budget.high);
    }

    // --- Weather-specific tips (Rain Check) ---
    const rainDays = weather.forecast.filter((day) => day.precipitation > 30).length;
    if (rainDays > 0) {
      tips.push(AppContent.recommendationTips.weather.rain);
    }

    // --- General travel tips (NOW DYNAMIC) ---
    tips.push(...AppContent.recommendationTips.general);

    // Filter out duplicates and limit array length
    const uniqueTips = Array.from(new Set(tips)).slice(0, 5);
    const uniqueReasons = Array.from(new Set(reasons)).slice(0, 4);

    return {
      score: Math.min(100, Math.max(60, score)),
      reasons: uniqueReasons,
      tips: uniqueTips,
    };
  }

  private static getFallbackWeather(): WeatherData {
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

  private static getFallbackCountryDetails(destination: string): CountryDetails {
    return {
      name: destination,
      flagEmoji: '🌐',
      capital: 'Unknown',
      currencyCode: 'USD',
      currencyName: 'US Dollar',
      timezone: 'GMT+0',
    };
  }
}