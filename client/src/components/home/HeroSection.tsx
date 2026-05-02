import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="mb-10">
      <div className="glass-card rounded-2xl overflow-hidden relative h-64 md:h-80">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=1600&auto=format&fit=crop" 
            alt="Festival main stage with crowd and lights" 
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-app-dark/90 to-app-dark/30"></div>
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-10">
          <h1 className="font-space font-bold text-3xl md:text-5xl text-white mb-3">
            <span className="text-magenta">Discover</span> Your Next <br className="hidden md:block"/> Musical Experience
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mb-6">
            From Coachella to Tomorrowland, find your perfect vibe with AI-powered recommendations tailored to your style.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button 
              className="bg-magenta hover:bg-magenta-light text-white"
              size="lg"
            >
              <i className="ri-compass-discover-line mr-2"></i>
              Explore Festivals
            </Button>
            <Button
              variant="outline"
              className="bg-app-dark-light/80 backdrop-blur-sm hover:bg-app-dark-lighter text-gray-200 border-gray-700"
              size="lg"
            >
              <i className="ri-magic-line mr-2"></i>
              Get Recommendations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
