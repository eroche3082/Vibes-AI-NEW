import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { VideoGrid } from '@/components/videos/VideoGrid';
import { VideoPlayer } from '@/components/videos/VideoPlayer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Video } from '@shared/schema';
import { Upload, Play, Search, Filter } from 'lucide-react';

export default function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const { toast } = useToast();
  
  // Fetch all videos
  const {
    data: videos = [],
    isLoading: isLoadingVideos,
    refetch: refetchVideos
  } = useQuery({
    queryKey: ['api/videos'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/videos');
      return Array.isArray(response) ? response : [];
    }
  });

  // Fetch festival videos
  const {
    data: festivalVideos = [],
    isLoading: isLoadingFestivalVideos
  } = useQuery({
    queryKey: ['api/festivals/1/videos'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/festivals/1/videos');
      return Array.isArray(response) ? response : [];
    }
  });

  // Filter videos based on search query
  const filteredVideos = videos.filter(video => 
    video && video.title && 
    (video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (video.description && video.description.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
    setIsVideoModalOpen(true);
  };

  const handleUploadSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const videoData = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      videoUrl: formData.get('videoUrl') as string,
      festivalId: parseInt(formData.get('festivalId') as string),
      uploadedBy: 1, // Hardcoded for demo purposes
    };

    try {
      await apiRequest('POST', '/api/videos', videoData);
      setIsUploadModalOpen(false);
      toast({
        title: 'Video uploaded successfully',
        description: 'Your video is being processed and will be available soon.',
      });
      refetchVideos();
    } catch (error) {
      toast({
        title: 'Failed to upload video',
        description: error instanceof Error ? error.message : 'Unknown error occurred',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Festival Videos</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Watch performances, artist interviews, and festival highlights
          </p>
        </div>
        <Button 
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Upload className="h-4 w-4" />
          Upload Video
        </Button>
      </div>

      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input
            type="text"
            placeholder="Search videos..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full mb-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Videos</TabsTrigger>
          <TabsTrigger value="festival">Festival Highlights</TabsTrigger>
          <TabsTrigger value="artists">Artist Performances</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <VideoGrid 
            videos={filteredVideos} 
            isLoading={isLoadingVideos}
            onVideoClick={handleVideoClick}
            emptyMessage={
              searchQuery 
                ? `No videos matching "${searchQuery}"`
                : "No videos available. Be the first to upload one!"
            }
          />
        </TabsContent>
        <TabsContent value="festival" className="mt-6">
          <VideoGrid 
            videos={festivalVideos} 
            isLoading={isLoadingFestivalVideos}
            onVideoClick={handleVideoClick}
            emptyMessage="No festival videos available yet."
          />
        </TabsContent>
        <TabsContent value="artists" className="mt-6">
          <VideoGrid 
            videos={filteredVideos.filter(v => v.artistId !== null)} 
            isLoading={isLoadingVideos}
            onVideoClick={handleVideoClick}
            emptyMessage="No artist performances available yet."
          />
        </TabsContent>
      </Tabs>

      {/* Video Player Modal */}
      <Dialog open={isVideoModalOpen} onOpenChange={setIsVideoModalOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {selectedVideo?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedVideo?.description}
            </DialogDescription>
          </DialogHeader>
          
          {selectedVideo?.muxPlaybackId && (
            <VideoPlayer
              playbackId={selectedVideo.muxPlaybackId}
              title={selectedVideo.title}
              autoPlay
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Upload Modal */}
      <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Video</DialogTitle>
            <DialogDescription>
              Share your festival experience with others. Provide a URL to your video.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleUploadSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="videoUrl">Video URL</Label>
              <Input 
                id="videoUrl" 
                name="videoUrl" 
                placeholder="https://example.com/video.mp4"
                required
              />
              <p className="text-xs text-gray-500">
                Provide a publicly accessible URL to your video file (MP4, MOV, etc.)
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="festivalId">Festival</Label>
              <select 
                id="festivalId" 
                name="festivalId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
                defaultValue="1"
              >
                <option value="1">Electric Daisy Carnival</option>
                <option value="2">Tomorrowland</option>
                <option value="3">Coachella</option>
                <option value="4">Ultra Music Festival</option>
              </select>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <Button type="button" variant="outline" onClick={() => setIsUploadModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}