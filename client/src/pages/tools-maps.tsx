import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Navigation, 
  Plane,
  Car,
  Train,
  Calendar,
  Clock,
  Star,
  Search,
  Filter,
  Bookmark,
  Share,
  ExternalLink,
  Hotel,
  UtensilsCrossed,
  Fuel,
  Wifi
} from "lucide-react";

export default function ToolsMapsPage() {
  const featuredDestinations = [
    {
      id: 1,
      name: "Miami, FL",
      festival: "Ultra Miami 2025",
      date: "Mar 28-30",
      distance: "2,450 miles",
      travelTime: "5h 20m flight",
      price: "$289",
      image: "/api/placeholder/miami",
      rating: 4.8
    },
    {
      id: 2,
      name: "Boom, Belgium",
      festival: "Tomorrowland 2025", 
      date: "Jul 18-20",
      distance: "4,180 miles",
      travelTime: "8h 45m flight",
      price: "$567",
      image: "/api/placeholder/belgium",
      rating: 4.9
    },
    {
      id: 3,
      name: "Black Rock City, NV",
      festival: "Burning Man 2025",
      date: "Aug 25 - Sep 2",
      distance: "1,200 miles",
      travelTime: "18h drive",
      price: "$180",
      image: "/api/placeholder/nevada",
      rating: 4.7
    }
  ];

  const travelOptions = {
    flights: [
      { airline: "Delta", price: "$289", duration: "5h 20m", stops: "Non-stop" },
      { airline: "American", price: "$312", duration: "6h 45m", stops: "1 stop" },
      { airline: "United", price: "$298", duration: "5h 35m", stops: "Non-stop" }
    ],
    hotels: [
      { name: "Fontainebleau Miami Beach", price: "$299/night", rating: 4.5, distance: "2.1 miles from venue" },
      { name: "The Setai Miami Beach", price: "$489/night", rating: 4.8, distance: "1.8 miles from venue" },
      { name: "W South Beach", price: "$359/night", rating: 4.6, distance: "2.3 miles from venue" }
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Festival Travel Planner</h1>
          <p className="text-lg text-muted-foreground">Plan your journey to epic music festivals around the world</p>
        </div>

        {/* Search Section */}
        <Card>
          <CardHeader>
            <CardTitle>Plan Your Festival Trip</CardTitle>
            <CardDescription>Search for festivals, flights, and accommodations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">From</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input placeholder="Your location" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Festival/Destination</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input placeholder="Festival or city" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Dates</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input placeholder="Select dates" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Travelers</label>
                <Input placeholder="2 adults" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1">
                <Navigation className="w-4 h-4 mr-2" />
                Search Trips
              </Button>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured Destinations */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Festival Destinations</CardTitle>
            <CardDescription>Top-rated festivals with travel information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredDestinations.map((destination) => (
                <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 relative">
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-white/90">
                        <Star className="w-3 h-3 mr-1 text-yellow-500" />
                        {destination.rating}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="font-bold text-lg">{destination.name}</h3>
                      <p className="text-sm opacity-90">{destination.festival}</p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Dates:</span>
                        <span className="font-medium">{destination.date}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Distance:</span>
                        <span>{destination.distance}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Travel Time:</span>
                        <span>{destination.travelTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-primary">From {destination.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Bookmark className="w-3 h-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Travel Planning Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="flights">
              <Plane className="w-4 h-4 mr-2" />
              Flights
            </TabsTrigger>
            <TabsTrigger value="hotels">
              <Hotel className="w-4 h-4 mr-2" />
              Hotels
            </TabsTrigger>
            <TabsTrigger value="transport">
              <Car className="w-4 h-4 mr-2" />
              Transport
            </TabsTrigger>
            <TabsTrigger value="tips">Travel Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Plane className="w-5 h-5 text-blue-500" />
                    Flight Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Compare airlines and prices</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Best Price:</span>
                      <span className="font-semibold">$289</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Fastest:</span>
                      <span className="font-semibold">5h 20m</span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-3">View Flights</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Hotel className="w-5 h-5 text-green-500" />
                    Accommodation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Hotels near the festival</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">From:</span>
                      <span className="font-semibold">$299/night</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Distance:</span>
                      <span className="font-semibold">1.8 miles</span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-3">View Hotels</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Car className="w-5 h-5 text-purple-500" />
                    Local Transport
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Getting around the city</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Rideshare:</span>
                      <span className="font-semibold">Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Public Transit:</span>
                      <span className="font-semibold">Metro</span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-3">View Options</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="flights" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Available Flights</CardTitle>
                <CardDescription>Compare flight options to your festival destination</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {travelOptions.flights.map((flight, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">
                          {flight.airline.substring(0, 2)}
                        </div>
                        <div>
                          <h4 className="font-medium">{flight.airline}</h4>
                          <p className="text-sm text-muted-foreground">{flight.duration} • {flight.stops}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{flight.price}</div>
                        <Button size="sm">Select</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hotels" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recommended Hotels</CardTitle>
                <CardDescription>Stay close to the festival venue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {travelOptions.hotels.map((hotel, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{hotel.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex">
                            {Array.from({ length: Math.floor(hotel.rating) }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">({hotel.rating})</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{hotel.distance}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{hotel.price}</div>
                        <Button size="sm">Book Now</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transport" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="w-5 h-5" />
                    Rideshare & Taxis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Uber/Lyft</span>
                      <span className="text-green-600">Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Airport to Venue</span>
                      <span>$25-35</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hotel to Venue</span>
                      <span>$15-25</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Train className="w-5 h-5" />
                    Public Transport
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Metro/Subway</span>
                      <span className="text-green-600">Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Day Pass</span>
                      <span>$5-8</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Single Ride</span>
                      <span>$2-3</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tips" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Travel Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Plane className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Book Early</h4>
                        <p className="text-sm text-muted-foreground">Flight prices increase closer to festival dates</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Hotel className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Stay Close</h4>
                        <p className="text-sm text-muted-foreground">Hotels within walking distance save transport costs</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Wifi className="w-5 h-5 text-purple-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Download Maps</h4>
                        <p className="text-sm text-muted-foreground">Offline maps help when cell service is poor</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Festival Essentials</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <UtensilsCrossed className="w-5 h-5 text-orange-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Food & Water</h4>
                        <p className="text-sm text-muted-foreground">Stay hydrated and bring snacks</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Fuel className="w-5 h-5 text-red-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Portable Charger</h4>
                        <p className="text-sm text-muted-foreground">Keep your phone charged for tickets and navigation</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Arrive Early</h4>
                        <p className="text-sm text-muted-foreground">Beat the crowds and enjoy the full experience</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}