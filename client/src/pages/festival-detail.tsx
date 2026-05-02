import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Calendar, MapPin, Music, Info, Map, Video, User, Clock } from "lucide-react";
import { format } from "date-fns";
import FestivalMap from "@/components/map/FestivalMap";
import type { Festival } from "@shared/schema";

export default function FestivalDetailPage() {
  const [_, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  
  const festivalId = parseInt(params.id);
  
  const { data: festival, isLoading, error } = useQuery({
    queryKey: ['/api/festivals', festivalId],
    queryFn: async () => {
      const response = await apiRequest("GET", `/api/festivals/${festivalId}`);
      return await response.json() as Festival;
    },
    enabled: !isNaN(festivalId),
  });
  
  if (isNaN(festivalId)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Festival ID</h1>
          <Button onClick={() => setLocation("/festivals")}>
            Back to Festivals
          </Button>
        </div>
      </div>
    );
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p>Loading festival details...</p>
        </div>
      </div>
    );
  }
  
  if (error || !festival) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Festival Not Found</h1>
          <p className="text-muted-foreground mb-4">The festival you're looking for doesn't exist or couldn't be loaded.</p>
          <Button onClick={() => setLocation("/festivals")}>
            Back to Festivals
          </Button>
        </div>
      </div>
    );
  }
  
  const formatDate = (date: Date | string) => {
    return format(new Date(date), "MMMM dd, yyyy");
  };
  
  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      {/* Festival Header */}
      <div className="w-full rounded-xl overflow-hidden relative h-64 md:h-80 mb-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${festival.imageUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-white">{festival.name}</h1>
              <div className="flex items-center gap-2 text-white/90">
                <MapPin className="h-4 w-4" />
                <span>{festival.location}, {festival.country}</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(festival.startDate)} - {formatDate(festival.endDate)}</span>
              </div>
            </div>
            <Button size="lg" className="md:mb-1">
              Get Tickets
            </Button>
          </div>
        </div>
      </div>
      
      {/* Festival Content Tabs */}
      <Tabs defaultValue="map" className="w-full">
        <TabsList className="grid grid-cols-4 md:w-[600px] mb-8">
          <TabsTrigger value="info" className="flex items-center gap-2">
            <Info className="h-4 w-4" />
            <span className="hidden sm:inline">Information</span>
          </TabsTrigger>
          <TabsTrigger value="map" className="flex items-center gap-2">
            <Map className="h-4 w-4" />
            <span className="hidden sm:inline">Map</span>
          </TabsTrigger>
          <TabsTrigger value="lineup" className="flex items-center gap-2">
            <Music className="h-4 w-4" />
            <span className="hidden sm:inline">Lineup</span>
          </TabsTrigger>
          <TabsTrigger value="videos" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            <span className="hidden sm:inline">Videos</span>
          </TabsTrigger>
        </TabsList>
        
        {/* Info Tab */}
        <TabsContent value="info" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">About {festival.name}</h2>
                <p className="text-muted-foreground">{festival.description}</p>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold mb-4">Genres</h2>
                <div className="flex flex-wrap gap-2">
                  {(festival.genres as string[]).map((genre, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-primary/10 text-primary-foreground rounded-full text-sm"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="rounded-lg border p-4">
                <h3 className="text-lg font-semibold mb-3">Festival Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Dates</p>
                      <p className="text-muted-foreground text-sm">
                        {formatDate(festival.startDate)} - {formatDate(festival.endDate)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground text-sm">
                        {festival.location}, {festival.country}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Capacity</p>
                      <p className="text-muted-foreground text-sm">
                        {festival.capacity?.toLocaleString()} attendees
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="rounded-lg border p-4">
                <h3 className="text-lg font-semibold mb-3">Ticket Information</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Tickets start from {festival.ticketPrice}
                </p>
                <Button className="w-full">Purchase Tickets</Button>
              </div>
            </div>
          </div>
        </TabsContent>
        
        {/* Map Tab */}
        <TabsContent value="map">
          <FestivalMap festivalId={festivalId} festivalName={festival.name} />
        </TabsContent>
        
        {/* Lineup Tab */}
        <TabsContent value="lineup" className="space-y-6">
          <h2 className="text-2xl font-bold mb-4">Artists & Performers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {(festival.artists as any[]).map((artist, index) => (
              <div key={index} className="rounded-lg overflow-hidden border group hover:border-primary transition-colors">
                <div className="aspect-square bg-muted relative overflow-hidden">
                  <img 
                    src={artist.image || "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=300&auto=format&fit=crop"}
                    alt={artist.name}
                    className="object-cover w-full h-full transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold truncate">{artist.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        
        {/* Videos Tab */}
        <TabsContent value="videos" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Festival Videos</h2>
            <Button variant="outline" onClick={() => queryClient.invalidateQueries({ queryKey: ['/api/festivals', festivalId, 'videos'] })}>
              Refresh
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Videos would be loaded here */}
            <div className="aspect-video bg-muted rounded-lg animate-pulse" />
            <div className="aspect-video bg-muted rounded-lg animate-pulse" />
            <div className="aspect-video bg-muted rounded-lg animate-pulse" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}