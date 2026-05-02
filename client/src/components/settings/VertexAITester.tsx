import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';
import { testVertexAIConnection, generateAdvancedOutfitDesign } from '@/lib/vertexAI';

export function VertexAITester() {
  const [testResult, setTestResult] = useState<{success: boolean, message: string, model: string} | null>(null);
  const [testLoading, setTestLoading] = useState(false);
  const [responseType, setResponseType] = useState<'connection' | 'outfit' | null>(null);
  const [prompt, setPrompt] = useState('Describe an ideal outfit for a techno festival with cyberpunk style');
  const [generationLoading, setGenerationLoading] = useState(false);
  const [generationResult, setGenerationResult] = useState<any>(null);

  // Test the connection when component mounts
  useEffect(() => {
    handleTestConnection();
  }, []);

  const handleTestConnection = async () => {
    setTestLoading(true);
    setResponseType('connection');
    try {
      const result = await testVertexAIConnection();
      setTestResult(result);
    } catch (error: any) {
      console.error("Error testing connection:", error);
      setTestResult({
        success: false,
        message: `Error: ${error?.message || 'Unknown error'}`,
        model: 'unknown'
      });
    } finally {
      setTestLoading(false);
    }
  };

  const handleGenerateContent = async () => {
    setGenerationLoading(true);
    setResponseType('outfit');
    try {
      const result = await generateAdvancedOutfitDesign({
        festivalType: "Techno Festival",
        stylePreference: "Cyberpunk",
        weatherCondition: "Night time, cool weather"
      });
      setGenerationResult(result);
    } catch (error: any) {
      console.error("Error generating content:", error);
      setGenerationResult({
        error: `Error: ${error?.message || 'Unknown error'}`
      });
    } finally {
      setGenerationLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-2xl">Vertex AI Connection Tester</CardTitle>
          <CardDescription>
            Verify the connection with Vertex AI and test the capabilities of the Gemini model
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Button
              onClick={handleTestConnection}
              disabled={testLoading}
              variant="default"
            >
              {testLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Testing connection...
                </>
              ) : (
                'Test Connection'
              )}
            </Button>
            <Button
              onClick={handleGenerateContent}
              disabled={generationLoading}
              variant="outline"
            >
              {generationLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating outfit...
                </>
              ) : (
                'Generate Example Outfit'
              )}
            </Button>
          </div>

          {testResult && responseType === 'connection' && (
            <Alert
              variant={testResult.success ? "default" : "destructive"}
              className={testResult.success ? "bg-green-900/20 text-green-400 border-green-900/50" : ""}
            >
              <AlertTitle>
                {testResult.success ? "✅ Successful Connection" : "❌ Connection Error"}
              </AlertTitle>
              <AlertDescription className="mt-2">
                <div className="font-mono text-xs bg-black/30 p-2 rounded-md">
                  {testResult.message}
                </div>
                <div className="mt-2 text-sm">
                  <strong>Model:</strong> {testResult.model}
                </div>
              </AlertDescription>
            </Alert>
          )}

          {generationResult && responseType === 'outfit' && (
            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-2">
                {generationResult.error ? "Generation Error" : generationResult.outfitName || "Generated Outfit"}
              </h3>
              
              {generationResult.error ? (
                <Alert variant="destructive">
                  <AlertDescription>{generationResult.error}</AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  {generationResult.description && (
                    <div>
                      <Label className="text-muted-foreground">Description</Label>
                      <p className="mt-1">{generationResult.description}</p>
                    </div>
                  )}
                  
                  {generationResult.vibe && (
                    <div>
                      <Label className="text-muted-foreground">Vibe</Label>
                      <p className="mt-1">{generationResult.vibe}</p>
                    </div>
                  )}
                  
                  {generationResult.items && generationResult.items.length > 0 && (
                    <div>
                      <Label className="text-muted-foreground">Items</Label>
                      <ul className="mt-1 space-y-2">
                        {generationResult.items.map((item: any, index: number) => (
                          <li key={index} className="bg-black/20 p-2 rounded-md">
                            <strong>{item.name}</strong> ({item.estimatedCost}): {item.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {generationResult.totalEstimatedCost && (
                    <div>
                      <Label className="text-muted-foreground">Total Estimated Cost</Label>
                      <p className="mt-1 font-mono">{generationResult.totalEstimatedCost}</p>
                    </div>
                  )}
                  
                  {/* Show the complete response if it exists */}
                  {generationResult.raw && (
                    <div>
                      <Label className="text-muted-foreground">Complete Response</Label>
                      <Textarea 
                        className="mt-1 font-mono text-xs h-[200px]" 
                        value={generationResult.raw}
                        readOnly
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-4 text-sm text-muted-foreground">
          Vertex AI is configured to use the most advanced Gemini model available
        </CardFooter>
      </Card>
    </div>
  );
}