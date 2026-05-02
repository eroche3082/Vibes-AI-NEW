import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle, Zap, Brain } from 'lucide-react';
import { 
  generateContentWithFirebaseAI, 
  testFirebaseAILogic,
  getFirebaseAIStatus 
} from '@/lib/firebase-ai-logic';

export default function FirebaseAITest() {
  const [prompt, setPrompt] = useState('Explica qué es Firebase AI Logic en una oración.');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);

  const status = getFirebaseAIStatus();

  const handleGenerateContent = async (useFlash = false) => {
    setLoading(true);
    try {
      const response = await generateContentWithFirebaseAI(prompt, useFlash);
      setResult(response);
    } catch (error) {
      setResult({
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRunTests = async () => {
    setLoading(true);
    try {
      const testResult = await testFirebaseAILogic();
      setTestResults(testResult);
    } catch (error) {
      setTestResults({
        error: error instanceof Error ? error.message : 'Error en las pruebas'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Firebase AI Logic - Prueba de Implementación</h1>
        <p className="text-muted-foreground">
          Verificación de la implementación completa según la documentación oficial
        </p>
      </div>

      {/* Estado del Sistema */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Estado de Firebase AI Logic
          </CardTitle>
          <CardDescription>
            Configuración y disponibilidad de los servicios
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className={`text-2xl font-bold ${status.configured ? 'text-green-500' : 'text-red-500'}`}>
                {status.configured ? '✅' : '❌'}
              </div>
              <div className="text-sm">Configurado</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${status.models.geminiPro ? 'text-green-500' : 'text-red-500'}`}>
                {status.models.geminiPro ? '✅' : '❌'}
              </div>
              <div className="text-sm">Gemini Pro</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${status.models.geminiFlash ? 'text-green-500' : 'text-red-500'}`}>
                {status.models.geminiFlash ? '✅' : '❌'}
              </div>
              <div className="text-sm">Gemini Flash</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">🛡️</div>
              <div className="text-sm">Safety Settings</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Badge variant="outline">{status.provider}</Badge>
            <Badge variant="outline">{status.sdk}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Generación de Contenido */}
      <Card>
        <CardHeader>
          <CardTitle>Generación de Contenido</CardTitle>
          <CardDescription>
            Prueba la generación de contenido con Firebase AI Logic
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Escribe tu prompt aquí..."
            rows={3}
          />
          
          <div className="flex gap-2">
            <Button 
              onClick={() => handleGenerateContent(false)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Brain className="h-4 w-4" />}
              Gemini Pro
            </Button>
            <Button 
              onClick={() => handleGenerateContent(true)}
              disabled={loading}
              variant="outline"
              className="flex items-center gap-2"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
              Gemini Flash
            </Button>
          </div>

          {result && (
            <Card className={result.success ? 'border-green-500' : 'border-red-500'}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  {result.success ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  {result.model} - {result.provider}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {result.success ? (
                  <p className="text-sm">{result.text}</p>
                ) : (
                  <p className="text-sm text-red-500">{result.error}</p>
                )}
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Pruebas Automáticas */}
      <Card>
        <CardHeader>
          <CardTitle>Pruebas Automáticas</CardTitle>
          <CardDescription>
            Ejecuta una suite de pruebas para verificar toda la implementación
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={handleRunTests}
            disabled={loading}
            variant="secondary"
            className="w-full"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Ejecutar Pruebas Completas
          </Button>

          {testResults && (
            <div className="mt-4 space-y-4">
              <h4 className="font-semibold">Resultados de las Pruebas:</h4>
              
              {testResults.status && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Estado del Sistema</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs">
                    <pre>{JSON.stringify(testResults.status, null, 2)}</pre>
                  </CardContent>
                </Card>
              )}

              {testResults.basicTest && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      {testResults.basicTest.success ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                      Prueba Básica
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs">
                    {testResults.basicTest.success ? (
                      <p>{testResults.basicTest.text}</p>
                    ) : (
                      <p className="text-red-500">{testResults.basicTest.error}</p>
                    )}
                  </CardContent>
                </Card>
              )}

              {testResults.flashTest && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      {testResults.flashTest.success ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                      Prueba Flash
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs">
                    {testResults.flashTest.success ? (
                      <p>{testResults.flashTest.text}</p>
                    ) : (
                      <p className="text-red-500">{testResults.flashTest.error}</p>
                    )}
                  </CardContent>
                </Card>
              )}

              {testResults.summary && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-medium text-green-800">{testResults.summary}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}