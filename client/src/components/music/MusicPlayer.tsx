import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Radio,
  Music,
  ListMusic,
  Disc,
  Repeat,
  Shuffle,
  Search
} from 'lucide-react';

// Music platforms icons (use Lucide icons as placeholders)
import { SiSpotify, SiApplemusic, SiYoutube, SiSoundcloud, SiTidal } from 'react-icons/si';

// Interface for track information
interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  coverArt?: string;
  source: 'spotify' | 'apple' | 'youtube' | 'soundcloud' | 'deezer' | 'tidal' | 'local';
  url: string;
}

// Interface for radio station
interface RadioStation {
  id: string;
  name: string;
  genre: string;
  url: string;
  logo?: string;
}

// Sample tracks data for demonstration
const SAMPLE_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Summer Vibes',
    artist: 'DJ Festival',
    album: 'Electronic Dreams',
    duration: 215, // in seconds
    coverArt: 'https://via.placeholder.com/300?text=Summer+Vibes',
    source: 'spotify',
    url: ''
  },
  {
    id: '2',
    title: 'Desert Nights',
    artist: 'Cactus Jack',
    album: 'Desert Sounds',
    duration: 183,
    coverArt: 'https://via.placeholder.com/300?text=Desert+Nights',
    source: 'youtube',
    url: ''
  },
  {
    id: '3',
    title: 'Neon Lights',
    artist: 'The Neon Collective',
    album: 'City Dreams',
    duration: 247,
    coverArt: 'https://via.placeholder.com/300?text=Neon+Lights',
    source: 'apple',
    url: ''
  },
  {
    id: '4',
    title: 'Festival Morning',
    artist: 'Sunrise DJs',
    album: 'Dawn Patrol',
    duration: 198,
    coverArt: 'https://via.placeholder.com/300?text=Festival+Morning',
    source: 'soundcloud',
    url: ''
  },
  {
    id: '5',
    title: 'Night Bass',
    artist: 'Deep Frequencies',
    album: 'Bass Nation',
    duration: 226,
    coverArt: 'https://via.placeholder.com/300?text=Night+Bass',
    source: 'deezer',
    url: ''
  }
];

// Sample radio stations for demonstration
const SAMPLE_RADIO_STATIONS: RadioStation[] = [
  {
    id: 'radio1',
    name: 'Vibra EDM',
    genre: 'Electronic',
    url: '',
    logo: 'https://via.placeholder.com/100?text=Vibra+EDM'
  },
  {
    id: 'radio2',
    name: 'Festival Hits',
    genre: 'Pop',
    url: '',
    logo: 'https://via.placeholder.com/100?text=Festival+Hits'
  },
  {
    id: 'radio3',
    name: 'Underground Beats',
    genre: 'Hip Hop',
    url: '',
    logo: 'https://via.placeholder.com/100?text=Underground+Beats'
  },
  {
    id: 'radio4',
    name: 'Chill Lounge',
    genre: 'Ambient',
    url: '',
    logo: 'https://via.placeholder.com/100?text=Chill+Lounge'
  },
  {
    id: 'radio5',
    name: 'Rock Festivals',
    genre: 'Rock',
    url: '',
    logo: 'https://via.placeholder.com/100?text=Rock+Festivals'
  }
];

// Function to format time in MM:SS format
const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

// Icons for music sources
const sourceIcons = {
  spotify: <SiSpotify className="h-4 w-4 text-green-500" />,
  apple: <SiApplemusic className="h-4 w-4 text-pink-500" />,
  youtube: <SiYoutube className="h-4 w-4 text-red-500" />,
  soundcloud: <SiSoundcloud className="h-4 w-4 text-orange-500" />,
  deezer: <Music className="h-4 w-4 text-purple-500" />,
  tidal: <SiTidal className="h-4 w-4 text-blue-500" />,
  local: <Music className="h-4 w-4" />
};

