import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import TrendingFestivals from "@/components/home/TrendingFestivals";
import VibeSpotlight from "@/components/home/VibeSpotlight";
import AIRecommendations from "@/components/home/AIRecommendations";
import FashionStudio from "@/components/home/FashionStudio";
import ExperienceMaps from "@/components/home/ExperienceMaps";

const HomePage = () => {
  return (
    <div>
      <Header title="Explore Vibes" />
      
      <div className="px-4 md:px-6 pt-6">
        <HeroSection />
        <TrendingFestivals />
        <VibeSpotlight />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AIRecommendations />
          <FashionStudio />
        </div>
        
        <ExperienceMaps />
      </div>
    </div>
  );
};

export default HomePage;
