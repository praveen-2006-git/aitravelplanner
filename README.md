# AI-Powered Travel Planner

A comprehensive travel planning application that uses real-time APIs to create personalized itineraries based on user preferences.

## Features

- **Smart Preferences Collection**: Multi-step form for destination, budget, dates, interests, and accommodation preferences
- **Real-Time Weather Data**: Current conditions and 5-day forecast using OpenWeatherMap API
- **Hotel Recommendations**: Budget-optimized accommodations via Hotels4 API (RapidAPI)
- **Local Activities**: Points of interest filtered by user interests using OpenTripMap API
- **Event Discovery**: Local events during travel dates via Eventbrite API
- **Flight Search**: Realistic flight options with pricing (enhanced mock data)
- **Smart Recommendations**: AI-powered suggestions based on weather, budget, and preferences
- **Responsive Design**: Beautiful, mobile-friendly interface with smooth animations

## API Integration

### Required API Keys

1. **OpenWeatherMap API** (Free tier available)
   - Sign up at: https://openweathermap.org/api
   - Get your API key from the dashboard

2. **RapidAPI - Hotels4** (Freemium)
   - Sign up at: https://rapidapi.com/
   - Subscribe to Hotels4 API
   - Get your RapidAPI key

3. **OpenTripMap API** (Free tier available)
   - Sign up at: https://opentripmap.io/
   - Get your API key from the dashboard

4. **Eventbrite API** (Free for public events)
   - Sign up at: https://www.eventbrite.com/platform/
   - Create an app and get your OAuth token

5. **Google Maps API** (Optional, for enhanced mapping)
   - Get API key from Google Cloud Console
   - Enable Maps JavaScript API

### Setup Instructions

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your API keys to the `.env` file:
   ```env
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
   VITE_RAPIDAPI_KEY=your_rapidapi_key_here
   VITE_OPENTRIPMAP_API_KEY=your_opentripmap_api_key_here
   VITE_EVENTBRITE_TOKEN=your_eventbrite_token_here
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## API Fallbacks

The application includes intelligent fallback mechanisms:
- If API keys are missing or APIs fail, the app uses enhanced mock data
- Graceful error handling ensures the app continues to function
- Users receive relevant travel information even without all APIs configured

## Architecture

### Services Layer
- `weatherApi.ts`: OpenWeatherMap integration with Open-Meteo fallback
- `hotelsApi.ts`: Hotels4 API integration with mock fallbacks
- `activitiesApi.ts`: OpenTripMap API with OpenStreetMap geocoding
- `eventsApi.ts`: Eventbrite API integration
- `flightsApi.ts`: Enhanced mock flight data (real APIs require enterprise access)
- `realTimeApi.ts`: Orchestrates all API calls and generates smart recommendations

### Components
- `PreferencesForm`: Multi-step user input collection
- `TravelDashboard`: Main results display
- `WeatherCard`: Weather information and travel tips
- `FlightCard`: Flight options with booking integration
- `HotelCard`: Accommodation recommendations
- `ActivitiesCard`: Local attractions and activities
- `EventsCard`: Local events during travel dates
- `RecommendationsCard`: AI-powered travel insights

## Technologies Used

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Axios** for API requests
- **Lucide React** for icons
- **Vite** for development and building

## Deployment

The application is ready for deployment on platforms like Vercel, Netlify, or any static hosting service. Make sure to configure environment variables in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details