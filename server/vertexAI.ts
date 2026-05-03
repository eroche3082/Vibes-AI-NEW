import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';

// Read credentials from JSON file
let serviceAccount: { project_id: string } = { project_id: 'vibra-ai-1' };
try {
  const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || 'vibra-ai-1-6bcbf5512720.json';
  const fullPath = path.resolve(process.cwd(), credentialsPath);
  if (fs.existsSync(fullPath)) {
    const jsonContent = fs.readFileSync(fullPath, 'utf8');
    serviceAccount = JSON.parse(jsonContent);
    console.log(`Credentials successfully loaded for project: ${serviceAccount.project_id}`);
  } else {
    console.warn(`Credentials file not found at: ${fullPath}`);
  }
} catch (error) {
  console.error("Error loading credentials file:", error);
}

// Google API keys from environment variables
const API_KEY = process.env.GOOGLE_API_KEY || '';
const NEW_API_KEY = process.env.GOOGLE_NEW_API_KEY || '';
const GROUP2_API_KEY = process.env.GOOGLE_GROUP2_API_KEY || '';

if (!API_KEY) {
  console.warn('Missing GOOGLE_API_KEY environment variable. Gemini/YouTube/Vision/Speech functionality may be unavailable.');
}
if (!NEW_API_KEY) {
  console.warn('Missing GOOGLE_NEW_API_KEY environment variable. Additional Gemini features may be unavailable.');
}
if (!GROUP2_API_KEY) {
  console.warn('Missing GOOGLE_GROUP2_API_KEY environment variable. YouTube/Vision/Speech-to-Text/TTS functionality may be unavailable.');
}

// YouTube API Base URL
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

// Vision API Base URL
const VISION_API_BASE = 'https://vision.googleapis.com/v1/images:annotate';

// Text-to-Speech API Base URL
const TTS_API_BASE = 'https://texttospeech.googleapis.com/v1/text:synthesize';

// Speech-to-Text API Base URL
const STT_API_BASE = 'https://speech.googleapis.com/v1/speech:recognize';

const PROJECT_ID = serviceAccount.project_id || process.env.GOOGLE_CLOUD_PROJECT_ID || 'vibra-ai-1';
const REGION = process.env.VERTEX_AI_REGION || 'us-central1';

// Available Gemini models - Using confirmed working models
const MODEL_NAME = 'gemini-1.5-pro';  // Use stable version as primary
const MULTIMODAL_MODEL = 'gemini-1.5-pro'; // For multimodal content (images)
const FALLBACK_MODEL = 'gemini-pro';  // Fallback to older model if needed

// URLs for Vertex AI
const VERTEX_API_URL = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MODEL_NAME}:predict`;
const VERTEX_VISION_API_URL = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MULTIMODAL_MODEL}:predict`;
const VERTEX_FALLBACK_API_URL = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${FALLBACK_MODEL}:predict`;

// URLs for direct Gemini API (using as fallback)
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;
const GEMINI_VISION_API_URL = `https://generativelanguage.googleapis.com/v1/models/${MULTIMODAL_MODEL}:generateContent?key=${API_KEY}`;
const GEMINI_FALLBACK_API_URL = `https://generativelanguage.googleapis.com/v1/models/${FALLBACK_MODEL}:generateContent?key=${API_KEY}`;

// URLs for new features using the new API key
const NEW_GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/${MODEL_NAME}:generateContent?key=${NEW_API_KEY}`;
const NEW_GEMINI_VISION_API_URL = `https://generativelanguage.googleapis.com/v1/models/${MULTIMODAL_MODEL}:generateContent?key=${NEW_API_KEY}`;

// Default configuration for requests - Optimized for fast responses
const DEFAULT_CONFIG = {
  temperature: 0.7,
  topP: 0.8,
  topK: 40,
  maxOutputTokens: 1000, // Limiting tokens for faster responses
};

// Type definitions for Gemini API response
interface GeminiPart {
  text: string;
}

