/**
 * Utility functions for WebXR functionality
 */

/**
 * Checks if WebXR is generally supported in the browser
 * @returns Promise<boolean> indicating WebXR support
 */
export async function isWebXRSupported(): Promise<boolean> {
  // Check if navigator.xr exists
  if (!navigator.xr) {
    return false;
  }
  
  // Additional check for WebXR capability
  try {
    // Simply checking if the interface exists
    return typeof navigator.xr !== 'undefined';
  } catch (error) {
    console.error('Error checking WebXR support:', error);
    return false;
  }
}

/**
 * Check if a specific XR mode is supported
 * @param mode The XR mode to check ('immersive-vr', 'immersive-ar', etc.)
 * @returns Promise<boolean> indicating if the mode is supported
 */
export async function isXRModeSupported(mode: string): Promise<boolean> {
  if (!navigator.xr) {
    return false;
  }
  
  try {
    // Using the isSessionSupported method to check for specific session type support
    return await (navigator as any).xr.isSessionSupported(mode);
  } catch (error) {
    console.error(`Error checking ${mode} support:`, error);
    return false;
  }
}

/**
 * Creates a WebGL context suitable for WebXR
 * @param canvas The canvas element to create the context on
 * @returns WebGL rendering context or null if fails
 */
export function createWebGLContext(canvas: HTMLCanvasElement): WebGLRenderingContext | null {
  // Try to get WebGL2 context first, then fall back to WebGL1
  let gl = canvas.getContext('webgl2', { xrCompatible: true }) || 
           canvas.getContext('webgl', { xrCompatible: true });
  
  if (!gl) {
    console.error('WebGL not supported');
    return null;
  }
  
  return gl as WebGLRenderingContext;
}

/**
 * Try to enter XR mode with the given canvas
 * @param mode XR mode to start ('immersive-vr', 'immersive-ar')
 * @param canvas Canvas element to render to
 * @param options Additional XR session options
 * @returns Promise with the session or null
 */
export async function startXRSession(
  mode: string, 
  canvas: HTMLCanvasElement,
  options: any = {}
): Promise<any> {
  if (!navigator.xr) {
    throw new Error('WebXR not supported in this browser');
  }
  
  const supported = await isXRModeSupported(mode);
  if (!supported) {
    throw new Error(`${mode} not supported on this device`);
  }
  
  try {
    // Default required features
    const requiredFeatures = options.requiredFeatures || [];
    
    // Default optional features
    const optionalFeatures = options.optionalFeatures || [];
    
    // Request the XR session
    const session = await (navigator as any).xr.requestSession(mode, {
      requiredFeatures,
      optionalFeatures,
      ...options
    });
    
    // Set up the WebGL context for XR
    const gl = createWebGLContext(canvas);
    if (!gl) {
      throw new Error('Could not create WebGL context');
    }
    
    // Create XR WebGL layer
    const xrGlLayer = new (window as any).XRWebGLLayer(session, gl);
    
    // Update the render state
    await session.updateRenderState({
      baseLayer: xrGlLayer
    });
    
    return {
      session,
      gl,
      xrGlLayer
    };
  } catch (error) {
    console.error('Error starting XR session:', error);
    throw error;
  }
}

/**
 * End an XR session
 * @param session The XR session to end
 */
export async function endXRSession(session: any): Promise<void> {
  if (session) {
    try {
      await session.end();
    } catch (error) {
      console.error('Error ending XR session:', error);
    }
  }
}