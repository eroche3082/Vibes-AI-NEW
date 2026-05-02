import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon, ShirtIcon, Shirt, Glasses, BookOpenIcon, CircleDollarSign } from 'lucide-react';
import { isWebXRSupported, isXRModeSupported } from './WebXRUtils';

interface OutfitItem {
  id: string;
  name: string;
  type: 'top' | 'bottom' | 'accessory' | 'footwear';
  description: string;
  imageUrl: string;
  modelUrl: string;
  price: number;
  brand: string;
}

const SAMPLE_OUTFIT_ITEMS: OutfitItem[] = [
  {
    id: 'holographic-top',
    name: 'Holographic Crop Top',
    type: 'top',
    description: 'Shimmering holographic crop top perfect for festival nights.',
    imageUrl: '/outfit-items/holographic-top.jpg',
    modelUrl: '/outfit-models/holographic-top.glb',
    price: 35.99,
    brand: 'Festival Gear'
  },
  {
    id: 'led-jacket',
    name: 'Programmable LED Jacket',
    type: 'top',
    description: 'Customizable LED patterns that react to music.',
    imageUrl: '/outfit-items/led-jacket.jpg',
    modelUrl: '/outfit-models/led-jacket.glb',
    price: 129.99,
    brand: 'TechWear'
  },
  {
    id: 'high-waist-shorts',
    name: 'High-Waisted Shorts',
    type: 'bottom',
    description: 'Comfortable high-waisted shorts with holster pockets.',
    imageUrl: '/outfit-items/high-waist-shorts.jpg',
    modelUrl: '/outfit-models/high-waist-shorts.glb',
    price: 45.99,
    brand: 'Festival Gear'
  },
  {
    id: 'led-boots',
    name: 'Platform LED Boots',
    type: 'footwear',
    description: 'Light up the night with these comfortable platform boots.',
    imageUrl: '/outfit-items/led-boots.jpg',
    modelUrl: '/outfit-models/led-boots.glb',
    price: 89.99,
    brand: 'RaveSteps'
  },
  {
    id: 'kaleidoscope-glasses',
    name: 'Kaleidoscope Glasses',
    type: 'accessory',
    description: 'See the world in patterns with these festival favorite glasses.',
    imageUrl: '/outfit-items/kaleidoscope-glasses.jpg',
    modelUrl: '/outfit-models/kaleidoscope-glasses.glb',
    price: 22.99,
    brand: 'VisualTrip'
  }
];

