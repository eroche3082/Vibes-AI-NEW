import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, ShoppingCart, Tag, Check, Star } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";

// Placeholder until we fully integrate with the ADK agent
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image?: string;
  tags: string[];
}

interface ShoppingRecommendation {
  success: boolean;
  products?: Product[];
  error?: string;
}

export default function PersonalizedShopping() {
  const [preferences, setPreferences] = useState({
    festivalType: '',
    style: '',
    minPrice: 0,
    maxPrice: 500,
    preferences: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<ShoppingRecommendation | null>(null);
  
  const handleChange = (field: string, value: string | number | number[]) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const getRecommendations = async () => {
    setIsLoading(true);
    
    try {
      // This is a placeholder for the actual API call to the ADK agent
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock response
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Festival LED Light-Up Jacket',
          description: 'Illuminate the night with this stunning LED-equipped jacket, perfect for EDM festivals.',
          price: 129.99,
          category: 'Clothing',
          rating: 4.7,
          tags: ['EDM', 'Night', 'Light-up', 'Jacket']
        },
        {
          id: '2',
          name: 'Bohemian Fringe Vest',
          description: 'Handcrafted fringe vest with intricate beading, ideal for desert festivals.',
          price: 89.99,
          category: 'Clothing',
          rating: 4.5,
          tags: ['Boho', 'Handcrafted', 'Desert', 'Vest']
        },
        {
          id: '3',
          name: 'Hydration Backpack - Rainbow Edition',
          description: 'Stay hydrated in style with this 2L rainbow hydration pack, featuring EL wire trim.',
          price: 69.99,
          category: 'Accessories',
          rating: 4.8,
          tags: ['Hydration', 'Practical', 'Colorful', 'Essential']
        },
        {
          id: '4',
          name: 'Platform Holographic Boots',
          description: 'Stand tall and shine bright with these comfortable platform boots featuring holographic material.',
          price: 149.99,
          category: 'Footwear',
          rating: 4.3,
          tags: ['Footwear', 'Comfortable', 'Statement', 'Holographic']
        }
      ];
      
      setRecommendations({
        success: true,
        products: mockProducts
      });
    } catch (error) {
      console.error('Error getting recommendations:', error);
      setRecommendations({
        success: false,
        error: 'Failed to get personalized recommendations.'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderStarRating = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i}
            className={`w-4 h-4 ${i < fullStars ? 'text-yellow-400 fill-yellow-400' : (i === fullStars && hasHalfStar ? 'text-yellow-400 fill-yellow-400/50' : 'text-zinc-600')}`}
          />
        ))}
        <span className="ml-1 text-sm text-zinc-400">{rating.toFixed(1)}</span>
      </div>
    );
  };
  
  return (
    <div className="space-y-6">
      <Card className="border-0 bg-black/50 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Festival Shopping Assistant</CardTitle>
          <CardDescription>
            Get personalized festival outfit and accessory recommendations based on your preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="festivalType">Festival Type</Label>
                <Select 
                  value={preferences.festivalType} 
                  onValueChange={(value) => handleChange('festivalType', value)}
                >
                  <SelectTrigger id="festivalType">
                    <SelectValue placeholder="Select festival type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="edm">EDM Festival</SelectItem>
                    <SelectItem value="rock">Rock Festival</SelectItem>
                    <SelectItem value="indie">Indie/Alternative</SelectItem>
                    <SelectItem value="desert">Desert Festival</SelectItem>
                    <SelectItem value="camping">Camping Festival</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="style">Preferred Style</Label>
                <Select 
                  value={preferences.style} 
                  onValueChange={(value) => handleChange('style', value)}
                >
                  <SelectTrigger id="style">
                    <SelectValue placeholder="Select style preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="boho">Bohemian/Boho</SelectItem>
                    <SelectItem value="futuristic">Futuristic/Cyberpunk</SelectItem>
                    <SelectItem value="vintage">Vintage/Retro</SelectItem>
                    <SelectItem value="grunge">Grunge/Edgy</SelectItem>
                    <SelectItem value="hippie">Hippie/Free Spirit</SelectItem>
                    <SelectItem value="rave">Rave/Club</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="priceRange">Price Range (${preferences.minPrice} - ${preferences.maxPrice})</Label>
                </div>
                <div className="pt-4">
                  <Slider
                    id="priceRange"
                    defaultValue={[preferences.minPrice, preferences.maxPrice]}
                    max={1000}
                    step={10}
                    onValueChange={(values) => {
                      handleChange('minPrice', values[0]);
                      handleChange('maxPrice', values[1]);
                    }}
                    className="mt-2"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="preferences">Additional Preferences</Label>
                <Textarea 
                  id="preferences" 
                  placeholder="Describe specific items, colors, or features you're looking for..."
                  value={preferences.preferences}
                  onChange={(e) => handleChange('preferences', e.target.value)}
                  className="min-h-[80px] resize-none bg-zinc-900/50"
                />
              </div>
            </div>
          </div>
          
          <Button 
            onClick={getRecommendations}
            disabled={isLoading || !preferences.festivalType || !preferences.style}
            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Finding Products...
              </>
            ) : (
              <>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Get Recommendations
              </>
            )}
          </Button>
        </CardContent>
      </Card>
      
      {recommendations?.success && recommendations.products && recommendations.products.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.products.map((product) => (
            <Card key={product.id} className="overflow-hidden bg-black/50 border-0 shadow-xl">
              <CardHeader className="p-4 border-b border-zinc-800 bg-gradient-to-r from-violet-900/20 to-indigo-900/20">
                <CardTitle className="text-lg">{product.name}</CardTitle>
                <div className="flex justify-between items-center">
                  <p className="text-xl font-bold text-white">${product.price.toFixed(2)}</p>
                  {renderStarRating(product.rating)}
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <p className="text-zinc-300 mb-3">{product.description}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {product.tags.map((tag, i) => (
                    <Badge key={i} variant="outline" className="bg-violet-900/20 border-violet-500/50">
                      <Tag className="w-3 h-3 mr-1" /> {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-4 border-t border-zinc-800 flex justify-end">
                <Button size="sm" className="bg-gradient-to-r from-violet-600 to-indigo-600">
                  <Check className="w-4 h-4 mr-1" /> View Product
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      
      {recommendations?.success && recommendations.products && recommendations.products.length === 0 && (
        <Card className="bg-black/50 border-0">
          <CardContent className="p-6 text-center">
            <p className="text-zinc-400">No products found matching your criteria. Try adjusting your preferences.</p>
          </CardContent>
        </Card>
      )}
      
      {recommendations && !recommendations.success && (
        <Card className="bg-black/50 border-red-500/20 border">
          <CardContent className="p-6 text-center">
            <p className="text-red-400">{recommendations.error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}