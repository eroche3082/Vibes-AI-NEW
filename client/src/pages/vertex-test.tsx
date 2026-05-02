import React, { useState, useEffect } from 'react';
import Header from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { 
  testVertexAIConnection, 
  generateAdvancedOutfitDesign, 
  generateImagePrompt,
  type OutfitDesignParams,
  type OutfitDesignResult
} from "@/lib/vertexAI";

export default function VertexTestPage() {
  const { toast } = useToast();
  const [connectionStatus, setConnectionStatus] = useState<{success?: boolean, message?: string, model?: string} | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('connection');
  
  // Estado para generación de outfits
  const [outfitParams, setOutfitParams] = useState<OutfitDesignParams>({
    festivalType: "EDM Festival",
    weatherCondition: "Cálido y soleado",
    stylePreference: "Cyberpunk Futurista",
    gender: "Unisex",
    colorTheme: "Neón con detalles metálicos",
    budget: "$300"
  });
  
  const [outfitResult, setOutfitResult] = useState<OutfitDesignResult | null>(null);
  const [imagePrompt, setImagePrompt] = useState<string>("");
  
  // Prueba de conexión al cargar la página
  useEffect(() => {
    testConnection();
  }, []);
  
  const testConnection = async () => {
    setIsLoading(true);
    try {
      const result = await testVertexAIConnection();
      setConnectionStatus(result);
      
      toast({
        title: result.success ? "Conexión exitosa" : "Error de conexión",
        description: result.message,
        variant: result.success ? "default" : "destructive"
      });
    } catch (error: any) {
      setConnectionStatus({
        success: false,
        message: `Error inesperado: ${error?.message || "Desconocido"}`,
        model: "N/A"
      });
      
      toast({
        title: "Error de conexión",
        description: `No se pudo conectar con la API: ${error?.message || "Desconocido"}`,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleOutfitParamChange = (key: keyof OutfitDesignParams, value: string) => {
    setOutfitParams(prev => ({
      ...prev,
      [key]: value
    }));
  };
  
  const generateOutfit = async () => {
    setIsLoading(true);
    try {
      const result = await generateAdvancedOutfitDesign(outfitParams);
      setOutfitResult(result);
      
      if (result.error) {
        toast({
          title: "Error generando outfit",
          description: result.error,
          variant: "destructive"
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: `Error al generar outfit: ${error?.message || "Error desconocido"}`,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const generateOutfitImagePrompt = async () => {
    if (!outfitResult?.description) {
      toast({
        title: "Error",
        description: "Primero genera un outfit para crear un prompt de imagen",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);
    try {
      const prompt = await generateImagePrompt(outfitResult.description);
      setImagePrompt(prompt);
    } catch (error: any) {
      toast({
        title: "Error",
        description: `Error al generar prompt de imagen: ${error?.message || "Error desconocido"}`,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-app-dark to-app-dark-light">
      <Header title="Vertex AI" />
      
      <main className="container px-4 py-8 mx-auto max-w-6xl">
        <Card className="border border-app-dark-light bg-black/40 backdrop-blur-lg shadow-xl">
          <CardHeader className="border-b border-app-dark-light">
            <CardTitle className="text-2xl font-space bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Vertex AI Integration Test
            </CardTitle>
            <CardDescription>
              Prueba de integración con Vertex AI y Gemini 2.5 Pro
            </CardDescription>
          </CardHeader>
          
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-3 mt-4 px-4">
              <TabsTrigger value="connection" disabled={isLoading}>
                <i className="ri-shut-down-line mr-2"></i>
                Conexión
              </TabsTrigger>
              <TabsTrigger value="outfit" disabled={isLoading}>
                <i className="ri-t-shirt-air-line mr-2"></i>
                Generador de Outfits
              </TabsTrigger>
              <TabsTrigger value="image" disabled={isLoading}>
                <i className="ri-image-line mr-2"></i>
                Prompts de Imagen
              </TabsTrigger>
            </TabsList>
            
            {/* Tab de conexión */}
            <TabsContent value="connection" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Estado de Conexión con Vertex AI</CardTitle>
                  <CardDescription>
                    Verificación de conectividad con los modelos de Google Vertex AI
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {connectionStatus ? (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 ${connectionStatus.success ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <span className="font-medium">{connectionStatus.success ? 'Conectado' : 'Error de conexión'}</span>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-sm font-medium">Modelo</h3>
                        <p className="text-sm text-muted-foreground">{connectionStatus.model || 'No disponible'}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-sm font-medium">Respuesta</h3>
                        <div className="p-3 bg-black/30 text-xs font-mono whitespace-pre-wrap">
                          {connectionStatus.message || 'Sin respuesta'}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Ejecuta la prueba de conexión para ver resultados</p>
                    </div>
                  )}
                </CardContent>
                
                <CardFooter>
                  <Button 
                    onClick={testConnection} 
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Conectando...' : 'Probar Conexión'}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* Tab de outfits */}
            <TabsContent value="outfit" className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Generador de Outfits</CardTitle>
                    <CardDescription>
                      Prueba la generación de outfits con Gemini 2.5 Pro
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="festivalType">Tipo de Festival</Label>
                      <Input 
                        id="festivalType" 
                        value={outfitParams.festivalType} 
                        onChange={(e) => handleOutfitParamChange('festivalType', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="weatherCondition">Clima</Label>
                      <Input 
                        id="weatherCondition" 
                        value={outfitParams.weatherCondition || ''} 
                        onChange={(e) => handleOutfitParamChange('weatherCondition', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="stylePreference">Preferencia de Estilo</Label>
                      <Input 
                        id="stylePreference" 
                        value={outfitParams.stylePreference || ''} 
                        onChange={(e) => handleOutfitParamChange('stylePreference', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="gender">Género</Label>
                      <Select 
                        value={outfitParams.gender || ''} 
                        onValueChange={(value) => handleOutfitParamChange('gender', value)}
                      >
                        <SelectTrigger id="gender">
                          <SelectValue placeholder="Selecciona un género" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Masculino">Masculino</SelectItem>
                          <SelectItem value="Femenino">Femenino</SelectItem>
                          <SelectItem value="Unisex">Unisex</SelectItem>
                          <SelectItem value="No binario">No binario</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="colorTheme">Tema de color</Label>
                      <Input 
                        id="colorTheme" 
                        value={outfitParams.colorTheme || ''} 
                        onChange={(e) => handleOutfitParamChange('colorTheme', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="budget">Presupuesto</Label>
                      <Input 
                        id="budget" 
                        value={outfitParams.budget || ''} 
                        onChange={(e) => handleOutfitParamChange('budget', e.target.value)}
                      />
                    </div>
                  </CardContent>
                  
                  <CardFooter>
                    <Button 
                      onClick={generateOutfit} 
                      disabled={isLoading}
                      className="w-full"
                    >
                      {isLoading ? 'Generando...' : 'Generar Outfit'}
                    </Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Resultado</CardTitle>
                    <CardDescription>
                      Outfit generado por Vertex AI
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="max-h-[500px] overflow-y-auto">
                    {outfitResult ? (
                      <div className="space-y-4">
                        {outfitResult.error ? (
                          <div className="p-3 bg-red-500/20 text-red-400 text-sm">
                            {outfitResult.error}
                          </div>
                        ) : (
                          <>
                            <div>
                              <h3 className="text-xl font-bold">{outfitResult.outfitName}</h3>
                              <div className="text-sm font-bold text-fuchsia-400">{outfitResult.vibe}</div>
                              <p className="mt-2 text-sm text-muted-foreground">{outfitResult.description}</p>
                            </div>
                            
                            <Separator />
                            
                            {outfitResult.items && outfitResult.items.length > 0 && (
                              <div>
                                <h4 className="font-medium mb-2">Prendas</h4>
                                <div className="space-y-3">
                                  {outfitResult.items.map((item, i) => (
                                    <div key={i} className="p-2  bg-black/20">
                                      <div className="flex justify-between">
                                        <span className="font-medium">{item.name}</span>
                                        <span className="text-green-400">{item.estimatedCost}</span>
                                      </div>
                                      <p className="text-xs text-muted-foreground">{item.description}</p>
                                      {item.material && (
                                        <div className="text-xs text-cyan-400 mt-1">Material: {item.material}</div>
                                      )}
                                      {item.alternatives && item.alternatives.length > 0 && (
                                        <div className="text-xs text-purple-400 mt-1">
                                          Alternativas: {item.alternatives.join(', ')}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {outfitResult.accessories && outfitResult.accessories.length > 0 && (
                              <div>
                                <h4 className="font-medium mb-2">Accesorios</h4>
                                <div className="space-y-2">
                                  {outfitResult.accessories.map((acc, i) => (
                                    <div key={i} className="p-2  bg-black/20">
                                      <div className="flex justify-between">
                                        <span className="font-medium">{acc.name}</span>
                                        <span className="text-green-400">{acc.estimatedCost}</span>
                                      </div>
                                      <p className="text-xs text-muted-foreground">{acc.description}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            <div className="flex justify-between p-2  bg-green-900/20 text-green-400">
                              <span className="font-medium">Costo total estimado:</span>
                              <span className="font-bold">{outfitResult.totalEstimatedCost}</span>
                            </div>
                            
                            {outfitResult.styleNotes && (
                              <div>
                                <h4 className="font-medium mb-1">Notas de estilo</h4>
                                <p className="text-sm text-muted-foreground">{outfitResult.styleNotes}</p>
                              </div>
                            )}
                            
                            {outfitResult.sustainabilityTips && (
                              <div>
                                <h4 className="font-medium mb-1">Tips de sostenibilidad</h4>
                                <p className="text-sm text-muted-foreground">{outfitResult.sustainabilityTips}</p>
                              </div>
                            )}
                            
                            {outfitResult.packingRecommendations && outfitResult.packingRecommendations.length > 0 && (
                              <div>
                                <h4 className="font-medium mb-1">Recomendaciones de empaque</h4>
                                <ul className="text-sm text-muted-foreground list-disc list-inside">
                                  {outfitResult.packingRecommendations.map((rec, i) => (
                                    <li key={i}>{rec}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-16">
                        <p className="text-muted-foreground">Genera un outfit para ver los resultados aquí</p>
                      </div>
                    )}
                  </CardContent>
                  
                  <CardFooter>
                    <Button 
                      onClick={generateOutfitImagePrompt} 
                      disabled={isLoading || !outfitResult?.description}
                      className="w-full"
                      variant="outline"
                    >
                      <i className="ri-image-line mr-2"></i>
                      Generar Prompt de Imagen
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
            
            {/* Tab de prompts de imagen */}
            <TabsContent value="image" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Prompt para Generación de Imagen</CardTitle>
                  <CardDescription>
                    Genera prompts para usar con generadores de imágenes AI como Stable Diffusion, Midjourney o DALL-E
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {imagePrompt ? (
                    <div className="space-y-4">
                      <div className="p-4  bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/20">
                        <Textarea 
                          value={imagePrompt}
                          className="font-mono text-sm bg-transparent border-0 min-h-[200px]"
                          readOnly
                        />
                      </div>
                      
                      <div className="flex justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            navigator.clipboard.writeText(imagePrompt);
                            toast({
                              title: "Copiado",
                              description: "Prompt copiado al portapapeles",
                            });
                          }}
                        >
                          <i className="ri-clipboard-line mr-2"></i>
                          Copiar al portapapeles
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <p className="text-muted-foreground">
                        Primero genera un outfit y luego un prompt de imagen para ver los resultados aquí
                      </p>
                    </div>
                  )}
                </CardContent>
                
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('outfit')}
                  >
                    <i className="ri-arrow-left-line mr-2"></i>
                    Volver a Outfits
                  </Button>
                  
                  <Button
                    variant="default"
                    onClick={generateOutfitImagePrompt}
                    disabled={isLoading || !outfitResult?.description}
                  >
                    <i className="ri-refresh-line mr-2"></i>
                    Regenerar Prompt
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
          
          <div className="p-4 text-xs text-center text-muted-foreground">
            <p>
              Powered by Google Vertex AI + Gemini 2.5 Pro. Esta es una página de prueba para la integración con Vertex AI.
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}