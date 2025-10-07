import axios from 'axios';
import { API_CONFIG } from './apiConfig';
import { Activity, UserPreferences } from '../types';

export class ActivitiesAPI {
  static async getCoordinates(destination: string): Promise<{ lat: number; lon: number }> {
    try {
      // Use OpenStreetMap Nominatim for geocoding (free)
      const response = await axios.get(
        'https://nominatim.openstreetmap.org/search',
        {
          params: {
            q: destination,
            format: 'json',
            limit: 1,
          },
        }
      );

      if (response.data && response.data.length > 0) {
        return {
          lat: parseFloat(response.data[0].lat),
          lon: parseFloat(response.data[0].lon),
        };
      }
      
      throw new Error('Coordinates not found');
    } catch (error) {
      console.error('Error getting coordinates:', error);
      // Return default coordinates (London) as fallback
      return { lat: 51.5074, lon: -0.1278 };
    }
  }

  static async getActivities(preferences: UserPreferences): Promise<Activity[]> {
    try {
      const coordinates = await this.getCoordinates(preferences.destination);
      
      if (!API_CONFIG.openTripMap.apiKey) {
        console.warn('OpenTripMap API key not configured, using fallback data');
        return this.getFallbackActivities(preferences);
      }

      // Get places of interest
      const response = await axios.get(
        `${API_CONFIG.openTripMap.baseUrl}/places/radius`,
        {
          params: {
            radius: 10000, // 10km radius
            lon: coordinates.lon,
            lat: coordinates.lat,
            kinds: this.getKindsFromInterests(preferences.interests),
            format: 'json',
            limit: 20,
            apikey: API_CONFIG.openTripMap.apiKey,
          },
        }
      );

      const places = response.data || [];
      const activities: Activity[] = [];

      // Get detailed information for each place
      for (const place of places.slice(0, 6)) {
        try {
          const detailResponse = await axios.get(
            `${API_CONFIG.openTripMap.baseUrl}/places/xid/${place.xid}`,
            {
              params: {
                apikey: API_CONFIG.openTripMap.apiKey,
              },
            }
          );

          const detail = detailResponse.data;
          if (detail && detail.name) {
            activities.push(this.transformActivityData(detail, place));
          }
        } catch (error) {
          console.error('Error fetching place details:', error);
        }
      }

      return activities.length > 0 ? activities : this.getFallbackActivities(preferences);
    } catch (error) {
      console.error('Error fetching activities:', error);
      return this.getFallbackActivities(preferences);
    }
  }

  private static getKindsFromInterests(interests: string[]): string {
    const interestMap: Record<string, string[]> = {
      'Culture': ['museums', 'historic', 'architecture', 'monuments'],
      'Food & Drink': ['foods', 'restaurants'],
      'Entertainment': ['theatres_and_entertainments', 'amusements'],
      'Outdoor': ['natural', 'sport', 'beaches'],
      'Shopping': ['shops'],
      'Nightlife': ['bars', 'clubs'],
      'Museums': ['museums'],
      'Nature': ['natural', 'gardens_and_parks'],
    };

    const kinds = interests
      .flatMap(interest => interestMap[interest] || [])
      .filter((value, index, self) => self.indexOf(value) === index);

    return kinds.length > 0 ? kinds.join(',') : 'museums,historic,natural';
  }

  private static transformActivityData(detail: any, place: any): Activity {
    const categories = ['Culture', 'Entertainment', 'Outdoor', 'Food & Drink'];
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    return {
      id: detail.xid || Math.random().toString(),
      name: detail.name || 'Local Attraction',
      category,
      description: detail.wikipedia_extracts?.text?.slice(0, 150) + '...' || 
                  'Discover this amazing local attraction and immerse yourself in the culture.',
      price: this.generatePrice(category),
      duration: this.generateDuration(category),
      rating: 4.0 + Math.random() * 1.0,
      image: detail.preview?.source || this.getDefaultImage(category),
      coordinates: [place.point?.lat || 0, place.point?.lon || 0],
    };
  }

  private static generatePrice(category: string): number {
    const priceRanges: Record<string, [number, number]> = {
      'Culture': [15, 45],
      'Entertainment': [25, 75],
      'Outdoor': [10, 35],
      'Food & Drink': [20, 60],
    };
    
    const [min, max] = priceRanges[category] || [15, 45];
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private static generateDuration(category: string): string {
    const durations = ['1 hour', '2 hours', '3 hours', '4 hours', 'Half day', 'Full day'];
    return durations[Math.floor(Math.random() * durations.length)];
  }

  private static getDefaultImage(category: string): string {
    const images: Record<string, string> = {
      'Culture': 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg',
      'Entertainment': 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      'Outdoor': 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
      'Food & Drink': 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
    };
    
    return images[category] || images['Culture'];
  }

  private static getFallbackActivities(preferences: UserPreferences): Activity[] {
    const baseActivities = [
      {
        id: '1',
        name: 'Historic City Walking Tour',
        category: 'Culture',
        description: 'Explore centuries of history through cobblestone streets and discover hidden gems.',
        price: 25,
        duration: '3 hours',
        rating: 4.7,
        image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg',
        coordinates: [51.5074, -0.1278] as [number, number],
      },
      {
        id: '2',
        name: 'River Cruise & Dinner',
        category: 'Entertainment',
        description: 'Scenic evening cruise with gourmet dining experience and city views.',
        price: 75,
        duration: '4 hours',
        rating: 4.4,
        image: 'https://images.pexels.com/photos/1534/white-ship-lights-water.jpg',
        coordinates: [51.5033, -0.1195] as [number, number],
      },
      {
        id: '3',
        name: 'Art Gallery & Museum Pass',
        category: 'Culture',
        description: 'Access to 12 world-renowned museums and galleries with skip-the-line entry.',
        price: 45,
        duration: 'Full day',
        rating: 4.6,
        image: 'https://images.pexels.com/photos/1045458/pexels-photo-1045458.jpeg',
        coordinates: [51.5194, -0.1270] as [number, number],
      },
      {
        id: '4',
        name: 'Local Food Market Tour',
        category: 'Food & Drink',
        description: 'Taste authentic local cuisine and learn about culinary traditions.',
        price: 35,
        duration: '2.5 hours',
        rating: 4.8,
        image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
        coordinates: [51.5155, -0.1426] as [number, number],
      },
    ];

    return baseActivities.filter(activity => 
      preferences.interests.some(interest => 
        activity.category.toLowerCase().includes(interest.toLowerCase()) ||
        interest.toLowerCase().includes(activity.category.toLowerCase())
      )
    );
  }
}