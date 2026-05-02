/**
 * Get a stream URL for a playback ID
 * @param playbackId The ID of the playback
 */
export function getStreamUrl(playbackId: string) {
  return `https://stream.mux.com/${playbackId}.m3u8`;
}

/**
 * Get a thumbnail URL for a playback ID
 * @param playbackId The ID of the playback
 * @param time The time of the thumbnail in seconds
 * @param width The width of the thumbnail
 */
export function getThumbnailUrl(playbackId: string, time: number = 0, width: number = 640) {
  return `https://image.mux.com/${playbackId}/thumbnail.jpg?time=${time}&width=${width}`;
}

/**
 * Get a storyboard URL for a playback ID (for video preview on hover/scrub)
 * @param playbackId The ID of the playback
 */
export function getStoryboardUrl(playbackId: string) {
  return `https://image.mux.com/${playbackId}/storyboard.vtt`;
}

/**
 * Get an animated GIF URL for a playback ID
 * @param playbackId The ID of the playback
 * @param time The time of the gif in seconds
 * @param duration The duration of the gif in seconds
 * @param width The width of the gif
 */
export function getGifUrl(playbackId: string, time: number = 0, duration: number = 4, width: number = 640) {
  return `https://image.mux.com/${playbackId}/animated.gif?start=${time}&duration=${duration}&width=${width}`;
}

/**
 * Format bytes to a human readable string
 * @param bytes Number of bytes
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}