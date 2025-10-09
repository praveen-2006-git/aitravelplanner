// praveen-2006-git/aitravelplanner/aitravelplanner-b98d9e02ea68836d62d47469d86bbd9552ec8502/src/services/countryApi.ts

import axios from 'axios';
import { CountryDetails } from '../types';

export class CountryAPI {
  private static BASE_URL = 'https://restcountries.com/v3.1';

  /**
   * Fetches detailed country information using the destination name.
   */
  static async getCountryDetails(destination: string): Promise<CountryDetails> {
    try {
      // Use a free external API to fetch country details based on the destination
      // We search by name and filter results for a cleaner response
      const response = await axios.get(
        `${CountryAPI.BASE_URL}/name/${destination}?fullText=true&fields=name,flags,capital,currencies,timezones`
      );

      const data = response.data[0];
      
      if (!data) {
        throw new Error('Country data not found');
      }

      // Extract currency details (assuming one primary currency for simplicity)
      const currencyKeys = Object.keys(data.currencies || {});
      const currencyCode = currencyKeys.length > 0 ? currencyKeys[0] : 'USD';
      const currencyName = data.currencies?.[currencyCode]?.name || 'US Dollar';

      return {
        name: data.name?.common || destination,
        flagEmoji: data.flags?.svg ? `(${data.name?.common})` : '🌐', // Simplified flag display
        capital: data.capital?.[0] || 'N/A',
        currencyCode: currencyCode,
        currencyName: currencyName,
        timezone: data.timezones?.[0] || 'N/A',
      };
    } catch (error) {
      console.error('Error fetching country data:', error);
      return this.getFallbackCountryDetails(destination);
    }
  }

  private static getFallbackCountryDetails(destination: string): CountryDetails {
    return {
      name: destination,
      flagEmoji: '🌐',
      capital: 'Destination Capital',
      currencyCode: 'USD',
      currencyName: 'US Dollar',
      timezone: 'GMT+0',
    };
  }
}