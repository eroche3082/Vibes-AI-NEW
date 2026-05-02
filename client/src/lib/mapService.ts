// Map Service
import { apiRequest } from "@/lib/queryClient";
import type { MapLocation } from "@shared/schema";

/**
 * Fetches all map locations for a festival
 * @param festivalId - The ID of the festival
 * @returns Promise containing array of map locations
 */
export const getFestivalMapLocations = async (festivalId: number): Promise<MapLocation[]> => {
  const response = await apiRequest("GET", `/api/festivals/${festivalId}/map-locations`);
  return await response.json();
};

/**
 * Fetches a single map location by ID
 * @param id - The ID of the map location
 * @returns Promise containing the map location
 */
export const getMapLocationById = async (id: number): Promise<MapLocation> => {
  const response = await apiRequest("GET", `/api/map-locations/${id}`);
  return await response.json();
};

/**
 * Creates a new map location
 * @param mapLocation - The map location data
 * @returns Promise containing the created map location
 */
export const createMapLocation = async (mapLocation: Omit<MapLocation, "id" | "createdAt">): Promise<MapLocation> => {
  const response = await apiRequest("POST", "/api/map-locations", mapLocation);
  return await response.json();
};

/**
 * Updates an existing map location
 * @param id - The ID of the map location to update
 * @param updates - The partial map location data to update
 * @returns Promise containing the updated map location
 */
export const updateMapLocation = async (id: number, updates: Partial<MapLocation>): Promise<MapLocation> => {
  const response = await apiRequest("PATCH", `/api/map-locations/${id}`, updates);
  return await response.json();
};

/**
 * Deletes a map location
 * @param id - The ID of the map location to delete
 * @returns Promise containing a boolean indicating success
 */
export const deleteMapLocation = async (id: number): Promise<boolean> => {
  const response = await apiRequest("DELETE", `/api/map-locations/${id}`);
  return response.status === 204;
};