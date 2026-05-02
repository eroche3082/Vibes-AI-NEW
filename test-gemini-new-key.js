import fetch from 'node-fetch';

// Usar la clave API para Vertex 2.5 Pro proporcionada por el usuario
const API_KEY = '5e1d2066a46d2db333b3660655cfca6164a6e500'; // Usar la clave de Vertex 2.5 Pro

// Probar diferentes modelos
const MODELS = [
  'gemini-pro',
  'gemini-1.0-pro',  
  'gemini-1.5-pro',
  'gemini-1.5-flash'
];

// Función para probar un modelo específico
async function testModel(model) {
  const API_URL = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${API_KEY}`;
  
  console.log(`\nProbando modelo: ${model}`);
  console.log(`URL: ${API_URL}`);
  
  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: "Hola, soy Vibra AI. ¿Puedes confirmar si esta conexión funciona correctamente?"
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 200
    }
  };
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Conexión exitosa!');
      console.log('Respuesta:', data.candidates[0].content.parts[0].text);
      return { success: true, model };
    } else {
      const errorText = await response.text();
      console.error('❌ Error al conectar:');
      console.error(`Estado: ${response.status} ${response.statusText}`);
      console.error('Detalle:', errorText);
      return { success: false, model, error: errorText };
    }
  } catch (error) {
    console.error('❌ Error en la petición:', error.message);
    return { success: false, model, error: error.message };
  }
}

// Probar todos los modelos
async function testAllModels() {
  console.log('🚀 Iniciando pruebas con diferentes modelos de Gemini API...');
  
  const results = [];
  
  for (const model of MODELS) {
    const result = await testModel(model);
    results.push(result);
  }
  
  // Mostrar resumen
  console.log('\n📊 Resumen de pruebas:');
  for (const result of results) {
    console.log(`${result.model}: ${result.success ? '✅ Éxito' : '❌ Fallido'}`);
  }
  
  // Verificar si al menos un modelo funcionó
  return results.some(r => r.success);
}

// Ejecutar todas las pruebas
testAllModels()
  .then(anySuccess => {
    if (anySuccess) {
      console.log('\n🎉 Al menos un modelo funcionó correctamente!');
    } else {
      console.log('\n❌ Ningún modelo funcionó. Verifica la clave API o la disponibilidad del servicio.');
    }
  })
  .catch(err => {
    console.error('\n💥 Error inesperado en las pruebas:', err);
  });