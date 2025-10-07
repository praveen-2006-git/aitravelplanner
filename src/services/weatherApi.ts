import axios from 'axios';
import { API_CONFIG } from './apiConfig';
import { WeatherData } from '../types';

export class WeatherAPI {
  private static async getCoordinates(destination: string): Promise<{ lat: number; lon: number }> {
    try {
      const response = await axios.get(
        `${API_CONFIG.openWeather.baseUrl}/weather`,
        {
          params: {
            q: destination,
            appid: API_CONFIG.openWeather.apiKey,
            units: 'metric',
          },
        }
      );
      
      return {
        lat: response.data.coord.lat,
        lon: response.data.coord.lon,
      };
    } catch (error) {
      console.error('Error getting coordinates:', error);
      throw new Error('Unable to find destination coordinates');
    }
  }

  static async getCurrentWeather(destination: string): Promise<WeatherData['current']> {
    try {
      const response = await axios.get(
        `${API_CONFIG.openWeather.baseUrl}/weather`,
        {
          params: {
            q: destination,
            appid: API_CONFIG.openWeather.apiKey,
            units: 'metric',
          },
        }
      );

      const data = response.data;
      return {
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        icon: this.getWeatherEmoji(data.weather[0].icon),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      };
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw new Error('Unable to fetch current weather data');
    }
  }

  static async getForecast(destination: string): Promise<WeatherData['forecast']> {
    try {
      const coordinates = await this.getCoordinates(destination);
      
      // Use Open-Meteo as fallback for forecast (free alternative)
      const response = await axios.get(
        `${API_CONFIG.openMeteo.baseUrl}/forecast`,
        {
          params: {
            latitude: coordinates.lat,
            longitude: coordinates.lon,
            daily: 'temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max',
            timezone: 'auto',
            forecast_days: 5,
          },
        }
      );

      const data = response.data.daily;
      return data.time.map((date: string, index: number) => ({
        date,
        high: Math.round(data.temperature_2m_max[index]),
        low: Math.round(data.temperature_2m_min[index]),
        description: this.getWeatherDescription(data.weathercode[index]),
        icon: this.getWeatherEmojiFromCode(data.weathercode[index]),
        precipitation: data.precipitation_probability_max[index] || 0,
      }));
    } catch (error) {
      console.error('Error fetching weather forecast:', error);
      throw new Error('Unable to fetch weather forecast');
    }
  }

  static async getWeatherData(destination: string): Promise<WeatherData> {
    try {
      const [current, forecast] = await Promise.all([
        this.getCurrentWeather(destination),
        this.getForecast(destination),
      ]);

      return { current, forecast };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      // Return fallback data if API fails
      return this.getFallbackWeatherData();
    }
  }

  private static getWeatherEmoji(iconCode: string): string {
    const iconMap: Record<string, string> = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌦️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '❄️', '13n': '❄️',
      '50d': '🌫️', '50n': '🌫️',
    };
    return iconMap[iconCode] || '☀️';
  }

  private static getWeatherEmojiFromCode(code: number): string {
    if (code === 0) return '☀️';
    if (code <= 3) return '⛅';
    if (code <= 48) return '🌫️';
    if (code <= 67) return '🌦️';
    if (code <= 77) return '❄️';
    if (code <= 82) return '🌧️';
    if (code <= 99) return '⛈️';
    return '☀️';
  }

  private static getWeatherDescription(code: number): string {
    const descriptions: Record<number, string> = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      95: 'Thunderstorm',
      96: 'Thunderstorm with hail',
      99: 'Thunderstorm with heavy hail',
    };
    return descriptions[code] || 'Clear sky';
  }

  private static getFallbackWeatherData(): WeatherData {
    return {
      current: {
        temperature: 22,
        description: 'Pleasant weather',
        icon: '☀️',
        humidity: 60,
        windSpeed: 10,
      },
      forecast: Array.from({ length: 5 }, (_, i) => ({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        high: 25 - i,
        low: 15 - i,
        description: 'Partly cloudy',
        icon: '⛅',
        precipitation: 10,
      })),
    };
  }
}