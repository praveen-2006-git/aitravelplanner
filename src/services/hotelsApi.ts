import axios from 'axios';
import { API_CONFIG, API_HEADERS } from './apiConfig';
import { Hotel, UserPreferences } from '../types';

export class HotelsAPI {
  static async searchDestination(destination: string): Promise<string> {
    try {
      if (!API_CONFIG.hotels.rapidApiKey) {
        throw new Error('RapidAPI key not configured');
      }

      const response = await axios.get(
        `${API_CONFIG.hotels.baseUrl}/locations/v3/search`,
        {
          params: {
            q: destination,
            locale: 'en_US',
            langid: '1033',
            siteid: '300000001',
          },
          headers: API_HEADERS.rapidApi,
        }
      );

      const suggestions = response.data?.sr;
      if (suggestions && suggestions.length > 0) {
        return suggestions[0].gaiaId || suggestions[0].destinationId;
      }
      
      throw new Error('No destination found');
    } catch (error) {
      console.error('Error searching destination:', error);
      throw new Error('Unable to search destination');
    }
  }

  static async searchHotels(preferences: UserPreferences): Promise<Hotel[]> {
    try {
      if (!API_CONFIG.hotels.rapidApiKey) {
        console.warn('RapidAPI key not configured, using fallback data');
        return this.getFallbackHotels(preferences);
      }

      const destinationId = await this.searchDestination(preferences.destination);
      
      const response = await axios.get(
        `${API_CONFIG.hotels.baseUrl}/properties/v2/list`,
        {
          params: {
            destination: { id: destinationId },
            checkInDate: {
              day: new Date(preferences.startDate).getDate(),
              month: new Date(preferences.startDate).getMonth() + 1,
              year: new Date(preferences.startDate).getFullYear(),
            },
            checkOutDate: {
              day: new Date(preferences.endDate).getDate(),
              month: new Date(preferences.endDate).getMonth() + 1,
              year: new Date(preferences.endDate).getFullYear(),
            },
            rooms: [{ adults: preferences.groupSize }],
            resultsStartingIndex: 0,
            resultsSize: 10,
            sort: 'PRICE_LOW_TO_HIGH',
            filters: {
              price: {
                max: preferences.budget,
                min: Math.floor(preferences.budget * 0.3),
              },
            },
          },
          headers: API_HEADERS.rapidApi,
        }
      );

      const properties = response.data?.data?.propertySearch?.properties || [];
      
      return properties
        .filter((property: any) => property.price?.lead?.amount <= preferences.budget)
        .slice(0, 6)
        .map((property: any) => this.transformHotelData(property));
        
    } catch (error) {
      console.error('Error fetching hotels:', error);
      return this.getFallbackHotels(preferences);
    }
  }

  private static transformHotelData(property: any): Hotel {
    const price = property.price?.lead?.amount || 150;
    const rating = property.reviews?.score || 4.0;
    
    return {
      id: property.id || Math.random().toString(),
      name: property.name || 'Hotel',
      rating: rating,
      price: Math.round(price),
      image: property.propertyImage?.image?.url || 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      amenities: this.extractAmenities(property.amenities),
      distance: property.destinationInfo?.distanceFromDestination?.value 
        ? `${property.destinationInfo.distanceFromDestination.value} ${property.destinationInfo.distanceFromDestination.unit} from center`
        : '1.0 miles from center',
      reviews: property.reviews?.total || Math.floor(Math.random() * 2000) + 500,
    };
  }

  private static extractAmenities(amenities: any): string[] {
    const defaultAmenities = ['WiFi', 'Air Conditioning', 'Room Service'];
    
    if (!amenities || !Array.isArray(amenities.takeover?.amenityIds)) {
      return defaultAmenities;
    }

    const amenityMap: Record<string, string> = {
      'WIFI': 'WiFi',
      'POOL': 'Pool',
      'SPA': 'Spa',
      'GYM': 'Gym',
      'RESTAURANT': 'Restaurant',
      'BAR': 'Bar',
      'PARKING': 'Parking',
      'BREAKFAST': 'Breakfast',
      'CONCIERGE': 'Concierge',
      'ROOM_SERVICE': 'Room Service',
    };

    const extractedAmenities = amenities.takeover.amenityIds
      .map((id: string) => amenityMap[id])
      .filter(Boolean)
      .slice(0, 4);

    return extractedAmenities.length > 0 ? extractedAmenities : defaultAmenities;
  }

  private static getFallbackHotels(preferences: UserPreferences): Hotel[] {
    const baseHotels = [
      {
        id: '1',
        name: 'The Crown Plaza',
        rating: 4.5,
        price: 180,
        image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
        amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'],
        distance: '0.5 miles from center',
        reviews: 2847,
      },
      {
        id: '2',
        name: 'Boutique Central Hotel',
        rating: 4.2,
        price: 145,
        image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
        amenities: ['WiFi', 'Gym', 'Bar', 'Concierge'],
        distance: '0.8 miles from center',
        reviews: 1923,
      },
      {
        id: '3',
        name: 'Budget Comfort Inn',
        rating: 3.8,
        price: 89,
        image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg',
        amenities: ['WiFi', 'Breakfast', 'Parking'],
        distance: '2.1 miles from center',
        reviews: 856,
      },
    ];

    return baseHotels.filter(hotel => hotel.price <= preferences.budget);
  }
}