import { Button } from "@/components/ui/button";

interface OutfitItem {
  id: string;
  name: string;
  imageUrl: string;
}

const festivalOutfits: OutfitItem[] = [
  {
    id: "1",
    name: "Neon Rave Style",
    imageUrl: "https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Boho Festival Vibes",
    imageUrl: "https://images.unsplash.com/photo-1588953936179-d2a4734c5490?q=80&w=300&auto=format&fit=crop"
  }
];

const FashionStudio = () => {
  return (
    <div className="lg:col-span-1">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-space font-bold text-xl text-white">Fashion Studio</h2>
        <a href="#" className="text-magenta hover:text-magenta-light text-sm font-medium flex items-center">
          Full Studio <i className="ri-arrow-right-line ml-1"></i>
        </a>
      </div>
      
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-gray-800">
          <h3 className="font-space font-medium text-base text-white">Design Festival Outfits</h3>
          <p className="text-gray-400 text-sm">Create your perfect festival look with AI</p>
        </div>
        
        <div className="grid grid-cols-2 gap-2 p-4">
          {festivalOutfits.map((outfit) => (
            <div key={outfit.id} className="relative aspect-[3/4] rounded-lg overflow-hidden group">
              <img src={outfit.imageUrl} alt={outfit.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-app-dark via-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-all duration-300">
                <p className="text-white text-xs font-medium mb-1">{outfit.name}</p>
                <button className="w-full py-1 text-center rounded bg-magenta/80 text-white text-xs">Try it</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-gray-800">
          <Button className="w-full py-2.5 bg-gradient-to-r from-magenta to-violet-deep rounded-lg text-white text-sm font-medium">
            <i className="ri-magic-line mr-2"></i>
            Create Your Own Look
          </Button>
        </div>
      </div>
      
      <div className="glass-card rounded-xl overflow-hidden mt-6">
        <div className="p-4">
          <h3 className="font-space font-medium text-base text-white mb-3">Get Your Festival Assistant</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-magenta to-violet-deep flex items-center justify-center">
              <span className="font-space font-bold text-2xl text-white">V</span>
            </div>
            <div>
              <p className="text-white font-medium">VIBRA AI Assistant</p>
              <p className="text-gray-400 text-xs">Your personal festival guide</p>
            </div>
          </div>
          <div className="mt-4 p-3 rounded-lg bg-app-dark-light">
            <p className="text-gray-300 text-sm">
              <span className="text-magenta font-medium">Hey there!</span> Need help planning your festival experience? Ask me anything about events, outfits, or music recommendations!
            </p>
          </div>
          <Button 
            className="w-full py-2.5 mt-4 bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 rounded-lg text-white text-sm font-medium"
            variant="ghost"
          >
            <i className="ri-message-3-line mr-2"></i>
            Chat with VIBRA
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FashionStudio;
