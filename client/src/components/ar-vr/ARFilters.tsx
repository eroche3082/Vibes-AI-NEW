import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

interface ARFilter {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  category: 'festival' | 'artist' | 'effect';
}

const arFilters: ARFilter[] = [
  {
    id: 1,
    name: "Neon Glow",
    description: "Futuristic neon outlines and glowing effects",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop",
    category: 'effect'
  },
  {
    id: 2,
    name: "Festival Vibes",
    description: "Colorful overlays inspired by festival aesthetics",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop",
    category: 'festival'
  },
  {
    id: 3,
    name: "DJ Hologram",
    description: "Add virtual DJ holograms to your photos",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop",
    category: 'artist'
  },
  {
    id: 4,
    name: "Sound Waves",
    description: "Visualize music with reactive sound waves",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop",
    category: 'effect'
  },
  {
    id: 5,
    name: "EDC Experience",
    description: "Themed filter for Electric Daisy Carnival",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop",
    category: 'festival'
  },
  {
    id: 6,
    name: "Artist Mode",
    description: "Transform yourself into your favorite artist",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop",
    category: 'artist'
  }
];

const ARFilters = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedFilter, setSelectedFilter] = useState<ARFilter | null>(null);
  
  const filteredARFilters = activeTab === 'all' 
    ? arFilters 
    : arFilters.filter(filter => filter.category === activeTab);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-gray-800">
            <h3 className="font-space font-medium text-base text-white">AR Camera Filters</h3>
            <p className="text-xs text-gray-400">Enhance your festival photos with artist-themed AR filters</p>
          </div>
          
          <div className="relative aspect-[4/3] bg-app-dark">
            <img 
              src="https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=1600&auto=format&fit=crop" 
              alt="Festival scene with AR effect preview" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-app-dark/20 backdrop-blur-[2px]"></div>
            
            {/* AR camera UI overlay */}
            <div className="absolute inset-0 flex flex-col">
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center glass-card p-6 rounded-xl max-w-sm">
                  <i className="ri-camera-line text-5xl text-magenta mb-3"></i>
                  <h3 className="font-space font-bold text-xl text-white mb-2">AR Camera Mode</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {selectedFilter 
                      ? `Using "${selectedFilter.name}" filter: ${selectedFilter.description}` 
                      : 'Select a filter below and capture festival moments with AR effects.'}
                  </p>
                  <Button className="bg-magenta hover:bg-magenta-light text-white">
                    <i className="ri-camera-3-line mr-2"></i>
                    Launch Camera
                  </Button>
                </div>
              </div>
              
              <div className="p-4 glass-card backdrop-blur-lg rounded-t-xl">
                <div className="flex justify-around">
                  <Button variant="ghost" className="rounded-full text-white flex flex-col items-center">
                    <i className="ri-camera-lens-line text-xl mb-1"></i>
                    <span className="text-xs">Filters</span>
                  </Button>
                  <Button 
                    className="rounded-full size-14 flex items-center justify-center bg-white text-app-dark border-4 border-magenta"
                  >
                    <i className="ri-camera-line text-xl"></i>
                  </Button>
                  <Button variant="ghost" className="rounded-full text-white flex flex-col items-center">
                    <i className="ri-gallery-line text-xl mb-1"></i>
                    <span className="text-xs">Gallery</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="lg:col-span-1">
        <div className="glass-card rounded-xl overflow-hidden h-full">
          <div className="p-4 border-b border-gray-800">
            <h3 className="font-space font-medium text-base text-white">Select Filter</h3>
            
            <Tabs defaultValue="all" onValueChange={setActiveTab} className="mt-3">
              <TabsList className="bg-app-dark border border-gray-800 p-0.5">
                <TabsTrigger value="all" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                  All
                </TabsTrigger>
                <TabsTrigger value="festival" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                  Festival
                </TabsTrigger>
                <TabsTrigger value="artist" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                  Artist
                </TabsTrigger>
                <TabsTrigger value="effect" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                  Effects
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          
          <div className="p-4 max-h-[500px] overflow-y-auto">
            <div className="grid grid-cols-2 gap-3">
              {filteredARFilters.map(filter => (
                <Card 
                  key={filter.id} 
                  className={`glass-card border-transparent overflow-hidden transition-all cursor-pointer ${selectedFilter?.id === filter.id ? 'ring-2 ring-magenta' : 'hover:border-magenta/30'}`}
                  onClick={() => setSelectedFilter(filter)}
                >
                  <div className="aspect-square relative">
                    <img src={filter.imageUrl} alt={filter.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-app-dark via-transparent opacity-80"></div>
                  </div>
                  <CardContent className="p-2">
                    <h4 className="text-sm font-medium text-white">{filter.name}</h4>
                    <p className="text-xs text-gray-400 line-clamp-2">{filter.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredARFilters.length === 0 && (
              <div className="text-center py-10">
                <p className="text-gray-400 mb-2">No filters found in this category</p>
                <Button className="bg-magenta hover:bg-magenta-light text-white" onClick={() => setActiveTab('all')}>
                  Show All Filters
                </Button>
              </div>
            )}
          </div>
          
          {selectedFilter && (
            <div className="p-4 border-t border-gray-800">
              <Button className="w-full bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white">
                <i className="ri-magic-line mr-2"></i>
                Create Custom Filter
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ARFilters;
