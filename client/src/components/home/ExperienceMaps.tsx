import { Button } from "@/components/ui/button";

const destinationRegions = [
  "North America",
  "Europe",
  "Asia",
  "South America",
  "Australia"
];

const ExperienceMaps = () => {
  return (
    <section className="mt-10 mb-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-space font-bold text-xl text-white">Explore Festival Destinations</h2>
        <a href="#" className="text-magenta hover:text-magenta-light text-sm font-medium flex items-center">
          View World Map <i className="ri-arrow-right-line ml-1"></i>
        </a>
      </div>
      
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="relative h-64 md:h-80">
          <img 
            src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1600&auto=format&fit=crop" 
            alt="World map showing festival locations" 
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-app-dark/50"></div>
          
          {/* Map pin markers */}
          <div className="absolute top-[35%] left-[20%] animate-pulse">
            <div className="w-3 h-3 bg-magenta rounded-full"></div>
          </div>
          <div className="absolute top-[30%] left-[48%] animate-pulse">
            <div className="w-3 h-3 bg-neon-green rounded-full"></div>
          </div>
          <div className="absolute top-[40%] left-[80%] animate-pulse">
            <div className="w-3 h-3 bg-violet-deep rounded-full"></div>
          </div>
          <div className="absolute top-[65%] left-[30%] animate-pulse">
            <div className="w-3 h-3 bg-magenta rounded-full"></div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-app-dark to-transparent">
            <div className="flex flex-wrap gap-2">
              {destinationRegions.map((region) => (
                <Button
                  key={region}
                  variant="outline"
                  size="sm"
                  className="px-3 py-1.5 rounded-full bg-app-dark-light border border-magenta/30 text-white text-xs"
                >
                  {region}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceMaps;
