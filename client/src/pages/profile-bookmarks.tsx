import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Bookmark, 
  Heart,
  Search,
  Calendar,
  MapPin,
  Music,
  Shirt,
  Video,
  Camera,
  Share,
  Trash2,
  ExternalLink
} from "lucide-react";

export default function ProfileBookmarksPage() {
  const savedFestivals = [
    {
      id: 1,
      name: "Ultra Miami 2025",
      location: "Miami, FL",
      date: "March 28-30, 2025",
      genre: "Electronic",
      image: "/api/placeholder/festival",
      price: "$299+"
    },
    {
      id: 2,
      name: "Burning Man 2025",
      location: "Black Rock City, NV",
      date: "Aug 25 - Sep 2, 2025",
      genre: "Art & Culture",
      image: "/api/placeholder/festival",
      price: "$575"
    },
    {
      id: 3,
      name: "Tomorrowland 2025",
      location: "Boom, Belgium",
      date: "July 18-20, 2025",
      genre: "Electronic",
      image: "/api/placeholder/festival",
      price: "$350+"
    }
  ];

  const savedOutfits = [
    {
      id: 1,
      name: "Neon Rave Outfit",
      festival: "Electric Daisy Carnival",
      style: "Cyberpunk",
      colors: ["Neon Green", "Electric Blue"],
      image: "/api/placeholder/outfit"
    },
    {
      id: 2,
      name: "Bohemian Desert Look",
      festival: "Burning Man",
      style: "Desert Chic",
      colors: ["Earth Tones", "Gold"],
      image: "/api/placeholder/outfit"
    },
    {
      id: 3,
      name: "Tropical House Vibes",
      festival: "Tomorrowland",
      style: "Tropical",
      colors: ["Coral", "Turquoise"],
      image: "/api/placeholder/outfit"
    }
  ];

  const savedContent = [
    {
      id: 1,
      type: "video",
      title: "Ultra Miami 2024 Highlights",
      source: "YouTube",
      duration: "12:45",
      views: "2.3M"
    },
    {
      id: 2,
      type: "article",
      title: "Festival Fashion Trends 2025",
      source: "VIBRA Blog",
      readTime: "5 min",
      category: "Fashion"
    },
    {
      id: 3,
      type: "playlist",
      title: "Electronic Festival Essentials",
      source: "Spotify",
      tracks: "127 songs",
      duration: "8h 32m"
    }
  ];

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
          <h1 className="text-3xl font-bold">Bookmarks & Saved Items</h1>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <Input placeholder="Search your saved items..." className="pl-9" />
            </div>
          </CardContent>
        </Card>

        {/* Bookmarks Tabs */}
        <Tabs defaultValue="festivals" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="festivals">
              <Calendar className="w-4 h-4 mr-2" />
              Festivals
            </TabsTrigger>
            <TabsTrigger value="outfits">
              <Shirt className="w-4 h-4 mr-2" />
              Outfits
            </TabsTrigger>
            <TabsTrigger value="content">
              <Video className="w-4 h-4 mr-2" />
              Content
            </TabsTrigger>
            <TabsTrigger value="all">
              <Bookmark className="w-4 h-4 mr-2" />
              All
            </TabsTrigger>
          </TabsList>

          {/* Saved Festivals */}
          <TabsContent value="festivals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Saved Festivals</CardTitle>
                <CardDescription>Festivals you want to attend</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedFestivals.map((festival) => (
                    <Card key={festival.id} className="overflow-hidden">
                      <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 relative">
                        <div className="absolute top-2 right-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-black/20 hover:bg-black/40">
                            <Heart className="w-4 h-4 text-white fill-current" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{festival.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                          <MapPin className="w-3 h-3" />
                          {festival.location}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                          <Calendar className="w-3 h-3" />
                          {festival.date}
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{festival.genre}</Badge>
                          <span className="font-semibold text-primary">{festival.price}</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" className="flex-1">
                            <ExternalLink className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Saved Outfits */}
          <TabsContent value="outfits" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Saved Outfits</CardTitle>
                <CardDescription>Your festival style inspiration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedOutfits.map((outfit) => (
                    <Card key={outfit.id} className="overflow-hidden">
                      <div className="aspect-square bg-gradient-to-br from-indigo-500 to-purple-500 relative">
                        <div className="absolute top-2 right-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-black/20 hover:bg-black/40">
                            <Bookmark className="w-4 h-4 text-white fill-current" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{outfit.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">For {outfit.festival}</p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {outfit.colors.map((color) => (
                            <Badge key={color} variant="outline" className="text-xs">
                              {color}
                            </Badge>
                          ))}
                        </div>
                        <Badge variant="secondary" className="mb-3">{outfit.style}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">
                            <Camera className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Saved Content */}
          <TabsContent value="content" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Saved Content</CardTitle>
                <CardDescription>Videos, articles, and playlists you've saved</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savedContent.map((content) => (
                    <div key={content.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="flex-shrink-0 w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                        {content.type === 'video' && <Video className="w-6 h-6" />}
                        {content.type === 'article' && <Camera className="w-6 h-6" />}
                        {content.type === 'playlist' && <Music className="w-6 h-6" />}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{content.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {content.source} • {content.duration || content.readTime || content.tracks}
                          {content.views && ` • ${content.views} views`}
                        </p>
                        {content.category && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            {content.category}
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Open
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Bookmarks */}
          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Saved Items</CardTitle>
                <CardDescription>Everything you've bookmarked in one place</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Bookmark className="w-12 h-12 mx-auto mb-4" />
                  <p>Combined view of all your saved festivals, outfits, and content</p>
                  <Button variant="outline" className="mt-4">
                    Load All Items
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}