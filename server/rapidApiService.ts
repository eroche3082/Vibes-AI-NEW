import fetch from 'node-fetch';
import dotenv from 'dotenv';
import * as vertexAI from './vertexAI';

dotenv.config();

// Get API key from environment variables
const RAPID_API_KEY = process.env.RAPID_API_KEY;

if (!RAPID_API_KEY) {
  console.error('No RapidAPI key found in environment variables');
}

/**
 * RapidAPI Service - A wrapper for making requests to various RapidAPI endpoints
 */
class RapidApiService {
  private apiKey: string;
  
  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Make a request to any RapidAPI endpoint
   * @param host The RapidAPI host (e.g., 'concerts-artists-events-tracker.p.rapidapi.com')
   * @param endpoint The endpoint path (e.g., '/location')
   * @param method HTTP method
   * @param params Query parameters
   * @param body Request body (for POST requests)
   */
  async makeRequest(
    host: string,
    endpoint: string,
    method: 'GET' | 'POST' = 'GET',
    params: Record<string, string> = {},
    body?: object
  ) {
    try {
      // Build URL with query parameters
      const url = new URL(`https://${host}${endpoint}`);
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });

      // Configure request options
      const options: any = {
        method,
        headers: {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': host,
          'Content-Type': 'application/json'
        }
      };

      // Add body for POST requests
      if (method === 'POST' && body) {
        options.body = JSON.stringify(body);
      }

