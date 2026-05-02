import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon, GraduationCap, Video, Glasses, ShirtIcon } from 'lucide-react';
import { Link } from 'wouter';
import { isWebXRSupported } from '@/components/webxr/WebXRUtils';

// Import XR Components
import FestivalVR from '@/components/webxr/FestivalVR';
import FestivalXR from '@/components/webxr/FestivalXR';
import OutfitAR from '@/components/webxr/OutfitAR';

export default function WebXRPage() {
  const [xrSupported, setXRSupported] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Check WebXR support on component mount
  useEffect(() => {
    checkXRSupport();
  }, []);
  
  // Check if the browser supports WebXR
  const checkXRSupport = async () => {
    const supported = await isWebXRSupported();
    setXRSupported(supported);
  };
  
  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col gap-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Vibra XR Experiences</h1>
          <p className="text-xl text-gray-500">
            Explore music festivals in virtual and augmented reality
          </p>
        </div>
        
        {/* XR Support Banner */}
        {xrSupported === false && (
          <Alert variant="destructive">
            <InfoIcon className="h-4 w-4" />
            <AlertTitle>WebXR Not Supported</AlertTitle>
            <AlertDescription>
              Your browser does not support WebXR experiences. Try using a modern browser like Chrome or Edge on a compatible device.
            </AlertDescription>
          </Alert>
        )}
        
        {xrSupported === true && (
          <Alert variant="default">
            <InfoIcon className="h-4 w-4" />
            <AlertTitle>WebXR Supported</AlertTitle>
            <AlertDescription>
              Your browser supports WebXR! For the best experience, use a VR headset or AR-capable mobile device.
            </AlertDescription>
          </Alert>
        )}
        
        <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vr">Festival VR</TabsTrigger>
            <TabsTrigger value="ar">AR Outfit</TabsTrigger>
            <TabsTrigger value="mixed">Mixed Reality</TabsTrigger>
          </TabsList>
          
          {/* Overview Tab */}
          <TabsContent value="overview" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard 
                title="Festival VR"
                description="Experience music festivals in immersive virtual reality. Explore stages, backstage areas, and crowd experiences."
                icon={<Video className="h-6 w-6" />}
                link="/webxr?tab=vr"
                onClick={() => setActiveTab('vr')}
              />
              <FeatureCard 
                title="AR Outfit Try-On"
                description="Try on festival outfits using augmented reality. See how different items look before purchasing."
                icon={<ShirtIcon className="h-6 w-6" />}
                link="/webxr?tab=ar"
                onClick={() => setActiveTab('ar')}
              />
              <FeatureCard 
                title="Mixed Reality"
                description="Combined XR experiences that blend virtual and augmented reality for a complete festival experience."
                icon={<Glasses className="h-6 w-6" />}
                link="/webxr?tab=mixed"
                onClick={() => setActiveTab('mixed')}
              />
            </div>
            
            <div className="mt-10 p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Getting Started with XR</h2>
              <div className="flex items-start gap-4">
                <GraduationCap className="h-10 w-10 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="mb-2">
                    WebXR experiences work best on compatible devices with proper hardware support. For the best experience:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>For VR: Use a compatible VR headset like Oculus Quest, HTC Vive, or Valve Index.</li>
                    <li>For AR: Use a modern smartphone or tablet with AR capabilities running Chrome, Safari, or Firefox.</li>
                    <li>For desktop preview: Modern browsers like Chrome, Edge, or Firefox can preview experiences.</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* VR Tab */}
          <TabsContent value="vr">
            <FestivalVR />
          </TabsContent>
          
          {/* AR Tab */}
          <TabsContent value="ar">
            <OutfitAR />
          </TabsContent>
          
          {/* Mixed Reality Tab */}
          <TabsContent value="mixed">
            <FestivalXR />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
  icon,
  link,
  onClick
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  onClick: () => void;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            {icon}
          </div>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">
          {description}
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={onClick}>Explore {title}</Button>
      </CardFooter>
    </Card>
  );
}