export default function OutfitAR() {
  const [activeTab, setActiveTab] = useState('all');
  const [arSupported, setARSupported] = useState<boolean | null>(null);
  const [selectedItems, setSelectedItems] = useState<OutfitItem[]>([]);
  const [isARSession, setIsARSession] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arSessionRef = useRef<any>(null);

  // Check WebXR support on component mount
  useEffect(() => {
    checkARSupport();
  }, []);

  // Check if device supports AR
  const checkARSupport = async () => {
    const supported = await isXRModeSupported('immersive-ar');
    setARSupported(supported);
  };

  // Filter outfit items based on active tab
  const filteredItems = SAMPLE_OUTFIT_ITEMS.filter(item => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  // Toggle item selection
  const toggleItemSelection = (item: OutfitItem) => {
    setSelectedItems(prev => {
      // Check if item is already selected
      const isSelected = prev.some(selectedItem => selectedItem.id === item.id);
      
      if (isSelected) {
        // Remove item if already selected
        return prev.filter(selectedItem => selectedItem.id !== item.id);
      } else {
        // Add item if not already selected
        return [...prev, item];
      }
    });
  };

  // Start AR session to try on selected outfit items
  const startARSession = async () => {
    if (!arSupported || selectedItems.length === 0) return;
    
    try {
      // Request AR session
      const session = await (navigator as any).xr?.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay'],
        domOverlay: { root: document.getElementById('ar-overlay') }
      });
      
      if (session) {
        arSessionRef.current = session;
        setIsARSession(true);
        
        // Set up WebGL context
        if (canvasRef.current) {
          const gl = canvasRef.current.getContext('webgl2', { xrCompatible: true }) || 
                    canvasRef.current.getContext('webgl', { xrCompatible: true });
                    
          if (!gl) {
            throw new Error('WebGL not supported');
          }
          
          // Basic GL setup
          gl.clearColor(0, 0, 0, 0);
          gl.enable(gl.DEPTH_TEST);
          
          // Get reference space
          const referenceSpace = await session.requestReferenceSpace('local');
          
          // Set up GL layer
          const glLayer = new (window as any).XRWebGLLayer(session, gl);
          session.updateRenderState({ baseLayer: glLayer });
          
          // Frame loop
          const onXRFrame = (time: number, frame: any) => {
            // Get pose
            const pose = frame.getViewerPose(referenceSpace);
            
            if (pose) {
              const view = pose.views[0];
              const viewport = glLayer.getViewport(view);
              
              gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
              gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
              
              // In a real app, this would render the 3D models of selected outfit items
              // This is a simplified placeholder for actual WebGL/Three.js rendering
            }
            
            session.requestAnimationFrame(onXRFrame);
          };
          
          session.requestAnimationFrame(onXRFrame);
          
          // Handle session end
          session.addEventListener('end', () => {
            setIsARSession(false);
            arSessionRef.current = null;
          });
        }
      }
    } catch (error) {
      console.error('Error starting AR session:', error);
      alert(`Failed to start AR session: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  // End AR session
  const endARSession = () => {
    if (arSessionRef.current) {
      arSessionRef.current.end();
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">AR Outfit Try-On</h1>
      <p className="text-gray-500 mb-6">
        Use augmented reality to try on festival outfits before you buy
      </p>
      
      {arSupported === false && (
        <Alert variant="destructive" className="mb-6">
          <InfoIcon className="h-4 w-4" />
          <AlertTitle>AR Not Supported</AlertTitle>
          <AlertDescription>
            Your device does not support AR experiences. Try using a newer mobile device with AR capabilities.
          </AlertDescription>
        </Alert>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3">
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="all">All Items</TabsTrigger>
              <TabsTrigger value="top">Tops</TabsTrigger>
              <TabsTrigger value="bottom">Bottoms</TabsTrigger>
              <TabsTrigger value="footwear">Footwear</TabsTrigger>
              <TabsTrigger value="accessory">Accessories</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                  <OutfitItemCard
                    key={item.id}
                    item={item}
                    isSelected={selectedItems.some(selectedItem => selectedItem.id === item.id)}
                    onToggleSelect={() => toggleItemSelection(item)}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="top" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                  <OutfitItemCard
                    key={item.id}
                    item={item}
                    isSelected={selectedItems.some(selectedItem => selectedItem.id === item.id)}
                    onToggleSelect={() => toggleItemSelection(item)}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="bottom" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                  <OutfitItemCard
                    key={item.id}
                    item={item}
                    isSelected={selectedItems.some(selectedItem => selectedItem.id === item.id)}
                    onToggleSelect={() => toggleItemSelection(item)}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="footwear" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                  <OutfitItemCard
                    key={item.id}
                    item={item}
                    isSelected={selectedItems.some(selectedItem => selectedItem.id === item.id)}
                    onToggleSelect={() => toggleItemSelection(item)}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="accessory" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                  <OutfitItemCard
                    key={item.id}
                    item={item}
                    isSelected={selectedItems.some(selectedItem => selectedItem.id === item.id)}
                    onToggleSelect={() => toggleItemSelection(item)}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Selected Items</CardTitle>
              <CardDescription>Items to try in AR</CardDescription>
            </CardHeader>
            
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                {selectedItems.length > 0 ? (
                  <div className="space-y-4">
                    {selectedItems.map(item => (
                      <div key={item.id} className="flex items-center gap-2 border p-2 rounded-md">
                        <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center">
                          {getItemIcon(item.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{item.name}</p>
                          <p className="text-sm text-gray-500">${item.price}</p>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => toggleItemSelection(item)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                    
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Total Items:</span>
                        <span>{selectedItems.length}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Total Price:</span>
                        <span>
                          ${selectedItems.reduce((total, item) => total + item.price, 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No items selected</p>
                    <p className="text-sm mt-2">Click on items to add them to your AR try-on list</p>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
            
            <CardFooter>
              <Button 
                className="w-full" 
                disabled={!arSupported || selectedItems.length === 0}
                onClick={startARSession}
              >
                Try On in AR
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
      
      {/* Canvas for AR content */}
      <canvas
        ref={canvasRef}
        className={`${isARSession ? 'block' : 'hidden'} fixed top-0 left-0 w-full h-full z-50`}
      />
      
      {/* AR overlay UI */}
      <div 
        id="ar-overlay" 
        className={`${isARSession ? 'block' : 'hidden'} fixed top-0 left-0 w-full h-full z-50 pointer-events-none`}
      >
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <Button variant="destructive" onClick={endARSession}>
            Exit AR Try-On
          </Button>
        </div>
      </div>
    </div>
  );
}

// Outfit Item Card Component
function OutfitItemCard({ 
  item, 
  isSelected, 
  onToggleSelect 
}: { 
  item: OutfitItem, 
  isSelected: boolean,
  onToggleSelect: () => void 
}) {
  return (
    <Card className={`overflow-hidden transition-all ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      <div className="aspect-square relative bg-gray-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
          {getItemIcon(item.type, 'h-12 w-12 text-primary/50')}
        </div>
        {isSelected && (
          <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 text-xs rounded-md">
            Selected
          </div>
        )}
      </div>
      
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-lg">{item.name}</CardTitle>
        <CardDescription className="line-clamp-2">{item.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="p-4 pt-0 pb-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{item.brand}</span>
          <span className="font-medium">${item.price}</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-2">
        <Button 
          className="w-full" 
          variant={isSelected ? "secondary" : "default"}
          onClick={onToggleSelect}
        >
          {isSelected ? "Deselect" : "Select"}
        </Button>
      </CardFooter>
    </Card>
  );
}

// Helper function to get icon based on item type
function getItemIcon(type: string, className: string = 'h-4 w-4') {
  switch (type) {
    case 'top':
      return <ShirtIcon className={className} />;
    case 'bottom':
      return <Shirt className={className} />;
    case 'accessory':
      return <Glasses className={className} />;
    case 'footwear':
      return <BookOpenIcon className={className} />;
    default:
      return <ShirtIcon className={className} />;
  }
}