import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon, VideoIcon, Clock, Users, Star } from 'lucide-react';
import { isWebXRSupported, isXRModeSupported } from './WebXRUtils';

interface VRExperience {
  id: string;
  name: string;
  description: string;
  category: 'stage' | 'tour' | 'interactive';
  videoUrl: string; // 360° video URL
  audioUrl: string; // Spatial audio URL
  thumbnailUrl: string;
  duration: number; // in minutes
  festivalId?: string;
  popularity: number; // 1-100
}

const SAMPLE_VR_EXPERIENCES: VRExperience[] = [
  {
    id: 'main-stage-edc',
    name: 'EDC Main Stage Experience',
    description: 'Experience the Electric Daisy Carnival main stage in 360° with spatial audio.',
    category: 'stage',
    videoUrl: '/vr-experiences/edc-main-stage.mp4',
    audioUrl: '/vr-experiences/edc-main-stage-audio.mp3',
    thumbnailUrl: '/vr-thumbnails/edc-main-stage.jpg',
    duration: 15,
    festivalId: 'edc-2025',
    popularity: 95
  },
  {
    id: 'backstage-tour',
    name: 'Backstage VIP Tour',
    description: 'Take an exclusive backstage tour of the festival grounds and artist areas.',
    category: 'tour',
    videoUrl: '/vr-experiences/backstage-tour.mp4',
    audioUrl: '/vr-experiences/backstage-tour-audio.mp3',
    thumbnailUrl: '/vr-thumbnails/backstage-tour.jpg',
    duration: 20,
    festivalId: 'edc-2025',
    popularity: 85
  },
  {
    id: 'interactive-light-show',
    name: 'Interactive Light Show',
    description: 'Control and interact with a virtual light show synchronized to your favorite music.',
    category: 'interactive',
    videoUrl: '/vr-experiences/light-show.mp4',
    audioUrl: '/vr-experiences/light-show-audio.mp3',
    thumbnailUrl: '/vr-thumbnails/light-show.jpg',
    duration: 10,
    festivalId: 'tomorrowland-2025',
    popularity: 88
  },
  {
    id: 'crowd-experience',
    name: 'Festival Crowd Experience',
    description: 'Feel the energy of thousands of festival-goers from the middle of the dance floor.',
    category: 'stage',
    videoUrl: '/vr-experiences/crowd-experience.mp4',
    audioUrl: '/vr-experiences/crowd-experience-audio.mp3',
    thumbnailUrl: '/vr-thumbnails/crowd-experience.jpg',
    duration: 12,
    festivalId: 'ultra-2025',
    popularity: 92
  },
  {
    id: 'artist-perspective',
    name: 'Artist Perspective',
    description: 'See the festival from the DJ\'s perspective, looking out over the massive crowd.',
    category: 'stage',
    videoUrl: '/vr-experiences/artist-view.mp4',
    audioUrl: '/vr-experiences/artist-view-audio.mp3',
    thumbnailUrl: '/vr-thumbnails/artist-view.jpg',
    duration: 18,
    festivalId: 'edc-2025',
    popularity: 93
  },
  {
    id: 'festival-grounds-tour',
    name: 'Full Festival Grounds Tour',
    description: 'Explore the entire festival grounds, visiting all stages and attractions.',
    category: 'tour',
    videoUrl: '/vr-experiences/grounds-tour.mp4',
    audioUrl: '/vr-experiences/grounds-tour-audio.mp3',
    thumbnailUrl: '/vr-thumbnails/grounds-tour.jpg',
    duration: 25,
    festivalId: 'tomorrowland-2025',
    popularity: 87
  }
];

