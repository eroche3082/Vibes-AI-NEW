import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Users,
  Calendar,
  Clock,
  Radio,
  Volume2,
  Heart,
  MessageCircle,
  Share,
  Bell,
  BellOff,
  Maximize,
  Settings,
  Music,
  MapPin,
  Mic,
  Video,
  Eye
} from "lucide-react";

export default function VideosLivePage() {
  const liveStreams = [
    {
      id: 1,
      title: "Ultra Miami 2024 - Main Stage Live",
      festival: "Ultra Music Festival",
      currentArtist: "Calvin Harris",
      viewers: 125420,
      status: "live",
      startTime: "2024-03-28T20:00:00Z",
      thumbnail: "/api/placeholder/ultra-live",
      quality: "4K",
      stage: "Main Stage",
      chatEnabled: true
    },
    {
      id: 2,
      title: "Tomorrowland Radio - 24/7 Electronic Music",
      festival: "Tomorrowland",
      currentArtist: "Various Artists",
      viewers: 89350,
      status: "live",
      startTime: "2024-01-01T00:00:00Z",
      thumbnail: "/api/placeholder/tomorrowland-radio",
      quality: "HD Audio",
      stage: "Radio Stream",
      chatEnabled: true
    },
    {
      id: 3,
      title: "EDC Vegas Virtual Rave-A-Thon",
      festival: "EDC Las Vegas",
      currentArtist: "Deadmau5",
      viewers: 45780,
      status: "live",
      startTime: "2024-05-18T22:00:00Z",
      thumbnail: "/api/placeholder/edc-virtual",
      quality: "VR 360°",
      stage: "Virtual Stage",
      chatEnabled: true
    }
  ];

  const scheduledStreams = [
    {
      id: 4,
      title: "Burning Man 2024 - Art Car Parade",
      festival: "Burning Man",
      scheduledTime: "2024-08-30T18:00:00Z",
      expectedViewers: "50K+",
      thumbnail: "/api/placeholder/burning-man-scheduled",
      reminderSet: false
    },
    {
      id: 5,
      title: "Coachella Weekend 2 - Sahara Tent",
      festival: "Coachella",
      scheduledTime: "2024-04-21T21:00:00Z",
      expectedViewers: "75K+",
      thumbnail: "/api/placeholder/coachella-scheduled",
      reminderSet: true
    }
  ];

  const chatMessages = [
    { id: 1, user: "FestivalFan92", message: "This drop is insane! 🔥", timestamp: "Just now" },
    { id: 2, user: "EDMLover", message: "Calvin Harris never disappoints", timestamp: "1m ago" },
    { id: 3, user: "RaveQueen", message: "The visuals are incredible", timestamp: "2m ago" },
    { id: 4, user: "BassHead", message: "Can't wait for the next set!", timestamp: "3m ago" }
  ];

  const formatViewers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Live Festival Streams</h1>
          <p className="text-lg text-muted-foreground">Watch festivals happening right now from around the world</p>
        </div>

        {/* Live Status Bar */}
        <Card className="border-red-500 bg-red-50">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-red-600">LIVE NOW</span>
              </div>
              <span className="text-muted-foreground">
                {liveStreams.length} active streams • {liveStreams.reduce((total, stream) => total + stream.viewers, 0).toLocaleString()} total viewers
              </span>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="live" className="w-full">
          <TabsList>
            <TabsTrigger value="live">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
              Live Now ({liveStreams.length})
            </TabsTrigger>
            <TabsTrigger value="scheduled">
              <Calendar className="w-4 h-4 mr-2" />
              Scheduled ({scheduledStreams.length})
            </TabsTrigger>
            <TabsTrigger value="popular">
              <Eye className="w-4 h-4 mr-2" />
              Most Popular
            </TabsTrigger>
          </TabsList>

          {/* Live Streams */}
          <TabsContent value="live" className="space-y-6">
            {liveStreams.map((stream) => (
              <Card key={stream.id} className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                  {/* Video Player */}
                  <div className="lg:col-span-2 relative aspect-video bg-black">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
                    
                    {/* Live Badge */}
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      LIVE
                    </div>

                    {/* Quality Badge */}
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {stream.quality}
                    </div>

                    {/* Viewer Count */}
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span className="font-semibold">{formatViewers(stream.viewers)} watching</span>
                    </div>

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button size="lg" className="rounded-full w-20 h-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm">
                        <Play className="w-8 h-8 ml-1 text-white" />
                      </Button>
                    </div>

                    {/* Controls */}
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <Button variant="ghost" size="sm" className="bg-black/50 hover:bg-black/70 text-white">
                        <Volume2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="bg-black/50 hover:bg-black/70 text-white">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="bg-black/50 hover:bg-black/70 text-white">
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Stream Info & Chat */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-bold text-lg mb-1">{stream.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Music className="w-4 h-4" />
                        <span>Now: {stream.currentArtist}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>{stream.stage}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>Live since {formatTime(stream.startTime)}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Play className="w-3 h-3 mr-1" />
                        Watch Live
                      </Button>
                      <Button variant="outline" size="sm">
                        <Heart className="w-3 h-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-3 h-3" />
                      </Button>
                    </div>

                    {/* Live Chat Preview */}
                    {stream.chatEnabled && (
                      <Card className="bg-muted">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-sm">Live Chat</CardTitle>
                            <Badge variant="secondary" className="text-xs">
                              {formatViewers(Math.floor(stream.viewers * 0.1))} chatting
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {chatMessages.slice(0, 4).map((msg) => (
                            <div key={msg.id} className="text-xs">
                              <span className="font-medium text-primary">{msg.user}:</span>{' '}
                              <span className="text-muted-foreground">{msg.message}</span>
                            </div>
                          ))}
                          <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                            <MessageCircle className="w-3 h-3 mr-1" />
                            Join Chat
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Scheduled Streams */}
          <TabsContent value="scheduled" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scheduledStreams.map((stream) => (
                <Card key={stream.id} className="overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-gray-500 to-gray-700 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Calendar className="w-12 h-12 mx-auto mb-3 opacity-70" />
                        <p className="text-lg font-semibold mb-1">Scheduled Stream</p>
                        <p className="text-sm opacity-70">Starts {formatTime(stream.scheduledTime)}</p>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{stream.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Users className="w-3 h-3" />
                      <span>{stream.expectedViewers} expected viewers</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant={stream.reminderSet ? "default" : "outline"} className="flex-1">
                        {stream.reminderSet ? (
                          <>
                            <BellOff className="w-3 h-3 mr-1" />
                            Reminder Set
                          </>
                        ) : (
                          <>
                            <Bell className="w-3 h-3 mr-1" />
                            Set Reminder
                          </>
                        )}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Popular Streams */}
          <TabsContent value="popular" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Most Popular Live Streams</CardTitle>
                <CardDescription>Streams with the highest viewer engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Video className="w-12 h-12 mx-auto mb-4" />
                  <p>Popular streams ranking coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}