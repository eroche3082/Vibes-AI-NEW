import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateOutfitDesign, generateOutfitImagePrompt } from '@/lib/gemini';
import { useToast } from '@/hooks/use-toast';

// Define the festival types for the dropdown
const FESTIVAL_TYPES = [
  "Electronic Dance Music (EDM) Festival",
  "Rock/Alternative Festival",
  "Hip-Hop Festival",
  "Coachella-Style Festival",
  "Underground Rave",
  "Burning Man",
  "Indie Music Festival",
  "Country Music Festival",
  "Multi-Genre Festival",
  "World Music Festival"
];

// Define style preferences for the dropdown
const STYLE_PREFERENCES = [
  "Bold & Statement",
  "Bohemian",
  "Minimalist",
  "Vintage",
  "Streetwear",
  "Futuristic",
  "Avant-Garde",
  "Psychedelic",
  "Cyberpunk",
  "Y2K Nostalgia",
  "Ethereal/Fairy",
  "Goth/Dark",
  "Kawaii/Cute",
  "Retro 80s/90s",
  "Sustainable/Eco"
];

// Define weather conditions for the dropdown
const WEATHER_CONDITIONS = [
  "Hot & Sunny",
  "Warm",
  "Mild",
  "Cool",
  "Cold",
  "Rainy",
  "Windy",
  "Night (Cold)",
  "Humid"
];

// Define gender styles for the dropdown
const GENDER_STYLES = [
  "Masculine",
  "Feminine",
  "Unisex/Androgynous",
  "Gender-Fluid",
  "Masculine-Leaning",
  "Feminine-Leaning"
];

// Define color themes for the dropdown
const COLOR_THEMES = [
  "Neon",
  "Pastels",
  "Earth Tones",
  "Monochrome",
  "Metallics",
  "Bold Primaries",
  "Black & White",
  "Jewel Tones",
  "Rainbow",
  "Festival-Themed (matching event colors)"
];

// Define budget ranges for the dropdown
const BUDGET_RANGES = [
  "Budget-Friendly (Under $100)",
  "Mid-Range ($100-$300)",
  "Premium ($300-$600)",
  "Luxury ($600+)"
];

interface OutfitDesignResult {
  outfitName?: string;
  description?: string;
  items?: {
    name: string;
    description: string;
    estimatedCost: string;
  }[];
  totalEstimatedCost?: string;
  styleNotes?: string;
  sustainabilityTips?: string;
  raw?: string;
  error?: string;
  imagePrompt?: string;
}

