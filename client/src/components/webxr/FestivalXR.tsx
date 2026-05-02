import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon, VideoIcon, MusicIcon, MapIcon, UsersIcon } from 'lucide-react';
import { isWebXRSupported, isXRModeSupported } from './WebXRUtils';

interface XRExperience {
  id: string;
  name: string;
  description: string;
  type: 'vr' | 'ar';
  thumbnailUrl: string;
  duration: number; // in minutes
  participants: number;
  festivalId?: string;
}

const SAMPLE_XR_EXPERIENCES: XRExperience[] = [
  {
    id: 'main-stage-vr',
    name: 'Main Stage Virtual Tour',
    description: 'Experience the main stage in VR with a full 360° view of the setup, lighting, and environment.',
    type: 'vr',
    thumbnailUrl: '/vr-thumbnails/main-stage.jpg',
    duration: 10,
    participants: 856,
    festivalId: 'edc-2025'
  },
  {
    id: 'backstage-vr',
    name: 'Backstage VR Experience',
    description: 'Get exclusive backstage access in virtual reality and see what happens behind the scenes.',
    type: 'vr',
    thumbnailUrl: '/vr-thumbnails/backstage.jpg',
    duration: 15,
    participants: 326,
    festivalId: 'edc-2025'
  },
  {
    id: 'crowd-vr',
    name: 'Festival Crowd Experience',
    description: 'Feel like you\'re in the middle of the action with this immersive crowd experience.',
    type: 'vr',
    thumbnailUrl: '/vr-thumbnails/crowd.jpg',
    duration: 12,
    participants: 1254,
    festivalId: 'edc-2025'
  },
  {
    id: 'stage-placer',
    name: 'AR Stage Placement',
    description: 'Place a miniature festival stage in your room and explore it from all angles.',
    type: 'ar',
    thumbnailUrl: '/ar-thumbnails/stage-placer.jpg',
    duration: 5,
    participants: 752,
    festivalId: 'tomorrowland-2025'
  },
  {
    id: 'dance-partner',
    name: 'AR Dance Partner',
    description: 'Dance with an AR character that follows your movements and teaches you festival dance moves.',
    type: 'ar',
    thumbnailUrl: '/ar-thumbnails/dance-partner.jpg',
    duration: 8,
    participants: 1432,
    festivalId: 'ultra-2025'
  },
  {
    id: 'festival-map',
    name: 'Interactive AR Map',
    description: 'See a 3D map of the festival grounds with points of interest and food locations.',
    type: 'ar',
    thumbnailUrl: '/ar-thumbnails/festival-map.jpg',
    duration: 10,
    participants: 982,
    festivalId: 'edc-2025'
  }
];

