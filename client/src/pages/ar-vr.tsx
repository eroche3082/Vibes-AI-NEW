import { useState } from 'react';
import Header from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ARMap from "@/components/ar-vr/ARMap";
import VRExperience from "@/components/ar-vr/VRExperience";
import MusicPlayer from "@/components/ar-vr/MusicPlayer";
import ARFilters from "@/components/ar-vr/ARFilters";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ArVrPage = () => {
  const [activeTab, setActiveTab] = useState('ar-map');
  
  return (
    <div>
      <Header title="AR/VR + Live Mode" />
      
      <div className="px-4 md:px-6 py-6">
        <div className="mb-6">
          <h2 className="font-space font-bold text-2xl text-white mb-4">Immersive Festival Experience</h2>
          <p className="text-gray-300">Explore festivals in augmented & virtual reality, relive past events, and enhance your live experience.</p>
        </div>
        
        <Tabs defaultValue="ar-map" onValueChange={setActiveTab} className="mb-8">
          <TabsList className="bg-app-dark-light border border-gray-800 p-1">
            <TabsTrigger value="ar-map" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-map-2-line mr-2"></i>
              AR Festival Map
            </TabsTrigger>
            <TabsTrigger value="vr-replay" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-vr-line mr-2"></i>
              VR Replay
            </TabsTrigger>
            <TabsTrigger value="music-sets" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-music-2-line mr-2"></i>
              Music Sets
            </TabsTrigger>
            <TabsTrigger value="ar-filters" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-camera-line mr-2"></i>
              AR Filters
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="ar-map" className="mt-6">
            <ARMap />
          </TabsContent>
          
          <TabsContent value="vr-replay" className="mt-6">
            <VRExperience />
          </TabsContent>
          
          <TabsContent value="music-sets" className="mt-6">
            <MusicPlayer />
          </TabsContent>
          
          <TabsContent value="ar-filters" className="mt-6">
            <ARFilters />
          </TabsContent>
        </Tabs>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="glass-card border-transparent">
            <CardHeader>
              <CardTitle className="text-white">
                <i className="ri-augmented-reality-line text-magenta mr-2"></i>
                AR Stage Explorer
              </CardTitle>
              <CardDescription className="text-gray-300">Walk through festival grounds virtually</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm mb-4">Use your phone camera to see an augmented reality view of the festival with stage information, artist schedules, and crowd density.</p>
              <Button className="w-full bg-app-dark-light hover:bg-violet-deep/20 border border-violet-deep/30 text-white" 
                onClick={() => setActiveTab('ar-map')}>
                Launch AR Explorer
              </Button>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-transparent">
            <CardHeader>
              <CardTitle className="text-white">
                <i className="ri-headphone-line text-magenta mr-2"></i>
                Spatial Audio
              </CardTitle>
              <CardDescription className="text-gray-300">360° immersive sound experience</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm mb-4">Experience festival sets with advanced spatial audio technology that recreates the feeling of being right in front of the stage.</p>
              <Button className="w-full bg-app-dark-light hover:bg-violet-deep/20 border border-violet-deep/30 text-white"
                onClick={() => setActiveTab('music-sets')}>
                Try Spatial Audio
              </Button>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-transparent">
            <CardHeader>
              <CardTitle className="text-white">
                <i className="ri-camera-lens-line text-magenta mr-2"></i>
                Festival Filters
              </CardTitle>
              <CardDescription className="text-gray-300">AR camera effects for your photos</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm mb-4">Enhance your festival photos with artist-themed AR filters, holographic effects, and AI-generated visual elements.</p>
              <Button className="w-full bg-app-dark-light hover:bg-violet-deep/20 border border-violet-deep/30 text-white"
                onClick={() => setActiveTab('ar-filters')}>
                Open AR Camera
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="glass-card rounded-xl overflow-hidden mb-6">
          <div className="p-1 md:p-0 md:flex">
            <div className="md:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=1600&auto=format&fit=crop" 
                alt="Festival VR experience" 
                className="w-full h-full object-cover max-h-60 md:max-h-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-app-dark via-transparent to-transparent md:bg-gradient-to-r"></div>
            </div>
            <div className="md:w-1/2 p-5 flex flex-col justify-center">
              <div className="inline-block bg-violet-deep/20 text-violet-light px-3 py-1 rounded-full text-xs font-medium mb-3">Coming Soon</div>
              <h3 className="font-space font-bold text-2xl text-white mb-2">Virtual Reality Festivals</h3>
              <p className="text-gray-300 text-sm mb-4">Experience festivals from around the world in full VR from the comfort of your home. Attend sold-out events virtually and interact with other fans in real-time.</p>
              <Button className="w-fit bg-gradient-to-r from-magenta to-violet-deep text-white">
                Join VR Beta Waitlist
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArVrPage;