interface GeminiContent {
  parts: GeminiPart[];
  role?: string;
}

interface GeminiCandidate {
  content: GeminiContent;
  finishReason: string;
  index: number;
  safetyRatings: any[];
}

interface GeminiResponse {
  candidates: GeminiCandidate[];
  promptFeedback?: any;
}

/**
 * Generate content using Gemini API directly
 */
export async function generateContent(prompt: string) {
  // Try to use Gemini 2.5 Pro directly through Gemini API
  try {
    console.log(`Attempting to generate content with ${MODEL_NAME} via Gemini API...`);
    
    // Display relevant debugging information
    console.log(`API Key: ${API_KEY ? 'Configured' : 'Not configured'}`);
    
    // Reconstruct the URL with the current API key to make sure
    const geminiUrl = `https://generativelanguage.googleapis.com/v1/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;
    console.log(`Reconstructed URL (first 70 characters): ${geminiUrl.substring(0, 70)}...`);

    // Format for direct Gemini API
    const payload = {
      contents: [{ 
        parts: [{ text: prompt }]
      }],
      generationConfig: DEFAULT_CONFIG
    };
    
    // Configure headers for Gemini API
    const headers = {
      'Content-Type': 'application/json'
    };
    
    // URL for the request - use the reconstructed URL
    console.log(`Connecting to reconstructed URL`);
    const GEMINI_URL_ACTUAL = geminiUrl;
    
    // Call Gemini API directly
    const response = await fetch(GEMINI_URL_ACTUAL, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    
    if (response.ok) {
      const data = await response.json() as GeminiResponse;
      
      // Extract text from the response
      let responseText = "Could not retrieve text from the response";
      
      try {
        // Check if we have candidates in the response
        if (data && data.candidates && data.candidates.length > 0 && 
            data.candidates[0].content && data.candidates[0].content.parts && 
            data.candidates[0].content.parts.length > 0) {
            
          responseText = data.candidates[0].content.parts[0].text;
        } else {
          responseText = "Empty response or unexpected format";
          console.warn("Response with unexpected format:", JSON.stringify(data));
        }
      } catch (err) {
        console.warn("Error extracting text from the response:", err);
      }
      
      return {
        success: true,
        text: responseText,
        model: MODEL_NAME,
        responseData: data
      };
    } else {
      // If there's an error with the main model, capture the error and try with the alternative
      const errorText = await response.text();
      console.warn(`Error with ${MODEL_NAME}: ${errorText}`);
      
      // Try with the alternative model
      console.log(`Trying with alternative model ${FALLBACK_MODEL}...`);
      
      // Reconstruct the fallback URL with the current API key
      const fallbackUrl = `https://generativelanguage.googleapis.com/v1/models/${FALLBACK_MODEL}:generateContent?key=${API_KEY}`;
      console.log(`Reconstructed fallback URL (first 70 characters): ${fallbackUrl.substring(0, 70)}...`);
      
      const fallbackResponse = await fetch(fallbackUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });
      
      if (fallbackResponse.ok) {
        const fallbackData = await fallbackResponse.json() as GeminiResponse;
        let fallbackText = "Could not retrieve text from the alternative model response";
        
        try {
          if (fallbackData && fallbackData.candidates && fallbackData.candidates.length > 0 && 
              fallbackData.candidates[0].content && fallbackData.candidates[0].content.parts && 
              fallbackData.candidates[0].content.parts.length > 0) {
              
            fallbackText = fallbackData.candidates[0].content.parts[0].text;
          } else {
            fallbackText = "Empty response or unexpected format (alternative model)";
            console.warn("Alternative response with unexpected format:", JSON.stringify(fallbackData));
          }
        } catch (err) {
          console.warn("Error extracting text from the alternative response:", err);
        }
        
        return {
          success: true,
          text: fallbackText,
          model: FALLBACK_MODEL,
          responseData: fallbackData,
          usingFallback: true
        };
      } else {
        // If both models fail, throw an error with diagnostic information
        const fallbackErrorText = await fallbackResponse.text();
        throw new Error(`Both models failed. Last error: ${fallbackErrorText}`);
      }
    }
  } catch (error: any) {
    console.error("Error in generateContent with all models attempted:", error);
    return {
      success: false,
      text: "Error generating content with Gemini API.",
      error: error?.message || "Unknown error"
    };
  }
}

