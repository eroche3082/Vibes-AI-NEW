import React from 'react';

const SidebarVisualComparison = () => {
  return (
    <div className="flex flex-col md:flex-row w-full gap-8 p-6">
      <div className="w-full md:w-1/2 bg-background rounded-lg shadow-lg p-4 border border-gray-800">
        <h2 className="text-xl font-bold mb-4 text-white border-b border-gray-700 pb-2">Before: Flat Structure</h2>
        <div className="mb-4 p-4 bg-gray-900 rounded-lg">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-md flex items-center justify-center">
              <span className="text-white font-bold">V</span>
            </div>
            <span className="ml-2 font-bold">Vibra AI</span>
          </div>
        </div>
        
        <div className="space-y-2">
          {[
            { name: "Home / Explore", icon: "ri-home-5-line" },
            { name: "Vibra AI Chat", icon: "ri-robot-line" },
            { name: "Festivals & Events", icon: "ri-calendar-event-line" },
            { name: "Festival Videos", icon: "ri-video-line" },
            { name: "YouTube Search", icon: "ri-youtube-line" },
            { name: "Your Experience", icon: "ri-user-heart-line" },
            { name: "Design Your Look", icon: "ri-t-shirt-2-line" },
            { name: "AI Outfit Generator", icon: "ri-shirt-line" },
            { name: "Festival Weather", icon: "ri-cloud-line" },
            { name: "Vision Analysis", icon: "ri-camera-lens-line" },
            { name: "Voice Generator", icon: "ri-voice-recognition-line" },
            { name: "Voice Transcription", icon: "ri-mic-line" },
            { name: "Content Auditor", icon: "ri-shield-check-line" },
            { name: "Shopping Assistant", icon: "ri-shopping-bag-line" },
            { name: "AR/VR + Live Mode", icon: "ri-virtual-reality-line" },
            { name: "WebXR Experiences", icon: "ri-vr-line" },
            { name: "Ask Vibra", icon: "ri-chat-1-line" },
            { name: "Vertex AI 2.5 Pro", icon: "ri-brain-line" },
            { name: "Phase 2 Verification", icon: "ri-checkbox-circle-line" },
            { name: "Settings", icon: "ri-settings-3-line" },
          ].map((item, index) => (
            <div 
              key={index} 
              className={`flex items-center px-4 py-2 rounded-lg ${
                index === 0 ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <i className={`${item.icon} mr-2 text-lg`}></i>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-yellow-500 text-sm">
          <div className="p-2 bg-yellow-500/10 rounded border border-yellow-500/20">
            <h3 className="font-semibold">Issues:</h3>
            <ul className="list-disc list-inside text-xs mt-1 space-y-1">
              <li>20 top-level items create cognitive overload</li>
              <li>Related features scattered throughout list</li>
              <li>No visual hierarchy or grouping</li>
              <li>Difficult to find specific functionality</li>
              <li>Mobile navigation is challenging</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 bg-background rounded-lg shadow-lg p-4 border border-gray-800">
        <h2 className="text-xl font-bold mb-4 text-white border-b border-gray-700 pb-2">After: Optimized Structure</h2>
        <div className="mb-4 p-4 bg-gray-900 rounded-lg">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-md flex items-center justify-center">
              <span className="text-white font-bold">V</span>
            </div>
            <span className="ml-2 font-bold">Vibra AI</span>
          </div>
        </div>
        
        <div className="space-y-2">
          {/* Top level items */}
          <div className="flex items-center px-4 py-2 rounded-lg bg-primary/20 text-primary">
            <i className="ri-home-5-line mr-2 text-lg"></i>
            <span>Home</span>
          </div>
          
          <div className="flex items-center px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-800">
            <i className="ri-robot-line mr-2 text-lg"></i>
            <span>Vibra AI Chat</span>
          </div>
          
          {/* Explore Vibes Group */}
          <div className="mt-4">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 rounded-lg text-gray-200">
              <div className="flex items-center">
                <i className="ri-compass-line mr-2 text-lg"></i>
                <span>Explore Vibes</span>
              </div>
              <i className="ri-arrow-down-s-line"></i>
            </div>
            
            <div className="ml-6 pl-2 border-l border-gray-700 mt-1 space-y-1">
              <div className="flex items-center px-4 py-2 rounded-lg text-gray-300 border-l-2 border-green-500">
                <i className="ri-calendar-event-line mr-2 text-lg"></i>
                <span>Festival Finder</span>
                <span className="ml-auto w-2 h-2 rounded-full bg-green-500"></span>
              </div>
              <div className="flex items-center px-4 py-2 rounded-lg text-gray-300 border-l-2 border-green-500">
                <i className="ri-heart-pulse-line mr-2 text-lg"></i>
                <span>AI Festival Match</span>
                <span className="ml-auto w-2 h-2 rounded-full bg-green-500"></span>
              </div>
              <div className="flex items-center px-4 py-2 rounded-lg text-gray-300">
                <i className="ri-fire-line mr-2 text-lg"></i>
                <span>Trending Festivals</span>
              </div>
            </div>
          </div>
          
          {/* Fashion Studio Group */}
          <div>
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 rounded-lg text-gray-200">
              <div className="flex items-center">
                <i className="ri-palette-line mr-2 text-lg"></i>
                <span>Fashion Studio</span>
              </div>
              <i className="ri-arrow-right-s-line"></i>
            </div>
          </div>
          
          {/* Travel Tools Group */}
          <div>
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 rounded-lg text-gray-200">
              <div className="flex items-center">
                <i className="ri-suitcase-line mr-2 text-lg"></i>
                <span>Travel Tools</span>
              </div>
              <i className="ri-arrow-right-s-line"></i>
            </div>
          </div>
          
          {/* Media Hub Group */}
          <div>
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 rounded-lg text-gray-200">
              <div className="flex items-center">
                <i className="ri-play-circle-line mr-2 text-lg"></i>
                <span>Media Hub</span>
              </div>
              <i className="ri-arrow-right-s-line"></i>
            </div>
          </div>
          
          {/* AI Tools Group */}
          <div>
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 rounded-lg text-gray-200">
              <div className="flex items-center">
                <i className="ri-cpu-line mr-2 text-lg"></i>
                <span>AI Tools</span>
              </div>
              <i className="ri-arrow-right-s-line"></i>
            </div>
          </div>
          
          {/* Account & Rewards Group */}
          <div>
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 rounded-lg text-gray-200">
              <div className="flex items-center">
                <i className="ri-user-star-line mr-2 text-lg"></i>
                <span>Account & Rewards</span>
              </div>
              <i className="ri-arrow-right-s-line"></i>
            </div>
          </div>
        </div>
        
        <div className="mt-4 text-green-500 text-sm">
          <div className="p-2 bg-green-500/10 rounded border border-green-500/20">
            <h3 className="font-semibold">Improvements:</h3>
            <ul className="list-disc list-inside text-xs mt-1 space-y-1">
              <li>Grouped related features into logical categories</li>
              <li>Reduced visual clutter (7 main categories vs 20 items)</li>
              <li>High-priority features visually highlighted</li>
              <li>Collapsible sections improve space utilization</li>
              <li>Mobile-friendly with touch-optimized targets</li>
              <li>All 30 required features remain accessible</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarVisualComparison;