import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, 
  MessageCircle,
  Share,
  Play,
  Music,
  Calendar,
  MapPin,
  Users,
  TrendingUp,
  Clock,
  Flame,
  Star,
  Volume2
} from "lucide-react";

export default function FestivalsFeedPage() {
  const feedItems = [
    {
      id: 1,
      type: "live_stream",
      user: {
        name: "Ultra Miami",
        avatar: "/api/placeholder/ultra-avatar",
        verified: true
      },
      content: {
        title: "Live from Main Stage",
        description: "Calvin Harris dropping beats at Ultra Miami 2024!",
        thumbnail: "/api/placeholder/livestream",
        duration: "Live",
        viewers: "125K"
      },
      timestamp: "Live now",
      engagement: { likes: 15420, comments: 892, shares: 234 },
      isLive: true
    },
    {
      id: 2,
      type: "announcement",
      user: {
        name: "Tomorrowland",
        avatar: "/api/placeholder/tomorrow-avatar",
        verified: true
      },
      content: {
        title: "Lineup Announcement",
        description: "The most magical lineup is here! 🎪✨ Featuring Armin van Buuren, Tiësto, David Guetta and many more legends!",
        image: "/api/placeholder/lineup"
      },
      timestamp: "2 hours ago",
      engagement: { likes: 28950, comments: 1456, shares: 892 },
      tags: ["#Tomorrowland2025", "#Lineup", "#EDM"]
    },
    {
      id: 3,
      type: "user_post",
      user: {
        name: "Sarah Miller",
        avatar: "/api/placeholder/user-avatar",
        verified: false
      },
      content: {
        title: "Electric Forest Memories",
        description: "Still can't believe this magical weekend happened! The forest was absolutely incredible 🌲⚡",
        images: ["/api/placeholder/forest1", "/api/placeholder/forest2", "/api/placeholder/forest3"]
      },
      timestamp: "4 hours ago",
      engagement: { likes: 324, comments: 45, shares: 12 },
      location: "Electric Forest, Michigan"
    },
    {
      id: 4,
      type: "artist_update",
      user: {
        name: "Martin Garrix",
        avatar: "/api/placeholder/garrix-avatar",
        verified: true
      },
      content: {
        title: "New Track Preview",
        description: "Excited to share a snippet of my new track debuting at Ultra next month! 🔥",
        audio: "/api/placeholder/audio-preview",
        waveform: "/api/placeholder/waveform"
      },
      timestamp: "6 hours ago",
      engagement: { likes: 42180, comments: 2341, shares: 987 }
    },
    {
      id: 5,
      type: "festival_highlight",
      user: {
        name: "Coachella",
        avatar: "/api/placeholder/coachella-avatar", 
        verified: true
      },
      content: {
        title: "Best Moments 2024",
        description: "Relive the magic of Coachella 2024 with our highlight reel featuring unforgettable performances!",
        video: "/api/placeholder/highlights",
        thumbnail: "/api/placeholder/coachella-thumb",
        duration: "3:45"
      },
      timestamp: "1 day ago",
      engagement: { likes: 67230, comments: 3456, shares: 1892 }
    }
  ];

  const trendingTopics = [
    { name: "#UltraMiami2025", posts: "45.2K" },
    { name: "#TomorrowlandLineup", posts: "28.9K" },
    { name: "#BurningMan2024", posts: "19.3K" },
    { name: "#EDCVegas", posts: "15.7K" },
    { name: "#CoachellaMoments", posts: "12.4K" }
  ];

  const liveEvents = [
    {
      name: "Ultra Miami - Main Stage",
      viewers: "125K",
      status: "live"
    },
    {
      name: "Tomorrowland Radio",
      viewers: "89K",
      status: "live"
    },
    {
      name: "EDC Virtual Rave-A-Thon",
      viewers: "45K",
      status: "live"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Music & Events Feed</h1>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Flame className="w-4 h-4 mr-2" />
                Trending
              </Button>
              <Button variant="outline" size="sm">
                <Users className="w-4 h-4 mr-2" />
                Following
              </Button>
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="live">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
                Live
              </TabsTrigger>
              <TabsTrigger value="announcements">Announcements</TabsTrigger>
              <TabsTrigger value="artists">Artists</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {feedItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={item.user.avatar} />
                        <AvatarFallback>{item.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{item.user.name}</h3>
                          {item.user.verified && (
                            <Badge variant="secondary" className="h-5 px-1.5">
                              ✓
                            </Badge>
                          )}
                          {item.isLive && (
                            <Badge variant="destructive" className="h-5 px-2 animate-pulse">
                              LIVE
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{item.timestamp}</span>
                          {item.location && (
                            <>
                              <span>•</span>
                              <MapPin className="w-3 h-3" />
                              <span>{item.location}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium mb-1">{item.content.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.content.description}</p>
                      </div>

                      {/* Content Media */}
                      {item.type === "live_stream" && (
                        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
                          <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium">{item.content.viewers} watching</span>
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button size="lg" className="rounded-full w-16 h-16">
                              <Play className="w-6 h-6 ml-1" />
                            </Button>
                          </div>
                        </div>
                      )}

                      {item.type === "announcement" && item.content.image && (
                        <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg" />
                      )}

                      {item.type === "user_post" && item.content.images && (
                        <div className="grid grid-cols-3 gap-2">
                          {item.content.images.map((img, idx) => (
                            <div key={idx} className="aspect-square bg-gradient-to-br from-green-500 to-teal-500 rounded-lg" />
                          ))}
                        </div>
                      )}

                      {item.type === "artist_update" && item.content.audio && (
                        <div className="p-4 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <Button size="sm" className="rounded-full w-10 h-10">
                              <Play className="w-4 h-4" />
                            </Button>
                            <div className="flex-1">
                              <div className="h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-1" />
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>0:00</span>
                                <span>1:32</span>
                              </div>
                            </div>
                            <Volume2 className="w-4 h-4 text-muted-foreground" />
                          </div>
                        </div>
                      )}

                      {item.type === "festival_highlight" && item.content.video && (
                        <div className="relative aspect-video bg-gradient-to-br from-orange-500 to-red-500 rounded-lg overflow-hidden">
                          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                            {item.content.duration}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button size="lg" className="rounded-full w-16 h-16">
                              <Play className="w-6 h-6 ml-1" />
                            </Button>
                          </div>
                        </div>
                      )}

                      {/* Tags */}
                      {item.tags && (
                        <div className="flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Engagement */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm" className="p-0 h-auto">
                            <Heart className="w-4 h-4 mr-1" />
                            {item.engagement.likes.toLocaleString()}
                          </Button>
                          <Button variant="ghost" size="sm" className="p-0 h-auto">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {item.engagement.comments.toLocaleString()}
                          </Button>
                          <Button variant="ghost" size="sm" className="p-0 h-auto">
                            <Share className="w-4 h-4 mr-1" />
                            {item.engagement.shares.toLocaleString()}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Live Events */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                Live Now
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {liveEvents.map((event, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 hover:bg-muted rounded-lg cursor-pointer">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <Play className="w-3 h-3 text-white ml-0.5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{event.name}</p>
                    <p className="text-xs text-muted-foreground">{event.viewers} viewers</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Trending
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {trendingTopics.map((topic, idx) => (
                <div key={idx} className="flex items-center justify-between hover:bg-muted p-2 rounded-lg cursor-pointer">
                  <span className="text-sm font-medium text-blue-600">{topic.name}</span>
                  <span className="text-xs text-muted-foreground">{topic.posts}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Suggested Events */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Star className="w-5 h-5" />
                Suggested
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <h4 className="font-medium text-sm mb-1">Ultra Miami 2025</h4>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                    <Calendar className="w-3 h-3" />
                    <span>Mar 28-30</span>
                  </div>
                  <Button size="sm" className="w-full">Follow</Button>
                </div>
                <div className="p-3 border rounded-lg">
                  <h4 className="font-medium text-sm mb-1">EDC Las Vegas</h4>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                    <Calendar className="w-3 h-3" />
                    <span>May 17-19</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">Follow</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}