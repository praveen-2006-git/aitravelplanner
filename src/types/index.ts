// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/types/index.ts

export interface UserPreferences {
  destination: string;
  budget: number;
  startDate: string;
  endDate: string;
  interests: string[];
  accommodationType: string;
  groupSize: number;
}

export interface WeatherData {
  current: {
    temperature: number;
    description: string;
    icon: string;
    humidity: number;
    windSpeed: number;
  };
  forecast: Array<{
    date: string;
    high: number;
    low: number;
    description: string;
    icon: string;
    precipitation: number;
  }>;
}

export interface Flight {
  id: string;
  airline: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  stops: number;
  departureTime: string;
  arrivalTime: string;
}

export interface Hotel {
  id: string;
  name: string;
  rating: number;
  price: number;
  image: string;
  amenities: string[];
  distance: string;
  reviews: number;
}

export interface Activity {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
  coordinates: [number, number];
}

export interface Event {
  id: string;
  name: string;
  date: string;
  venue: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

// NEW: Country Details structure
export interface CountryDetails {
  name: string;
  flagEmoji: string;
  capital: string;
  currencyCode: string;
  currencyName: string;
  timezone: string;
}

export interface ItineraryDay {
  date: string;
  activities: Activity[];
  weather: WeatherData['forecast'][0];
  totalCost: number;
}

export interface TravelPlan {
  id: string;
  preferences: UserPreferences;
  weather: WeatherData;
  flights: Flight[];
  hotels: Hotel[];
  activities: Activity[];
  events: Event[];
  itinerary: ItineraryDay[];
  
  // NEW: Country Details
  countryDetails: CountryDetails;
  
  recommendations: {
    score: number;
    reasons: string[];
    tips: string[];
  };
}