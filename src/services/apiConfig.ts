export const API_CONFIG = {
  openWeather: {
    baseUrl: import.meta.env.VITE_OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5',
    apiKey: import.meta.env.VITE_OPENWEATHER_API_KEY,
  },
  hotels: {
    baseUrl: import.meta.env.VITE_HOTELS_API_BASE_URL || 'https://hotels4.p.rapidapi.com',
    rapidApiKey: import.meta.env.VITE_RAPIDAPI_KEY,
  },
  openTripMap: {
    baseUrl: import.meta.env.VITE_OPENTRIPMAP_BASE_URL || 'https://api.opentripmap.com/0.1/en',
    apiKey: import.meta.env.VITE_OPENTRIPMAP_API_KEY,
  },
  eventbrite: {
    baseUrl: import.meta.env.VITE_EVENTBRITE_BASE_URL || 'https://www.eventbriteapi.com/v3',
    token: import.meta.env.VITE_EVENTBRITE_TOKEN,
  },
  openMeteo: {
    baseUrl: import.meta.env.VITE_OPEN_METEO_BASE_URL || 'https://api.open-meteo.com/v1',
  },
  googleMaps: {
    apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  },
};

export const API_HEADERS = {
  rapidApi: {
    'X-RapidAPI-Key': API_CONFIG.hotels.rapidApiKey,
    'X-RapidAPI-Host': 'hotels4.p.rapidapi.com',
  },
  eventbrite: {
    'Authorization': `Bearer ${API_CONFIG.eventbrite.token}`,
  },
};