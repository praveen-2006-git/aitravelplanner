// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/data/appContent.ts

interface Feature {
  title: string;
  description: string;
  iconColor: string; // Tailwind color class suffix
}

export const AppContent = {
  // --- Welcome Screen Content ---
  hero: {
    titlePrefix: 'AI-Powered',
    titleSuffix: 'Travel Planner',
    subtitle: 'Effortlessly craft personalized travel itineraries with real-time data, smart recommendations, and optimized routes. Your perfect trip is just a few clicks away.',
    ctaButton: 'Start Planning Your Trip',
    footer: 'No signup required • Instant results • Free to use',
  },
  features: [
    {
      title: 'Smart Recommendations',
      description: 'AI-powered suggestions based on your preferences and real-time data',
      iconColor: 'bg-blue-500',
    },
    {
      title: 'Real-Time Updates',
      description: 'Live weather, flights, hotels, and local events for your destination',
      iconColor: 'bg-green-500',
    },
    {
      title: 'Optimized Routes',
      description: 'Efficient itineraries that maximize your time and minimize travel stress',
      iconColor: 'bg-purple-500',
    },
  ] as Feature[],

  // --- Preferences Form Options (now dynamic) ---
  preferences: {
    interests: [
      'Culture', 'Food & Drink', 'Entertainment', 'Outdoor', 'Shopping', 'Nightlife', 'Museums', 'Nature'
    ],
    accommodationTypes: [
      'Hotel', 'Apartment', 'Hostel', 'Resort', 'B&B', 'Villa'
    ],
  },
  
  // --- Card Tips/Notes (now dynamic) ---
  cardTips: {
    weather: {
        tip: 'Travel Tip: Pack layers for changing temperatures and consider bringing a light rain jacket.',
    },
    flights: {
        tip: 'Booking Tip: Prices include taxes and fees. Book within 24 hours to secure these rates.',
    },
    hotels: {
        tip: 'Hotel Tip: All prices include breakfast and WiFi. Book directly for best rates and perks.',
    },
    activities: {
        tip: 'Activity Tip: Book popular tours in advance, especially during peak season.',
    },
    events: {
        tip: 'Event Tip: Check event websites for any COVID-19 restrictions or requirements.',
    }
  }
};