/**
 * Client for communication with Vertex AI / Gemini 1.5 Pro
 */

// Interfaces for API responses
interface VertexAIResponse {
  success: boolean;
  message?: {
    role: string;
    content: string;
  };
  error?: string;
}

interface WeatherRecommendationResponse {
  success: boolean;
  text: string;
  error?: string;
  usingNewAPI?: boolean;
}

// Interfaces for Outfit Designer
export interface OutfitDesignParams {
  festival: string;
  style: string;
  gender: string;
  season: string;
  budget: string;
  preferences: string;
}

export interface OutfitDesignResult {
  success: boolean;
  outfit?: {
    title: string;
    description: string;
    items: Array<{
      name: string;
      description: string;
      estimatedPrice: string;
    }>;
    inspirationPrompt?: string;
  };
  error?: string;
}

/**
 * Sends a message to the Vertex AI / Gemini 1.5 Pro service
 * @param message User message
 * @returns Assistant response or error
 */
export async function sendVertexMessage(message: string): Promise<VertexAIResponse> {
  try {
    const response = await fetch('/api/ai/vertex/message', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: message }),
    });

    if (!response.ok) {
      // Get error details if available
      let errorDetails;
      try {
        errorDetails = await response.json();
      } catch {
        errorDetails = { error: `Error ${response.status}: ${response.statusText}` };
      }
      
      return {
        success: false,
        error: errorDetails.error || `Request error: ${response.status}`,
      };
    }

    const data = await response.json();
    
    if (data && data.text) {
      return {
        success: true,
        message: {
          role: 'assistant',
          content: data.text,
        },
      };
    } else {
      return {
        success: false,
        error: 'Server response does not have the expected format',
      };
    }
  } catch (error) {
    console.error('Error connecting to Vertex AI:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generates an image with Vertex AI / Gemini 1.5 Pro
 * @param prompt Description of the image to generate
 * @returns Image URL or error
 */
export async function generateImage(prompt: string): Promise<{success: boolean, imageUrl?: string, error?: string}> {
  try {
    const response = await fetch('/api/ai/vertex/generate-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Error ${response.status}: ${response.statusText}`,
      };
    }

    const data = await response.json();
    
    if (data && data.imageUrl) {
      return {
        success: true,
        imageUrl: data.imageUrl,
      };
    } else {
      return {
        success: false,
        error: 'Could not generate the image',
      };
    }
  } catch (error) {
    console.error('Error generating image:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generates outfit text based on preferences
 * @param festival Festival name
 * @param style Desired style
 * @param preferences Additional preferences
 * @returns Outfit description or error
 */
export async function generateOutfit(
  festival: string, 
  style: string, 
  preferences: string
): Promise<{success: boolean, description?: string, error?: string}> {
  try {
    const prompt = `Generate an outfit for the ${festival} festival with ${style} style. Additional preferences: ${preferences}`;
    
    const response = await fetch('/api/ai/vertex/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Error ${response.status}: ${response.statusText}`,
      };
    }

    const data = await response.json();
    
    if (data && data.text) {
      return {
        success: true,
        description: data.text,
      };
    } else {
      return {
        success: false,
        error: 'Could not generate the outfit description',
      };
    }
  } catch (error) {
    console.error('Error generating outfit:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generates weather recommendations for festivals
 * @param festival Festival name
 * @param location Festival location
 * @param dates Festival dates
 * @returns Weather recommendations or error
 */
export async function getWeatherRecommendations(
  festival: string,
  location: string,
  dates: string
): Promise<WeatherRecommendationResponse> {
  try {
    const response = await fetch('/api/ai/weather-recommendations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ festival, location, dates }),
    });

    if (!response.ok) {
      // Get error details if available
      let errorDetails;
      try {
        errorDetails = await response.json();
      } catch {
        errorDetails = { error: `Error ${response.status}: ${response.statusText}` };
      }
      
      // Check if there's a fallback response
      if (errorDetails && errorDetails.fallbackResponse && errorDetails.fallbackResponse.text) {
        return {
          success: true,
          text: errorDetails.fallbackResponse.text,
        };
      }
      
      return {
        success: false,
        text: '',
        error: errorDetails.error || `Request error: ${response.status}`,
      };
    }

    const data = await response.json();
    
    if (data && data.text) {
      return {
        success: true,
        text: data.text,
        usingNewAPI: data.usingNewAPI
      };
    } else {
      return {
        success: false,
        text: 'We couldn\'t provide weather recommendations at this time.',
        error: 'Server response does not have the expected format'
      };
    }
  } catch (error) {
    console.error('Error getting weather recommendations:', error);
    return {
      success: false,
      text: 'We couldn\'t provide weather recommendations at this time.',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Test the Vertex AI connection to ensure it's working properly
 * @returns Test connection result
 */
export async function testVertexAIConnection(): Promise<{success: boolean, message: string}> {
  try {
    const response = await fetch('/api/vertex-ai/test', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    
    return {
      success: response.ok,
      message: data.message || 'Connection test completed'
    };
  } catch (error) {
    console.error('Error testing Vertex AI connection:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Generate an advanced outfit design with detailed items and recommendations
 * @param params Outfit design parameters
 * @returns Detailed outfit design result
 */
export async function generateAdvancedOutfitDesign(params: OutfitDesignParams): Promise<OutfitDesignResult> {
  try {
    const response = await fetch('/api/ai/vertex/outfit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Error ${response.status}: ${response.statusText}`,
      };
    }

    const data = await response.json();
    
    if (data && data.outfit) {
      return {
        success: true,
        outfit: data.outfit
      };
    } else {
      return {
        success: false,
        error: 'Could not generate the outfit design'
      };
    }
  } catch (error) {
    console.error('Error generating advanced outfit design:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Generate an image prompt optimized for AI image generators
 * @param description Description of the desired image
 * @param style The visual style to use
 * @returns Optimized image generation prompt
 */
export async function generateImagePrompt(
  description: string,
  style: string = 'realistic'
): Promise<{success: boolean, prompt?: string, error?: string}> {
  try {
    const response = await fetch('/api/ai/vertex/image-prompt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ description, style }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Error ${response.status}: ${response.statusText}`,
      };
    }

    const data = await response.json();
    
    if (data && data.prompt) {
      return {
        success: true,
        prompt: data.prompt
      };
    } else {
      return {
        success: false,
        error: 'Could not generate image prompt'
      };
    }
  } catch (error) {
    console.error('Error generating image prompt:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}