import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Heart,
  Share,
  Download,
  Search,
  Filter,
  Clock,
  Eye,
  Calendar,
  Music,
  Star,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  TrendingUp,
  Video
} from "lucide-react";

export default function VideosHighlightsPage() {
  const featuredHighlights = [
    {
      id: 1,
      title: "Tomorrowland 2024: The Ultimate Recap",
      festival: "Tomorrowland",
      duration: "15:32",
      views: "2.3M",
      likes: "125K",
      uploadDate: "2024-07-25",
      thumbnail: "/api/placeholder/tomorrowland-recap",
      description: "Experience the magic of Tomorrowland 2024 with this epic highlight reel featuring the best moments from all stages.",
      tags: ["Tomorrowland", "EDM", "Highlights", "2024"],
      trending: true
    },
    {
      id: 2,
      title: "Ultra Miami 2024: Mainstage Madness",
      festival: "Ultra Music Festival",
      duration: "12:45",
      views: "1.8M", 
      likes: "98K",
      uploadDate: "2024-03-31",
      thumbnail: "/api/placeholder/ultra-mainstage",
      description: "The most insane drops and crowd reactions from Ultra Miami's legendary Mainstage.",
      tags: ["Ultra", "Miami", "Mainstage", "EDM"],
      featured: true
    },
    {
      id: 3,
      title: "Burning Man 2024: Desert Dreams",
      festival: "Burning Man",
      duration: "18:20",
      views: "892K",
      likes: "67K",
      uploadDate: "2024-09-05",
      thumbnail: "/api/placeholder/burning-man",
      description: "A cinematic journey through the art, music, and culture of Burning Man 2024.",
      tags: ["Burning Man", "Art", "Desert", "Culture"],
      premium: true
    },
    {
      id: 4,
      title: "Coachella 2024: Weekend One Best Moments",
      festival: "Coachella",
      duration: "14:15",
      views: "1.2M",
      likes: "89K",
      uploadDate: "2024-04-18",
      thumbnail: "/api/placeholder/coachella-w1",
      description: "The most memorable performances and surprise guests from Coachella Weekend One.",
      tags: ["Coachella", "Weekend1", "Surprise", "Performances"]
    },
    {
      id: 5,
      title: "Electric Forest 2024: Forest Family Vibes",
      festival: "Electric Forest",
      duration: "11:28",
      views: "654K",
      likes: "45K",
      uploadDate: "2024-06-28",
      thumbnail: "/api/placeholder/electric-forest",
      description: "Capturing the unique community spirit and magical atmosphere of Electric Forest.",
      tags: ["Electric Forest", "Community", "Magic", "Vibes"]
    },
    {
      id: 6,
      title: "EDC Vegas 2024: Under the Electric Sky",
      festival: "EDC Las Vegas",
      duration: "16:42",
      views: "1.5M",
      likes: "112K",
      uploadDate: "2024-05-20",
      thumbnail: "/api/placeholder/edc-vegas",
      description: "Experience the neon wonderland and massive production of EDC Las Vegas 2024.",
      tags: ["EDC", "Vegas", "Electric Sky", "Production"]
    }
  ];

  const categories = [
    { name: "All Highlights", count: 156 },
    { name: "Trending", count: 24 },
    { name: "EDM", count: 89 },
    { name: "Rock", count: 23 },
    { name: "Hip-Hop", count: 18 },
    { name: "Art & Culture", count: 15 }
  ];

  const topFestivals = [
    { name: "Tomorrowland", videos: 45, views: "12.3M" },
    { name: "Ultra Music Festival", videos: 38, views: "9.8M" },
    { name: "Coachella", videos: 34, views: "8.7M" },
    { name: "EDC Las Vegas", videos: 29, views: "7.2M" },
    { name: "Burning Man", videos: 22, views: "4.5M" }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Festival Video Highlights</h1>
            <p className="text-lg text-muted-foreground">Relive the best moments from festivals around the world</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              Trending
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <Input placeholder="Search festival highlights..." className="pl-9" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <div key={category.name} className="flex items-center justify-between p-2 hover:bg-muted rounded cursor-pointer">
                    <span className="text-sm">{category.name}</span>
                    <Badge variant="secondary">{category.count}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Top Festivals */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Festivals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topFestivals.map((festival, index) => (
                  <div key={festival.name} className="flex items-center gap-3 p-2 hover:bg-muted rounded cursor-pointer">
                    <div className="w-8 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded flex items-center justify-center text-white text-xs font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{festival.name}</div>
                      <div className="text-xs text-muted-foreground">{festival.videos} videos • {festival.views} views</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Tabs defaultValue="featured" className="w-full">
              <TabsList>
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="trending">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="popular">Most Popular</TabsTrigger>
              </TabsList>

              <TabsContent value="featured" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {featuredHighlights.map((video) => (
                    <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative aspect-video bg-black">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
                        
                        {/* Thumbnail Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Button size="lg" className="rounded-full w-16 h-16 bg-white/20 hover:bg-white/30 backdrop-blur-sm">
                            <Play className="w-6 h-6 ml-1 text-white" />
                          </Button>
                        </div>

                        {/* Duration */}
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                          {video.duration}
                        </div>

                        {/* Special Badges */}
                        <div className="absolute top-2 left-2 flex gap-2">
                          {video.trending && (
                            <Badge className="bg-red-500">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                          {video.featured && (
                            <Badge className="bg-yellow-500">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {video.premium && (
                            <Badge className="bg-purple-500">
                              Premium
                            </Badge>
                          )}
                        </div>
                      </div>

                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2 line-clamp-2">{video.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{video.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {video.views}
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-3 h-3" />
                            {video.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {video.uploadDate}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {video.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <Button size="sm" className="flex-1 mr-2">
                            <Play className="w-3 h-3 mr-1" />
                            Watch Now
                          </Button>
                          <div className="flex gap-1">
                            <Button variant="outline" size="sm">
                              <Heart className="w-3 h-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Bookmark className="w-3 h-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="text-center">
                  <Button variant="outline">Load More Videos</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}