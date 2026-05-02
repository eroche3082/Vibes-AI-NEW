import React from 'react';
import { Video } from '@shared/schema';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Play, Clock, Eye, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { getThumbnailUrl } from '@/lib/mux';

export interface VideoCardProps {
  video?: Video;
  isLoading?: boolean;
  onClick?: () => void;
  className?: string;
}

export function VideoCard({
  video,
  isLoading = false,
  onClick,
  className = ''
}: VideoCardProps) {
  if (isLoading) {
    return (
      <Card className={`overflow-hidden cursor-pointer transition-all hover:shadow-md ${className}`}>
        <CardContent className="p-0">
          <div className="relative" style={{ aspectRatio: '16/9' }}>
            <Skeleton className="w-full h-full absolute inset-0" />
          </div>
        </CardContent>
        <CardHeader className="pb-2">
          <Skeleton className="h-6 w-3/4 mb-1" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardFooter className="flex justify-between pt-0">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-1/4" />
        </CardFooter>
      </Card>
    );
  }

  if (!video) return null;

  const thumbnailUrl = video.muxPlaybackId 
    ? getThumbnailUrl(video.muxPlaybackId)
    : 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1470&auto=format&fit=crop';

  return (
    <Card 
      className={`overflow-hidden cursor-pointer transition-all hover:shadow-md ${className}`}
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="relative" style={{ aspectRatio: '16/9' }}>
          <img 
            src={thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button size="icon" variant="secondary">
              <Play className="h-6 w-6" />
            </Button>
          </div>
          {video.duration && (
            <Badge className="absolute bottom-2 right-2 bg-black bg-opacity-70">
              <Clock className="h-3 w-3 mr-1" />
              {formatDuration(video.duration)}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold line-clamp-1">{video.title}</CardTitle>
        {video.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
            {video.description}
          </p>
        )}
      </CardHeader>
      <CardFooter className="flex justify-between pt-0 text-sm text-gray-500">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-1" /> 
          {formatDate(video.createdAt)}
        </div>
        {video.viewCount !== undefined && (
          <div className="flex items-center">
            <Eye className="h-4 w-4 mr-1" /> 
            {video.viewCount} views
          </div>
        )}
      </CardFooter>
    </Card>
  );
}

function formatDuration(seconds: number): string {
  if (!seconds) return '0:00';
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  
  if (minutes < 60) {
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  return `${hours}:${remainingMinutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}