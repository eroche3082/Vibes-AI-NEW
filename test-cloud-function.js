import fetch from 'node-fetch';

// Probar con URL de Cloud Functions o Cloud Run
// Esta es una URL de ejemplo, necesitarías crear una función en Cloud Functions
// que actúe como proxy para la API de Gemini
const CLOUD_FUNCTION_URL = 'https://us-central1-vibra-ai-1.cloudfunctions.net/gemini-proxy';

// Cuerpo de la petición
const requestBody = {
  prompt: "Hola, ¿puedes confirmar si esta conexión funciona?"
};

// Función para hacer la solicitud
async function testCloudFunction() {
  console.log('Probando conexión con Cloud Function proxy para Gemini...');
  console.log(`URL: ${CLOUD_FUNCTION_URL}`);
  
  try {
    const response = await fetch(CLOUD_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('¡Conexión exitosa!');
      console.log('Respuesta:', JSON.stringify(data, null, 2));
      return true;
    } else {
      const errorText = await response.text();
      console.error('Error al conectar con Cloud Function:');
      console.error(`Estado: ${response.status} ${response.statusText}`);
      console.error('Detalle:', errorText);
      return false;
    }
  } catch (error) {
    console.error('Error en la petición:', error.message);
    return false;
  }
}

// Ejecutar la prueba
testCloudFunction()
  .then(success => {
    if (success) {
      console.log('Prueba completada correctamente');
    } else {
      console.log('Prueba fallida');
    }
  })
  .catch(err => {
    console.error('Error inesperado:', err);
  });