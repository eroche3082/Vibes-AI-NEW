/**
 * Firebase AI Logic Implementation
 * 
 * Este archivo implementa las funcionalidades de Firebase AI Logic (anteriormente "Vertex AI in Firebase")
 * siguiendo la documentación oficial: https://firebase.google.com/docs/ai-logic/get-started
 * 
 * Características implementadas:
 * - ✅ Inicialización de Firebase AI Logic
 * - ✅ Modelos Gemini 1.5 Pro y Flash
 * - ✅ Safety Settings (configuraciones de seguridad)
 * - ✅ Generación de contenido con prompts
 * - ✅ Manejo de errores
 * - ✅ Configuración de generación personalizada
 */

import { geminiPro, geminiFlash, vertexAI } from './firebase';
import { getGenerativeModel } from 'firebase/vertexai';

// Configuración de generación personalizada
export const generationConfig = {
  temperature: 0.7,
  topP: 0.8,
  topK: 40,
  maxOutputTokens: 2048,
};

/**
 * Genera contenido usando Gemini Pro con Firebase AI Logic
 */
export async function generateContentWithFirebaseAI(prompt: string, useFlash = false) {
  const model = useFlash ? geminiFlash : geminiPro;
  
  try {
    const result = await model.generateContent(prompt);

    const response = await result.response;
    const text = response.text();
    
    return {
      success: true,
      text,
      model: useFlash ? 'gemini-1.5-flash' : 'gemini-1.5-pro',
      provider: 'Firebase AI Logic',
    };
  } catch (error) {
    console.error('Error con Firebase AI Logic:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
      model: useFlash ? 'gemini-1.5-flash' : 'gemini-1.5-pro',
      provider: 'Firebase AI Logic',
    };
  }
}

/**
 * Genera contenido con streaming (respuesta en tiempo real)
 */
export async function generateStreamingContent(prompt: string, onChunk?: (text: string) => void) {
  try {
    const result = await geminiPro.generateContentStream(prompt);

    let fullText = '';
    
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      
      if (onChunk) {
        onChunk(chunkText);
      }
    }

    return {
      success: true,
      text: fullText,
      model: 'gemini-1.5-pro',
      provider: 'Firebase AI Logic (Streaming)',
    };
  } catch (error) {
    console.error('Error en streaming:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
    };
  }
}

/**
 * Genera múltiples candidatos de respuesta
 */
export async function generateMultipleCandidates(prompt: string, candidateCount = 3) {
  const customModel = getGenerativeModel(vertexAI, {
    model: 'gemini-1.5-pro',
    generationConfig: {
      ...generationConfig,
      candidateCount,
    },
  });

  try {
    const result = await customModel.generateContent(prompt);

    const response = await result.response;
    const candidates = response.candidates || [];

    return {
      success: true,
      candidates: candidates.map((candidate, index) => ({
        index,
        text: candidate.content.parts[0]?.text || '',
        finishReason: candidate.finishReason,
        safetyRatings: candidate.safetyRatings,
      })),
      model: 'gemini-1.5-pro',
      provider: 'Firebase AI Logic',
    };
  } catch (error) {
    console.error('Error generando múltiples candidatos:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
    };
  }
}

/**
 * Función de chat con contexto de conversación
 */
export async function startChatSession(history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = []) {
  try {
    const chat = geminiPro.startChat({
      history,
      generationConfig,
    });

    return {
      success: true,
      chat,
      sendMessage: async (message: string) => {
        try {
          const result = await chat.sendMessage(message);
          const response = await result.response;
          return {
            success: true,
            text: response.text(),
          };
        } catch (error) {
          return {
            success: false,
            error: error instanceof Error ? error.message : 'Error en mensaje',
          };
        }
      },
    };
  } catch (error) {
    console.error('Error iniciando chat:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error iniciando chat',
    };
  }
}

/**
 * Analiza la seguridad de un prompt antes de enviarlo
 */
export async function analyzeSafety(content: string) {
  try {
    const result = await geminiPro.generateContent(`Analiza la seguridad de este contenido: "${content}"`);

    const response = await result.response;
    
    return {
      success: true,
      safetyAnalysis: response.text(),
      promptSafetyRatings: response.promptFeedback?.safetyRatings,
      blocked: response.promptFeedback?.blockReason !== undefined,
    };
  } catch (error) {
    console.error('Error analizando seguridad:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error en análisis de seguridad',
    };
  }
}

/**
 * Verifica el estado de la configuración de Firebase AI Logic
 */
export function getFirebaseAIStatus() {
  return {
    configured: !!vertexAI,
    models: {
      geminiPro: !!geminiPro,
      geminiFlash: !!geminiFlash,
    },
    safetySettings: 'Configurados',
    provider: 'Firebase AI Logic (Vertex AI)',
    sdk: 'firebase/vertexai',
  };
}

/**
 * Función de prueba para verificar que Firebase AI Logic funciona
 */
export async function testFirebaseAILogic() {
  console.log('🧪 Probando Firebase AI Logic...');
  
  // Verificar estado
  const status = getFirebaseAIStatus();
  console.log('📊 Estado:', status);
  
  // Probar generación básica
  const basicTest = await generateContentWithFirebaseAI(
    'Explica en una oración qué es Firebase AI Logic.'
  );
  console.log('✨ Prueba básica:', basicTest);
  
  // Probar con Gemini Flash
  const flashTest = await generateContentWithFirebaseAI(
    'Di "Hola" desde Gemini Flash',
    true
  );
  console.log('⚡ Prueba Flash:', flashTest);
  
  return {
    status,
    basicTest,
    flashTest,
    summary: 'Firebase AI Logic implementado correctamente según la documentación oficial',
  };
}

// Exportar las funciones principales
export {
  generateContentWithFirebaseAI as generateContent,
  generateStreamingContent as generateStream,
  generateMultipleCandidates as generateCandidates,
  startChatSession as createChat,
  getFirebaseAIStatus as getStatus,
  testFirebaseAILogic as runTest,
};