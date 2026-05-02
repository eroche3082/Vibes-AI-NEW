import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const RewardsSettings = () => {
  const toast = useToast();
  const [rewardsPoints, setRewardsPoints] = useState(350);
  const [vibesLevel, setVibesLevel] = useState(2);
  const [pointsToNextLevel, setPointsToNextLevel] = useState(150);
  
  const rewardsHistory = [
    { date: '2023-12-15', action: 'Festival Attendance', points: 100 },
    { date: '2023-12-10', action: 'Created Design', points: 50 },
    { date: '2023-12-05', action: 'Shared Experience', points: 25 },
    { date: '2023-11-30', action: 'Invited Friend', points: 75 },
    { date: '2023-11-25', action: 'Completed Profile', points: 100 }
  ];
  
  return (
    <div className="space-y-6">
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">VIBES Rewards Program</CardTitle>
          <CardDescription className="text-gray-300">
            Earn points for festival activities and unlock exclusive benefits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="p-4 rounded-lg bg-app-dark-light/50 text-center">
                <p className="text-gray-400 text-sm mb-1">Current Points</p>
                <p className="text-3xl font-bold text-magenta">{rewardsPoints}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-app-dark-light/50 text-center">
                <p className="text-gray-400 text-sm mb-1">VIBES Level</p>
                <p className="text-3xl font-bold text-violet-light">{vibesLevel}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-app-dark-light/50 text-center">
                <p className="text-gray-400 text-sm mb-1">Next Level In</p>
                <p className="text-3xl font-bold text-neon-green">{pointsToNextLevel}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Level {vibesLevel}</span>
                <span className="text-gray-400">Level {vibesLevel + 1}</span>
              </div>
              <Progress value={(rewardsPoints % 500) / 500 * 100} className="h-2 bg-app-dark-light" />
              <p className="text-xs text-gray-400 text-center">
                {pointsToNextLevel} points until Level {vibesLevel + 1}
              </p>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-white mb-3">Available Benefits</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 rounded-lg border border-magenta/30 bg-app-dark-light/30">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-magenta/20 flex items-center justify-center mr-3">
                    <i className="ri-ticket-2-line text-magenta"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Early Access Tickets</h4>
                    <p className="text-xs text-gray-400">Get early access to festival tickets</p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 rounded-lg border border-magenta/30 bg-app-dark-light/30">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-violet-deep/20 flex items-center justify-center mr-3">
                    <i className="ri-vip-crown-line text-violet-light"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">VIP Upgrades</h4>
                    <p className="text-xs text-gray-400">Discounted VIP experience upgrades</p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 rounded-lg border border-magenta/30 bg-app-dark-light/30">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neon-green/20 flex items-center justify-center mr-3">
                    <i className="ri-t-shirt-2-line text-neon-green"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Free Merch Design</h4>
                    <p className="text-xs text-gray-400">Free custom festival outfit design</p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 rounded-lg border border-magenta/30 bg-app-dark-light/30">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neon-green/20 flex items-center justify-center mr-3">
                    <i className="ri-coupon-line text-neon-green"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Festival Discounts</h4>
                    <p className="text-xs text-gray-400">Exclusive discounts on tickets</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Button 
            className="w-full bg-violet-deep hover:bg-violet-light text-white"
            onClick={() => {
              toast("Opens rewards marketplace", {
                variant: "default",
              });
            }}
          >
            <i className="ri-shopping-bag-line mr-2"></i>
            Visit Rewards Marketplace
          </Button>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Points History</CardTitle>
          <CardDescription className="text-gray-300">
            Recent activity and points earned
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {rewardsHistory.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-app-dark-light/50">
                <div>
                  <h4 className="text-white font-medium">{item.action}</h4>
                  <p className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</p>
                </div>
                <div className="text-neon-green font-medium">+{item.points}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Earn More Points</CardTitle>
          <CardDescription className="text-gray-300">
            Ways to increase your VIBES level and earn rewards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="p-3 rounded-lg bg-app-dark-light/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-app-dark flex items-center justify-center mr-3">
                    <i className="ri-ticket-line text-magenta"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Attend Festivals</h4>
                    <p className="text-xs text-gray-400">Earn points for every festival you attend</p>
                  </div>
                </div>
                <div className="text-neon-green">+100 pts</div>
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-app-dark-light/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-app-dark flex items-center justify-center mr-3">
                    <i className="ri-t-shirt-line text-magenta"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Create & Order Designs</h4>
                    <p className="text-xs text-gray-400">Design and purchase festival outfits</p>
                  </div>
                </div>
                <div className="text-neon-green">+50 pts</div>
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-app-dark-light/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-app-dark flex items-center justify-center mr-3">
                    <i className="ri-share-line text-magenta"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Share Experiences</h4>
                    <p className="text-xs text-gray-400">Share your festival experiences and photos</p>
                  </div>
                </div>
                <div className="text-neon-green">+25 pts</div>
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-app-dark-light/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-app-dark flex items-center justify-center mr-3">
                    <i className="ri-user-add-line text-magenta"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Invite Friends</h4>
                    <p className="text-xs text-gray-400">Invite friends to join VIBES AI</p>
                  </div>
                </div>
                <div className="text-neon-green">+75 pts</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RewardsSettings;
