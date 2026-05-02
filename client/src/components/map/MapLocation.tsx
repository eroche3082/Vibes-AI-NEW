import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { type MapLocation as MapLocationType } from "@shared/schema";
import {
  MapPin,
  Music,
  Utensils,
  DoorClosed,
  Coffee,
  Tent,
  Car, // Using Car instead of Parking
  Heart, // Using Heart instead of FirstAid
  Droplets, // Using Droplets instead of ShowerHead
  Bath
} from "lucide-react";

interface MapLocationProps {
  location: MapLocationType;
  isActive: boolean;
  isHighlighted: boolean;
  onClick: () => void;
  onHover: () => void;
  onLeave: () => void;
}

// Map of location types to icons
const locationIcons: Record<string, React.ElementType> = {
  stage: Music,
  food: Utensils,
  entrance: DoorClosed,
  restroom: Bath,
  parking: Car, // Updated to Car
  camping: Tent,
  medic: Heart, // Updated to Heart
  shower: Droplets, // Updated to Droplets
  drinks: Coffee,
  default: MapPin
};

const MapLocation = ({
  location,
  isActive,
  isHighlighted,
  onClick,
  onHover,
  onLeave
}: MapLocationProps) => {
  // Get the icon component based on location type, fall back to MapPin
  const IconComponent = locationIcons[location.locationType] || locationIcons.default;
  
  return (
    <div
      className={cn(
        "absolute transition-all duration-200 transform",
        isActive ? "z-20 scale-110" : "z-10",
        isHighlighted ? "scale-125" : ""
      )}
      style={{
        left: `${location.xCoordinate}px`,
        top: `${location.yCoordinate}px`,
        transform: `translate(-50%, -50%)`,
      }}
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Pulse animation for active or highlighted locations */}
      {(isActive || isHighlighted) && (
        <span
          className={cn(
            "absolute inset-0 rounded-full animate-pulse",
            isActive ? "bg-primary/30" : "bg-secondary/30"
          )}
          style={{ 
            width: "40px", 
            height: "40px", 
            left: "50%", 
            top: "50%", 
            transform: "translate(-50%, -50%)" 
          }}
        />
      )}
      
      {/* Location icon */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center cursor-pointer",
          isActive 
            ? "bg-primary text-primary-foreground shadow-lg" 
            : `text-${location.color || "primary"} bg-background border-2 border-${location.color || "primary"}`
        )}
        style={{ 
          backgroundColor: isActive ? undefined : location.color || undefined,
          borderColor: !isActive ? location.color || undefined : undefined,
          color: isActive ? undefined : location.color ? "#fff" : undefined
        }}
      >
        <IconComponent className="h-4 w-4" />
      </div>
      
      {/* Label that appears on hover or when active */}
      {(isActive || isHighlighted) && (
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <Badge 
            variant={isActive ? "default" : "secondary"}
            className="text-xs font-semibold py-0 h-5"
          >
            {location.name}
          </Badge>
        </div>
      )}
    </div>
  );
};

export default MapLocation;