export default function FestivalXR() {
  const [activeTab, setActiveTab] = useState('all');
  const [arSupported, setARSupported] = useState<boolean | null>(null);
  const [vrSupported, setVRSupported] = useState<boolean | null>(null);
  const [isXRSession, setIsXRSession] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<XRExperience | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const xrSessionRef = useRef<any>(null);
  
  // Check WebXR support on component mount
  useEffect(() => {
    checkXRSupport();
  }, []);
  
  // Check if device supports AR and VR
  const checkXRSupport = async () => {
    const arSupport = await isXRModeSupported('immersive-ar');
    const vrSupport = await isXRModeSupported('immersive-vr');
    setARSupported(arSupport);
    setVRSupported(vrSupport);
  };
  
  // Filter experiences based on active tab
  const filteredExperiences = SAMPLE_XR_EXPERIENCES.filter(exp => {
    if (activeTab === 'all') return true;
    return exp.type === activeTab;
  });
  
  // Start XR session
  const startXRSession = async (experience: XRExperience) => {
    if (!arSupported && experience.type === 'ar') {
      alert('Your device does not support AR experiences.');
      return;
    }
    
    if (!vrSupported && experience.type === 'vr') {
      alert('Your device does not support VR experiences.');
      return;
    }
    
    try {
      // Set session mode based on experience type
      const mode = experience.type === 'ar' ? 'immersive-ar' : 'immersive-vr';
      
      // Options for session request
      const options: any = {};
      
      // Add specific features for AR or VR
      if (experience.type === 'ar') {
        options.requiredFeatures = ['hit-test'];
        options.optionalFeatures = ['dom-overlay'];
        options.domOverlay = { root: document.getElementById('xr-overlay') };
      } else {
        options.optionalFeatures = ['local-floor', 'bounded-floor'];
      }
      
      // Request XR session
      const session = await (navigator as any).xr.requestSession(mode, options);
      
      if (session) {
        xrSessionRef.current = session;
        setIsXRSession(true);
        setSelectedExperience(experience);
        
        // Set up WebGL context
        if (canvasRef.current) {
          const gl = canvasRef.current.getContext('webgl2', { xrCompatible: true }) || 
                    canvasRef.current.getContext('webgl', { xrCompatible: true });
                    
          if (!gl) {
            throw new Error('WebGL not supported');
          }
          
          // Set up GL layer
          const glLayer = new (window as any).XRWebGLLayer(session, gl);
          session.updateRenderState({ baseLayer: glLayer });
          
          // Get reference space
          const referenceSpace = await session.requestReferenceSpace(
            experience.type === 'ar' ? 'local' : 'local-floor'
          );
          
          // Frame loop
          const onXRFrame = (time: number, frame: any) => {
            const pose = frame.getViewerPose(referenceSpace);
            session.requestAnimationFrame(onXRFrame);
            
            // Skip if no pose is available
            if (!pose) return;
            
            // Simple rendering (would be more complex in a real app)
            const view = pose.views[0];
            const viewport = glLayer.getViewport(view);
            gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            
            // In a real app, we would render the 3D content here
          };
          
          session.requestAnimationFrame(onXRFrame);
          
          // Handle session end
          session.addEventListener('end', () => {
            setIsXRSession(false);
            setSelectedExperience(null);
            xrSessionRef.current = null;
          });
        }
      }
    } catch (error) {
      console.error('Error starting XR session:', error);
      alert(`Failed to start XR session: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };
  
  // End XR session
  const endXRSession = () => {
    if (xrSessionRef.current) {
      xrSessionRef.current.end();
    }
  };
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">Festival XR Experiences</h1>
      <p className="text-gray-500 mb-6">
        Explore festivals in virtual and augmented reality with our immersive XR experiences
      </p>
      
      {/* Show device compatibility information */}
      {arSupported !== null && vrSupported !== null && (
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {arSupported ? (
            <Alert variant="default" className="w-auto">
              <InfoIcon className="h-4 w-4" />
              <AlertTitle>AR Supported</AlertTitle>
              <AlertDescription>
                Your device supports Augmented Reality experiences.
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="w-auto bg-yellow-50 border-yellow-200">
              <InfoIcon className="h-4 w-4" />
              <AlertTitle>AR Not Supported</AlertTitle>
              <AlertDescription>
                Your device does not support Augmented Reality.
              </AlertDescription>
            </Alert>
          )}
          
          {vrSupported ? (
            <Alert variant="default" className="w-auto">
              <InfoIcon className="h-4 w-4" />
              <AlertTitle>VR Supported</AlertTitle>
              <AlertDescription>
                Your device supports Virtual Reality experiences.
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="w-auto bg-yellow-50 border-yellow-200">
              <InfoIcon className="h-4 w-4" />
              <AlertTitle>VR Not Supported</AlertTitle>
              <AlertDescription>
                Your device does not support Virtual Reality.
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Experiences</TabsTrigger>
          <TabsTrigger value="vr" disabled={!vrSupported}>VR Experiences</TabsTrigger>
          <TabsTrigger value="ar" disabled={!arSupported}>AR Experiences</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map(experience => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                onStart={startXRSession}
                disabled={
                  (experience.type === 'ar' && !arSupported) ||
                  (experience.type === 'vr' && !vrSupported)
                }
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="vr" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map(experience => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                onStart={startXRSession}
                disabled={false}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="ar" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map(experience => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                onStart={startXRSession}
                disabled={false}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Canvas for WebXR content */}
      <canvas
        ref={canvasRef}
        className={`${isXRSession ? 'block' : 'hidden'} w-full h-[500px] border border-gray-200 rounded-lg`}
      />
      
      {isXRSession && selectedExperience && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
          <Button variant="destructive" onClick={endXRSession}>
            Exit {selectedExperience.type.toUpperCase()} Experience
          </Button>
        </div>
      )}
    </div>
  );
}

// XR Experience Card Component
function ExperienceCard({ 
  experience, 
  onStart, 
  disabled 
}: { 
  experience: XRExperience, 
  onStart: (experience: XRExperience) => void,
  disabled: boolean 
}) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-video relative bg-gray-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
          {experience.type === 'vr' ? (
            <VideoIcon className="h-12 w-12 text-primary/50" />
          ) : (
            <VideoIcon className="h-12 w-12 text-primary/50" />
          )}
        </div>
        <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 text-xs rounded-md">
          {experience.type.toUpperCase()}
        </div>
      </div>
      
      <CardHeader>
        <CardTitle>{experience.name}</CardTitle>
        <CardDescription>{experience.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <MusicIcon className="h-4 w-4 mr-1" />
            <span>{experience.duration} minutes</span>
          </div>
          
          {experience.festivalId && (
            <div className="flex items-center">
              <MapIcon className="h-4 w-4 mr-1" />
              <span>{experience.festivalId}</span>
            </div>
          )}
          
          <div className="flex items-center">
            <UsersIcon className="h-4 w-4 mr-1" />
            <span>{experience.participants} users</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={() => onStart(experience)}
          disabled={disabled}
        >
          Start {experience.type.toUpperCase()} Experience
        </Button>
      </CardFooter>
    </Card>
  );
}