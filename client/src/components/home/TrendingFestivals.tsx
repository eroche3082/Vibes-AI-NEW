import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Festival } from "@shared/schema";
import { formatDate } from "@/lib/utils";

const TrendingFestivals = () => {
  const { data: festivals, isLoading, error } = useQuery<Festival[]>({
    queryKey: ['/api/festivals?status=upcoming'],
  });

  if (error) {
    return (
      <div className="mb-10 p-6 glass-card rounded-xl">
        <p className="text-white">Error loading festivals. Please try again later.</p>
      </div>
    );
  }

  return (
    <section className="mb-10">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-space font-bold text-xl text-white">Trending Festivals</h2>
        <a href="#" className="text-magenta hover:text-magenta-light text-sm font-medium flex items-center">
          View All <i className="ri-arrow-right-line ml-1"></i>
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="glass-card rounded-xl overflow-hidden animate-pulse">
              <div className="h-44 bg-app-dark-light"></div>
              <div className="p-4">
                <div className="h-6 bg-app-dark-light rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-app-dark-light rounded w-2/3 mb-4"></div>
                <div className="flex justify-between mb-4">
                  <div className="h-6 bg-app-dark-light rounded w-1/3"></div>
                  <div className="h-6 bg-app-dark-light rounded w-1/4"></div>
                </div>
                <div className="h-10 bg-app-dark-light rounded w-full"></div>
              </div>
            </div>
          ))
        ) : (
          festivals?.slice(0, 3).map((festival) => (
            <div key={festival.id} className="glass-card rounded-xl overflow-hidden glow-border transition-all duration-300 hover:translate-y-[-5px]">
              <div className="relative h-44">
                <img 
                  src={festival.imageUrl} 
                  alt={festival.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-magenta/90 rounded-full px-3 py-1 text-xs font-medium">
                  {new Date(festival.startDate) > new Date() 
                    ? `In ${Math.ceil((new Date(festival.startDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30))} Months` 
                    : 'Ongoing'}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-space font-bold text-lg text-white">{festival.name}</h3>
                <div className="flex items-center text-gray-400 text-sm mt-1">
                  <i className="ri-map-pin-line mr-1"></i>
                  <span>{festival.location}</span>
                  <span className="mx-2">•</span>
                  <span>{formatDate(festival.startDate)} - {formatDate(festival.endDate)}</span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center">
                    <div className="flex -space-x-2">
                      {Array.isArray(festival.artists) && festival.artists.slice(0, 3).map((artist: any, idx) => (
                        <div key={idx} className="w-6 h-6 rounded-full border-2 border-app-dark-light overflow-hidden flex items-center justify-center bg-violet-deep/50">
                          <i className="ri-user-line text-xs"></i>
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400 ml-2">
                      +{Array.isArray(festival.artists) ? festival.artists.length : 0} artists
                    </span>
                  </div>
                  <div className="text-neon-green font-medium text-sm">{festival.ticketPrice}</div>
                </div>
                <Button 
                  className="mt-4 w-full py-2 rounded-lg bg-app-dark-light hover:bg-violet-deep/20 border border-violet-deep/30 text-white"
                  variant="ghost"
                >
                  View Details
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default TrendingFestivals;
