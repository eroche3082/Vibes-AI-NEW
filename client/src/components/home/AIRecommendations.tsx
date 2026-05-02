import { useState } from "react";
import { Button } from "@/components/ui/button";

type RecommendationTab = "Music" | "Fashion" | "Experience";

interface MusicRecommendation {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

const musicRecommendations: MusicRecommendation[] = [
  {
    id: "1",
    title: "EDM Electronic Festival Mix",
    description: "Based on your vibe preferences",
    imageUrl: "https://images.unsplash.com/photo-1642169262210-d05da1b6eb93?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: "2",
    title: "Tropical House Summer Vibes",
    description: "Perfect for beach festivals",
    imageUrl: "https://images.unsplash.com/photo-1559650656-5d1d361ad10e?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: "3",
    title: "Progressive Trance Journey",
    description: "Similar to your favorite artists",
    imageUrl: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: "4",
    title: "Deep House After Hours",
    description: "For late night festival vibes",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=100&auto=format&fit=crop"
  }
];

const AIRecommendations = () => {
  const [activeTab, setActiveTab] = useState<RecommendationTab>("Music");
  
  return (
    <div className="lg:col-span-2">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-space font-bold text-xl text-white">Your Vibe Recommendations</h2>
        <button className="text-magenta hover:text-magenta-light text-sm font-medium flex items-center">
          <i className="ri-refresh-line mr-1"></i> Refresh
        </button>
      </div>
      
      <div className="glass-card rounded-xl mb-4 overflow-hidden">
        <div className="p-5 pb-3 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-magenta to-violet-deep">
                <i className="ri-ai-generate text-white"></i>
              </div>
              <span className="ml-2 font-space font-medium text-white">AI-Generated For You</span>
            </div>
            <div className="flex space-x-1">
              <button 
                className={`tabs-menu-item px-3 py-1.5 rounded-t-lg text-xs font-medium ${activeTab === "Music" ? "active" : "text-gray-400"}`}
                onClick={() => setActiveTab("Music")}
              >
                Music
              </button>
              <button 
                className={`tabs-menu-item px-3 py-1.5 rounded-t-lg text-xs font-medium ${activeTab === "Fashion" ? "active" : "text-gray-400"}`}
                onClick={() => setActiveTab("Fashion")}
              >
                Fashion
              </button>
              <button 
                className={`tabs-menu-item px-3 py-1.5 rounded-t-lg text-xs font-medium ${activeTab === "Experience" ? "active" : "text-gray-400"}`}
                onClick={() => setActiveTab("Experience")}
              >
                Experience
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeTab === "Music" && musicRecommendations.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-app-dark-light/50 hover:bg-app-dark-light transition-all duration-300">
              <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-white text-sm">{item.title}</h4>
                <p className="text-gray-400 text-xs">{item.description}</p>
              </div>
              <button className="w-8 h-8 flex items-center justify-center rounded-full bg-app-dark hover:bg-magenta/20 text-magenta">
                <i className="ri-play-fill"></i>
              </button>
            </div>
          ))}
          
          {activeTab === "Fashion" && (
            <div className="col-span-2 p-6 text-center">
              <p className="text-gray-300 mb-4">No fashion recommendations yet.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Generate Fashion Recommendations
              </Button>
            </div>
          )}
          
          {activeTab === "Experience" && (
            <div className="col-span-2 p-6 text-center">
              <p className="text-gray-300 mb-4">No experience recommendations yet.</p>
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                Generate Experience Recommendations
              </Button>
            </div>
          )}
        </div>
        
        <div className="p-3 text-center border-t border-gray-800">
          <button className="text-magenta hover:text-magenta-light text-sm font-medium">Generate More Recommendations</button>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;
