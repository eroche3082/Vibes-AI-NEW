import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

// Get API key from environment variables
const apiKey = process.env.GEMINI_API_KEY || process.env.VERTEX_AI_API_KEY || process.env.GOOGLE_API_KEY || '';

if (!apiKey) {
  console.error('No Gemini API key found in environment variables');
}

interface GeminiRequestOptions {
  model?: string;
  temperature?: number;
  topP?: number;
  topK?: number;
  maxOutputTokens?: number;
}

interface GeminiMessagePart {
  text: string;
}

interface GeminiMessage {
  role: 'user' | 'model' | 'system';
  parts: GeminiMessagePart[];
}

// Define response types for type safety
interface GeminiCandidate {
  content: {
    parts: { text: string }[];
  };
  finishReason: string;
}

interface GeminiResponse {
  candidates?: GeminiCandidate[];
  promptFeedback?: unknown;
}

// Basic wrapper around the Gemini API
class GeminiWrapper {
  private apiKey: string;
  private defaultModel: string;
  private baseUrl: string;
  private projectId: string;

  constructor(
    apiKey: string,
    defaultModel: string = 'gemini-1.5-pro', // Update to use 1.5-pro as default
    baseUrl: string = 'https://generativelanguage.googleapis.com/v1/models',
    projectId: string = 'erudite-creek-431302-q3' // Use the correct project ID
  ) {
    this.apiKey = apiKey;
    this.defaultModel = defaultModel;
    this.projectId = projectId;
    this.baseUrl = baseUrl;
  }

  // Generate content with a single prompt
  async generateContent(
    prompt: string,
    options: GeminiRequestOptions = {}
  ): Promise<GeminiResponse> {
    const model = options.model || this.defaultModel;
    const url = `${this.baseUrl}/${model}:generateContent?key=${this.apiKey}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt }
              ]
            }
          ],
          generationConfig: {
            temperature: options.temperature || 0.2,
            topP: options.topP || 0.8,
            topK: options.topK || 40,
            maxOutputTokens: options.maxOutputTokens || 2048,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API error: ${JSON.stringify(errorData)}`);
      }

      const data = await response.json() as GeminiResponse;
      return data;
    } catch (error) {
      console.error('Error in Gemini API call:', error);
      // Return an empty response object when there's an error
      return {};
    }
  }

  // Chat with message history
  async chat(
    messages: GeminiMessage[],
    options: GeminiRequestOptions = {}
  ): Promise<GeminiResponse> {
    const model = options.model || this.defaultModel;
    const url = `${this.baseUrl}/${model}:generateContent?key=${this.apiKey}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: messages,
          generationConfig: {
            temperature: options.temperature || 0.2,
            topP: options.topP || 0.8,
            topK: options.topK || 40,
            maxOutputTokens: options.maxOutputTokens || 2048,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API error: ${JSON.stringify(errorData)}`);
      }

      const data = await response.json() as GeminiResponse;
      return data;
    } catch (error) {
      console.error('Error in Gemini chat API call:', error);
      // Return an empty response object when there's an error
      return {};
    }
  }

  // Test the API connection
  async testConnection(
    testPrompt: string = "Hello, this is a test message to verify the API connection.",
    model: string = 'gemini-1.5-pro'  // Updated to use 1.5-pro as the default test model
  ): Promise<boolean> {
    try {
      const response = await this.generateContent(testPrompt, { model });
      // Add type assertion to handle empty response
      return response && 
             'candidates' in response && 
             Array.isArray(response.candidates) && 
             response.candidates.length > 0;
    } catch (error) {
      console.error(`Connection test failed for model ${model}:`, error);
      return false;
    }
  }

  // Try multiple models until one works
  async testMultipleModels(): Promise<string | null> {
    const modelsToTry = [
      'gemini-1.5-pro',               // Main model (stable)
      'gemini-pro',                   // Legacy fallback
      'gemini-1.0-pro',               // Secondary fallback
      'text-bison-001',               // Last resort model 1
      'chat-bison-001'                // Last resort model 2
    ];

    for (const model of modelsToTry) {
      try {
        // Use a non-undefined string for testing
        const testPrompt = "Test connection";
        const isConnected = await this.testConnection(testPrompt, model);
        if (isConnected) {
          console.log(`Successfully connected to model: ${model}`);
          return model;
        }
      } catch (error) {
        console.log(`Failed to connect to model: ${model}`);
      }
    }

    return null; // All models failed
  }
}

// Create and export a singleton instance
export const geminiApi = new GeminiWrapper(apiKey);