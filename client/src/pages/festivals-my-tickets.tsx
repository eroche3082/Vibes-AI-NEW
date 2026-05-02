import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Ticket, 
  Calendar,
  MapPin,
  Download,
  Share,
  Clock,
  CheckCircle,
  AlertCircle,
  QrCode,
  Smartphone,
  Mail,
  ExternalLink,
  User,
  Music
} from "lucide-react";

export default function FestivalsMyTicketsPage() {
  const upcomingTickets = [
    {
      id: "TKT-001",
      festival: "Ultra Miami 2025",
      type: "VIP Weekend Pass",
      date: "March 28-30, 2025",
      location: "Miami, FL",
      venue: "Bayfront Park",
      price: "$899.00",
      status: "confirmed",
      qrCode: "QR123456789",
      transferrable: true,
      features: ["VIP Viewing Areas", "Complimentary Drinks", "Premium Restrooms", "Dedicated Entry"]
    },
    {
      id: "TKT-002",
      festival: "Electric Forest 2025",
      type: "GA + Camping",
      date: "June 19-22, 2025", 
      location: "Rothbury, MI",
      venue: "Double JJ Resort Ranch",
      price: "$425.00",
      status: "confirmed",
      qrCode: "QR987654321",
      transferrable: true,
      features: ["4-Day Festival Access", "Camping Pass", "Shuttle Service"]
    }
  ];

  const pastTickets = [
    {
      id: "TKT-003",
      festival: "Tomorrowland 2024",
      type: "VIP Weekend Pass",
      date: "July 19-21, 2024",
      location: "Boom, Belgium",
      venue: "De Schorre",
      status: "attended",
      rating: 5
    },
    {
      id: "TKT-004",
      festival: "Burning Man 2024",
      type: "Standard Ticket",
      date: "August 25 - September 2, 2024",
      location: "Black Rock City, NV",
      venue: "Black Rock Desert",
      status: "attended",
      rating: 5
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "text-green-600 bg-green-50";
      case "pending": return "text-yellow-600 bg-yellow-50";
      case "attended": return "text-blue-600 bg-blue-50";
      case "cancelled": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed": return <CheckCircle className="w-3 h-3" />;
      case "pending": return <Clock className="w-3 h-3" />;
      case "attended": return <CheckCircle className="w-3 h-3" />;
      case "cancelled": return <AlertCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link to="/profile">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Profile
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">My Festival Tickets</h1>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Upcoming festivals</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1,324</div>
              <p className="text-xs text-muted-foreground">Current tickets</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Festivals Attended</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Next Event</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">54</div>
              <p className="text-xs text-muted-foreground">Days until Ultra</p>
            </CardContent>
          </Card>
        </div>

        {/* Tickets Tabs */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList>
            <TabsTrigger value="upcoming">
              <Calendar className="w-4 h-4 mr-2" />
              Upcoming ({upcomingTickets.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              <CheckCircle className="w-4 h-4 mr-2" />
              Past Events ({pastTickets.length})
            </TabsTrigger>
            <TabsTrigger value="wallet">
              <Smartphone className="w-4 h-4 mr-2" />
              Mobile Wallet
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Tickets */}
          <TabsContent value="upcoming" className="space-y-4">
            {upcomingTickets.map((ticket) => (
              <Card key={ticket.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex">
                    {/* Ticket Design Left Side */}
                    <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-6 text-white min-w-80">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h2 className="text-2xl font-bold mb-1">{ticket.festival}</h2>
                          <p className="text-purple-200">{ticket.type}</p>
                        </div>
                        <Badge variant="outline" className="text-white border-white">
                          {getStatusIcon(ticket.status)}
                          <span className="ml-1 capitalize">{ticket.status}</span>
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{ticket.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{ticket.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Music className="w-4 h-4" />
                          <span>{ticket.venue}</span>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-purple-400">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-purple-200">Ticket ID</span>
                          <span className="font-mono">{ticket.id}</span>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-sm text-purple-200">Price</span>
                          <span className="font-bold">{ticket.price}</span>
                        </div>
                      </div>
                    </div>

                    {/* Ticket Info Right Side */}
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="font-semibold mb-2">Ticket Features</h3>
                          <div className="space-y-1">
                            {ticket.features.map((feature) => (
                              <div key={feature} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="w-3 h-3 text-green-500" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-20 h-20 bg-black flex items-center justify-center">
                            <QrCode className="w-16 h-16 text-white" />
                          </div>
                          <span className="text-xs text-muted-foreground">QR Code</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline">
                          <Share className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                        <Button variant="outline">
                          <Smartphone className="w-4 h-4 mr-2" />
                          Add to Wallet
                        </Button>
                        <Button variant="outline">
                          <User className="w-4 h-4 mr-2" />
                          Transfer
                        </Button>
                      </div>

                      {ticket.transferrable && (
                        <p className="text-xs text-muted-foreground mt-3">
                          This ticket can be transferred to another person up to 24 hours before the event.
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Past Tickets */}
          <TabsContent value="past" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pastTickets.map((ticket) => (
                <Card key={ticket.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{ticket.festival}</CardTitle>
                        <CardDescription>{ticket.type}</CardDescription>
                      </div>
                      <Badge variant="outline" className={getStatusColor(ticket.status)}>
                        {getStatusIcon(ticket.status)}
                        <span className="ml-1 capitalize">{ticket.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-3 h-3" />
                        <span>{ticket.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-3 h-3" />
                        <span>{ticket.location}</span>
                      </div>
                    </div>
                    
                    {ticket.rating && (
                      <div className="flex items-center gap-1 mb-4">
                        <span className="text-sm">Your Rating:</span>
                        {Array.from({ length: ticket.rating }).map((_, i) => (
                          <span key={i} className="text-yellow-400">★</span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-3 h-3 mr-1" />
                        Receipt
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Mobile Wallet */}
          <TabsContent value="wallet" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Mobile Wallet Integration</CardTitle>
                <CardDescription>Add your festival tickets to your mobile wallet for easy access</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center py-8 border-2 border-dashed rounded-lg">
                  <Smartphone className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">Add Tickets to Wallet</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Keep your tickets accessible even when offline
                  </p>
                  <div className="flex justify-center gap-4">
                    <Button>Add to Apple Wallet</Button>
                    <Button variant="outline">Add to Google Pay</Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Benefits of Mobile Wallet</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Always Available</p>
                        <p className="text-muted-foreground">Access tickets even without internet</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Automatic Updates</p>
                        <p className="text-muted-foreground">Get real-time event updates</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Quick Access</p>
                        <p className="text-muted-foreground">Double-tap to show at entry</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Secure Storage</p>
                        <p className="text-muted-foreground">Encrypted and backed up</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}