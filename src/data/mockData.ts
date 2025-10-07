import { Flight, Hotel, Activity, TravelPlan, UserPreferences } from '../types/travel';

export const generateMockTravelPlan = (preferences: UserPreferences): TravelPlan => {
  const mockFlights: Flight[] = [
    {
      id: 'fl1',
      airline: 'Delta Airlines',
      departure: '8:30 AM',
      arrival: '2:15 PM',
      duration: '5h 45m',
      price: 450,
      stops: 0
    },
    {
      id: 'fl2',
      airline: 'American Airlines',
      departure: '6:15 AM',
      arrival: '1:45 PM',
      duration: '7h 30m',
      price: 380,
      stops: 1
    }
  ];

  const mockHotels: Hotel[] = [
    {
      id: 'ht1',
      name: 'Grand Central Hotel',
      rating: 4.5,
      pricePerNight: 180,
      location: 'Downtown ' + preferences.destination,
      amenities: ['Free WiFi', 'Gym', 'Pool', 'Spa', 'Restaurant'],
      image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'ht2',
      name: 'Boutique Suites',
      rating: 4.2,
      pricePerNight: 140,
      location: 'Arts District',
      amenities: ['Free WiFi', 'Kitchenette', 'Parking', 'Pet-friendly'],
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const mockActivities: Activity[] = [
    {
      id: 'ac1',
      name: `${preferences.destination} City Walking Tour`,
      category: 'Culture',
      duration: '3 hours',
      price: 45,
      rating: 4.7,
      description: 'Discover the rich history and hidden gems of the city with our expert local guides.',
      image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'ac2',
      name: 'Local Food Market Experience',
      category: 'Food & Dining',
      duration: '2.5 hours',
      price: 65,
      rating: 4.9,
      description: 'Taste authentic local cuisines and learn about traditional cooking methods.',
      image: 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'ac3',
      name: 'Historic Museum Visit',
      category: 'Museums & Culture',
      duration: '2 hours',
      price: 25,
      rating: 4.4,
      description: 'Explore fascinating exhibits showcasing the region\'s cultural heritage.',
      image: 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'ac4',
      name: 'Sunset Photography Tour',
      category: 'Photography',
      duration: '3.5 hours',
      price: 85,
      rating: 4.8,
      description: 'Capture stunning sunset views from the best vantage points in the city.',
      image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'ac5',
      name: 'Art Gallery District Tour',
      category: 'Art & Architecture',
      duration: '2.5 hours',
      price: 55,
      rating: 4.6,
      description: 'Explore contemporary and classical art in the city\'s premier gallery district.',
      image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'ac6',
      name: 'Local Market Shopping',
      category: 'Shopping',
      duration: '3 hours',
      price: 35,
      rating: 4.3,
      description: 'Browse unique local crafts, souvenirs, and artisanal products.',
      image: 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const startDate = new Date(preferences.startDate);
  const endDate = new Date(preferences.endDate);
  const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  const itinerary = [];
  for (let i = 0; i < days; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    
    // Filter activities based on user interests
    const relevantActivities = mockActivities.filter(activity => 
      preferences.interests.some(interest => 
        activity.category.toLowerCase().includes(interest.toLowerCase()) ||
        interest.toLowerCase().includes(activity.category.toLowerCase())
      )
    );
    
    const dayActivities = relevantActivities.length > 0 
      ? relevantActivities.slice(0, 2 + Math.floor(Math.random() * 2))
      : mockActivities.slice(0, 3);
    
    const totalCost = dayActivities.reduce((sum, activity) => sum + activity.price * preferences.travelers, 0);

    itinerary.push({
      date: currentDate.toISOString().split('T')[0],
      activities: dayActivities,
      weather: {
        date: currentDate.toISOString().split('T')[0],
        temperature: {
          high: 20 + Math.floor(Math.random() * 15),
          low: 10 + Math.floor(Math.random() * 10)
        },
        condition: ['Sunny', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 3)],
        precipitation: Math.floor(Math.random() * 30)
      },
      totalCost
    });
  }

  const travelTips = [
    `Best time to visit ${preferences.destination} is during the current season for optimal weather conditions.`,
    'Book restaurants in advance, especially for dinner as popular spots fill up quickly.',
    'Public transportation is efficient and cost-effective for getting around the city.',
    'Carry a portable charger as you\'ll be taking lots of photos and using maps frequently.',
    'Learn a few basic local phrases - locals appreciate the effort and it enhances your experience.',
    'Keep copies of important documents in a separate location from originals.',
    'Consider purchasing travel insurance for peace of mind during your trip.',
    'Pack layers as weather can change throughout the day.',
    'Exchange some money to local currency, though most places accept credit cards.',
    'Download offline maps in case of poor internet connectivity.'
  ];

  return {
    id: 'trip-' + Date.now(),
    destination: preferences.destination,
    dateRange: `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`,
    totalBudget: preferences.budget,
    flights: mockFlights,
    hotels: mockHotels,
    itinerary,
    tips: travelTips
  };
};