import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Award, 
  Star,
  Gift,
  Users,
  Calendar,
  Trophy,
  Crown,
  Zap,
  Music,
  Camera,
  Share,
  Download,
  ExternalLink,
  Target,
  TrendingUp
} from "lucide-react";

export default function SocialRewardsPage() {
  const userStats = {
    jetPoints: 2540,
    level: 7,
    levelName: "Festival Pro",
    nextLevel: "Festival Legend",
    progressToNext: 75,
    totalEarned: 8920,
    badgesUnlocked: 12
  };

  const recentActivities = [
    {
      id: 1,
      action: "Attended Tomorrowland 2024",
      points: 500,
      date: "2024-07-20",
      icon: Calendar,
      color: "text-blue-500"
    },
    {
      id: 2,
      action: "Shared festival photo",
      points: 50,
      date: "2024-07-18",
      icon: Camera,
      color: "text-green-500"
    },
    {
      id: 3,
      action: "Reviewed festival experience",
      points: 100,
      date: "2024-07-15",
      icon: Star,
      color: "text-yellow-500"
    },
    {
      id: 4,
      action: "Invited 3 friends",
      points: 300,
      date: "2024-07-10",
      icon: Users,
      color: "text-purple-500"
    }
  ];

  const availableRewards = [
    {
      id: 1,
      name: "Festival VIP Upgrade",
      cost: 2000,
      category: "Experience",
      description: "Upgrade any festival ticket to VIP access",
      image: "/api/placeholder/vip-pass",
      limited: true,
      available: 25
    },
    {
      id: 2,
      name: "Premium Festival Gear Box",
      cost: 1500,
      category: "Merchandise",
      description: "Exclusive festival merchandise package",
      image: "/api/placeholder/gear-box",
      limited: false
    },
    {
      id: 3,
      name: "Private Artist Meet & Greet",
      cost: 5000,
      category: "Experience",
      description: "Exclusive meet and greet with featured artists",
      image: "/api/placeholder/meet-greet",
      limited: true,
      available: 5
    },
    {
      id: 4,
      name: "$100 Festival Credit",
      cost: 800,
      category: "Credit",
      description: "Store credit for any festival purchase",
      image: "/api/placeholder/credit",
      limited: false
    }
  ];

  const badges = [
    { id: 1, name: "First Festival", description: "Attended your first festival", icon: "🎪", unlocked: true },
    { id: 2, name: "Social Butterfly", description: "Connected with 10 festival-goers", icon: "🦋", unlocked: true },
    { id: 3, name: "Photo Pro", description: "Shared 25 festival photos", icon: "📸", unlocked: true },
    { id: 4, name: "Globe Trotter", description: "Attended festivals in 5+ countries", icon: "🌍", unlocked: true },
    { id: 5, name: "Music Guru", description: "Discovered 100+ new artists", icon: "🎵", unlocked: false },
    { id: 6, name: "Festival King", description: "Attended 20+ festivals", icon: "👑", unlocked: false }
  ];

  const leaderboard = [
    { rank: 1, name: "Sarah M.", points: 15420, avatar: "/api/placeholder/user1" },
    { rank: 2, name: "Mike R.", points: 12890, avatar: "/api/placeholder/user2" },
    { rank: 3, name: "Emma L.", points: 11650, avatar: "/api/placeholder/user3" },
    { rank: 4, name: "You", points: userStats.totalEarned, avatar: "/api/placeholder/you", isUser: true },
    { rank: 5, name: "David K.", points: 8120, avatar: "/api/placeholder/user4" }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">JetPoints & Rewards</h1>
          <p className="text-lg text-muted-foreground">Earn points for festival activities and unlock amazing rewards</p>
        </div>

        {/* User Stats Overview */}
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold">{userStats.jetPoints.toLocaleString()}</div>
                <div className="text-purple-200">Current JetPoints</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">Level {userStats.level}</div>
                <div className="text-purple-200">{userStats.levelName}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{userStats.totalEarned.toLocaleString()}</div>
                <div className="text-purple-200">Total Earned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{userStats.badgesUnlocked}</div>
                <div className="text-purple-200">Badges Unlocked</div>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Progress to {userStats.nextLevel}</span>
                <span className="text-sm">{userStats.progressToNext}%</span>
              </div>
              <Progress value={userStats.progressToNext} className="bg-purple-400" />
            </div>
          </div>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="rewards" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="rewards">
              <Gift className="w-4 h-4 mr-2" />
              Rewards
            </TabsTrigger>
            <TabsTrigger value="badges">
              <Award className="w-4 h-4 mr-2" />
              Badges
            </TabsTrigger>
            <TabsTrigger value="leaderboard">
              <Trophy className="w-4 h-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="activity">
              <TrendingUp className="w-4 h-4 mr-2" />
              Activity
            </TabsTrigger>
          </TabsList>

          {/* Rewards Store */}
          <TabsContent value="rewards" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Rewards Store</CardTitle>
                <CardDescription>Redeem your JetPoints for exclusive festival rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {availableRewards.map((reward) => (
                    <Card key={reward.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video bg-gradient-to-br from-indigo-500 to-purple-500 relative">
                        {reward.limited && (
                          <Badge className="absolute top-2 left-2" variant="secondary">
                            Limited: {reward.available} left
                          </Badge>
                        )}
                        <Badge className="absolute top-2 right-2" variant="outline">
                          {reward.category}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{reward.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{reward.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Zap className="w-4 h-4 text-yellow-500" />
                            <span className="font-bold text-lg">{reward.cost.toLocaleString()}</span>
                          </div>
                          <Button 
                            size="sm" 
                            disabled={userStats.jetPoints < reward.cost}
                            className="ml-2"
                          >
                            {userStats.jetPoints >= reward.cost ? 'Redeem' : 'Need More Points'}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Badges */}
          <TabsContent value="badges" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Achievement Badges</CardTitle>
                <CardDescription>Unlock badges by completing festival activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {badges.map((badge) => (
                    <Card key={badge.id} className={`text-center p-4 ${badge.unlocked ? 'bg-muted/50' : 'opacity-50'}`}>
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <h4 className="font-medium mb-1">{badge.name}</h4>
                      <p className="text-xs text-muted-foreground">{badge.description}</p>
                      <div className="mt-3">
                        {badge.unlocked ? (
                          <Badge variant="default" className="bg-green-500">
                            <Award className="w-3 h-3 mr-1" />
                            Unlocked
                          </Badge>
                        ) : (
                          <Badge variant="outline">
                            <Target className="w-3 h-3 mr-1" />
                            Locked
                          </Badge>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard */}
          <TabsContent value="leaderboard" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Global Leaderboard</CardTitle>
                <CardDescription>See how you rank against other festival enthusiasts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((user) => (
                    <div 
                      key={user.rank} 
                      className={`flex items-center gap-4 p-4 border rounded-lg ${
                        user.isUser ? 'bg-primary/10 border-primary' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          user.rank === 1 ? 'bg-yellow-500 text-white' :
                          user.rank === 2 ? 'bg-gray-400 text-white' :
                          user.rank === 3 ? 'bg-amber-600 text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {user.rank <= 3 ? <Crown className="w-4 h-4" /> : user.rank}
                        </div>
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {user.points.toLocaleString()} JetPoints
                        </div>
                      </div>
                      {user.isUser && (
                        <Badge variant="secondary">You</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Activity */}
          <TabsContent value="activity" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Your point-earning activities and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const IconComponent = activity.icon;
                    return (
                      <div key={activity.id} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${activity.color}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{activity.action}</h4>
                          <p className="text-sm text-muted-foreground">{activity.date}</p>
                        </div>
                        <div className="flex items-center gap-1 font-bold text-lg">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          <span className="text-green-600">+{activity.points}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="text-center mt-6">
                  <Button variant="outline">View Full History</Button>
                </div>
              </CardContent>
            </Card>

            {/* Earning Tips */}
            <Card>
              <CardHeader>
                <CardTitle>How to Earn More Points</CardTitle>
                <CardDescription>Maximize your JetPoints with these activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-500 mt-1" />
                    <div>
                      <h4 className="font-medium">Attend Festivals</h4>
                      <p className="text-sm text-muted-foreground">Earn 500+ points per festival</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Users className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-medium">Invite Friends</h4>
                      <p className="text-sm text-muted-foreground">100 points per successful invite</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Camera className="w-5 h-5 text-purple-500 mt-1" />
                    <div>
                      <h4 className="font-medium">Share Content</h4>
                      <p className="text-sm text-muted-foreground">25-50 points per share</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Star className="w-5 h-5 text-yellow-500 mt-1" />
                    <div>
                      <h4 className="font-medium">Write Reviews</h4>
                      <p className="text-sm text-muted-foreground">100 points per detailed review</p>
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