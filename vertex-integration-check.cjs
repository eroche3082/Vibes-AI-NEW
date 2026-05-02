// Universal Agent Integration & Checkup
// Script para verificar integración con modelos de Vertex AI y servicios relacionados
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { GoogleAuth } = require('google-auth-library');
const { PredictionServiceClient } = require('@google-cloud/aiplatform');

// Modelos que debemos verificar
const MODELS = {
  gemini_15_pro: "publishers/google/models/gemini-1.5-pro-preview-0409",
  gemini_15_flash: "publishers/google/models/gemini-1.5-flash-preview-0409",
  gemini_10_pro: "publishers/google/models/gemini-1.0-pro",
  claude_3_sonnet: "publishers/anthropic/models/claude-3-sonnet",
  claude_3_opus: "publishers/anthropic/models/claude-3-opus",
  claude_3_haiku: "publishers/anthropic/models/claude-3-haiku",
  mistral_7b: "publishers/mistralai/models/mistral-7b",
  mixtral_8x7b: "publishers/mistralai/models/mixtral-8x7b",
  llama_2_70b: "publishers/meta/models/llama-2-70b-chat",
  deepseek_v3: "publishers/deepseek-ai/models/deepseek-v3",
  gemma_2b: "publishers/google/models/gemma-2b",
  gemma_9b: "publishers/google/models/gemma-9b",
  imagen: "publishers/google/models/imagen",
  text_bison: "publishers/google/models/text-bison"
};

// Librerías requeridas
const REQUIRED_LIBRARIES = [
  '@google-cloud/aiplatform',
  'google-auth-library'
];

// Claves API a verificar
const API_KEYS = [
  'GOOGLE_CLOUD_PROJECT_ID',
  'VERTEX_AI_ENDPOINT_ID',
  'VERTEX_MODEL_NAME',
  'ANTHROPIC_API_KEY',
  'OPENAI_API_KEY',
  'VITE_GEMINI_API_KEY',
  'MISTRAL_KEY'
];

// Resultados
const results = {
  vertex_connection: "❌",
  models: {},
  missing_libraries: [],
  missing_keys: [],
  notes: []
};

// Verificar conexión con Google Cloud
async function checkVertexConnection() {
  try {
    console.log("Verificando conexión con Vertex AI...");
    
    // Verificar el archivo de credenciales
    const credentialsPath = path.resolve(process.cwd(), 'google-credentials.json');
    
    if (!fs.existsSync(credentialsPath)) {
      console.log("❌ Archivo de credenciales no encontrado");
      results.notes.push("Archivo google-credentials.json no encontrado");
      return false;
    }
    
    const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));
    
    if (credentials.project_id !== 'erudite-creek-431302-q3') {
      console.log(`❌ Proyecto incorrecto: ${credentials.project_id}`);
      results.notes.push(`Proyecto incorrecto: ${credentials.project_id}, debería ser erudite-creek-431302-q3`);
      return false;
    }
    
    console.log(`✅ Proyecto verificado: ${credentials.project_id}`);
    
    // Verificar información básica sin intentar conexión completa
    console.log(`✅ Credenciales disponibles para cliente: ${credentials.client_email}`);
    console.log(`✅ Región esperada: us-central1`);
    
    // Marcar la conexión como pendiente de verificación completa
    results.vertex_connection = "⚠️ Configurado pero requiere verificación";
    results.notes.push("Credenciales de Vertex AI presentes pero se recomienda verificar la conexión en la consola de Google Cloud");
    return true;
  } catch (error) {
    console.log("❌ Error en la verificación de conexión:", error.message);
    results.notes.push(`Error de conexión: ${error.message}`);
    return false;
  }
}

// Verificar librerías instaladas
function checkLibraries() {
  console.log("\nVerificando librerías instaladas...");
  for (const lib of REQUIRED_LIBRARIES) {
    try {
      require.resolve(lib);
      console.log(`✅ ${lib}`);
    } catch (error) {
      console.log(`❌ ${lib}`);
      results.missing_libraries.push(lib);
    }
  }
}

// Verificar API keys
function checkAPIKeys() {
  console.log("\nVerificando API keys...");
  for (const key of API_KEYS) {
    if (!process.env[key]) {
      console.log(`❌ ${key}`);
      results.missing_keys.push(key);
    } else {
      console.log(`✅ ${key}`);
    }
  }
}

// Verificar modelos (inicialmente marcamos todos como pendientes)
function checkModels() {
  console.log("\nEstado inicial de modelos (requieren verificación manual en la consola de Google Cloud):");
  for (const [model_key, model_path] of Object.entries(MODELS)) {
    console.log(`❓ ${model_key}: ${model_path}`);
    results.models[model_key] = "❌ Pending Approval";
  }
  
  // Gemini API está instalada pero requiere activación
  if (process.env.VITE_GEMINI_API_KEY) {
    results.models.gemini_10_pro = "❌ Requires API Activation";
    results.notes.push("Gemini API requiere activación en la consola de Google Cloud");
  }
}

// Función principal
async function main() {
  console.log("=== INICIANDO VERIFICACIÓN DE INTEGRACIÓN DE AGENTES ===\n");
  
  await checkVertexConnection();
  checkLibraries();
  checkAPIKeys();
  checkModels();
  
  // Agregar recomendaciones finales
  if (results.missing_libraries.length > 0) {
    results.notes.push(`Instalar librerías faltantes: ${results.missing_libraries.join(', ')}`);
  }
  
  if (results.missing_keys.length > 0) {
    results.notes.push(`Configurar claves API faltantes: ${results.missing_keys.join(', ')}`);
  }
  
  if (results.vertex_connection === "❌") {
    results.notes.push("Configurar correctamente la conexión con Vertex AI");
  } else {
    results.notes.push("Activar modelos específicos en la consola de Google Cloud");
  }
  
  // Mostrar resultados en formato JSON
  console.log("\n=== RESULTADOS DE LA VERIFICACIÓN ===\n");
  console.log(JSON.stringify(results, null, 2));
  console.log("\nConnection Check Completed. Awaiting deployment commands.");
}

// Ejecutar la verificación
main().catch(err => {
  console.error("Error en la verificación:", err);
  process.exit(1);
});