/**
 * Test the connection with Gemini API
 */
export async function testConnection() {
  try {
    const response = await generateContent("Respond with 'OK' if this Gemini API connection is working correctly. Identify yourself by indicating which model you are.");
    
    // Determine if the primary or alternative model is being used
    const modelUsed = response.usingFallback ? FALLBACK_MODEL : MODEL_NAME;
    
    return {
      success: response.success,
      message: response.success 
        ? `Successful connection with Gemini API. Model: ${modelUsed}` 
        : `Error: ${response.error || "Unknown error"}`,
      model: modelUsed,
      text: response.text,
      usingFallback: response.usingFallback || false
    };
  } catch (error: any) {
    console.error("Error in testConnection with Gemini API:", error);
    return {
      success: false,
      message: `Error connecting to Gemini API: ${error?.message || "Unknown error"}`,
      model: MODEL_NAME,
      text: null
    };
  }
}

/**
 * Generate a festival outfit design based on parameters
 * @param festival Name of the festival
 * @param style Desired style (boho, futuristic, etc.)
 * @param budget Available budget
 * @param preferences Additional preferences
 */
export async function generateOutfitDesign(
  festival: string,
  style: string,
  budget?: string,
  preferences?: string
) {
  const prompt = `
Act as a costume designer for music festivals.
Generate a detailed design for the festival: ${festival}.
Required style: ${style}
${budget ? `Budget: ${budget}` : ''}
${preferences ? `Additional preferences: ${preferences}` : ''}

Specify in your response:
1. Detailed list of clothing items and accessories
2. Color combination with hexadecimal codes
3. Where to get each garment (specific stores)
4. Approximate budget per piece
5. Tips for personalizing the look

IMPORTANT: Adapt the look to the festival environment and keep the ${style} style as the main focus.
Provide direct and applicable responses, without unnecessary introductions.
`.trim();

  return await generateContent(prompt);
}

/**
 * Function to generate responses to user questions about festivals and fashion
 * @param prompt The user's question or request
 */
export async function generateAssistantResponse(prompt: string) {
  const assistantPrompt = `
You are Vibra AI, an expert assistant in music festivals, festival fashion, audiovisual experiences, and music culture.
Respond to this user question or request:

"${prompt}"

If the request is related to festivals, music, fashion, or audiovisual experiences, respond with your expert knowledge.
If fashion or outfit recommendations are requested, be specific with brand names, styles, and accessories.
If the question is about a specific festival, mention dates, locations, relevant artists, and practical tips.
For questions about music genres, explain characteristics, representative artists, and historical evolution.

Maintain an enthusiastic, youthful tone oriented towards festival culture.
Organize your response in sections when appropriate to facilitate reading.

IMPORTANT: If the request is not related to festivals, music, fashion, or audiovisual experiences, respond:
"As Vibra AI, I specialize in music festivals, festival fashion, and music culture. Is there anything about these topics I can help you with?"
`.trim();

  return await generateContent(assistantPrompt);
}

/**
 * Generate a prompt for creating festival-related images
 * @param description User's description for the desired image
 */
export async function generateImagePrompt(description: string) {
  const imagePromptTemplate = `
Create a detailed prompt to generate a high-quality image related to:

"${description}"

The prompt must include:
1. Detailed visual description of the scene, people, and objects
2. Specific artistic styles (photorealistic, illustration, etc.)
3. Lighting and atmosphere
4. Predominant colors and palette
5. Perspective and camera angle

Make sure the prompt is optimized for image generation and contains enough details to create a coherent visual representation.
Keep the focus on music festivals, festival fashion, or audiovisual experiences.

RESPOND ONLY WITH THE PROMPT, without additional introductions or explanations.
`.trim();

  const response = await generateContent(imagePromptTemplate);
  
  if (response.success) {
    return {
      success: true,
      prompt: response.text,
    };
  } else {
    return {
      success: false,
      error: response.error || "Error generating the image prompt",
    };
  }
}

