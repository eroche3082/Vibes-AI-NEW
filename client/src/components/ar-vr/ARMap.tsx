import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const festivalStages = [
  { id: 1, name: "Main Stage", description: "Headliners and major acts", color: "magenta" },
  { id: 2, name: "Techno Tent", description: "Underground techno and house", color: "violet-deep" },
  { id: 3, name: "Bass Arena", description: "Dubstep, DnB, and heavy bass music", color: "neon-green" },
  { id: 4, name: "Chill Zone", description: "Ambient and downtempo", color: "blue" }
];

const ARMap = () => {
  const [selectedFestival, setSelectedFestival] = useState("ultra");
  const [selectedView, setSelectedView] = useState("map");
  
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="p-4 border-b border-gray-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <Select defaultValue={selectedFestival} onValueChange={setSelectedFestival}>
            <SelectTrigger className="w-[180px] bg-app-dark-light border-gray-700 text-white">
              <SelectValue placeholder="Select Festival" />
            </SelectTrigger>
            <SelectContent className="bg-app-dark-light border-gray-700 text-white">
              <SelectItem value="ultra">Ultra Music Festival</SelectItem>
              <SelectItem value="tomorrowland">Tomorrowland</SelectItem>
              <SelectItem value="edc">EDC Las Vegas</SelectItem>
              <SelectItem value="coachella">Coachella</SelectItem>
            </SelectContent>
          </Select>
          
          <Tabs value={selectedView} onValueChange={setSelectedView} className="hidden md:flex">
            <TabsList className="bg-app-dark border border-gray-800 p-0.5">
              <TabsTrigger value="map" className="px-3 py-1 text-xs data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                Map View
              </TabsTrigger>
              <TabsTrigger value="ar" className="px-3 py-1 text-xs data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                AR View
              </TabsTrigger>
              <TabsTrigger value="3d" className="px-3 py-1 text-xs data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                3D View
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className="flex space-x-2">
          <Input
            placeholder="Search stages, facilities..."
            className="w-full max-w-xs bg-app-dark-light border-gray-700 text-white text-sm"
          />
          <Button className="bg-magenta hover:bg-magenta-light text-white">
            <i className="ri-search-line"></i>
          </Button>
        </div>
      </div>
      
      <div className="md:grid md:grid-cols-4">
        <div className="md:col-span-3 relative">
          <div className="relative h-[500px] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1600&auto=format&fit=crop" 
              alt="Festival map overlay" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-app-dark/40"></div>
            
            {/* Stage location markers */}
            <div className="absolute top-[20%] left-[30%] animate-pulse">
              <div className="w-4 h-4 bg-magenta rounded-full"></div>
            </div>
            <div className="absolute top-[40%] left-[60%] animate-pulse">
              <div className="w-4 h-4 bg-violet-deep rounded-full"></div>
            </div>
            <div className="absolute top-[70%] left-[40%] animate-pulse">
              <div className="w-4 h-4 bg-neon-green rounded-full"></div>
            </div>
            <div className="absolute top-[50%] left-[20%] animate-pulse">
              <div className="w-4 h-4 text-blue-500 rounded-full"></div>
            </div>
            
            {/* AR prompt overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass-card p-6 rounded-xl max-w-sm text-center">
                <i className="ri-smartphone-line text-5xl text-magenta mb-3"></i>
                <h3 className="font-space font-bold text-xl text-white mb-2">Experience in AR</h3>
                <p className="text-gray-300 text-sm mb-4">Point your camera at the festival grounds to see an augmented reality map with real-time information.</p>
                <div className="flex gap-2 justify-center">
                  <Button className="bg-magenta hover:bg-magenta-light text-white">
                    <i className="ri-camera-line mr-2"></i>
                    Launch AR View
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Mobile view selector */}
            <div className="md:hidden absolute bottom-4 right-4">
              <Tabs value={selectedView} onValueChange={setSelectedView}>
                <TabsList className="bg-app-dark border border-gray-800 p-0.5">
                  <TabsTrigger value="map" className="px-3 py-1 text-xs data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                    Map
                  </TabsTrigger>
                  <TabsTrigger value="ar" className="px-3 py-1 text-xs data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                    AR
                  </TabsTrigger>
                  <TabsTrigger value="3d" className="px-3 py-1 text-xs data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
                    3D
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>
        
        <div className="p-4 border-l border-gray-800">
          <h3 className="font-space font-medium text-base text-white mb-3">Festival Information</h3>
          
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Stages</h4>
            <ul className="space-y-2">
              {festivalStages.map((stage) => (
                <li key={stage.id} className="flex items-center p-2 rounded-lg bg-app-dark-light/50 hover:bg-app-dark-light cursor-pointer">
                  <div className={`w-3 h-3 bg-${stage.color} rounded-full mr-2`}></div>
                  <div>
                    <p className="text-sm font-medium text-white">{stage.name}</p>
                    <p className="text-xs text-gray-400">{stage.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Facilities</h4>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="justify-start border-gray-700 text-gray-300">
                <i className="ri-restaurant-line mr-1"></i> Food
              </Button>
              <Button variant="outline" size="sm" className="justify-start border-gray-700 text-gray-300">
                <i className="ri-water-flash-line mr-1"></i> Drinks
              </Button>
              <Button variant="outline" size="sm" className="justify-start border-gray-700 text-gray-300">
                <i className="ri-toilets-line mr-1"></i> Restrooms
              </Button>
              <Button variant="outline" size="sm" className="justify-start border-gray-700 text-gray-300">
                <i className="ri-first-aid-kit-line mr-1"></i> Medical
              </Button>
            </div>
          </div>
          
          <Button className="w-full bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white">
            <i className="ri-compass-line mr-2"></i>
            Navigate to Stage
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ARMap;
