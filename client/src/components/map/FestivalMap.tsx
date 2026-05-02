import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getFestivalMapLocations } from "@/lib/mapService";
import MapLocation from "@/components/map/MapLocation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ZoomIn, ZoomOut, RefreshCw } from "lucide-react";
import type { MapLocation as MapLocationType } from "@shared/schema";

interface FestivalMapProps {
  festivalId: number;
  festivalName: string;
}

const FestivalMap = ({ festivalId, festivalName }: FestivalMapProps) => {
  const [scale, setScale] = useState(1);
  const [activeLocation, setActiveLocation] = useState<MapLocationType | null>(null);
  const [highlightedLocation, setHighlightedLocation] = useState<number | null>(null);
  
  // Fetch map locations
  const {
    data: mapLocations,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['/api/festivals', festivalId, 'map-locations'],
    queryFn: () => getFestivalMapLocations(festivalId),
  });
  
  // Zoom controls
  const zoomIn = () => setScale((prev) => Math.min(prev + 0.2, 2));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.5));
  
  // Handle location click
  const handleLocationClick = (location: MapLocationType) => {
    setActiveLocation(location);
  };
  
  // Handle location hover
  const handleLocationHover = (id: number | null) => {
    setHighlightedLocation(id);
  };
  
  if (isLoading) {
    return (
      <Card className="w-full h-[600px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <CardDescription>Loading festival map...</CardDescription>
        </div>
      </Card>
    );
  }
  
  if (error) {
    return (
      <Card className="w-full h-[600px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <CardDescription>Error loading map locations</CardDescription>
          <Button onClick={() => refetch()} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }
  
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{festivalName} Map</CardTitle>
          <CardDescription>Interactive festival map with key locations</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={zoomOut}
            disabled={scale <= 0.5}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={zoomIn}
            disabled={scale >= 2}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="relative">
        <div 
          className="relative w-full h-[600px] bg-muted overflow-hidden rounded-md"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1487180144351-b8472da7d491?q=80&w=1000&auto=format&fit=crop')", backgroundSize: "cover" }}
        >
          {/* Map container with zoom scale */}
          <div 
            className="absolute inset-0 transition-transform duration-300 ease-in-out"
            style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
          >
            {/* Render map locations */}
            {mapLocations?.map((location) => (
              <MapLocation
                key={location.id}
                location={location}
                isActive={activeLocation?.id === location.id}
                isHighlighted={highlightedLocation === location.id}
                onClick={() => handleLocationClick(location)}
                onHover={() => handleLocationHover(location.id)}
                onLeave={() => handleLocationHover(null)}
              />
            ))}
          </div>
          
          {/* Active location details panel */}
          {activeLocation && (
            <div className="absolute bottom-4 right-4 w-64 bg-card rounded-lg shadow-lg p-4 border border-border">
              <h3 className="text-lg font-bold">{activeLocation.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{activeLocation.locationType}</p>
              <p className="text-sm mb-3">{activeLocation.description}</p>
              
              {activeLocation.locationType === "stage" && activeLocation.details && (
                <div className="mt-2">
                  <h4 className="text-sm font-semibold mb-1">Today's Schedule:</h4>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {(activeLocation.details as any).events?.map((event: any, idx: number) => (
                      <div key={idx} className="text-xs flex justify-between">
                        <span className="font-medium">{event.artist}</span>
                        <span className="text-muted-foreground">{event.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeLocation.locationType === "food" && activeLocation.details && (
                <div className="mt-2">
                  <h4 className="text-sm font-semibold mb-1">Food Vendors:</h4>
                  <div className="flex flex-wrap gap-1">
                    {(activeLocation.details as any).vendors?.map((vendor: string, idx: number) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-muted rounded-full">
                        {vendor}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-2 w-full"
                onClick={() => setActiveLocation(null)}
              >
                Close
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default FestivalMap;