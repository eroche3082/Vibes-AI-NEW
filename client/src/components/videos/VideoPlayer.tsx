import React from 'react';
import MuxPlayer from '@mux/mux-player-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export interface VideoPlayerProps {
  playbackId: string;
  title?: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  aspectRatio?: '16/9' | '1/1' | '4/3' | '9/16';
}

export function VideoPlayer({
  playbackId,
  title,
  poster,
  className = '',
  autoPlay = false,
  muted = false,
  loop = false,
  aspectRatio = '16/9',
}: VideoPlayerProps) {
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const handlePlayerLoad = () => {
    setIsLoading(false);
  };

  const handlePlayerError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  if (!playbackId || hasError) {
    return (
      <Card className={`overflow-hidden ${className}`}>
        <CardContent className="p-0">
          <div 
            className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
            style={{ aspectRatio }}
          >
            <div className="text-center p-4">
              <div className="text-2xl mb-2">
                {hasError ? '😞' : '🎬'}
              </div>
              <p>
                {hasError
                  ? 'Error loading video'
                  : 'Video not available'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardContent className="p-0">
        {isLoading && (
          <div 
            className="flex items-center justify-center bg-gray-100 dark:bg-gray-800"
            style={{ aspectRatio }}
          >
            <Skeleton className="h-[80%] w-[80%] rounded-lg" />
          </div>
        )}
        <div className={isLoading ? 'hidden' : ''}>
          <MuxPlayer
            playbackId={playbackId}
            metadata={{ video_title: title || 'Video' }}
            streamType="on-demand"
            autoPlay={autoPlay}
            muted={muted}
            loop={loop}
            thumbnailTime={0}
            style={{ aspectRatio }}
            onLoadedData={handlePlayerLoad}
            onError={handlePlayerError}
          />
        </div>
      </CardContent>
    </Card>
  );
}