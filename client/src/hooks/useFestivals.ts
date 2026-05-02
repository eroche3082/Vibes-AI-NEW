import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Festival } from '@shared/schema';
import { FestivalFilters } from '@/types';
import { API_ENDPOINTS } from '@/lib/constants';

export const useFestivals = (initialFilters?: FestivalFilters) => {
  const [filters, setFilters] = useState<FestivalFilters>(initialFilters || {});
  
  // Create query key that includes filters as dependencies
  const queryKey = [
    API_ENDPOINTS.FESTIVALS,
    filters.search,
    filters.location,
    filters.genre,
    filters.status,
    filters.dateFrom,
    filters.dateTo,
    filters.tags
  ];
  
  // Fetch festivals data
  const {
    data: festivals,
    isLoading,
    error,
    refetch
  } = useQuery<Festival[]>({
    queryKey,
  });

  // Apply client-side filtering since we're using in-memory storage
  const filteredFestivals = festivals ? filterFestivals(festivals, filters) : [];

  // Update filters
  const updateFilters = (newFilters: Partial<FestivalFilters>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  };

  // Reset filters
  const resetFilters = () => {
    setFilters({});
  };

  return {
    festivals: filteredFestivals,
    isLoading,
    error,
    filters,
    updateFilters,
    resetFilters,
    refetch
  };
};

// Helper function to filter festivals based on criteria
function filterFestivals(festivals: Festival[], filters: FestivalFilters): Festival[] {
  return festivals.filter(festival => {
    // Filter by search term
    if (filters.search && !festivalMatchesSearch(festival, filters.search)) {
      return false;
    }

    // Filter by location
    if (filters.location && 
        !festival.location.toLowerCase().includes(filters.location.toLowerCase()) &&
        !festival.country.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }

    // Filter by genre
    if (filters.genre && filters.genre.length > 0) {
      const festivalGenres = festival.genres as string[];
      if (!filters.genre.some(g => festivalGenres.some(fg => fg.toLowerCase().includes(g.toLowerCase())))) {
        return false;
      }
    }

    // Filter by status
    if (filters.status && festival.status !== filters.status) {
      return false;
    }

    // Filter by date range
    if (filters.dateFrom && new Date(festival.endDate) < filters.dateFrom) {
      return false;
    }
    if (filters.dateTo && new Date(festival.startDate) > filters.dateTo) {
      return false;
    }

    // Filter by tags
    if (filters.tags && filters.tags.length > 0) {
      const festivalTags = festival.tags as string[];
      if (!festivalTags || !filters.tags.some(tag => 
        festivalTags.some(t => t.toLowerCase().includes(tag.toLowerCase())))) {
        return false;
      }
    }

    return true;
  });
}

// Helper function to check if festival matches search term
function festivalMatchesSearch(festival: Festival, search: string): boolean {
  const searchLower = search.toLowerCase();
  const fields = [
    festival.name,
    festival.description,
    festival.location,
    festival.country
  ];

  // Check if any of the fields match the search term
  return fields.some(field => field && field.toLowerCase().includes(searchLower));
}

export default useFestivals;
