import { Festival, User, Ticket, Design, Experience } from "@shared/schema";

export interface Tab {
  path: string;
  label: string;
  icon: string;
}

export interface MusicRecommendation {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface OutfitItem {
  id: string;
  name: string;
  description?: string;
  imageUrl: string;
}

export interface FestivalStyle {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

export interface PackingItem {
  id: string;
  label: string;
  checked: boolean;
  category: 'essentials' | 'clothing' | 'custom';
}

export interface DestinationRegion {
  name: string;
  lat: number;
  lng: number;
}

export interface AIPromptResult {
  imageUrl?: string;
  designUrl?: string;
  description?: string;
  suggestedProducts?: string[];
  error?: string;
}

export interface Artist {
  name: string;
  image?: string;
}

export interface FestivalFilters {
  search?: string;
  location?: string;
  genre?: string[];
  dateFrom?: Date;
  dateTo?: Date;
  status?: string;
  priceMin?: number;
  priceMax?: number;
  tags?: string[];
}

export interface FestivalDetailProps {
  festival: Festival;
}

export interface FestivalCardProps {
  festival: Festival;
  compact?: boolean;
}

export interface UserProfile extends User {
  savedFestivals?: number[];
  preferences?: {
    genres?: string[];
    artists?: string[];
    locations?: string[];
    notificationsEnabled?: boolean;
    theme?: 'dark' | 'light';
    language?: string;
  };
}

export interface TicketWithFestival extends Ticket {
  festival?: Festival;
}

export interface DesignWithDetails extends Design {
  productImage?: string;
  previewImages?: string[];
  status?: 'draft' | 'submitted' | 'production' | 'shipped';
}

export interface ExperienceWithDetails extends Experience {
  festival?: Festival;
}

export interface AIPromptOptions {
  festivalType?: string;
  stylePreference?: string;
  colorTheme?: string;
  occasionType?: string;
  productType?: string;
}

export interface IntegrationStatus {
  name: string;
  connected: boolean;
  icon: string;
  lastSync?: Date;
}