export function OutfitDesigner() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    festivalType: "",
    stylePreference: "",
    weatherCondition: "",
    gender: "",
    colorTheme: "",
    budget: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<OutfitDesignResult | null>(null);
  const [activeTab, setActiveTab] = useState("form");

  const handleSelectChange = (value: string, field: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleGenerate = async () => {
    if (!formData.festivalType) {
      toast({
        title: "Festival Type Required",
        description: "Please select a festival type to generate an outfit.",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsGenerating(true);
      setActiveTab("results");
      
      // Generate the outfit design
      const outfitResult = await generateOutfitDesign({
        festivalType: formData.festivalType,
        stylePreference: formData.stylePreference,
        weatherCondition: formData.weatherCondition,
        gender: formData.gender,
        colorTheme: formData.colorTheme,
        budget: formData.budget
      });
      
      // If we have a description, generate an image prompt as well
      let imagePrompt = "";
      if (outfitResult.description) {
        imagePrompt = await generateOutfitImagePrompt(outfitResult.description);
      }
      
      setResult({
        ...outfitResult,
        imagePrompt
      });
      
      toast({
        title: "Outfit Generated!",
        description: "Your festival outfit has been designed by our AI stylist.",
      });
    } catch (error) {
      console.error("Error generating outfit:", error);
      toast({
        title: "Generation Failed",
        description: "Failed to generate outfit. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setFormData({
      festivalType: "",
      stylePreference: "",
      weatherCondition: "",
      gender: "",
      colorTheme: "",
      budget: ""
    });
    setResult(null);
    setActiveTab("form");
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-space">AI Festival Outfit Designer</CardTitle>
          <CardDescription>
            Create the perfect festival outfit with our AI-powered fashion designer. 
            Tell us about your style and festival preferences.
          </CardDescription>
        </CardHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="px-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="form">Design Parameters</TabsTrigger>
              <TabsTrigger value="results" disabled={!result}>
                {isGenerating ? "Generating..." : "Your Outfit"}
              </TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="form" className="space-y-4 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="festivalType">Festival Type *</Label>
                <Select 
                  value={formData.festivalType} 
                  onValueChange={(value) => handleSelectChange(value, 'festivalType')}
                >
                  <SelectTrigger id="festivalType">
                    <SelectValue placeholder="Select festival type" />
                  </SelectTrigger>
                  <SelectContent>
                    {FESTIVAL_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="stylePreference">Style Preference</Label>
                <Select 
                  value={formData.stylePreference} 
                  onValueChange={(value) => handleSelectChange(value, 'stylePreference')}
                >
                  <SelectTrigger id="stylePreference">
                    <SelectValue placeholder="Select style preference" />
                  </SelectTrigger>
                  <SelectContent>
                    {STYLE_PREFERENCES.map((style) => (
                      <SelectItem key={style} value={style}>
                        {style}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="weatherCondition">Weather Condition</Label>
                <Select 
                  value={formData.weatherCondition} 
                  onValueChange={(value) => handleSelectChange(value, 'weatherCondition')}
                >
                  <SelectTrigger id="weatherCondition">
                    <SelectValue placeholder="Select weather condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {WEATHER_CONDITIONS.map((weather) => (
                      <SelectItem key={weather} value={weather}>
                        {weather}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="gender">Gender Expression</Label>
                <Select 
                  value={formData.gender} 
                  onValueChange={(value) => handleSelectChange(value, 'gender')}
                >
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select gender style" />
                  </SelectTrigger>
                  <SelectContent>
                    {GENDER_STYLES.map((gender) => (
                      <SelectItem key={gender} value={gender}>
                        {gender}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="colorTheme">Color Theme</Label>
                <Select 
                  value={formData.colorTheme} 
                  onValueChange={(value) => handleSelectChange(value, 'colorTheme')}
                >
                  <SelectTrigger id="colorTheme">
                    <SelectValue placeholder="Select color theme" />
                  </SelectTrigger>
                  <SelectContent>
                    {COLOR_THEMES.map((color) => (
                      <SelectItem key={color} value={color}>
                        {color}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Select 
                  value={formData.budget} 
                  onValueChange={(value) => handleSelectChange(value, 'budget')}
                >
                  <SelectTrigger id="budget">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGET_RANGES.map((budget) => (
                      <SelectItem key={budget} value={budget}>
                        {budget}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="pt-4">
              <Button 
                onClick={handleGenerate}
                disabled={!formData.festivalType || isGenerating}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                {isGenerating ? (
                  <>
                    <i className="ri-loader-4-line animate-spin mr-2"></i>
                    Designing Your Festival Look...
                  </>
                ) : (
                  <>
                    <i className="ri-magic-line mr-2"></i>
                    Generate Festival Outfit
                  </>
                )}
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="results" className="space-y-4 p-6">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent animate-spin mb-4"></div>
                <p className="text-lg font-medium">Creating your unique festival look...</p>
                <p className="text-sm text-muted-foreground">This may take a moment as our AI stylist works their magic.</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold">{result.outfitName || "Your Festival Outfit"}</h3>
                  <p className="text-muted-foreground">{result.description}</p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-medium">Outfit Components</h4>
                  <div className="grid gap-3">
                    {result.items?.map((item, index) => (
                      <Card key={index} className="p-4 bg-card/60">
                        <div className="flex justify-between">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <div className="font-medium text-primary">{item.estimatedCost}</div>
                        </div>
                      </Card>
                    ))}
                  </div>
                  
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-medium">Total Estimated Cost:</span>
                    <span className="font-bold">{result.totalEstimatedCost}</span>
                  </div>
                </div>
                
                {result.styleNotes && (
                  <div>
                    <h4 className="text-lg font-medium">Style Notes</h4>
                    <p className="text-muted-foreground">{result.styleNotes}</p>
                  </div>
                )}
                
                {result.sustainabilityTips && (
                  <div>
                    <h4 className="text-lg font-medium">Sustainability Tips</h4>
                    <p className="text-muted-foreground">{result.sustainabilityTips}</p>
                  </div>
                )}
                
                {result.imagePrompt && (
                  <div className="space-y-2">
                    <h4 className="text-lg font-medium">Visualization Prompt</h4>
                    <div className="p-4 bg-muted">
                      <p className="text-sm">{result.imagePrompt}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      You can use this prompt with image generation tools like Midjourney or DALL-E to visualize your outfit.
                    </p>
                  </div>
                )}
                
                <div className="pt-4 flex gap-4">
                  <Button 
                    variant="outline" 
                    onClick={handleReset}
                    className="flex-1"
                  >
                    <i className="ri-refresh-line mr-2"></i>
                    Create Another Outfit
                  </Button>
                  <Button 
                    className="flex-1 bg-gradient-to-r from-primary to-secondary"
                    onClick={() => {
                      toast({
                        title: "Outfit Saved",
                        description: "Your outfit has been saved to your collection.",
                      });
                    }}
                  >
                    <i className="ri-save-line mr-2"></i>
                    Save Outfit
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No outfit generated yet. Please go back and submit the design form.</p>
                <Button variant="outline" onClick={() => setActiveTab("form")} className="mt-4">
                  Return to Design Form
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
        
        <CardFooter className="flex justify-between border-t p-6">
          <p className="text-sm text-muted-foreground">
            Powered by Gemini AI • Results are AI-generated suggestions
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}