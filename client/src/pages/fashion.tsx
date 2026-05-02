import { useState } from "react";
import Header from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { OutfitDesigner } from "@/components/fashion/OutfitDesigner";

const FashionPage = () => {
  const [promptText, setPromptText] = useState("");
  
  const festivalStyles = [
    {
      id: 1,
      name: "EDM Neon",
      description: "Bright colors, reflective materials, LED accessories",
      imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Boho Festival",
      description: "Flowy fabrics, earth tones, fringe details",
      imageUrl: "https://images.unsplash.com/photo-1588953936179-d2a4734c5490?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Urban Streetwear",
      description: "Bold graphics, oversized fits, statement accessories",
      imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Psychedelic",
      description: "Tie-dye, geometric patterns, vibrant colors",
      imageUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=300&auto=format&fit=crop"
    }
  ];
  
  return (
    <div>
      <Header title="Design Your Look" />
      
      <div className="px-4 md:px-6 py-6">
        <div className="mb-6">
          <h2 className="font-space font-bold text-2xl text-white mb-4">Fashion Studio</h2>
          <p className="text-gray-300">Create unique festival outfits with AI and get them delivered to your door.</p>
        </div>
        
        <Tabs defaultValue="ai-designer" className="mb-8">
          <TabsList className="bg-app-dark-light border border-gray-800 p-1">
            <TabsTrigger value="ai-designer" className="data-[state=active]:bg-primary/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-brain-line mr-2"></i>
              AI Designer
            </TabsTrigger>
            <TabsTrigger value="create" className="data-[state=active]:bg-primary/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-magic-line mr-2"></i>
              Text Prompt
            </TabsTrigger>
            <TabsTrigger value="designs" className="data-[state=active]:bg-primary/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-t-shirt-2-line mr-2"></i>
              My Designs
            </TabsTrigger>
            <TabsTrigger value="styles" className="data-[state=active]:bg-primary/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-palette-line mr-2"></i>
              Festival Styles
            </TabsTrigger>
            <TabsTrigger value="packing" className="data-[state=active]:bg-primary/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-luggage-cart-line mr-2"></i>
              Packing List
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="ai-designer" className="mt-6">
            <OutfitDesigner />
          </TabsContent>
          
          <TabsContent value="create" className="mt-6">
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">AI Outfit Generator</h3>
              <p className="text-gray-300 mb-6">Describe your ideal festival outfit and our AI will create it for you.</p>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">Describe your outfit</label>
                <Textarea 
                  placeholder="E.g. A neon green and pink rave outfit with holographic details, matching accessories, and platform boots..."
                  className="bg-app-dark-light border-gray-700 text-white min-h-32"
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Festival type</label>
                  <select className="w-full p-2.5 bg-app-dark-light border border-gray-700 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-primary/50">
                    <option value="">Select festival type</option>
                    <option value="edm">EDM Festival</option>
                    <option value="rock">Rock Festival</option>
                    <option value="coachella">Coachella Style</option>
                    <option value="burning">Burning Man</option>
                    <option value="tomorrowland">Tomorrowland</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Style preference</label>
                  <select className="w-full p-2.5 bg-app-dark-light border border-gray-700 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-primary/50">
                    <option value="">Select style</option>
                    <option value="neon">Neon Rave</option>
                    <option value="boho">Boho Chic</option>
                    <option value="futuristic">Futuristic</option>
                    <option value="streetwear">Streetwear</option>
                    <option value="psychedelic">Psychedelic</option>
                  </select>
                </div>
              </div>
              
              <Button className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white">
                <i className="ri-magic-line mr-2"></i>
                Generate Outfit
              </Button>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-app-dark-light/50 rounded-lg p-4">
                  <h4 className="text-md font-medium text-white mb-2">AI Generation Result</h4>
                  <div className="aspect-square rounded-lg bg-app-dark flex items-center justify-center">
                    <i className="ri-image-line text-5xl text-gray-600"></i>
                  </div>
                </div>
                
                <div className="bg-app-dark-light/50 rounded-lg p-4">
                  <h4 className="text-md font-medium text-white mb-2">What You Can Do</h4>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex items-center">
                      <i className="ri-t-shirt-line text-primary mr-2"></i>
                      Order custom printed clothing
                    </li>
                    <li className="flex items-center">
                      <i className="ri-save-line text-primary mr-2"></i>
                      Save design to your collection
                    </li>
                    <li className="flex items-center">
                      <i className="ri-share-line text-primary mr-2"></i>
                      Share with friends for feedback
                    </li>
                    <li className="flex items-center">
                      <i className="ri-edit-line text-primary mr-2"></i>
                      Request modifications to the design
                    </li>
                  </ul>
                  <Button className="w-full mt-4 bg-app-dark hover:bg-app-dark-lighter border border-primary/30 text-white">
                    Print & Ship My Design
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="designs" className="mt-6">
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-app-dark-light/50 flex items-center justify-center">
                <i className="ri-t-shirt-2-line text-4xl text-primary/70"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Designs Yet</h3>
              <p className="text-gray-300 mb-6">You haven't created any custom designs yet.</p>
              <Button className="bg-primary hover:bg-primary/90 text-white">
                Create Your First Design
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="styles" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {festivalStyles.map((style) => (
                <Card key={style.id} className="glass-card overflow-hidden border-transparent hover:border-primary/30 transition-all duration-300">
                  <div className="h-60 overflow-hidden">
                    <img src={style.imageUrl} alt={style.name} className="w-full h-full object-cover" />
                  </div>
                  <CardContent className="p-4">
                    <h4 className="text-lg font-medium text-white mb-1">{style.name}</h4>
                    <p className="text-gray-300 text-sm mb-4">{style.description}</p>
                    <Button className="w-full bg-app-dark-light hover:bg-app-dark-lighter border border-primary/30 text-white">
                      Browse Style
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="packing" className="mt-6">
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Festival Packing List</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-md font-medium text-white mb-3">Essentials</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Festival tickets</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>ID and payment cards</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Portable phone charger</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Reusable water bottle</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Small backpack or fanny pack</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-md font-medium text-white mb-3">Clothing</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Festival outfits (day/night options)</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Comfortable shoes</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Light jacket or sweater</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Hat or bandana</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-700 text-primary focus:ring-primary/50" />
                      <span>Sunglasses</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-md font-medium text-white mb-2">Add custom item</h4>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Add item to your packing list..." 
                    className="flex-1 bg-app-dark-light border-gray-700 text-white"
                  />
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Add
                  </Button>
                </div>
              </div>
              
              <Button className="mt-6 w-full bg-app-dark-light hover:bg-app-dark-lighter border border-primary/30 text-white">
                Save Packing List
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FashionPage;
