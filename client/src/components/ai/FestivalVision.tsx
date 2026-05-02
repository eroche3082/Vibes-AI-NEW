import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface VisionAnalysisResult {
  success: boolean;
  rawAnalysis?: {
    labels: Array<{ description: string; score: number }>;
    objects: Array<{ name: string; score: number }>;
    colors: Array<{
      color: { red: number; green: number; blue: number };
      score: number;
      pixelFraction: number;
    }>;
    safeSearch: {
      adult: string;
      medical: string;
      racy: string;
      violence: string;
    };
  };
  insights?: string;
  apiUsed?: string;
  error?: string;
}

export default function FestivalVision() {
  const [imageUrl, setImageUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<VisionAnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const analyzeImage = async () => {
    if (!imageUrl) {
      setErrorMessage('Please enter an image URL');
      return;
    }

    try {
      setIsAnalyzing(true);
      setErrorMessage('');
      
      const response = await fetch('/api/vision/analyze-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageUrl }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setResult(data);
      } else {
        setErrorMessage(data.error || 'Failed to analyze the image');
        setResult(null);
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      setErrorMessage('An error occurred while analyzing the image');
      setResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 bg-black/50 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Festival Vision Analysis</CardTitle>
          <CardDescription>
            Upload a festival image to get AI-powered insights about the event's style, atmosphere, and more.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="imageUrl">Image URL</Label>
              <div className="flex w-full space-x-2">
                <Input
                  id="imageUrl"
                  placeholder="https://example.com/festival-image.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full"
                />
                <Button
                  type="button"
                  onClick={analyzeImage}
                  disabled={isAnalyzing || !imageUrl}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze'}
                </Button>
              </div>
              {errorMessage && (
                <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
              )}
            </div>

            {imageUrl && (
              <div className="mt-4 relative w-full h-64 rounded-lg overflow-hidden">
                <img 
                  src={imageUrl} 
                  alt="Festival" 
                  className="w-full h-full object-cover"
                  onError={() => setErrorMessage('Could not load image. Please check the URL.')}
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {result && result.success && (
        <Tabs defaultValue="insights" className="border-0 shadow-xl">
          <TabsList className="bg-black/50 w-full grid grid-cols-3">
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="visual">Visual Elements</TabsTrigger>
            <TabsTrigger value="palette">Color Palette</TabsTrigger>
          </TabsList>
          
          <TabsContent value="insights" className="bg-black/50 rounded-b-lg p-6">
            <h3 className="text-xl font-bold mb-3">Festival Insights</h3>
            <div className="text-zinc-100 whitespace-pre-line">
              {result.insights ? (
                <ScrollArea className="h-[300px] pr-4">
                  {result.insights}
                </ScrollArea>
              ) : (
                <p>No insights available</p>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="visual" className="bg-black/50 rounded-b-lg p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-3">Labels</h3>
                <ul className="space-y-1">
                  {result.rawAnalysis?.labels.map((label, index) => (
                    <li key={index} className="text-sm flex justify-between">
                      <span>{label.description}</span>
                      <span className="opacity-70">{Math.round(label.score * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-3">Objects</h3>
                <ul className="space-y-1">
                  {result.rawAnalysis?.objects.map((object, index) => (
                    <li key={index} className="text-sm flex justify-between">
                      <span>{object.name}</span>
                      <span className="opacity-70">{Math.round(object.score * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="palette" className="bg-black/50 rounded-b-lg p-6">
            <h3 className="text-xl font-bold mb-4">Color Palette</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {result.rawAnalysis?.colors.slice(0, 8).map((colorInfo, index) => {
                const { red, green, blue } = colorInfo.color;
                const hexColor = rgbToHex(
                  Math.round(red), 
                  Math.round(green), 
                  Math.round(blue)
                );
                
                return (
                  <div key={index} className="text-center">
                    <div 
                      className="h-20 w-full rounded-lg mb-2" 
                      style={{ backgroundColor: hexColor }}
                    />
                    <p className="text-xs">{hexColor}</p>
                    <p className="text-xs opacity-70">{Math.round(colorInfo.score * 100)}%</p>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}