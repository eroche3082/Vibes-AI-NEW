import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { generateOutfitDesign } from '@/lib/gemini';
import { useToast } from '@/hooks/use-toast';

export function OutfitDesignTester() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [festivalType, setFestivalType] = useState('EDM Festival');
  const [weatherCondition, setWeatherCondition] = useState('Sunny and warm');
  const [stylePreference, setStylePreference] = useState('Bohemian');
  const [gender, setGender] = useState('Unisex');
  const [colorTheme, setColorTheme] = useState('Neon');
  const [budget, setBudget] = useState('$200');
  
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const outfitDesign = await generateOutfitDesign({
        festivalType,
        weatherCondition,
        stylePreference,
        gender,
        colorTheme,
        budget
      });
      
      setResult(outfitDesign);
      console.log('Generated outfit design:', outfitDesign);
      
      toast({
        title: "AI Outfit Design Generated",
        description: "Successfully generated outfit design with Gemini"
      });
    } catch (error) {
      console.error('Error generating outfit design:', error);
      toast({
        title: "Error",
        description: "Failed to generate outfit design. Check console for details.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-4">Vertex AI Gemini Test</h1>
      <Card>
        <CardHeader>
          <CardTitle>Generate Festival Outfit</CardTitle>
          <CardDescription>
            Test the Vertex AI Gemini integration by generating outfit designs for festivals
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="festivalType">Festival Type</Label>
              <Input 
                id="festivalType" 
                value={festivalType} 
                onChange={(e) => setFestivalType(e.target.value)} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="weatherCondition">Weather</Label>
              <Input 
                id="weatherCondition" 
                value={weatherCondition} 
                onChange={(e) => setWeatherCondition(e.target.value)} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="stylePreference">Style</Label>
              <Input 
                id="stylePreference" 
                value={stylePreference} 
                onChange={(e) => setStylePreference(e.target.value)} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="gender">Gender Style</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Masculine">Masculine</SelectItem>
                  <SelectItem value="Feminine">Feminine</SelectItem>
                  <SelectItem value="Unisex">Unisex</SelectItem>
                  <SelectItem value="Non-binary">Non-binary</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="colorTheme">Color Theme</Label>
              <Input 
                id="colorTheme" 
                value={colorTheme} 
                onChange={(e) => setColorTheme(e.target.value)} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="budget">Budget</Label>
              <Input 
                id="budget" 
                value={budget} 
                onChange={(e) => setBudget(e.target.value)} 
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGenerate} disabled={loading}>
            {loading ? 'Generating...' : 'Generate Outfit Design'}
          </Button>
        </CardFooter>
      </Card>
      
      {loading && (
        <Card className="mt-8">
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-32 w-full mb-4" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </CardContent>
        </Card>
      )}
      
      {!loading && result && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>{result.outfitName || 'Generated Outfit'}</CardTitle>
            <CardDescription>Estimated Cost: {result.totalEstimatedCost || 'N/A'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Description</h3>
              <p>{result.description || result.raw || 'No description available'}</p>
            </div>
            
            {result.items && result.items.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Items</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {result.items.map((item: any, index: number) => (
                    <li key={index}>
                      <span className="font-medium">{item.name}</span> - {item.description} ({item.estimatedCost})
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {result.styleNotes && (
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Style Notes</h3>
                <p>{result.styleNotes}</p>
              </div>
            )}
            
            {result.sustainabilityTips && (
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Sustainability Tips</h3>
                <p>{result.sustainabilityTips}</p>
              </div>
            )}
            
            {result.error && (
              <div className="mt-4 p-3 bg-red-50 text-red-700">
                <h3 className="font-semibold mb-1">Error</h3>
                <p>{result.error}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}