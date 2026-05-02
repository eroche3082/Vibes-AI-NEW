import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, ArrowUpRight, Filter, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import type { Festival } from "@shared/schema";

export default function FestivalsPage() {
  const [_, navigate] = useLocation();
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  
  // Fetch festivals with optional status filter
  const { data: festivals, isLoading, error } = useQuery({
    queryKey: ['/api/festivals', { status: statusFilter }],
    queryFn: async () => {
      const url = statusFilter 
        ? `/api/festivals?status=${statusFilter}`
        : '/api/festivals';
      const response = await apiRequest("GET", url);
      return await response.json() as Festival[];
    },
  });
  
  // Handle filter change
  const handleFilterChange = (value: string) => {
    setStatusFilter(value === "all" ? undefined : value);
  };
  
  const formatDate = (date: Date | string) => {
    return format(new Date(date), "MMMM dd, yyyy");
  };
  
  // Get a human-readable status with proper capitalization
  const getStatusDisplay = (status: string) => {
    switch (status) {
      case "upcoming":
        return "Upcoming";
      case "ongoing":
        return "Happening Now";
      case "past":
        return "Past Event";
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };
  
  // Get a variant for the status badge
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "upcoming":
        return "secondary";
      case "ongoing":
        return "success";
      case "past":
        return "outline";
      default:
        return "default";
    }
  };
  
  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Music Festivals</h1>
          <p className="text-muted-foreground mt-1">
            Discover and explore upcoming music festivals around the world
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Select onValueChange={handleFilterChange} defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Status</SelectLabel>
                <SelectItem value="all">All Festivals</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="ongoing">Happening Now</SelectItem>
                <SelectItem value="past">Past Events</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      
      {error && (
        <Card className="mx-auto max-w-md text-center py-8">
          <CardContent>
            <h2 className="text-xl font-semibold mb-2">Error Loading Festivals</h2>
            <p className="text-muted-foreground mb-4">
              There was a problem fetching the festival data. Please try again.
            </p>
            <Button onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
          </CardContent>
        </Card>
      )}
      
      {festivals && festivals.length === 0 && (
        <Card className="mx-auto max-w-md text-center py-8">
          <CardContent>
            <h2 className="text-xl font-semibold mb-2">No Festivals Found</h2>
            <p className="text-muted-foreground mb-4">
              {statusFilter 
                ? `There are no ${statusFilter} festivals at this time.`
                : "No festivals are available at this time."}
            </p>
            {statusFilter && (
              <Button onClick={() => setStatusFilter(undefined)}>
                View All Festivals
              </Button>
            )}
          </CardContent>
        </Card>
      )}
      
      {festivals && festivals.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {festivals.map((festival) => (
            <Card key={festival.id} className="overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={festival.imageUrl}
                  alt={festival.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <Badge 
                  className="absolute top-3 right-3" 
                  variant={getStatusVariant(festival.status)}
                >
                  {getStatusDisplay(festival.status)}
                </Badge>
              </div>
              
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">{festival.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {festival.location}, {festival.country}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pb-4">
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>
                    {formatDate(festival.startDate)} - {formatDate(festival.endDate)}
                  </span>
                </div>
                
                <p className="text-sm line-clamp-2">
                  {festival.description}
                </p>
                
                <div className="mt-3 flex flex-wrap gap-1">
                  {(festival.genres as string[]).slice(0, 3).map((genre, index) => (
                    <span 
                      key={index} 
                      className="px-2 py-0.5 bg-secondary/50 text-secondary-foreground rounded-full text-xs"
                    >
                      {genre}
                    </span>
                  ))}
                  {(festival.genres as string[]).length > 3 && (
                    <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded-full text-xs">
                      +{(festival.genres as string[]).length - 3} more
                    </span>
                  )}
                </div>
              </CardContent>
              
              <CardFooter className="pt-0 flex justify-between">
                <div className="text-sm">
                  <span className="font-semibold">From: </span>
                  <span>{festival.ticketPrice}</span>
                </div>
                <Button onClick={() => navigate(`/festivals/${festival.id}`)}>
                  View Details
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}