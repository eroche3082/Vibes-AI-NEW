import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Bell, 
  Mail, 
  Smartphone,
  Calendar,
  Heart,
  CreditCard,
  Users,
  Music,
  MapPin,
  Settings,
  Check,
  X
} from "lucide-react";

export default function ProfileNotificationsPage() {
  const recentNotifications = [
    {
      id: 1,
      type: "festival_reminder",
      title: "Ultra Miami 2025 tickets on sale!",
      message: "Early bird tickets for your saved festival are now available",
      time: "2 hours ago",
      read: false,
      icon: Calendar,
      color: "text-blue-500"
    },
    {
      id: 2,
      type: "social",
      title: "New festival buddy request",
      message: "Sarah wants to connect after meeting at Tomorrowland",
      time: "5 hours ago",
      read: false,
      icon: Users,
      color: "text-green-500"
    },
    {
      id: 3,
      type: "payment",
      title: "Payment successful",
      message: "Your EDC Las Vegas 2025 ticket purchase was completed",
      time: "1 day ago",
      read: true,
      icon: CreditCard,
      color: "text-purple-500"
    },
    {
      id: 4,
      type: "recommendation",
      title: "New festival recommendation",
      message: "Based on your preferences, check out Lightning in a Bottle",
      time: "2 days ago",
      read: true,
      icon: Heart,
      color: "text-red-500"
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
          <h1 className="text-3xl font-bold">Notifications & Alerts</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Notification Settings */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Notification Settings</CardTitle>
                <CardDescription>Control how you receive updates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Email Notifications</Label>
                    <p className="text-xs text-muted-foreground">Receive updates via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Push Notifications</Label>
                    <p className="text-xs text-muted-foreground">Browser and mobile alerts</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">SMS Alerts</Label>
                    <p className="text-xs text-muted-foreground">Text message updates</p>
                  </div>
                  <Switch />
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium text-sm">Notification Types</h4>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <Label className="text-sm">Festival Reminders</Label>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      <Label className="text-sm">New Recommendations</Label>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-purple-500" />
                      <Label className="text-sm">Payment Updates</Label>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-green-500" />
                      <Label className="text-sm">Social Activity</Label>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Music className="w-4 h-4 text-pink-500" />
                      <Label className="text-sm">Artist Updates</Label>
                    </div>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Notifications */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Notifications</CardTitle>
                  <CardDescription>Your latest updates and alerts</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Check className="w-4 h-4 mr-2" />
                    Mark All Read
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentNotifications.map((notification) => {
                    const IconComponent = notification.icon;
                    return (
                      <div 
                        key={notification.id} 
                        className={`flex items-start gap-4 p-4 border rounded-lg ${
                          !notification.read ? 'bg-blue-50 border-blue-200' : 'hover:bg-muted/50'
                        } transition-colors`}
                      >
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-background border flex items-center justify-center ${notification.color}`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className={`font-medium ${!notification.read ? 'text-blue-900' : ''}`}>
                                {notification.title}
                              </h4>
                              <p className="text-sm text-muted-foreground mt-1">
                                {notification.message}
                              </p>
                              <span className="text-xs text-muted-foreground">
                                {notification.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {!notification.read && (
                                <Badge variant="secondary" className="text-xs">New</Badge>
                              )}
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="text-center mt-6">
                  <Button variant="outline">Load More Notifications</Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
                <CardDescription>Manage your notification preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Preferences
                  </Button>
                  <Button variant="outline">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Mobile Settings
                  </Button>
                  <Button variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    Location Alerts
                  </Button>
                  <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Festival Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}