export default function FestivalVR() {
  const [vrSupported, setVRSupported] = useState<boolean | null>(null);
  const [isVRSession, setIsVRSession] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedExperience, setSelectedExperience] = useState<VRExperience | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vrSessionRef = useRef<any>(null);
  
  // Check WebXR support on component mount
  useEffect(() => {
    checkVRSupport();
  }, []);
  
  // Check if device supports VR
  const checkVRSupport = async () => {
    const vrSupport = await isXRModeSupported('immersive-vr');
    setVRSupported(vrSupport);
  };
  
  // Filter experiences based on active category
  const filteredExperiences = SAMPLE_VR_EXPERIENCES.filter(exp => {
    if (activeCategory === 'all') return true;
    return exp.category === activeCategory;
  });
  
  // Preview an experience without entering VR mode
  const previewExperience = (experience: VRExperience) => {
    setSelectedExperience(experience);
    setPreviewMode(true);
  };
  
  // Start full VR session
  const startVRSession = async (experience: VRExperience) => {
    if (!vrSupported) {
      alert('Your device does not support VR experiences.');
      return;
    }
    
    try {
      // Request VR session
      const session = await (navigator as any).xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor']
      });
      
      if (session) {
        vrSessionRef.current = session;
        setIsVRSession(true);
        setSelectedExperience(experience);
        
        // Set up WebGL context
        if (canvasRef.current) {
          const gl = canvasRef.current.getContext('webgl2', { xrCompatible: true }) || 
                    canvasRef.current.getContext('webgl', { xrCompatible: true });
                    
          if (!gl) {
            throw new Error('WebGL not supported');
          }
          
          // Basic GL setup
          gl.clearColor(0, 0, 0, 1);
          gl.enable(gl.DEPTH_TEST);
          
          // Set up GL layer
          const glLayer = new (window as any).XRWebGLLayer(session, gl);
          session.updateRenderState({ baseLayer: glLayer });
          
          // Get reference space
          const referenceSpace = await session.requestReferenceSpace('local-floor');
          
          // Set up video texture (in a real app)
          // const videoElement = document.createElement('video');
          // videoElement.src = experience.videoUrl;
          // videoElement.loop = true;
          // videoElement.play();
          
          // Frame loop
          const onXRFrame = (time: number, frame: any) => {
            const pose = frame.getViewerPose(referenceSpace);
            session.requestAnimationFrame(onXRFrame);
            
            if (pose) {
              for (let view of pose.views) {
                const viewport = glLayer.getViewport(view);
                gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
                gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
                
                // In a real app, this would render a 360 video sphere or 3D environment
                // using the videoElement texture and Three.js or another WebGL framework
              }
            }
          };
          
          session.requestAnimationFrame(onXRFrame);
          
          // Handle session end
          session.addEventListener('end', () => {
            setIsVRSession(false);
            vrSessionRef.current = null;
          });
        }
      }
    } catch (error) {
      console.error('Error starting VR session:', error);
      alert(`Failed to start VR session: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };
  
  // End VR session
  const endVRSession = () => {
    if (vrSessionRef.current) {
      vrSessionRef.current.end();
    }
    setPreviewMode(false);
    setSelectedExperience(null);
  };
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">Festival VR Experiences</h1>
      <p className="text-gray-500 mb-6">
        Immerse yourself in virtual reality festival experiences
      </p>
      
      {/* Device compatibility alert */}
      {vrSupported === false && (
        <Alert variant="destructive" className="mb-6">
          <InfoIcon className="h-4 w-4" />
          <AlertTitle>VR Not Supported</AlertTitle>
          <AlertDescription>
            Your device does not support VR experiences. Try using a VR-compatible device or headset.
          </AlertDescription>
        </Alert>
      )}
      
      {vrSupported === true && (
        <Alert variant="default" className="mb-6">
          <InfoIcon className="h-4 w-4" />
          <AlertTitle>VR Supported</AlertTitle>
          <AlertDescription>
            Your device supports VR! For the best experience, use a VR headset.
          </AlertDescription>
        </Alert>
      )}
      
      {/* Preview panel for selected experience */}
      {previewMode && selectedExperience && !isVRSession && (
        <div className="mb-8 bg-black rounded-lg overflow-hidden">
          <div className="aspect-video bg-gray-900 flex items-center justify-center">
            <div className="text-center p-8">
              <VideoIcon className="h-16 w-16 mx-auto mb-4 text-primary/60" />
              <h2 className="text-2xl font-bold text-white mb-2">{selectedExperience.name}</h2>
              <p className="text-gray-300 mb-6">{selectedExperience.description}</p>
              <div className="flex justify-center gap-4">
                <Button 
                  size="lg" 
                  onClick={() => startVRSession(selectedExperience)}
                  disabled={!vrSupported}
                >
                  Launch in VR
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={endVRSession}
                >
                  Close Preview
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Category filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <Button 
          variant={activeCategory === 'all' ? "default" : "outline"} 
          onClick={() => setActiveCategory('all')}
        >
          All Experiences
        </Button>
        <Button 
          variant={activeCategory === 'stage' ? "default" : "outline"} 
          onClick={() => setActiveCategory('stage')}
        >
          Stage Experiences
        </Button>
        <Button 
          variant={activeCategory === 'tour' ? "default" : "outline"} 
          onClick={() => setActiveCategory('tour')}
        >
          Festival Tours
        </Button>
        <Button 
          variant={activeCategory === 'interactive' ? "default" : "outline"} 
          onClick={() => setActiveCategory('interactive')}
        >
          Interactive
        </Button>
      </div>
      
      {/* Experience grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExperiences.map(experience => (
          <VRExperienceCard
            key={experience.id}
            experience={experience}
            onPreview={() => previewExperience(experience)}
            onStartVR={() => startVRSession(experience)}
            vrSupported={vrSupported}
          />
        ))}
      </div>
      
      {/* Canvas for WebXR content (hidden initially) */}
      <canvas
        ref={canvasRef}
        className={`${isVRSession ? 'block' : 'hidden'} fixed top-0 left-0 w-full h-full z-50`}
      />
      
      {/* Exit VR button */}
      {isVRSession && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
          <Button 
            variant="destructive" 
            size="lg"
            onClick={endVRSession}
          >
            Exit VR
          </Button>
        </div>
      )}
    </div>
  );
}

// VR Experience Card Component
function VRExperienceCard({ 
  experience, 
  onPreview, 
  onStartVR,
  vrSupported
}: { 
  experience: VRExperience, 
  onPreview: () => void,
  onStartVR: () => void,
  vrSupported: boolean | null
}) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-video bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
          <VideoIcon className="h-12 w-12 text-primary/50" />
        </div>
        <Badge className="absolute top-2 right-2 bg-primary">
          {experience.category}
        </Badge>
      </div>
      
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl">{experience.name}</CardTitle>
          <div className="flex items-center text-amber-500">
            <Star className="fill-current h-4 w-4 mr-1" />
            <span className="text-sm font-medium">{experience.popularity}/100</span>
          </div>
        </div>
        <CardDescription>{experience.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{experience.duration} min</span>
          </div>
          
          {experience.festivalId && (
            <div>
              <Badge variant="outline">{experience.festivalId}</Badge>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="flex gap-2">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={onPreview}
        >
          Preview
        </Button>
        <Button 
          className="flex-1" 
          onClick={onStartVR}
          disabled={vrSupported !== true}
        >
          VR Mode
        </Button>
      </CardFooter>
    </Card>
  );
}