/**
 * Generate festival weather recommendations using the new API key
 * @param festival Name of the festival
 * @param location Location of the festival
 * @param dates Dates of the festival
 */
export async function generateFestivalWeatherRecommendations(
  festival: string,
  location: string,
  dates: string,
  weatherData?: any
) {
  // Build a prompt that integrates real weather data if available
  let prompt = `
You are a festival planning assistant with weather expertise. Based on the following festival information:

Festival: ${festival}
Location: ${location}
Dates: ${dates}
`;

  // Add weather data to the prompt if provided
  if (weatherData) {
    prompt += `
Current Weather Conditions from RapidAPI:
- Temperature: ${weatherData.current.temp_c}°C / ${weatherData.current.temp_f}°F
- Conditions: ${weatherData.current.condition.text}
- Humidity: ${weatherData.current.humidity}%
- Wind: ${weatherData.current.wind_kph} km/h

Forecast for the next few days:
`;
    
    // Add forecast data if available
    if (weatherData.forecast && weatherData.forecast.forecastday) {
      weatherData.forecast.forecastday.forEach((day: any, index: number) => {
        prompt += `Day ${index + 1}: ${day.date}, ${day.day.condition.text}, ${day.day.mintemp_c}-${day.day.maxtemp_c}°C, ${day.day.daily_chance_of_rain}% chance of rain\n`;
      });
    }
  }

  // Add the analysis request to the prompt
  prompt += `
Provide a detailed analysis of:

1. Expected weather conditions during the festival period
2. Clothing recommendations based on weather forecasts
3. Essential items attendees should pack
4. Weather contingency plans for festival-goers
5. Best times of day for different activities based on expected conditions

Format your response in clear sections with practical recommendations. 
Be specific about appropriate clothing, accessories, and safety measures related to the expected weather conditions.
Focus on helping festival attendees prepare appropriately while still enjoying the festival atmosphere.
`.trim();

  try {
    // Using the new API key for this feature
    const payload = {
      contents: [{ 
        parts: [{ text: prompt }]
      }],
      generationConfig: DEFAULT_CONFIG
    };
    
    const headers = {
      'Content-Type': 'application/json'
    };
    
    console.log(`Using new API key for festival weather recommendations...`);
    
    const response = await fetch(NEW_GEMINI_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    
    if (response.ok) {
      const data = await response.json() as GeminiResponse;
      
      let responseText = "Could not retrieve weather recommendations";
      
      try {
        if (data && data.candidates && data.candidates.length > 0 && 
            data.candidates[0].content && data.candidates[0].content.parts && 
            data.candidates[0].content.parts.length > 0) {
            
          responseText = data.candidates[0].content.parts[0].text;
        } else {
          responseText = "Empty weather recommendations response or unexpected format";
          console.warn("Weather recommendations response with unexpected format:", JSON.stringify(data));
        }
      } catch (err) {
        console.warn("Error extracting text from weather recommendations response:", err);
      }
      
      return {
        success: true,
        text: responseText,
        model: MODEL_NAME,
        usingNewAPI: true
      };
    } else {
      const errorText = await response.text();
      throw new Error(`Error fetching weather recommendations: ${errorText}`);
    }
  } catch (error: any) {
    console.error("Error generating festival weather recommendations:", error);
    return {
      success: false,
      text: "We couldn't provide weather recommendations at this time. Please check a weather service for the festival location.",
      error: error?.message || "Unknown error with weather recommendations"
    };
  }
}

/**
 * Search for festival videos on YouTube using the YouTube Data API
 * @param query Search query for festival videos
 * @param maxResults Maximum number of results to return (default: 5)
 */
export async function searchFestivalVideos(query: string, maxResults: number = 5) {
  try {
    // Use YouTube Data API to search for videos
    const searchUrl = `${YOUTUBE_API_BASE}/search?part=snippet&q=${encodeURIComponent(query)}&maxResults=${maxResults}&type=video&key=${GROUP2_API_KEY}`;
    
    console.log(`Searching YouTube for festival videos: ${query}`);
    
    const response = await fetch(searchUrl);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`YouTube API error: ${errorText}`);
    }
    
    const searchData = await response.json() as { 
      items?: Array<{
        id: { videoId: string },
        snippet: {
          title: string,
          description: string,
          thumbnails: {
            high?: { url: string },
            default?: { url: string }
          },
          publishedAt: string,
          channelTitle: string
        }
      }>
    };
    
    if (!searchData.items || !Array.isArray(searchData.items)) {
      throw new Error('Invalid response from YouTube API');
    }
    
    // Extract relevant video information
    const videos = searchData.items.map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnailUrl: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
      publishedAt: item.snippet.publishedAt,
      channelTitle: item.snippet.channelTitle
    }));
    
    return {
      success: true,
      videos,
      resultsCount: videos.length
    };
  } catch (error: any) {
    console.error("Error searching for festival videos:", error);
    return {
      success: false,
      videos: [],
      error: error?.message || "An error occurred while searching for festival videos"
    };
  }
}

