# Configuración de la API de Gemini en Google Cloud

Para habilitar la integración con Google Gemini AI en VIBES AI, necesitas activar la API de Generative Language en tu proyecto de Google Cloud. Sigue estos pasos:

## 1. Habilitar la API de Generative Language para GOOGLE_GROUP2_API_KEY

1. Visita la [consola de Google Cloud](https://console.cloud.google.com)
2. Inicia sesión con la cuenta asociada al proyecto relacionado con la clave `GOOGLE_GROUP2_API_KEY`
3. En el menú de navegación, ve a "APIs & Servicios" > "Biblioteca API"
4. Busca "Generative Language API" y haz clic en ella
5. Haz clic en "Habilitar API"
6. También habilita "Gemini for Google Cloud API" si está disponible

## 2. Verificar tu clave de API (Actualizado)

1. En la consola de Google Cloud, ve a "APIs & Servicios" > "Credenciales"
2. Localiza la clave de API `GOOGLE_GROUP2_API_KEY` (AIzaSyByRQcsHT0AXxLsyPK2RrBZEwhe3T11q08)
3. Asegúrate de que esta clave tenga permisos para acceder a la API de Generative Language
4. En VIBES AI, ya hemos actualizado el archivo .env para usar esta clave

## 3. Configurar las restricciones de API (opcional pero recomendado)

1. En la sección de credenciales, haz clic en tu clave de API
2. En "Restricciones de API", selecciona "Restringir clave"
3. Busca y selecciona "Generative Language API" para limitar el uso de esta clave a sólo este servicio
4. Guarda los cambios

## 4. Prueba la conectividad

Una vez habilitada la API, puedes verificar si funciona correctamente ejecutando el siguiente comando en tu terminal:

```bash
curl -s -X POST -H "Content-Type: application/json" -H "x-goog-api-key: TU_CLAVE_API" -d '{
  "contents": [{
    "parts": [{
      "text": "Hello, can you generate a quick test response?"
    }]
  }]
}' https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
```

Reemplaza `TU_CLAVE_API` con tu clave de API real.

## 5. Cuotas y límites

La API de Generative Language tiene límites de cuota. Para proyectos nuevos:
- 60 solicitudes por minuto
- Hasta 1,000 solicitudes por día en el plan gratuito

Puedes revisar y ajustar tus cuotas en la [consola de Google Cloud](https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com/quotas).

## Solución de problemas comunes

- **Error 403 - API no habilitada**: Sigue los pasos anteriores para habilitar la API
- **Error de autenticación**: Verifica que estás usando la clave API correcta y que está activa
- **Límites de cuota excedidos**: Solicita un aumento de cuota en la consola de Google Cloud

## Recursos adicionales

- [Documentación oficial de la API de Gemini](https://ai.google.dev/docs)
- [Ejemplos de código para diferentes lenguajes](https://ai.google.dev/tutorials/web_quickstart)
- [Guía de mejores prácticas](https://ai.google.dev/docs/safety_guidance)