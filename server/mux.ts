import Mux from '@mux/mux-node';
import { log } from './vite';

// MUX Configuration
const muxClient = new Mux({
  tokenId: process.env.MUX_ACCESS_TOKEN_ID || '',
  tokenSecret: process.env.MUX_SECRET_KEY || '',
});

// Access the Video API
const Video = muxClient.video;

// Check if MUX credentials are configured
const isMuxConfigured = () => {
  return !!(process.env.MUX_ACCESS_TOKEN_ID && process.env.MUX_SECRET_KEY);
};

/**
 * Create a new asset in MUX
 * @param url The URL of the video file to upload
 * @param title The title of the video
 */
export async function createMuxAsset(url: string, title: string) {
  if (!isMuxConfigured()) {
    log('MUX credentials not configured', 'mux');
    throw new Error('MUX credentials not configured');
  }

  try {
    const asset = await Video.assets.create({
      input: [{ url }],
      playback_policy: ['public'],
      mp4_support: 'standard',
      normalize_audio: true,
      passthrough: title,
    });

    log(`Created MUX asset: ${asset.id}`, 'mux');
    return asset;
  } catch (error) {
    log(`Error creating MUX asset: ${error}`, 'mux');
    throw error;
  }
}

/**
 * Get a MUX asset by its ID
 * @param assetId The ID of the asset to retrieve
 */
export async function getMuxAsset(assetId: string) {
  if (!isMuxConfigured()) {
    log('MUX credentials not configured', 'mux');
    throw new Error('MUX credentials not configured');
  }

  try {
    const asset = await Video.assets.retrieve(assetId);
    return asset;
  } catch (error) {
    log(`Error retrieving MUX asset: ${error}`, 'mux');
    throw error;
  }
}

/**
 * Delete a MUX asset by its ID
 * @param assetId The ID of the asset to delete
 */
export async function deleteMuxAsset(assetId: string) {
  if (!isMuxConfigured()) {
    log('MUX credentials not configured', 'mux');
    throw new Error('MUX credentials not configured');
  }

  try {
    await Video.assets.delete(assetId);
    log(`Deleted MUX asset: ${assetId}`, 'mux');
    return true;
  } catch (error) {
    log(`Error deleting MUX asset: ${error}`, 'mux');
    throw error;
  }
}

/**
 * Create a playback ID for a MUX asset
 * @param assetId The ID of the asset
 */
export async function createPlaybackId(assetId: string) {
  if (!isMuxConfigured()) {
    log('MUX credentials not configured', 'mux');
    throw new Error('MUX credentials not configured');
  }

  try {
    const result = await Video.playbackIds.create({
      asset_id: assetId,
      policy: 'public',
    });
    
    log(`Created MUX playback ID: ${result.id} for asset ${assetId}`, 'mux');
    return result;
  } catch (error) {
    log(`Error creating MUX playback ID: ${error}`, 'mux');
    throw error;
  }
}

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

export { Video, isMuxConfigured };