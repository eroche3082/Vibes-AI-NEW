import Header from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ExperiencePage = () => {
  return (
    <div>
      <Header title="Your Experience" />
      
      <div className="px-4 md:px-6 py-6">
        <div className="mb-6">
          <h2 className="font-space font-bold text-2xl text-white mb-4">Your Festival Journey</h2>
          <p className="text-gray-300">Track your tickets, create memories, and connect with others with similar vibes.</p>
        </div>
        
        <Tabs defaultValue="tickets" className="mb-8">
          <TabsList className="bg-app-dark-light border border-gray-800 p-1">
            <TabsTrigger value="tickets" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-ticket-line mr-2"></i>
              My Tickets
            </TabsTrigger>
            <TabsTrigger value="agenda" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-calendar-todo-line mr-2"></i>
              Agenda
            </TabsTrigger>
            <TabsTrigger value="vibes" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-emotion-happy-line mr-2"></i>
              My Vibes
            </TabsTrigger>
            <TabsTrigger value="connections" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-group-line mr-2"></i>
              Connections
            </TabsTrigger>
            <TabsTrigger value="memories" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-camera-line mr-2"></i>
              Memories
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="tickets" className="mt-6">
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-app-dark-light/50 flex items-center justify-center">
                <i className="ri-ticket-2-line text-4xl text-magenta/70"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Tickets Yet</h3>
              <p className="text-gray-300 mb-6">You haven't purchased any festival tickets yet.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Browse Festivals
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="agenda" className="mt-6">
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-app-dark-light/50 flex items-center justify-center">
                <i className="ri-calendar-todo-line text-4xl text-magenta/70"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Events Scheduled</h3>
              <p className="text-gray-300 mb-6">You don't have any events in your personal agenda yet.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Plan Your Schedule
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="vibes" className="mt-6">
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-app-dark-light/50 flex items-center justify-center">
                <i className="ri-emotion-happy-line text-4xl text-magenta/70"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Vibes Yet</h3>
              <p className="text-gray-300 mb-6">You haven't rated or shared your mood for any events yet.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Set Your Vibe
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="connections" className="mt-6">
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-app-dark-light/50 flex items-center justify-center">
                <i className="ri-group-line text-4xl text-magenta/70"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Connections Yet</h3>
              <p className="text-gray-300 mb-6">Connect with other festival-goers who share your music taste.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Find Connections
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="memories" className="mt-6">
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-app-dark-light/50 flex items-center justify-center">
                <i className="ri-camera-line text-4xl text-magenta/70"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Memories Yet</h3>
              <p className="text-gray-300 mb-6">You haven't uploaded any festival photos or videos yet.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Upload Memories
              </Button>
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="mb-8">
          <h3 className="font-space font-bold text-xl text-white mb-4">Festival Tips & Recommendations</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-white">Festival Packing Guide</CardTitle>
                <CardDescription className="text-gray-300">Essential items to bring</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Comfortable shoes & weather-appropriate clothing
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Portable charger & water bottle
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Earplugs, sunscreen & cash/cards
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-4 border-gray-700 text-white">
                  View Full Checklist
                </Button>
              </CardContent>
            </Card>
            
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-white">Festival Safety Tips</CardTitle>
                <CardDescription className="text-gray-300">Stay safe while having fun</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Stay hydrated & know emergency exits
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Keep valuables secure & stick with friends
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Be aware of your surroundings
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-4 border-gray-700 text-white">
                  View Safety Guide
                </Button>
              </CardContent>
            </Card>
            
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-white">Maximize Your Experience</CardTitle>
                <CardDescription className="text-gray-300">Make the most of festivals</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Research artists & create a schedule
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Arrive early & explore different stages
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-neon-green mr-2"></i>
                    Try new foods & meet new people
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-4 border-gray-700 text-white">
                  View Full Guide
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;