/**
 * Convert speech to text using Google Cloud Speech-to-Text API
 * @param audioContent Base64-encoded audio content
 * @param languageCode The language code (default: 'en-US')
 * @param sampleRateHertz The sample rate in Hertz (default: 44100)
 */
export async function speechToText(
  audioContent: string,
  languageCode: string = 'en-US',
  sampleRateHertz: number = 44100
) {
  try {
    // Prepare the request for Speech-to-Text API
    const payload = {
      config: {
        encoding: 'LINEAR16',
        sampleRateHertz: sampleRateHertz,
        languageCode: languageCode,
        enableAutomaticPunctuation: true,
        model: 'default',
        useEnhanced: true,
      },
      audio: {
        content: audioContent
      }
    };
    
    const headers = {
      'Content-Type': 'application/json'
    };
    
    console.log(`Converting speech to text with language ${languageCode}`);
    
    // Make the API call
    const response = await fetch(`${STT_API_BASE}?key=${GROUP2_API_KEY}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Speech-to-Text API error: ${errorText}`);
    }
    
    interface SpeechResponse {
      results?: Array<{
        alternatives?: Array<{
          transcript: string;
          confidence: number;
        }>;
      }>;
    }
    
    const data = await response.json() as SpeechResponse;
    
    if (!data.results || data.results.length === 0) {
      return {
        success: true,
        transcript: '',
        message: 'No speech detected',
        confidence: 0
      };
    }
    
    const transcript = data.results
      .map(result => {
        if (result.alternatives && result.alternatives.length > 0) {
          return result.alternatives[0].transcript;
        }
        return '';
      })
      .join(' ')
      .trim();
    
    const confidence = data.results[0]?.alternatives?.[0]?.confidence || 0;
    
    return {
      success: true,
      transcript,
      confidence,
      languageCode
    };
  } catch (error: any) {
    console.error("Error converting speech to text:", error);
    return {
      success: false,
      error: error?.message || "An error occurred during speech-to-text conversion"
    };
  }
}

