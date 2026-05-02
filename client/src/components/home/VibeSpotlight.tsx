import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Festival } from "@shared/schema";
import { formatDate } from "@/lib/utils";

const VibeSpotlight = () => {
  const { data: festivals, isLoading, error } = useQuery<Festival[]>({
    queryKey: ['/api/festivals'],
  });

  if (isLoading) {
    return (
      <section className="mb-10">
        <div className="glass-card rounded-xl overflow-hidden animate-pulse">
          <div className="md:flex">
            <div className="md:w-1/2 h-60"></div>
            <div className="md:w-1/2 p-5">
              <div className="h-6 bg-app-dark-light rounded w-1/4 mb-3"></div>
              <div className="h-8 bg-app-dark-light rounded w-3/4 mb-2"></div>
              <div className="h-20 bg-app-dark-light rounded w-full mb-4"></div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {Array(4).fill(0).map((_, i) => (
                  <div key={i} className="h-6 bg-app-dark-light rounded"></div>
                ))}
              </div>
              <div className="flex gap-3">
                <div className="h-10 bg-app-dark-light rounded w-1/3"></div>
                <div className="h-10 bg-app-dark-light rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !festivals || festivals.length === 0) {
    return null;
  }

  // Get the featured festival (for this example, we'll use the one with ID 4, which is Ultra Music Festival)
  const featuredFestival = festivals.find(f => f.id === 4) || festivals[0];

  return (
    <section className="mb-10">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-space font-bold text-xl text-white">Vibes Spotlight</h2>
        <a href="#" className="text-magenta hover:text-magenta-light text-sm font-medium flex items-center">
          More Spotlights <i className="ri-arrow-right-line ml-1"></i>
        </a>
      </div>
      
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-1 md:p-0 md:flex">
          <div className="md:w-1/2 relative">
            <img 
              src={featuredFestival.imageUrl} 
              alt={featuredFestival.name} 
              className="w-full h-full object-cover max-h-60 md:max-h-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-app-dark via-transparent to-transparent md:bg-gradient-to-r"></div>
          </div>
          <div className="md:w-1/2 p-5 flex flex-col justify-center">
            <div className="inline-block bg-magenta/20 text-magenta px-3 py-1 rounded-full text-xs font-medium mb-3">Featured Event</div>
            <h3 className="font-space font-bold text-2xl text-white mb-2">{featuredFestival.name}</h3>
            <p className="text-gray-300 text-sm mb-4">{featuredFestival.description}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center text-gray-300 text-sm">
                <i className="ri-map-pin-line text-magenta mr-2"></i>
                <span>{featuredFestival.location}</span>
              </div>
              <div className="flex items-center text-gray-300 text-sm">
                <i className="ri-calendar-event-line text-magenta mr-2"></i>
                <span>{formatDate(featuredFestival.startDate)} - {formatDate(featuredFestival.endDate)}</span>
              </div>
              <div className="flex items-center text-gray-300 text-sm">
                <i className="ri-music-2-line text-magenta mr-2"></i>
                <span>{(featuredFestival.genres as string[]).slice(0, 3).join(", ")}</span>
              </div>
              <div className="flex items-center text-gray-300 text-sm">
                <i className="ri-user-heart-line text-magenta mr-2"></i>
                <span>{featuredFestival.capacity?.toLocaleString()}+ Attendees</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button className="bg-magenta hover:bg-magenta-light text-white">
                <i className="ri-ticket-line mr-2"></i>
                Get Tickets
              </Button>
              <Button variant="outline" className="bg-app-dark-light hover:bg-app-dark-lighter text-gray-200 border-gray-700">
                <i className="ri-spotify-fill mr-2"></i>
                Preview Lineup
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VibeSpotlight;
