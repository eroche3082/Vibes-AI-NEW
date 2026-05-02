import React from 'react';
import { Video } from '@shared/schema';
import { VideoCard } from './VideoCard';

export interface VideoGridProps {
  videos: Video[];
  isLoading?: boolean;
  emptyMessage?: string;
  onVideoClick?: (video: Video) => void;
  className?: string;
}

export function VideoGrid({
  videos,
  isLoading = false,
  emptyMessage = 'No videos available',
  onVideoClick,
  className = ''
}: VideoGridProps) {
  if (isLoading) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${className}`}>
        {Array.from({ length: 6 }).map((_, index) => (
          <VideoCard key={`skeleton-${index}`} isLoading />
        ))}
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-center text-gray-500 bg-gray-50 dark:bg-gray-800 dark:text-gray-400 rounded-lg">
        <div>
          <p className="text-lg font-medium mb-2">📹</p>
          <p>{emptyMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${className}`}>
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          onClick={() => onVideoClick && onVideoClick(video)}
        />
      ))}
    </div>
  );
}