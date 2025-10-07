import axios from 'axios';
import { Flight, UserPreferences } from '../types';

export class FlightsAPI {
  // Note: Most flight APIs require paid subscriptions or complex authentication
  // For demo purposes, we'll use enhanced mock data with realistic pricing
  static async searchFlights(preferences: UserPreferences): Promise<Flight[]> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate realistic flight data based on destination and dates
      return this.generateRealisticFlights(preferences);
    } catch (error) {
      console.error('Error fetching flights:', error);
      return this.getFallbackFlights();
    }
  }

  private static generateRealisticFlights(preferences: UserPreferences): Flight[] {
    const airlines = [
      'Delta Airlines', 'American Airlines', 'United Airlines', 'British Airways',
      'Lufthansa', 'Air France', 'Emirates', 'Qatar Airways', 'Singapore Airlines'
    ];

    const airports = this.getAirportCodes(preferences.destination);
    const basePrice = this.calculateBasePrice(preferences.destination);
    
    return Array.from({ length: 5 }, (_, index) => {
      const airline = airlines[Math.floor(Math.random() * airlines.length)];
      const stops = Math.random() > 0.6 ? 0 : Math.random() > 0.5 ? 1 : 2;
      const priceMultiplier = 1 + (index * 0.15) + (stops * 0.2);
      const price = Math.round(basePrice * priceMultiplier);
      
      const departureHour = 6 + Math.floor(Math.random() * 16);
      const flightDuration = this.calculateFlightDuration(preferences.destination, stops);
      const arrivalTime = this.calculateArrivalTime(departureHour, flightDuration);

      return {
        id: `flight-${index + 1}`,
        airline,
        departure: 'JFK',
        arrival: airports.arrival,
        duration: flightDuration,
        price,
        stops,
        departureTime: `${departureHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
        arrivalTime,
      };
    }).sort((a, b) => a.price - b.price);
  }

  private static getAirportCodes(destination: string): { departure: string; arrival: string } {
    const airportMap: Record<string, string> = {
      'london': 'LHR',
      'paris': 'CDG',
      'tokyo': 'NRT',
      'sydney': 'SYD',
      'dubai': 'DXB',
      'singapore': 'SIN',
      'amsterdam': 'AMS',
      'rome': 'FCO',
      'barcelona': 'BCN',
      'istanbul': 'IST',
    };

    const destinationKey = destination.toLowerCase();
    const arrival = airportMap[destinationKey] || 'INT';
    
    return { departure: 'JFK', arrival };
  }

  private static calculateBasePrice(destination: string): number {
    const priceMap: Record<string, number> = {
      'london': 650,
      'paris': 700,
      'tokyo': 1200,
      'sydney': 1500,
      'dubai': 900,
      'singapore': 1100,
      'amsterdam': 600,
      'rome': 550,
      'barcelona': 500,
      'istanbul': 750,
    };

    const destinationKey = destination.toLowerCase();
    return priceMap[destinationKey] || 800;
  }

  private static calculateFlightDuration(destination: string, stops: number): string {
    const baseDurations: Record<string, number> = {
      'london': 7.5,
      'paris': 8,
      'tokyo': 14,
      'sydney': 20,
      'dubai': 12,
      'singapore': 18,
      'amsterdam': 7,
      'rome': 9,
      'barcelona': 7.5,
      'istanbul': 10,
    };

    const destinationKey = destination.toLowerCase();
    const baseDuration = baseDurations[destinationKey] || 10;
    const totalDuration = baseDuration + (stops * 2); // Add 2 hours per stop
    
    const hours = Math.floor(totalDuration);
    const minutes = Math.round((totalDuration - hours) * 60);
    
    return `${hours}h ${minutes}m`;
  }

  private static calculateArrivalTime(departureHour: number, duration: string): string {
    const [hours, minutes] = duration.split(/[hm]/).map(s => parseInt(s.trim()) || 0);
    const totalMinutes = departureHour * 60 + (hours * 60) + minutes;
    
    const arrivalHour = Math.floor(totalMinutes / 60) % 24;
    const arrivalMinute = totalMinutes % 60;
    const nextDay = Math.floor(totalMinutes / (24 * 60)) > 0;
    
    return `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}${nextDay ? '+1' : ''}`;
  }

  private static getFallbackFlights(): Flight[] {
    return [
      {
        id: '1',
        airline: 'SkyWings',
        departure: 'JFK',
        arrival: 'LHR',
        duration: '7h 25m',
        price: 649,
        stops: 0,
        departureTime: '14:30',
        arrivalTime: '02:55+1',
      },
      {
        id: '2',
        airline: 'AirConnect',
        departure: 'JFK',
        arrival: 'LHR',
        duration: '9h 15m',
        price: 489,
        stops: 1,
        departureTime: '10:15',
        arrivalTime: '08:30+1',
      },
    ];
  }
}