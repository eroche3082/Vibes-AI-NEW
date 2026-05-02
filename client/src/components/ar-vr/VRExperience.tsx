import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";

const featuredExperiences = [
  {
    id: 1,
    title: "Tomorrowland Main Stage",
    description: "Experience the incredible mainstage production and light shows",
    thumbnail: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=500&auto=format&fit=crop",
    duration: "15:20"
  },
  {
    id: 2,
    title: "Ultra Miami Sunset Set",
    description: "Feel the Miami vibes as the sun sets over the festival",
    thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=500&auto=format&fit=crop",
    duration: "12:45"
  },
  {
    id: 3,
    title: "EDC Las Vegas Night",
    description: "The electric sky and neon wonderland of EDC after dark",
    thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=500&auto=format&fit=crop",
    duration: "18:30"
  }
];

const VRExperience = () => {
  const [selectedExperience, setSelectedExperience] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([75]);
  
  const currentExperience = featuredExperiences.find(exp => exp.id === selectedExperience) || featuredExperiences[0];
  
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="p-4 border-b border-gray-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-space font-medium text-base text-white">VR Festival Replay</h3>
          <p className="text-xs text-gray-400">Relive past festival moments in immersive 360° VR</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select defaultValue={selectedExperience.toString()} onValueChange={(val) => setSelectedExperience(parseInt(val))}>
            <SelectTrigger className="w-[220px] bg-app-dark-light border-gray-700 text-white">
              <SelectValue placeholder="Select Experience" />
            </SelectTrigger>
            <SelectContent className="bg-app-dark-light border-gray-700 text-white">
              {featuredExperiences.map(exp => (
                <SelectItem key={exp.id} value={exp.id.toString()}>{exp.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button size="icon" className="bg-magenta hover:bg-magenta-light text-white rounded-full h-9 w-9 flex items-center justify-center">
            <i className="ri-fullscreen-line"></i>
          </Button>
        </div>
      </div>
      
      <div className="relative">
        <div className="aspect-video bg-app-dark relative overflow-hidden">
          <img 
            src={currentExperience.thumbnail} 
            alt={currentExperience.title} 
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-app-dark/40"></div>
          
          {/* VR interaction prompt overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-magenta/20 backdrop-blur-sm mx-auto mb-4 flex items-center justify-center">
                <i className={`${isPlaying ? 'ri-pause-line' : 'ri-play-line'} text-4xl text-white`}></i>
              </div>
              
              <h3 className="font-space font-bold text-xl text-white mb-2">
                {isPlaying ? 'VR Experience Playing' : '360° VR Experience'}
              </h3>
              <p className="text-gray-300 text-sm mb-4 max-w-md mx-auto">
                {isPlaying 
                  ? 'Look around by moving your device or dragging the screen'
                  : 'For the best experience, use a VR headset or cardboard viewer'}
              </p>
              
              <Button 
                className="bg-magenta hover:bg-magenta-light text-white"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                <i className={`${isPlaying ? 'ri-pause-line' : 'ri-play-line'} mr-2`}></i>
                {isPlaying ? 'Pause Experience' : 'Start Experience'}
              </Button>
            </div>
          </div>
          
          {/* VR navigation controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3 glass-card px-4 py-2 rounded-full z-10">
            <Button variant="ghost" size="icon" className="text-white h-8 w-8 rounded-full">
              <i className="ri-rewind-line"></i>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white h-12 w-12 rounded-full bg-magenta/20 hover:bg-magenta/30"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              <i className={`${isPlaying ? 'ri-pause-line' : 'ri-play-line'} text-2xl`}></i>
            </Button>
            <Button variant="ghost" size="icon" className="text-white h-8 w-8 rounded-full">
              <i className="ri-speed-line"></i>
            </Button>
          </div>
          
          {/* VR control icons */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button variant="ghost" size="icon" className="text-white h-8 w-8 rounded-full bg-app-dark-light/80 backdrop-blur-sm">
              <i className="ri-vr-line"></i>
            </Button>
            <Button variant="ghost" size="icon" className="text-white h-8 w-8 rounded-full bg-app-dark-light/80 backdrop-blur-sm">
              <i className="ri-compass-3-line"></i>
            </Button>
            <Button variant="ghost" size="icon" className="text-white h-8 w-8 rounded-full bg-app-dark-light/80 backdrop-blur-sm">
              <i className="ri-screenshot-line"></i>
            </Button>
          </div>
        </div>
        
        <div className="p-4 bg-app-dark-lighter border-t border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium text-white">{currentExperience.title}</h3>
              <p className="text-sm text-gray-400">{currentExperience.description}</p>
            </div>
            <div className="text-sm text-gray-400">
              <span className="text-magenta">{isPlaying ? '02:15' : '00:00'}</span> / {currentExperience.duration}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="flex items-center mb-3">
                <span className="text-sm text-gray-400 mr-3">Volume</span>
                <div className="flex-1">
                  <Slider 
                    value={volume} 
                    onValueChange={setVolume} 
                    max={100} 
                    step={1} 
                    className="mr-2" 
                  />
                </div>
                <span className="text-sm text-gray-400">{volume}%</span>
              </div>
              
              <div className="flex items-center text-sm text-gray-300 gap-4">
                <div className="flex items-center">
                  <input type="checkbox" id="spatial-audio" className="mr-2 h-4 w-4" />
                  <label htmlFor="spatial-audio">Spatial Audio</label>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" id="auto-rotate" className="mr-2 h-4 w-4" />
                  <label htmlFor="auto-rotate">Auto Rotate</label>
                </div>
              </div>
            </div>
            
            <div>
              <Button className="w-full bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white">
                <i className="ri-download-line mr-2"></i>
                Save for Offline
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-800">
        <h3 className="font-medium text-white mb-3">More VR Experiences</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {featuredExperiences.map(exp => (
            <Card 
              key={exp.id} 
              className={`glass-card border-transparent overflow-hidden transition-all cursor-pointer ${selectedExperience === exp.id ? 'ring-2 ring-magenta' : 'hover:border-magenta/30'}`}
              onClick={() => setSelectedExperience(exp.id)}
            >
              <div className="aspect-video relative">
                <img src={exp.thumbnail} alt={exp.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-app-dark via-transparent opacity-80"></div>
                <div className="absolute bottom-2 right-2 bg-app-dark/80 text-white text-xs px-1.5 py-0.5 rounded">
                  {exp.duration}
                </div>
              </div>
              <CardContent className="p-2">
                <h4 className="text-sm font-medium text-white line-clamp-1">{exp.title}</h4>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VRExperience;
