import fetch from 'node-fetch';

// Lista de claves API a probar
const API_KEYS = [
  'AIzaSyBUYoJ-RndERrcY9qkjD-2YGGY5m3Mzc0U', // GOOGLE_GROUP1_API_KEY
  'AIzaSyByRQcsHT0AXxLsyPK2RrBZEwhe3T11q08', // GOOGLE_GROUP2_API_KEY
  'AIzaSyBGWmVEy2zp6fpqaBkDOpV-Qj_FP6QkZj0', // GOOGLE_GROUP3_API_KEY
  'AIzaSyA5XimIm2J-VIwYU-hHd2opWg2_pfq9Xpc'  // GOOGLE_GROUP4_API_KEY
];

// Lista de modelos a probar
const MODELS = [
  'gemini-pro',
  'gemini-1.5-pro', 
  'gemini-1.5-flash'
];

// Función para probar un modelo con una API key específica
async function testModelWithKey(model, apiKey) {
  const API_URL = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;
  
  console.log(`\nProbando modelo: ${model} con API KEY: ${apiKey.substring(0, 10)}...`);
  
  const requestBody = {
    contents: [
      {
        parts: [
          { text: "Hola, soy Vibra AI para festivales de música. ¿Puedes confirmar si esta conexión funciona? Por favor responde brevemente." }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 100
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
      console.log('✅ CONEXIÓN EXITOSA!');
      try {
        console.log('Respuesta:', data.candidates[0].content.parts[0].text.substring(0, 100) + '...');
      } catch (e) {
        console.log('Respuesta recibida pero con formato inesperado:', JSON.stringify(data).substring(0, 150) + '...');
      }
      return { success: true, model, apiKey };
    } else {
      const errorText = await response.text();
      console.error('❌ Error al conectar:');
      console.error(`Estado: ${response.status} ${response.statusText}`);
      console.error('Detalle:', errorText);
      return { success: false, model, apiKey, error: errorText };
    }
  } catch (error) {
    console.error('❌ Error en la petición:', error.message);
    return { success: false, model, apiKey, error: error.message };
  }
}

// Probar todas las combinaciones de modelos y API keys
async function testAllCombinations() {
  console.log('🚀 PRUEBA COMPLETA DE TODAS LAS CLAVES API CON DIFERENTES MODELOS');
  console.log('==============================================================');
  
  const results = [];
  
  for (const apiKey of API_KEYS) {
    for (const model of MODELS) {
      const result = await testModelWithKey(model, apiKey);
      results.push(result);
      
      // Si encontramos una combinación exitosa, guardarla
      if (result.success) {
        console.log(`\n🎯 COMBINACIÓN EXITOSA ENCONTRADA: Modelo ${model} con clave ${apiKey.substring(0, 10)}...`);
        // Guardar en archivo para uso futuro
        const fs = await import('fs');
        const successData = {
          model,
          apiKey,
          timestamp: new Date().toISOString()
        };
        fs.writeFileSync('successful-gemini-config.json', JSON.stringify(successData, null, 2));
      }
    }
  }
  
  // Mostrar resumen
  console.log('\n📊 RESUMEN DE PRUEBAS:');
  console.log('====================');
  
  let successFound = false;
  
  for (const result of results) {
    console.log(`${result.model} + ${result.apiKey.substring(0, 10)}...: ${result.success ? '✅ ÉXITO' : '❌ FALLIDO'}`);
    if (result.success) {
      successFound = true;
    }
  }
  
  return successFound;
}

// Ejecutar todas las pruebas
testAllCombinations()
  .then(anySuccess => {
    if (anySuccess) {
      console.log('\n🎉 AL MENOS UNA COMBINACIÓN FUNCIONÓ CORRECTAMENTE!');
      console.log('Se ha guardado la configuración exitosa en "successful-gemini-config.json"');
    } else {
      console.log('\n❌ NINGUNA COMBINACIÓN FUNCIONÓ. SE REQUIERE VERIFICAR LAS CLAVES API Y LOS PERMISOS.');
    }
  })
  .catch(err => {
    console.error('\n💥 Error inesperado en las pruebas:', err);
  });