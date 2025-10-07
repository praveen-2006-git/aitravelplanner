export interface UserPreferences {
  destination: string;
  budget: number;
  startDate: string;
  endDate: string;
  travelers: number;
  interests: string[];
  accommodationType: 'hotel' | 'hostel' | 'apartment' | 'resort';
  tripType: 'leisure' | 'business' | 'adventure' | 'cultural';
}

export interface Flight {
  id: string;
  airline: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  stops: number;
}

export interface Hotel {
  id: string;
  name: string;
  rating: number;
  pricePerNight: number;
  location: string;
  amenities: string[];
  image: string;
}

export interface Activity {
  id: string;
  name: string;
  category: string;
  duration: string;
  price: number;
  rating: number;
  description: string;
  image: string;
}

export interface WeatherData {
  date: string;
  temperature: {
    high: number;
    low: number;
  };
  condition: string;
  precipitation: number;
}

export interface ItineraryDay {
  date: string;
  activities: Activity[];
  weather: WeatherData;
  totalCost: number;
}

export interface TravelPlan {
  id: string;
  destination: string;
  dateRange: string;
  totalBudget: number;
  flights: Flight[];
  hotels: Hotel[];
  itinerary: ItineraryDay[];
  tips: string[];
}