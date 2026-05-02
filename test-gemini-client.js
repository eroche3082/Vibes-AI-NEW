import { GoogleGenerativeAI } from '@google/generative-ai';

// Usar la nueva clave API
const API_KEY = 'AIzaSyBGWmVEy2zp6fpqaBkDOpV-Qj_FP6QkZj0';

// Inicializar el cliente de Gemini
const genAI = new GoogleGenerativeAI(API_KEY);

async function testGeminiClient() {
  try {
    // Listar modelos disponibles
    console.log('Probando conexión con Gemini API usando el cliente oficial de Google...');
    
    // Intentar usar el modelo gemini-1.5-pro
    console.log('Intentando con gemini-1.5-pro...');
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
    
    // Generar contenido
    console.log('Generando contenido...');
    const result = await model.generateContent('Hola, ¿puedes confirmar si esta conexión funciona correctamente?');
    
    // Mostrar respuesta
    console.log('¡Conexión exitosa!');
    const response = await result.response;
    console.log('Respuesta:', response.text());
    
    return true;
  } catch (error) {
    console.error('Error al conectar con Gemini API:');
    console.error(error);
    
    // Si falló con 1.5-pro, intentar con el modelo básico
    try {
      console.log('\nIntentando con modelo alternativo gemini-pro...');
      const fallbackModel = genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      const fallbackResult = await fallbackModel.generateContent('Hola, ¿puedes confirmar si esta conexión funciona correctamente?');
      
      console.log('¡Conexión exitosa con modelo alternativo!');
      const fallbackResponse = await fallbackResult.response;
      console.log('Respuesta:', fallbackResponse.text());
      
      return true;
    } catch (fallbackError) {
      console.error('Error con modelo alternativo:');
      console.error(fallbackError);
      return false;
    }
  }
}

// Ejecutar la prueba
testGeminiClient()
  .then(success => {
    if (success) {
      console.log('\nPrueba completada correctamente');
    } else {
      console.log('\nPrueba fallida con todos los modelos');
    }
  })
  .catch(err => {
    console.error('Error inesperado:', err);
  });