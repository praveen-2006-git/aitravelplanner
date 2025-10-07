import { WeatherData, Flight, Hotel, Activity, Event, UserPreferences } from '../types';

// Mock API responses for demonstration
export const mockWeatherData: WeatherData = {
  current: {
    temperature: 24,
    description: 'Partly Cloudy',
    icon: '⛅',
    humidity: 65,
    windSpeed: 12
  },
  forecast: [
    { date: '2024-01-15', high: 26, low: 18, description: 'Sunny', icon: '☀️', precipitation: 0 },
    { date: '2024-01-16', high: 23, low: 16, description: 'Light Rain', icon: '🌦️', precipitation: 20 },
    { date: '2024-01-17', high: 25, low: 19, description: 'Partly Cloudy', icon: '⛅', precipitation: 10 },
    { date: '2024-01-18', high: 27, low: 20, description: 'Sunny', icon: '☀️', precipitation: 0 },
    { date: '2024-01-19', high: 24, low: 17, description: 'Cloudy', icon: '☁️', precipitation: 5 }
  ]
};

export const mockFlights: Flight[] = [
  {
    id: '1',
    airline: 'SkyWings',
    departure: 'JFK',
    arrival: 'LHR',
    duration: '7h 25m',
    price: 649,
    stops: 0,
    departureTime: '14:30',
    arrivalTime: '02:55+1'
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
    arrivalTime: '08:30+1'
  },
  {
    id: '3',
    airline: 'Global Airlines',
    departure: 'JFK',
    arrival: 'LHR',
    duration: '7h 45m',
    price: 725,
    stops: 0,
    departureTime: '22:10',
    arrivalTime: '10:55+1'
  }
];

export const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'The Crown Plaza',
    rating: 4.5,
    price: 180,
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'],
    distance: '0.5 miles from center',
    reviews: 2847
  },
  {
    id: '2',
    name: 'Boutique Central Hotel',
    rating: 4.2,
    price: 145,
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
    amenities: ['WiFi', 'Gym', 'Bar', 'Concierge'],
    distance: '0.8 miles from center',
    reviews: 1923
  },
  {
    id: '3',
    name: 'Budget Comfort Inn',
    rating: 3.8,
    price: 89,
    image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg',
    amenities: ['WiFi', 'Breakfast', 'Parking'],
    distance: '2.1 miles from center',
    reviews: 856
  }
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    name: 'Historic City Walking Tour',
    category: 'Culture',
    description: 'Explore centuries of history through cobblestone streets',
    price: 25,
    duration: '3 hours',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg',
    coordinates: [51.5074, -0.1278]
  },
  {
    id: '2',
    name: 'River Cruise & Dinner',
    category: 'Entertainment',
    description: 'Scenic evening cruise with gourmet dining experience',
    price: 75,
    duration: '4 hours',
    rating: 4.4,
    image: 'https://images.pexels.com/photos/1534/white-ship-lights-water.jpg',
    coordinates: [51.5033, -0.1195]
  },
  {
    id: '3',
    name: 'Art Gallery & Museum Pass',
    category: 'Culture',
    description: 'Access to 12 world-renowned museums and galleries',
    price: 45,
    duration: 'Full day',
    rating: 4.6,
    image: 'https://images.pexels.com/photos/1045458/pexels-photo-1045458.jpeg',
    coordinates: [51.5194, -0.1270]
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    name: 'International Food Festival',
    date: '2024-01-16',
    venue: 'Central Park',
    description: 'Taste cuisines from around the world',
    price: 15,
    category: 'Food & Drink',
    image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg'
  },
  {
    id: '2',
    name: 'Jazz in the Square',
    date: '2024-01-18',
    venue: 'Heritage Square',
    description: 'Live jazz performances under the stars',
    price: 30,
    category: 'Music',
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg'
  }
];

export class TravelPlannerAPI {
  static async getWeatherData(destination: string): Promise<WeatherData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return mockWeatherData;
  }

  static async searchFlights(preferences: UserPreferences): Promise<Flight[]> {
    await new Promise(resolve => setTimeout(resolve, 1200));
    return mockFlights;
  }

  static async searchHotels(preferences: UserPreferences): Promise<Hotel[]> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockHotels.filter(hotel => hotel.price <= preferences.budget);
  }

  static async getActivities(preferences: UserPreferences): Promise<Activity[]> {
    await new Promise(resolve => setTimeout(resolve, 900));
    return mockActivities.filter(activity => 
      preferences.interests.some(interest => 
        activity.category.toLowerCase().includes(interest.toLowerCase())
      )
    );
  }

  static async getEvents(preferences: UserPreferences): Promise<Event[]> {
    await new Promise(resolve => setTimeout(resolve, 700));
    return mockEvents;
  }

  static generateRecommendations(preferences: UserPreferences) {
    const budgetCategory = preferences.budget < 150 ? 'budget' : preferences.budget < 300 ? 'mid-range' : 'luxury';
    const tips = [
      'Book flights 6-8 weeks in advance for best prices',
      'Consider travel insurance for international trips',
      'Check visa requirements well before departure',
      'Pack layers for changing weather conditions'
    ];

    if (budgetCategory === 'budget') {
      tips.push('Look for free walking tours and museum days');
    }

    return {
      score: Math.round(85 + Math.random() * 15),
      reasons: [
        `Perfect ${budgetCategory} options available`,
        'Great weather conditions for outdoor activities',
        'Multiple flight options within your dates',
        'Activities align with your interests'
      ],
      tips
    };
  }
}