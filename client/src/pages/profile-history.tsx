import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Music, 
  Heart,
  Share,
  Download,
  Search,
  Filter,
  Clock,
  User,
  Ticket,
  Camera,
  Star
} from "lucide-react";

export default function ProfileHistoryPage() {
  const activities = [
    {
      id: 1,
      type: "festival_attended",
      title: "Attended Tomorrowland 2024",
      description: "Electronic Music Festival • Belgium",
      date: "July 20, 2024",
      icon: Calendar,
      color: "text-green-500"
    },
    {
      id: 2,
      type: "outfit_generated",
      title: "Created festival outfit",
      description: "EDM Style • Neon & Glow theme",
      date: "July 15, 2024",
      icon: User,
      color: "text-purple-500"
    },
    {
      id: 3,
      type: "festival_saved",
      title: "Saved Ultra Miami 2025",
      description: "Added to wishlist",
      date: "July 10, 2024",
      icon: Heart,
      color: "text-red-500"
    },
    {
      id: 4,
      type: "ticket_purchased",
      title: "Purchased VIP Pass",
      description: "Coachella 2024 • Weekend 1",
      date: "June 30, 2024",
      icon: Ticket,
      color: "text-blue-500"
    },
    {
      id: 5,
      type: "review_posted",
      title: "Reviewed Electric Forest",
      description: "5 stars • Amazing experience!",
      date: "June 25, 2024",
      icon: Star,
      color: "text-yellow-500"
    },
    {
      id: 6,
      type: "photo_uploaded",
      title: "Uploaded festival photos",
      description: "15 photos from Burning Man",
      date: "June 20, 2024",
      icon: Camera,
      color: "text-indigo-500"
    },
    {
      id: 7,
      type: "playlist_created",
      title: "Created festival playlist",
      description: "Summer Festival Vibes • 45 tracks",
      date: "June 15, 2024",
      icon: Music,
      color: "text-pink-500"
    },
    {
      id: 8,
      type: "friend_added",
      title: "Connected with festival buddy",
      description: "Met at Electric Daisy Carnival",
      date: "June 10, 2024",
      icon: User,
      color: "text-green-500"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link to="/profile">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Profile
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Activity History</h1>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filter Activities</CardTitle>
            <CardDescription>Search and filter your festival journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input placeholder="Search activities..." className="pl-9" />
                </div>
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Activity Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Activities</SelectItem>
                  <SelectItem value="festivals">Festivals</SelectItem>
                  <SelectItem value="purchases">Purchases</SelectItem>
                  <SelectItem value="social">Social</SelectItem>
                  <SelectItem value="media">Media</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Time Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="week">Last Week</SelectItem>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Your Festival Journey</CardTitle>
              <CardDescription>Complete timeline of your activities and interactions</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity) => {
                const IconComponent = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-background border-2 flex items-center justify-center ${activity.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{activity.title}</h3>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{activity.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Statistics Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Activity Summary</CardTitle>
            <CardDescription>Your festival journey by the numbers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">15</div>
                <div className="text-sm text-muted-foreground">Festivals Attended</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">32</div>
                <div className="text-sm text-muted-foreground">Photos Shared</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">8</div>
                <div className="text-sm text-muted-foreground">Reviews Written</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">124</div>
                <div className="text-sm text-muted-foreground">Total Activities</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}