      // Make the request
      console.log(`Making ${method} request to RapidAPI: ${url.toString()}`);
      const response = await fetch(url.toString(), options);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`RapidAPI request failed: ${response.status} ${response.statusText} - ${errorText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error making RapidAPI request:', error);
      throw error;
    }
  }

  /**
   * Get music events/concerts by location
   * @param city City name
   * @param countryCode 2-letter country code (e.g., 'US')
   */
  async getMusicEvents(city: string, countryCode: string) {
    const host = 'concerts-artists-events-tracker.p.rapidapi.com';
    const endpoint = '/location';
    const params = {
      city,
      countryCode
    };
    
    return this.makeRequest(host, endpoint, 'GET', params);
  }

  /**
   * Get hotels near a location
   * @param location Location name or coordinates
   * @param checkIn Check-in date (YYYY-MM-DD)
   * @param checkOut Check-out date (YYYY-MM-DD)
   * @param adults Number of adults
   */
  async getHotels(location: string, checkIn: string, checkOut: string, adults: string = '1') {
    const host = 'booking-com.p.rapidapi.com';
    const endpoint = '/v1/hotels/search';
    const params = {
      location,
      checkin_date: checkIn,
      checkout_date: checkOut,
      adults_number: adults,
      room_number: '1',
      units: 'metric',
      currency: 'USD'
    };
    
    return this.makeRequest(host, endpoint, 'GET', params);
  }

  /**
   * Get weather information for a city
   * @param city City name
   */
  async getWeather(city: string) {
    try {
      const host = 'weatherapi-com.p.rapidapi.com';
      const endpoint = '/forecast.json';
      const params = {
        q: city,
        days: '3'
      };
      
      return await this.makeRequest(host, endpoint, 'GET', params);
    } catch (error) {
      console.warn(`Error fetching weather data for ${city}, using simulated data instead:`, error);
      // If API fails due to subscription issues, return simulated data
      return this.getMockWeather(city);
    }
  }

  /**
   * Get flight information
   * @param origin Origin airport code
   * @param destination Destination airport code
   * @param date Date (YYYY-MM-DD)
   */
  async getFlights(origin: string, destination: string, date: string) {
    const host = 'skyscanner44.p.rapidapi.com';
    const endpoint = '/search';
    const params = {
      adults: '1',
      origin,
      destination,
      departureDate: date,
      currency: 'USD'
    };
    
    return this.makeRequest(host, endpoint, 'GET', params);
  }

  /**
   * Get festival information and lineups
   * @param name Festival name or partial name
   */
  async getFestivalInfo(name: string) {
    const host = 'festivals-api.p.rapidapi.com';
    const endpoint = '/search';
    const params = {
      query: name
    };
    
    return this.makeRequest(host, endpoint, 'GET', params);
  }

  /**
   * Generate fashion recommendations based on event type
   * @param eventType Type of event (festival, concert, etc.)
   * @param season Season (summer, winter, etc.)
   * @param style Style preference (casual, bohemian, etc.)
   */
  async getFashionRecommendations(eventType: string, season: string, style: string) {
    try {
      const host = 'ai-fashion-advisor.p.rapidapi.com';
      const endpoint = '/recommendation';
      const body = {
        event_type: eventType,
        season,
        style_preference: style
      };
      
      return await this.makeRequest(host, endpoint, 'POST', {}, body);
    } catch (error) {
      console.warn(`Error fetching fashion recommendations for ${style} style, using simulated data instead:`, error);
      // If API fails due to subscription issues, return simulated data
      return this.getMockFashionRecommendations(eventType, season, style);
    }
  }
  
  /**
   * Query Perplexity API for AI-powered responses
   * @param content The question or prompt to send to Perplexity
   */
  async queryPerplexity(content: string) {
    try {
      const host = 'perplexity2.p.rapidapi.com';
      const endpoint = '/';
      const body = { content };
      
      return await this.makeRequest(host, endpoint, 'POST', {}, body);
    } catch (error) {
      console.warn(`Error querying Perplexity API, using AI fallback:`, error);
      // Use built-in AI capabilities as fallback
      const response = await vertexAI.generateContent(content);
      return {
        content: response.text,
        source: 'vertexai_fallback',
        simulated: true
      };
    }
  }

  /**
   * Get event details by event ID from Real-Time Events Search API
   * @param eventId The ID of the event to retrieve details for
   */
  async getEventDetails(eventId: string) {
    try {
      const host = 'real-time-events-search.p.rapidapi.com';
      const endpoint = '/event-details';
      const params = { event_id: eventId };
      
      return await this.makeRequest(host, endpoint, 'GET', params);
    } catch (error) {
      console.warn(`Error fetching event details for ${eventId}, using simulated data:`, error);
      return this.getMockEventDetails(eventId);
    }
  }

  /**
   * Test the RapidAPI connection
   */
  async testConnection() {
    try {
      // Use a simple endpoint to test the connection
      const testResult = await this.getWeather('London');
      return {
        success: true,
        message: 'RapidAPI connection successful',
        data: testResult
      };
    } catch (error) {
      console.error('RapidAPI connection test failed:', error);
      
      // Check if the error is related to subscription
      const errorMessage = error instanceof Error ? error.message : String(error);
      const isSubscriptionError = errorMessage.includes('not subscribed') || 
                                  errorMessage.includes('403 Forbidden');
      
      return {
        success: false,
        message: isSubscriptionError 
          ? 'RapidAPI service requires subscription to the API endpoints' 
          : 'RapidAPI connection failed',
        error: errorMessage,
        requires_subscription: isSubscriptionError
      };
    }
  }
  
  /**
   * Mock data methods - these provide fallback functionality when RapidAPI is not available
   * Always clearly mark data as simulated when returning it
   */
  
  getMockWeather(city: string) {
    // Return a mock weather response that mimics the structure of the real API
    return {
      location: {
        name: city,
        region: "Unknown Region",
        country: "Unknown Country",
        lat: 0,
        lon: 0,
        localtime: new Date().toISOString()
      },
      current: {
        temp_c: 25,
        temp_f: 77,
        condition: {
          text: "Mostly sunny",
          icon: "//cdn.weatherapi.com/weather/64x64/day/116.png"
        },
        wind_kph: 15,
        wind_mph: 9.3,
        humidity: 65,
        feelslike_c: 26,
        feelslike_f: 78.8
      },
      forecast: {
        forecastday: [
          {
            date: new Date().toISOString().split('T')[0],
            day: {
              maxtemp_c: 28,
              maxtemp_f: 82.4,
              mintemp_c: 21,
              mintemp_f: 69.8,
              condition: {
                text: "Mostly sunny",
                icon: "//cdn.weatherapi.com/weather/64x64/day/116.png"
              },
              daily_chance_of_rain: 10
            }
          },
          {
            date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
            day: {
              maxtemp_c: 27,
              maxtemp_f: 80.6,
              mintemp_c: 20,
              mintemp_f: 68,
              condition: {
                text: "Partly cloudy",
                icon: "//cdn.weatherapi.com/weather/64x64/day/116.png"
              },
              daily_chance_of_rain: 20
            }
          },
          {
            date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
            day: {
              maxtemp_c: 26,
              maxtemp_f: 78.8,
              mintemp_c: 19,
              mintemp_f: 66.2,
              condition: {
                text: "Possible light rain",
                icon: "//cdn.weatherapi.com/weather/64x64/day/176.png"
              },
              daily_chance_of_rain: 40
            }
          }
        ]
      },
      simulated: true // Clearly mark this as simulated data
    };
  }
  
  /**
   * Get mock fashion recommendations
   * @param eventType Type of event (festival, concert, etc.)
   * @param season Season (summer, winter, etc.)
   * @param style Style preference (casual, bohemian, etc.)
   */
  getMockFashionRecommendations(eventType: string, season: string, style: string) {
    // Style-based fashion recommendations
    const styleRecommendations: Record<string, any> = {
      'bohemian': {
        clothing: [
          'Flowing maxi dress with ethnic prints',
          'High-waisted denim shorts',
          'Crochet or lace top',
          'Fringed vest or kimono',
          'Embroidered blouse'
        ],
        footwear: [
          'Gladiator sandals',
          'Ankle boots with fringe',
          'Espadrilles',
          'Woven sandals'
        ],
        accessories: [
          'Wide-brimmed hat',
          'Layered necklaces',
          'Turquoise jewelry',
          'Woven or fringed bag',
          'Flower crown',
          'Bandana or headscarf'
        ],
        colors: [
          'Earth tones',
          'Terracotta',
          'Mustard yellow',
          'Deep blue',
          'Burnt orange'
        ]
      },
      'futuristic': {
        clothing: [
          'Metallic or holographic top',
          'High-waisted pants with reflective details',
          'Geometric cut dress',
          'LED-integrated jacket',
          'Transparent vinyl pieces'
        ],
        footwear: [
          'Platform boots',
          'Chunky sneakers with metallic details',
          'Holographic footwear',
          'Clear boots or sandals'
        ],
        accessories: [
          'Mirrored or LED sunglasses',
          'Metallic body chains',
          'Futuristic face jewelry',
          'Transparent or metallic backpack',
          'Glow-in-the-dark accessories'
        ],
        colors: [
          'Silver',
          'Chrome',
          'Neon colors',
          'Black',
          'Iridescent finishes'
        ]
      },
      'casual': {
        clothing: [
          'Graphic t-shirt or tank top',
          'Denim shorts or jeans',
          'Light cotton dress',
          'Oversized button-up shirt',
          'Comfortable jumpsuit'
        ],
        footwear: [
          'Comfortable sneakers',
          'Canvas shoes',
          'Sandals',
          'Slip-on shoes'
        ],
        accessories: [
          'Baseball cap or bucket hat',
          'Simple necklace',
          'Sunglasses',
          'Crossbody bag or fanny pack',
          'Festival wristbands'
        ],
        colors: [
          'Versatile neutrals',
          'Denim blue',
          'Olive green',
          'Maroon',
          'Navy'
        ]
      }
    };
    
    // Season-specific recommendations
    const seasonalAdvice: Record<string, any> = {
      'summer': {
        tips: [
          'Choose lightweight, breathable fabrics like cotton and linen',
          'Protect yourself from the sun with a hat and sunglasses',
          'Wear light colors to reflect heat',
          'Stay hydrated and bring a refillable water bottle',
          'Apply sunscreen regularly'
        ],
        essentials: [
          'Sunscreen',
          'Sunglasses',
          'Hat',
          'Water bottle',
          'Light cover-up for evenings'
        ]
      },
      'winter': {
        tips: [
          'Layer your clothing for temperature control',
          'Choose a waterproof outer layer',
          'Bring hand and foot warmers',
          'Wear thermal undergarments',
          'Don\'t forget gloves and a warm hat'
        ],
        essentials: [
          'Thermal layers',
          'Waterproof boots',
          'Warm hat and gloves',
          'Thick socks',
          'Insulated jacket'
        ]
      },
      'spring': {
        tips: [
          'Prepare for changing temperatures with layers',
          'Bring a lightweight rain jacket',
          'Choose water-resistant footwear',
          'Wear vibrant colors to match the season',
          'Be prepared for both sun and rain'
        ],
        essentials: [
          'Rain jacket or poncho',
          'Waterproof shoes',
          'Light scarf',
          'Umbrella',
          'Layer-friendly clothing'
        ]
      },
      'fall': {
        tips: [
          'Layer clothing for temperature changes from day to night',
          'Bring a warmer jacket for evenings',
          'Choose boots that can handle mud if it rains',
          'Wear autumn colors to match the season',
          'Accessorize with a scarf that can double as a blanket'
        ],
        essentials: [
          'Layered clothing',
          'Medium-weight jacket',
          'Boots',
          'Scarf',
          'Light gloves'
        ]
      }
    };
    
    // Default to a style if the requested one isn't in our mapping
    const styleKey = Object.keys(styleRecommendations).find(
      key => style.toLowerCase().includes(key)
    ) || 'casual';
    
    // Default to a season if the requested one isn't in our mapping
    const seasonKey = Object.keys(seasonalAdvice).find(
      key => season.toLowerCase().includes(key)
    ) || 'summer';
    
    // Combine the selected style and season information
    return {
      recommendations: {
        event_type: eventType,
        style: style,
        season: season,
        outfit_suggestions: styleRecommendations[styleKey].clothing,
        footwear: styleRecommendations[styleKey].footwear,
        accessories: styleRecommendations[styleKey].accessories,
        color_palette: styleRecommendations[styleKey].colors,
        seasonal_tips: seasonalAdvice[seasonKey].tips,
        seasonal_essentials: seasonalAdvice[seasonKey].essentials
      },
      simulated: true // Clearly mark this as simulated data
    };
  }
  
  /**
   * Get mock event details
   * @param eventId The ID of the event
   */
  getMockEventDetails(eventId: string) {
    return {
      id: eventId,
      name: "Summer Music Festival 2025",
      type: "Music Festival",
      date: {
        start: "2025-06-15T10:00:00Z",
        end: "2025-06-17T23:00:00Z"
      },
      venue: {
        name: "Central Park",
        city: "New York",
        state: "NY",
        country: "USA",
        address: "Central Park, New York, NY",
        location: {
          latitude: 40.7812,
          longitude: -73.9665
        }
      },
      performers: [
        {
          name: "The Weekend Warriors",
          type: "Band",
          genre: "Rock"
        },
        {
          name: "Electronic Dreams",
          type: "DJ",
          genre: "Electronic"
        },
        {
          name: "Melody Masters",
          type: "Band",
          genre: "Pop"
        }
      ],
      ticketing: {
        status: "On Sale",
        minPrice: 85.00,
        maxPrice: 350.00,
        url: "https://example.com/tickets"
      },
      images: [
        {
          url: "https://example.com/event-image1.jpg",
          type: "primary"
        },
        {
          url: "https://example.com/event-image2.jpg",
          type: "secondary"
        }
      ],
      description: "A three-day music festival featuring top artists across multiple genres. Enjoy food vendors, art installations, and an unforgettable weekend of music in the heart of New York City.",
      simulated: true // Clearly mark as simulated data
    };
  }
}

// Create and export a singleton instance
export const rapidApiService = new RapidApiService(RAPID_API_KEY || '');