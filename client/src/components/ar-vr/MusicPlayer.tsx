import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MusicSet {
  id: number;
  artist: string;
  title: string;
  event: string;
  year: string;
  duration: string;
  imageUrl: string;
  isPlaying?: boolean;
}

const musicSets: MusicSet[] = [
  {
    id: 1,
    artist: "Martin Garrix",
    title: "Tomorrowland Mainstage Set",
    event: "Tomorrowland",
    year: "2023",
    duration: "1:12:45",
    imageUrl: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 2,
    artist: "Carl Cox",
    title: "Techno Tent Closing Set",
    event: "Ultra Music Festival",
    year: "2023",
    duration: "1:45:20",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 3,
    artist: "Charlotte de Witte",
    title: "Underground Stage",
    event: "EDC Las Vegas",
    year: "2023",
    duration: "1:30:00",
    imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 4,
    artist: "Armin van Buuren",
    title: "ASOT Stage",
    event: "Ultra Music Festival",
    year: "2023",
    duration: "1:58:30",
    imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 5,
    artist: "Amelie Lens",
    title: "Techno Underground",
    event: "Awakenings",
    year: "2023",
    duration: "1:25:15",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=500&auto=format&fit=crop"
  }
];

const MusicPlayer = () => {
  const [currentSet, setCurrentSet] = useState<MusicSet | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([80]);
  const [currentTime, setCurrentTime] = useState([0]);
  const [activeTab, setActiveTab] = useState('all');
  
  const togglePlay = (set: MusicSet) => {
    if (currentSet && currentSet.id === set.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSet(set);
      setIsPlaying(true);
      setCurrentTime([0]);
    }
  };
  
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-gray-800">
        <h3 className="font-space font-medium text-base text-white">Festival Sets Archive</h3>
        <p className="text-xs text-gray-400">Listen to legendary DJ sets from past festivals</p>
      </div>
      
      {/* Now Playing Section */}
      {currentSet && (
        <div className="p-4 md:p-0 md:flex border-b border-gray-800">
          <div className="md:w-1/3 relative">
            <img 
              src={currentSet.imageUrl} 
              alt={`${currentSet.artist} - ${currentSet.title}`}
              className="w-full aspect-square object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-app-dark via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex flex-col">
                <span className="text-xs text-gray-300">{currentSet.event} {currentSet.year}</span>
                <span className="text-xl font-bold text-white">{currentSet.artist}</span>
                <span className="text-sm text-gray-300">{currentSet.title}</span>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3 p-5 flex flex-col">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-300">
                  {Math.floor(currentTime[0] / 60)}:{(currentTime[0] % 60).toString().padStart(2, '0')}
                </span>
                <span className="text-xs text-gray-300">{currentSet.duration}</span>
              </div>
              <Slider 
                value={currentTime} 
                onValueChange={setCurrentTime} 
                max={100} 
                step={1} 
                className="mb-4" 
              />
              
              <div className="flex items-center justify-center space-x-4">
                <Button variant="ghost" size="icon" className="text-gray-300">
                  <i className="ri-rewind-line text-xl"></i>
                </Button>
                <Button 
                  className="h-12 w-12 bg-magenta hover:bg-magenta-light text-white"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  <i className={`${isPlaying ? 'ri-pause-line' : 'ri-play-line'} text-xl`}></i>
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-300">
                  <i className="ri-speed-line text-xl"></i>
                </Button>
              </div>
            </div>
            
            <div className="mt-auto">
              <div className="flex items-center mb-3">
                <i className={`ri-volume-${volume[0] === 0 ? 'mute' : volume[0] < 50 ? 'down' : 'up'}-line text-gray-300 mr-3`}></i>
                <div className="flex-1">
                  <Slider 
                    value={volume} 
                    onValueChange={setVolume} 
                    max={100} 
                    step={1} 
                    className="mr-2" 
                  />
                </div>
                <span className="text-xs text-gray-300">{volume}%</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:text-white">
                  <i className="ri-heart-line mr-1.5"></i> Save
                </Button>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:text-white">
                  <i className="ri-spotify-line mr-1.5"></i> Spotify
                </Button>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:text-white">
                  <i className="ri-headphone-line mr-1.5"></i> Spatial Audio
                </Button>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:text-white">
                  <i className="ri-share-line mr-1.5"></i> Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Music Sets List */}
      <div className="p-4">
        <Tabs defaultValue="all" onValueChange={setActiveTab} className="mb-4">
          <TabsList className="bg-app-dark-light border border-gray-800 p-0.5">
            <TabsTrigger value="all" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              All Sets
            </TabsTrigger>
            <TabsTrigger value="edm" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              EDM
            </TabsTrigger>
            <TabsTrigger value="techno" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              Techno
            </TabsTrigger>
            <TabsTrigger value="trance" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              Trance
            </TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
          {musicSets.map(set => (
            <div 
              key={set.id} 
              className={`flex items-center p-3 ${currentSet?.id === set.id ? 'bg-magenta/20' : 'bg-app-dark-light/50 hover:bg-app-dark-light'} cursor-pointer transition-all duration-200`}
              onClick={() => togglePlay(set)}
            >
              <div className="w-12 h-12 overflow-hidden flex-shrink-0 relative">
                <img src={set.imageUrl} alt={set.artist} className="w-full h-full object-cover" />
                {currentSet?.id === set.id && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <i className={`${isPlaying ? 'ri-pause-line' : 'ri-play-line'} text-white text-lg`}></i>
                  </div>
                )}
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{set.artist}</p>
                <p className="text-xs text-gray-400 truncate">{set.title}</p>
              </div>
              <div className="text-xs text-gray-400 ml-2">{set.duration}</div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <Button className="bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white">
            <i className="ri-download-cloud-line mr-2"></i>
            Load More Sets
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
