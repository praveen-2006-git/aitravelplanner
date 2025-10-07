import axios from 'axios';
import { API_CONFIG, API_HEADERS } from './apiConfig';
import { Event, UserPreferences } from '../types';

export class EventsAPI {
  static async getEvents(preferences: UserPreferences): Promise<Event[]> {
    try {
      if (!API_CONFIG.eventbrite.token) {
        console.warn('Eventbrite token not configured, using fallback data');
        return this.getFallbackEvents(preferences);
      }

      const startDate = new Date(preferences.startDate).toISOString();
      const endDate = new Date(preferences.endDate).toISOString();

      const response = await axios.get(
        `${API_CONFIG.eventbrite.baseUrl}/events/search/`,
        {
          params: {
            'location.address': preferences.destination,
            'location.within': '25km',
            'start_date.range_start': startDate,
            'start_date.range_end': endDate,
            'categories': this.getCategoriesFromInterests(preferences.interests),
            'sort_by': 'relevance',
            'expand': 'venue,category',
            'page_size': 10,
          },
          headers: API_HEADERS.eventbrite,
        }
      );

      const events = response.data?.events || [];
      
      return events
        .filter((event: any) => event.is_free || (event.ticket_availability?.minimum_ticket_price?.major_value <= preferences.budget))
        .slice(0, 6)
        .map((event: any) => this.transformEventData(event));
        
    } catch (error) {
      console.error('Error fetching events:', error);
      return this.getFallbackEvents(preferences);
    }
  }

  private static getCategoriesFromInterests(interests: string[]): string {
    const categoryMap: Record<string, string> = {
      'Culture': '105', // Arts & Culture
      'Food & Drink': '110', // Food & Drink
      'Entertainment': '104', // Film & Media
      'Music': '103', // Music
      'Nightlife': '118', // Nightlife
      'Outdoor': '108', // Sports & Fitness
    };

    const categories = interests
      .map(interest => categoryMap[interest])
      .filter(Boolean);

    return categories.length > 0 ? categories.join(',') : '105,110,103';
  }

  private static transformEventData(event: any): Event {
    const ticketPrice = event.is_free ? 0 : 
      (event.ticket_availability?.minimum_ticket_price?.major_value || 25);

    return {
      id: event.id || Math.random().toString(),
      name: event.name?.text || 'Local Event',
      date: event.start?.local?.split('T')[0] || new Date().toISOString().split('T')[0],
      venue: event.venue?.name || 'Local Venue',
      description: event.description?.text?.slice(0, 150) + '...' || 
                  'Join this exciting local event and connect with the community.',
      price: ticketPrice,
      category: event.category?.name || 'Entertainment',
      image: event.logo?.url || this.getDefaultEventImage(),
    };
  }

  private static getDefaultEventImage(): string {
    const images = [
      'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
    ];
    
    return images[Math.floor(Math.random() * images.length)];
  }

  private static getFallbackEvents(preferences: UserPreferences): Event[] {
    const baseEvents = [
      {
        id: '1',
        name: 'International Food Festival',
        date: preferences.startDate,
        venue: 'Central Park',
        description: 'Taste cuisines from around the world with local chefs and food vendors.',
        price: 15,
        category: 'Food & Drink',
        image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      },
      {
        id: '2',
        name: 'Jazz in the Square',
        date: new Date(new Date(preferences.startDate).getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        venue: 'Heritage Square',
        description: 'Live jazz performances under the stars with local and international artists.',
        price: 30,
        category: 'Music',
        image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      },
      {
        id: '3',
        name: 'Art & Culture Night',
        date: new Date(new Date(preferences.startDate).getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        venue: 'Downtown Gallery District',
        description: 'Explore local galleries, meet artists, and enjoy cultural performances.',
        price: 20,
        category: 'Culture',
        image: 'https://images.pexels.com/photos/1045458/pexels-photo-1045458.jpeg',
      },
    ];

    // Filter events to match travel dates
    const startDate = new Date(preferences.startDate);
    const endDate = new Date(preferences.endDate);
    
    return baseEvents.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate >= startDate && eventDate <= endDate;
    });
  }
}