export default function MusicPlayer() {
  // State for player
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(80); // 0-100
  const [isMuted, setIsMuted] = useState(false);
  const [isRadioMode, setIsRadioMode] = useState(false);
  const [currentRadio, setCurrentRadio] = useState<RadioStation | null>(null);
  const [playlist, setPlaylist] = useState<Track[]>(SAMPLE_TRACKS);
  const [radioStations, setRadioStations] = useState<RadioStation[]>(SAMPLE_RADIO_STATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isShuffleOn, setIsShuffleOn] = useState(false);
  const [isRepeatOn, setIsRepeatOn] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  
  // Audio element reference
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.volume = volume / 100;
    
    // Event listeners
    audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
    audioRef.current.addEventListener('ended', handleTrackEnd);
    
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
        audioRef.current.removeEventListener('ended', handleTrackEnd);
        audioRef.current.pause();
      }
    };
  }, []);
  
  // Handle time updates
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };
  
  // Handle track end
  const handleTrackEnd = () => {
    if (isRepeatOn && currentTrack) {
      // Repeat current track
      playTrack(currentTrack);
    } else {
      // Play next track
      playNextTrack();
    }
  };
  
  // Play/pause toggle
  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      if (currentTrack || currentRadio) {
        audioRef.current?.play()
          .catch(err => console.error('Error playing audio:', err));
      } else if (playlist.length > 0) {
        playTrack(playlist[0]);
      }
    }
    setIsPlaying(!isPlaying);
  };
  
  // Play a specific track
  const playTrack = (track: Track) => {
    if (isRadioMode) {
      setIsRadioMode(false);
      setCurrentRadio(null);
    }
    
    setCurrentTrack(track);
    
    if (audioRef.current) {
      // In a real application, this would use the actual track URL
      // For this example, we're simulating with a dummy URL
      audioRef.current.src = track.url || `https://example.com/tracks/${track.id}`;
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .catch(err => console.error('Error playing track:', err));
      setIsPlaying(true);
    }
  };
  
  // Play a radio station
  const playRadioStation = (station: RadioStation) => {
    if (!isRadioMode) {
      setIsRadioMode(true);
      setCurrentTrack(null);
    }
    
    setCurrentRadio(station);
    
    if (audioRef.current) {
      // In a real application, this would use the actual radio stream URL
      audioRef.current.src = station.url || `https://example.com/radio/${station.id}`;
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .catch(err => console.error('Error playing radio:', err));
      setIsPlaying(true);
    }
  };
  
  // Play next track
  const playNextTrack = () => {
    if (isRadioMode || !currentTrack) return;
    
    const currentIndex = playlist.findIndex(track => track.id === currentTrack.id);
    let nextIndex;
    
    if (isShuffleOn) {
      // Random track but not the current one
      nextIndex = Math.floor(Math.random() * (playlist.length - 1));
      if (nextIndex >= currentIndex) nextIndex += 1; // Skip current track
    } else {
      // Next track in order
      nextIndex = (currentIndex + 1) % playlist.length;
    }
    
    playTrack(playlist[nextIndex]);
  };
  
  // Play previous track
  const playPreviousTrack = () => {
    if (isRadioMode || !currentTrack) return;
    
    const currentIndex = playlist.findIndex(track => track.id === currentTrack.id);
    let prevIndex;
    
    if (isShuffleOn) {
      // Random track but not the current one
      prevIndex = Math.floor(Math.random() * (playlist.length - 1));
      if (prevIndex >= currentIndex) prevIndex += 1; // Skip current track
    } else {
      // Previous track in order
      prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    }
    
    playTrack(playlist[prevIndex]);
  };
  
  // Handle seeking in track
  const handleSeek = (value: number[]) => {
    if (audioRef.current && currentTrack) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };
  
  // Handle volume change
  const handleVolumeChange = (value: number[]) => {
    if (audioRef.current) {
      const vol = value[0];
      audioRef.current.volume = vol / 100;
      setVolume(vol);
      if (vol === 0) {
        setIsMuted(true);
      } else if (isMuted) {
        setIsMuted(false);
      }
    }
  };
  
  // Toggle mute
  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume / 100;
      } else {
        audioRef.current.volume = 0;
      }
      setIsMuted(!isMuted);
    }
  };
  
  // Toggle radio mode
  const toggleRadioMode = () => {
    setIsRadioMode(!isRadioMode);
    
    if (!isRadioMode && radioStations.length > 0) {
      // Switching to radio mode
      setCurrentTrack(null);
      playRadioStation(radioStations[0]);
    } else if (isRadioMode && playlist.length > 0) {
      // Switching back to music mode
      setCurrentRadio(null);
      playTrack(playlist[0]);
    }
  };
  
  // Filter tracks by search query
  const filteredTracks = playlist.filter(track => 
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Filter radio stations by search query
  const filteredRadioStations = radioStations.filter(station => 
    station.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    station.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Connect to a music platform
  const connectToPlatform = (platform: string) => {
    setSelectedPlatform(platform);
    // In a real application, this would initiate an OAuth flow
    // For this example, we're just setting the state
    alert(`Connecting to ${platform}... This would open the authentication flow.`);
  };
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Music className="h-6 w-6" />
            <span>Vibra Music</span>
          </div>
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="hover:bg-white/10 text-white"
              onClick={toggleRadioMode}
              title={isRadioMode ? "Switch to Music" : "Switch to Radio"}
            >
              {isRadioMode ? <Disc className="h-5 w-5" /> : <Radio className="h-5 w-5" />}
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        {/* Current Track Display */}
        <div className="p-4 bg-gradient-to-b from-purple-500/10 to-pink-500/5">
          {isRadioMode && currentRadio ? (
            <div className="flex items-center gap-4">
              {currentRadio.logo ? (
                <img 
                  src={currentRadio.logo} 
                  alt={currentRadio.name} 
                  className="w-16 h-16 rounded-md object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center">
                  <Radio className="h-8 w-8 text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold truncate">{currentRadio.name}</h3>
                <p className="text-sm text-muted-foreground truncate">{currentRadio.genre}</p>
                <Badge variant="outline" className="mt-1">{isPlaying ? 'Live' : 'Stopped'}</Badge>
              </div>
            </div>
          ) : currentTrack ? (
            <div className="flex items-center gap-4">
              {currentTrack.coverArt ? (
                <img 
                  src={currentTrack.coverArt} 
                  alt={currentTrack.title} 
                  className="w-16 h-16 rounded-md object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center">
                  <Music className="h-8 w-8 text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold truncate">{currentTrack.title}</h3>
                <p className="text-sm text-muted-foreground truncate">{currentTrack.artist}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="outline" className="flex items-center gap-1">
                    {sourceIcons[currentTrack.source] || <Music className="h-3 w-3" />}
                    <span className="text-xs">{currentTrack.source}</span>
                  </Badge>
                  {currentTrack.album && (
                    <span className="text-xs text-muted-foreground truncate">
                      · {currentTrack.album}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-16 flex items-center justify-center text-muted-foreground">
              {isRadioMode ? "Select a radio station" : "Select a track to play"}
            </div>
          )}
        </div>
        
        {/* Progress bar (only for tracks, not radio) */}
        {!isRadioMode && currentTrack && (
          <div className="px-4 py-2">
            <Slider
              value={[currentTime]}
              max={currentTrack?.duration || 100}
              step={1}
              onValueChange={handleSeek}
              className="my-1"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(currentTrack?.duration || 0)}</span>
            </div>
          </div>
        )}
        
        {/* Playback controls */}
        <div className="p-4 flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="icon"
            disabled={isRadioMode}
            onClick={() => setIsShuffleOn(!isShuffleOn)}
            className={isShuffleOn ? "text-primary" : ""}
          >
            <Shuffle className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            disabled={isRadioMode || !currentTrack}
            onClick={playPreviousTrack}
          >
            <SkipBack className="h-5 w-5" />
          </Button>
          
          <Button
            variant="default"
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={togglePlayPause}
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            disabled={isRadioMode || !currentTrack}
            onClick={playNextTrack}
          >
            <SkipForward className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            disabled={isRadioMode}
            onClick={() => setIsRepeatOn(!isRepeatOn)}
            className={isRepeatOn ? "text-primary" : ""}
          >
            <Repeat className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Volume control */}
        <div className="px-4 pb-2 flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </Button>
          
          <Slider
            value={[isMuted ? 0 : volume]}
            min={0}
            max={100}
            step={1}
            onValueChange={handleVolumeChange}
            className="flex-1"
          />
        </div>
        
        {/* Library/Stations tabs */}
        <Tabs defaultValue="library" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="library" className="flex items-center gap-1">
              <ListMusic className="h-4 w-4" />
              <span>Library</span>
            </TabsTrigger>
            <TabsTrigger value="radio" className="flex items-center gap-1">
              <Radio className="h-4 w-4" />
              <span>Radio</span>
            </TabsTrigger>
            <TabsTrigger value="connect" className="flex items-center gap-1">
              <Disc className="h-4 w-4" />
              <span>Connect</span>
            </TabsTrigger>
          </TabsList>
          
          {/* Search bar */}
          <div className="p-2 border-b">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tracks or stations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
          
          <TabsContent value="library" className="m-0">
            <ScrollArea className="h-48">
              <div className="p-2 space-y-1">
                {filteredTracks.length > 0 ? (
                  filteredTracks.map(track => (
                    <div
                      key={track.id}
                      className={`flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer ${
                        currentTrack?.id === track.id ? 'bg-accent' : ''
                      }`}
                      onClick={() => playTrack(track)}
                    >
                      <div className="flex-shrink-0">
                        {track.coverArt ? (
                          <img 
                            src={track.coverArt} 
                            alt={track.title} 
                            className="w-8 h-8 rounded-sm object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
                            <Music className="h-4 w-4 text-primary" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{track.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {sourceIcons[track.source]}
                        <span className="text-xs text-muted-foreground">
                          {formatTime(track.duration)}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    No tracks found
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="radio" className="m-0">
            <ScrollArea className="h-48">
              <div className="p-2 space-y-1">
                {filteredRadioStations.length > 0 ? (
                  filteredRadioStations.map(station => (
                    <div
                      key={station.id}
                      className={`flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer ${
                        currentRadio?.id === station.id ? 'bg-accent' : ''
                      }`}
                      onClick={() => playRadioStation(station)}
                    >
                      <div className="flex-shrink-0">
                        {station.logo ? (
                          <img 
                            src={station.logo} 
                            alt={station.name} 
                            className="w-8 h-8 rounded-sm object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
                            <Radio className="h-4 w-4 text-primary" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{station.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{station.genre}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    No stations found
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="connect" className="m-0">
            <ScrollArea className="h-48">
              <div className="p-2 grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="flex flex-col items-center justify-center h-20 gap-1"
                  onClick={() => connectToPlatform('spotify')}
                >
                  <SiSpotify className="h-6 w-6 text-green-500" />
                  <span className="text-xs">Spotify</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="flex flex-col items-center justify-center h-20 gap-1"
                  onClick={() => connectToPlatform('apple')}
                >
                  <SiApplemusic className="h-6 w-6 text-pink-500" />
                  <span className="text-xs">Apple Music</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="flex flex-col items-center justify-center h-20 gap-1"
                  onClick={() => connectToPlatform('youtube')}
                >
                  <SiYoutube className="h-6 w-6 text-red-500" />
                  <span className="text-xs">YouTube Music</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="flex flex-col items-center justify-center h-20 gap-1"
                  onClick={() => connectToPlatform('soundcloud')}
                >
                  <SiSoundcloud className="h-6 w-6 text-orange-500" />
                  <span className="text-xs">SoundCloud</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="flex flex-col items-center justify-center h-20 gap-1"
                  onClick={() => connectToPlatform('deezer')}
                >
                  <Music className="h-6 w-6 text-purple-500" />
                  <span className="text-xs">Deezer</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="flex flex-col items-center justify-center h-20 gap-1"
                  onClick={() => connectToPlatform('tidal')}
                >
                  <SiTidal className="h-6 w-6 text-blue-500" />
                  <span className="text-xs">Tidal</span>
                </Button>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="py-1 px-4 text-xs text-muted-foreground">
        {selectedPlatform ? (
          <div className="flex items-center gap-1">
            <span>Connected to:</span>
            <Badge variant="outline" className="flex items-center gap-1">
              {sourceIcons[selectedPlatform as keyof typeof sourceIcons] || <Music className="h-3 w-3" />}
              <span>{selectedPlatform}</span>
            </Badge>
          </div>
        ) : (
          <span>Connect to a music platform to sync your library</span>
        )}
      </CardFooter>
    </Card>
  );
}