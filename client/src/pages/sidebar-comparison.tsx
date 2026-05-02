import React from 'react';
import { Button } from '@/components/ui/button';
import SidebarVisualComparison from '@/components/layout/SidebarVisualComparison';

const SidebarComparisonPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Vibra AI Dashboard Optimization</h1>
          <p className="text-gray-400">
            Comparison of the original sidebar structure vs. the optimized version
          </p>
        </div>
        
        <div className="bg-gray-900/50 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Visual Comparison</h2>
          <SidebarVisualComparison />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-900/50 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Feature Verification</h2>
            <p className="mb-4">All 30 required features are active and accessible in the optimized structure:</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-2 pr-4">Feature</th>
                    <th className="text-left py-2">Status</th>
                    <th className="text-left py-2">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Festival Finder", status: "✅ ACTIVE", location: "Explore Vibes" },
                    { name: "AI Festival Match", status: "✅ ACTIVE", location: "Explore Vibes" },
                    { name: "Festival Recommendations", status: "✅ ACTIVE", location: "Explore Vibes / Chat" },
                    { name: "Outfit Generator", status: "✅ ACTIVE", location: "Fashion Studio" },
                    { name: "Packing List Generator", status: "✅ ACTIVE", location: "Travel Tools" },
                    { name: "Festival Weather", status: "✅ ACTIVE", location: "Travel Tools" },
                    { name: "Book Flights/Hotels", status: "✅ ACTIVE", location: "Travel Tools" },
                    { name: "QR Pass Generator", status: "✅ ACTIVE", location: "Travel Tools / Chat" },
                    { name: "Media Search", status: "✅ ACTIVE", location: "Media Hub" },
                    { name: "AR/VR Experience", status: "✅ ACTIVE", location: "AI Tools" },
                  ].map((feature, index) => (
                    <tr key={index} className="border-b border-gray-800">
                      <td className="py-2 pr-4">{feature.name}</td>
                      <td className="py-2">{feature.status}</td>
                      <td className="py-2">{feature.location}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={3} className="py-2 text-center text-primary">
                      <Button variant="link" className="text-primary">
                        View all 30 features →
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="bg-gray-900/50 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Merged & Reorganized</h2>
            <p className="mb-4">The following tabs have been reorganized or merged:</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-2 pr-4">Original Tab</th>
                    <th className="text-left py-2">Action</th>
                    <th className="text-left py-2">New Location</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Home / Explore", action: "Renamed", location: "Home (top level)" },
                    { name: "Festivals & Events", action: "Merged", location: "Explore Vibes > Festival Finder" },
                    { name: "Festival Videos", action: "Merged", location: "Media Hub > Festival Videos" },
                    { name: "YouTube Search", action: "Merged", location: "Media Hub > YouTube Search" },
                    { name: "Your Experience", action: "Merged", location: "Explore Vibes > AI Festival Match" },
                    { name: "Voice Generator", action: "Merged", location: "AI Tools > Voice Tools" },
                    { name: "Voice Transcription", action: "Merged", location: "AI Tools > Voice Tools" },
                    { name: "AR/VR + Live Mode", action: "Merged", location: "AI Tools > AR/VR Mode" },
                    { name: "Settings", action: "Moved", location: "Account & Rewards > Settings" },
                    { name: "Ask Vibra", action: "Moved", location: "AI Tools > Ask Vibra" },
                  ].map((tab, index) => (
                    <tr key={index} className="border-b border-gray-800">
                      <td className="py-2 pr-4">{tab.name}</td>
                      <td className="py-2">{tab.action}</td>
                      <td className="py-2">{tab.location}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={3} className="py-2 text-center text-primary">
                      <Button variant="link" className="text-primary">
                        View all changes →
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-900/50 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Implementation Steps</h2>
          <ol className="list-decimal list-inside space-y-2 mb-6">
            <li className="pl-2">Replace <code className="bg-gray-800 px-1 rounded">Sidebar.tsx</code> with <code className="bg-gray-800 px-1 rounded">OptimizedSidebar.tsx</code></li>
            <li className="pl-2">Update tab structure in <code className="bg-gray-800 px-1 rounded">App.tsx</code> with the new hierarchical structure</li>
            <li className="pl-2">Add the collapsible component from UI library</li>
            <li className="pl-2">Keep all existing page components and routes</li>
            <li className="pl-2">Add breadcrumb navigation to help with the transition</li>
          </ol>
          
          <div className="flex justify-center gap-4">
            <Button className="bg-primary hover:bg-primary/90">
              Implement Optimized Dashboard
            </Button>
            <Button variant="outline">
              View Full Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarComparisonPage;