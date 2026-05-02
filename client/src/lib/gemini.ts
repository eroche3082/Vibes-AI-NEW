import { geminiPro, geminiFlash } from './firebase';

// Get the Gemini Pro model using Firebase AI Logic
const getGeminiProModel = () => {
  return geminiPro; // Ya inicializado en firebase.ts con safety settings
};

// Get the Gemini Flash model for faster responses
const getGeminiFlashModel = () => {
  return geminiFlash; // Ya inicializado en firebase.ts
};

interface OutfitDesignParams {
  festivalType: string;
  weatherCondition?: string;
  stylePreference?: string;
  gender?: string;
  colorTheme?: string;
  budget?: string;
}

/**
 * Generate outfit design recommendations based on festival parameters
 */
export async function generateOutfitDesign(params: OutfitDesignParams) {
  const model = getGeminiProModel();
  
  const prompt = `
As a festival fashion expert, create a detailed outfit recommendation for a festival-goer.

FESTIVAL TYPE: ${params.festivalType}
${params.weatherCondition ? `WEATHER: ${params.weatherCondition}` : ''}
${params.stylePreference ? `STYLE PREFERENCE: ${params.stylePreference}` : ''}
${params.gender ? `GENDER STYLE: ${params.gender}` : ''}
${params.colorTheme ? `COLOR THEME: ${params.colorTheme}` : ''}
${params.budget ? `BUDGET: ${params.budget}` : ''}

Provide your recommendation in this JSON format:
{
  "outfitName": "Name of the outfit concept",
  "description": "Detailed description of the complete outfit",
  "items": [
    { "name": "Item name", "description": "Brief description", "estimatedCost": "$XX" },
    ...more items
  ],
  "totalEstimatedCost": "$XXX",
  "styleNotes": "Additional style notes or tips",
  "sustainabilityTips": "Sustainability suggestions related to this outfit"
}

Make sure the outfit is practical for festivals (comfortable shoes, place for phone/valuables, etc) while still being stylish and matching the festival vibe.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/{[\s\S]*}/);
    if (jsonMatch) {
      const jsonStr = jsonMatch[1] || jsonMatch[0];
      return JSON.parse(jsonStr);
    }
    
    // If no JSON format is found, return the raw text
    return { 
      raw: text,
      error: "Could not parse structured data from response"
    };
  } catch (error) {
    console.error("Error generating outfit design:", error);
    return { 
      error: "Failed to generate outfit design. Please try again."
    };
  }
}

/**
 * Generate a prompt for image generation based on outfit description
 */
export async function generateOutfitImagePrompt(outfitDescription: string) {
  const model = getGeminiProModel();
  
  const prompt = `
Based on the following outfit description, create a detailed text prompt that could be used for 
generating an image of this outfit with an AI image generator like Stable Diffusion or Midjourney.

OUTFIT DESCRIPTION:
${outfitDescription}

The prompt should:
- Describe the outfit in vivid detail (colors, textures, specific pieces)
- Include the style and aesthetic of the outfit
- Describe how the outfit would be worn (pose, setting)
- Include important visual details (lighting, angle, mood)
- Be optimized for high-quality image generation
- Avoid mentioning specific brands

FORMAT YOUR RESPONSE AS A SINGLE PROMPT WITHOUT EXPLANATIONS.
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text().trim();
  } catch (error) {
    console.error("Error generating image prompt:", error);
    return "Error generating image prompt. Please try again.";
  }
}

export { getGeminiProModel, getGeminiFlashModel };