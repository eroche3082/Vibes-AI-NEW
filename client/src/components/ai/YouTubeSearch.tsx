import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

interface YouTubeVideo {
  videoId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: string;
  channelTitle: string;
}

interface YouTubeSearchResponse {
  success: boolean;
  videos: YouTubeVideo[];
  resultsCount: number;
  error?: string;
}

export default function YouTubeSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<YouTubeVideo[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setErrorMessage('Please enter a search query');
      return;
    }

    try {
      setIsSearching(true);
      setErrorMessage('');
      
      const response = await fetch(`/api/youtube/search?q=${encodeURIComponent(searchQuery)}&max=8`);
      const data: YouTubeSearchResponse = await response.json();
      
      if (response.ok && data.success) {
        setSearchResults(data.videos);
      } else {
        setErrorMessage(data.error || 'Failed to search for videos');
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Error searching YouTube:', error);
      setErrorMessage('An error occurred while searching for videos');
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 bg-black/50 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Festival Video Search</CardTitle>
          <CardDescription>
            Search for festival videos and performances from around the world.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="searchQuery">Search Query</Label>
              <div className="flex w-full space-x-2">
                <Input
                  id="searchQuery"
                  placeholder="Electric Daisy Carnival 2023 Highlights"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={handleSearch}
                  disabled={isSearching || !searchQuery.trim()}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    'Search'
                  )}
                </Button>
              </div>
              {errorMessage && (
                <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {isSearching ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {searchResults.map((video) => (
            <Card 
              key={video.videoId} 
              className="border-0 bg-black/50 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="aspect-video relative">
                <a 
                  href={`https://www.youtube.com/watch?v=${video.videoId}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <img 
                    src={video.thumbnailUrl} 
                    alt={video.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                    <span className="text-white font-medium text-center">Watch on YouTube</span>
                  </div>
                </a>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold line-clamp-2 h-12 mb-1">{video.title}</h3>
                <p className="text-xs text-zinc-400">
                  {video.channelTitle} • {formatDate(video.publishedAt)}
                </p>
                <p className="text-xs mt-2 text-zinc-300 line-clamp-2">{video.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : searchQuery && !isSearching && (
        <div className="text-center py-12">
          <p className="text-zinc-400">No videos found. Try a different search term.</p>
        </div>
      )}
    </div>
  );
}