export async function textToSpeech(
  text: string,
  voice: string = 'en-US-Standard-D',
  languageCode: string = 'en-US',
  gender: 'MALE' | 'FEMALE' | 'NEUTRAL' = 'MALE'
) {
  try {
    // Prepare the request for Text-to-Speech API
    const payload = {
      input: {
        text: text
      },
      voice: {
        languageCode: languageCode,
        name: voice,
        ssmlGender: gender
      },
      audioConfig: {
        audioEncoding: 'MP3'
      }
    };
    
    const headers = {
      'Content-Type': 'application/json'
    };
    
    console.log(`Converting text to speech with voice ${voice}`);
    
    // Make the API call
    const response = await fetch(`${TTS_API_BASE}?key=${GROUP2_API_KEY}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Text-to-Speech API error: ${errorText}`);
    }
    
    const data = await response.json() as { audioContent?: string };
    
    if (!data.audioContent) {
      throw new Error('Invalid response from Text-to-Speech API');
    }
    
    return {
      success: true,
      audioContent: data.audioContent, // Base64 encoded audio
      format: 'MP3',
      voice,
      languageCode
    };
  } catch (error: any) {
    console.error("Error converting text to speech:", error);
    return {
      success: false,
      error: error?.message || "An error occurred during text-to-speech conversion"
    };
  }
}

export async function analyzeFestivalImage(imageUrl: string) {
  try {
    // Prepare the request for Vision API
    const payload = {
      requests: [
        {
          image: {
            source: {
              imageUri: imageUrl
            }
          },
          features: [
            { type: 'LABEL_DETECTION', maxResults: 10 },
            { type: 'OBJECT_LOCALIZATION', maxResults: 10 },
            { type: 'IMAGE_PROPERTIES' },
            { type: 'SAFE_SEARCH_DETECTION' }
          ]
        }
      ]
    };
    
    const headers = {
      'Content-Type': 'application/json'
    };
    
    console.log(`Analyzing festival image with Vision AI: ${imageUrl}`);
    
    // Make the API call
    const response = await fetch(`${VISION_API_BASE}?key=${GROUP2_API_KEY}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Vision API error: ${errorText}`);
    }
    
    interface VisionResponse {
      responses: Array<{
        labelAnnotations?: Array<{ description: string }>,
        localizedObjectAnnotations?: Array<{ name: string }>,
        imagePropertiesAnnotation?: {
          dominantColors?: {
            colors?: Array<{
              color: { red: number, green: number, blue: number },
              score: number,
              pixelFraction: number
            }>
          }
        },
        safeSearchAnnotation?: any
      }>
    }
    
    const analysisData = await response.json() as VisionResponse;
    
    if (!analysisData.responses || !analysisData.responses[0]) {
      throw new Error('Invalid response from Vision API');
    }
    
    const analysis = analysisData.responses[0];
    
    // Generate AI insights about the image using the Vision API results
    const insightPrompt = `
Based on this image analysis of a music festival:

Labels detected: ${analysis.labelAnnotations?.map((label: any) => label.description).join(', ') || 'None'}
Objects detected: ${analysis.localizedObjectAnnotations?.map((obj: any) => obj.name).join(', ') || 'None'}
Dominant colors: ${analysis.imagePropertiesAnnotation?.dominantColors?.colors?.slice(0, 3).map((color: any) => 
  `rgb(${Math.round(color.color.red)}, ${Math.round(color.color.green)}, ${Math.round(color.color.blue)})`
).join(', ') || 'None'}

Provide concise insights about:
1. What type of festival this appears to be
2. The likely atmosphere and energy level
3. Fashion and style elements visible in the image
4. Any notable production or stage design elements
5. Recommendations for similar festivals fans might enjoy

Keep your response short and focused on these aspects.
`.trim();
    
    // Use Gemini to generate insights from the analysis
    const insightsResponse = await generateContent(insightPrompt);
    
    return {
      success: true,
      rawAnalysis: {
        labels: analysis.labelAnnotations || [],
        objects: analysis.localizedObjectAnnotations || [],
        colors: analysis.imagePropertiesAnnotation?.dominantColors?.colors || [],
        safeSearch: analysis.safeSearchAnnotation || {}
      },
      insights: insightsResponse.text,
      apiUsed: 'Vision AI + Gemini'
    };
  } catch (error: any) {
    console.error("Error analyzing festival image:", error);
    return {
      success: false,
      error: error?.message || "An error occurred while analyzing the festival image"
    };
  }
}