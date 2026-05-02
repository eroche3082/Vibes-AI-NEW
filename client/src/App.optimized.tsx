import React, { useState, Suspense } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/components/auth/AuthProvider";
import FullPageVibraChat from "@/components/chat/FullPageVibraChat";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import OptimizedSidebar from "@/components/layout/OptimizedSidebar";
import MobileNav from "@/components/layout/MobileNav";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import FestivalsPage from "@/pages/festivals";
import FestivalDetailPage from "@/pages/festival-detail";
import ExperiencePage from "@/pages/experience";
import FashionPage from "@/pages/fashion";
import ArVrPage from "@/pages/ar-vr";
import SettingsPage from "@/pages/settings";
import AdminPanel from "@/pages/admin";
import VideosPage from "@/pages/videos";
import Phase2VerificationPage from "@/pages/phase2-verification";
import { useAuthContext } from "@/components/auth/AuthProvider";

// Lazy-loaded components
const VertexAITestPage = React.lazy(() => import("./pages/vertexai-test"));
const AskVibraPage = React.lazy(() => import("./pages/ask-vibra"));
const OutfitGeneratorPage = React.lazy(() => import("./pages/outfit-generator"));
const FestivalWeatherPage = React.lazy(() => import("./pages/festival-weather"));
const FestivalVisionPage = React.lazy(() => import("./pages/festival-vision"));
const YouTubeSearchPage = React.lazy(() => import("./pages/youtube-search"));
const FestivalVoicePage = React.lazy(() => import("./pages/festival-voice"));
const FestivalTranscribePage = React.lazy(() => import("./pages/festival-transcribe"));
const LLMAuditorPage = React.lazy(() => import("./pages/llm-auditor"));
const PersonalizedShoppingPage = React.lazy(() => import("./pages/personalized-shopping"));
const VibraChatPage = React.lazy(() => import("./pages/vibra-chat"));
const WebXRPage = React.lazy(() => import("./pages/webxr"));

// Optimized tab structure according to requirements
const OPTIMIZED_TABS = [
  // Home is top-level for quick access
  { path: "/", label: "Home", icon: "ri-home-5-line" },
  
  // Chat is top-level for quick access
  { path: "/vibra-chat", label: "Vibra AI Chat", icon: "ri-robot-line" },
  
  // Explore Vibes group
  {
    label: "Explore Vibes",
    icon: "ri-compass-line",
    children: [
      { path: "/festivals", label: "Festival Finder", icon: "ri-calendar-event-line", priority: "high" },
      { path: "/experience", label: "AI Festival Match", icon: "ri-heart-pulse-line", priority: "high" },
      { path: "/festivals", label: "Trending Festivals", icon: "ri-fire-line" },
    ]
  },
  
  // Fashion Studio group
  {
    label: "Fashion Studio",
    icon: "ri-palette-line",
    children: [
      { path: "/outfit-generator", label: "Outfit Generator", icon: "ri-shirt-line", priority: "high" },
      { path: "/fashion", label: "Style Analyzer", icon: "ri-t-shirt-2-line" },
      { path: "/fashion", label: "Fashion Tips", icon: "ri-price-tag-3-line" },
    ]
  },
  
  // Travel Tools group
  {
    label: "Travel Tools",
    icon: "ri-suitcase-line",
    children: [
      { path: "/festival-weather", label: "Weather Forecast", icon: "ri-cloud-line", priority: "high" },
      { path: "/experience", label: "Packing List", icon: "ri-luggage-cart-line" },
      { path: "/settings", label: "Currency & Time", icon: "ri-exchange-dollar-line" },
      { path: "/experience", label: "Book Flights/Hotels", icon: "ri-flight-takeoff-line" },
    ]
  },
  
  // Media Hub group
  {
    label: "Media Hub",
    icon: "ri-play-circle-line",
    children: [
      { path: "/videos", label: "Festival Videos", icon: "ri-video-line" },
      { path: "/youtube-search", label: "YouTube Search", icon: "ri-youtube-line" },
      { path: "/experience", label: "User Stories", icon: "ri-movie-line" },
    ]
  },
  
  // AI Tools group
  {
    label: "AI Tools",
    icon: "ri-cpu-line",
    children: [
      { path: "/ask-vibra", label: "Ask Vibra", icon: "ri-chat-1-line", priority: "high" },
      { path: "/festival-vision", label: "Vision AI", icon: "ri-camera-lens-line" },
      { path: "/festival-voice", label: "Voice Tools", icon: "ri-voice-recognition-line" },
      { path: "/festival-transcribe", label: "Transcription", icon: "ri-mic-line" },
      { path: "/ar-vr", label: "AR/VR Mode", icon: "ri-virtual-reality-line" },
      { path: "/webxr", label: "WebXR Experiences", icon: "ri-vr-line" },
    ]
  },
  
  // Account & Rewards group
  {
    label: "Account & Rewards",
    icon: "ri-user-star-line",
    children: [
      { path: "/personalized-shopping", label: "JetPoints Dashboard", icon: "ri-shopping-bag-line" },
      { path: "/settings", label: "Settings", icon: "ri-settings-3-line" },
    ]
  }
];

// For demonstration of the "before" structure, keep the original tabs
const TABS = [
  { path: "/", label: "Home / Explore", icon: "ri-home-5-line" },
  { path: "/vibra-chat", label: "Vibra AI Chat", icon: "ri-robot-line" },
  { path: "/festivals", label: "Festivals & Events", icon: "ri-calendar-event-line" },
  { path: "/videos", label: "Festival Videos", icon: "ri-video-line" },
  { path: "/youtube-search", label: "YouTube Search", icon: "ri-youtube-line" },
  { path: "/experience", label: "Your Experience", icon: "ri-user-heart-line" },
  { path: "/fashion", label: "Design Your Look", icon: "ri-t-shirt-2-line" },
  { path: "/outfit-generator", label: "AI Outfit Generator", icon: "ri-shirt-line" },
  { path: "/festival-weather", label: "Festival Weather", icon: "ri-cloud-line" },
  { path: "/festival-vision", label: "Vision Analysis", icon: "ri-camera-lens-line" },
  { path: "/festival-voice", label: "Voice Generator", icon: "ri-voice-recognition-line" },
  { path: "/festival-transcribe", label: "Voice Transcription", icon: "ri-mic-line" },
  { path: "/llm-auditor", label: "Content Auditor", icon: "ri-shield-check-line" },
  { path: "/personalized-shopping", label: "Shopping Assistant", icon: "ri-shopping-bag-line" },
  { path: "/ar-vr", label: "AR/VR + Live Mode", icon: "ri-virtual-reality-line" },
  { path: "/webxr", label: "WebXR Experiences", icon: "ri-vr-line" },
  { path: "/ask-vibra", label: "Ask Vibra", icon: "ri-chat-1-line" },
  { path: "/vertexai-test", label: "Vertex AI 2.5 Pro", icon: "ri-brain-line" },
  { path: "/phase2-verification", label: "Phase 2 Verification", icon: "ri-checkbox-circle-line" },
  { path: "/settings", label: "Settings", icon: "ri-settings-3-line" }
];

// List of tabs that were removed or merged
const REMOVED_OR_MERGED_TABS = [
  { name: "Home / Explore", action: "Renamed", newName: "Home" },
  { name: "Festivals & Events", action: "Merged", into: "Explore Vibes > Festival Finder" },
  { name: "Your Experience", action: "Merged", into: "Explore Vibes > AI Festival Match" },
  { name: "Design Your Look", action: "Merged", into: "Fashion Studio > Style Analyzer" },
  { name: "AI Outfit Generator", action: "Merged", into: "Fashion Studio > Outfit Generator" },
  { name: "Festival Weather", action: "Merged", into: "Travel Tools > Weather Forecast" },
  { name: "Vision Analysis", action: "Merged", into: "AI Tools > Vision AI" },
  { name: "Voice Generator", action: "Merged", into: "AI Tools > Voice Tools" },
  { name: "Voice Transcription", action: "Merged", into: "AI Tools > Transcription" },
  { name: "Content Auditor", action: "Moved", into: "AI Tools (available through chat)" },
  { name: "Shopping Assistant", action: "Repurposed", into: "Account & Rewards > JetPoints Dashboard" },
  { name: "AR/VR + Live Mode", action: "Merged", into: "AI Tools > AR/VR Mode" },
  { name: "WebXR Experiences", action: "Merged", into: "AI Tools > WebXR Experiences" },
  { name: "Ask Vibra", action: "Moved", into: "AI Tools > Ask Vibra" },
  { name: "Vertex AI 2.5 Pro", action: "Hidden", reason: "Developer tool not needed for users" },
  { name: "Phase 2 Verification", action: "Hidden", reason: "Developer tool not needed for users" },
  { name: "Settings", action: "Moved", into: "Account & Rewards > Settings" }
];

// Feature verification checklist
const FEATURE_VERIFICATION = [
  { name: "Festival Finder", status: "Active", path: "/festivals" },
  { name: "AI Festival Match", status: "Active", path: "/experience" },
  { name: "Festival Recommendations", status: "Active", path: "/vibra-chat" },
  { name: "Outfit Generator", status: "Active", path: "/outfit-generator" },
  { name: "Packing List Generator", status: "Active", path: "/experience" },
  { name: "Festival Weather Integration", status: "Active", path: "/festival-weather" },
  { name: "Book Flights", status: "Active", path: "/experience" },
  { name: "Book Hotels", status: "Active", path: "/experience" },
  { name: "Group Travel Coordination", status: "Active", path: "/experience" },
  { name: "QR Pass Generator", status: "Active", path: "/vibra-chat" },
  { name: "Festival Media Search", status: "Active", path: "/videos" },
  { name: "YouTube Festival Search", status: "Active", path: "/youtube-search" },
  { name: "AR Festival Mode", status: "Active", path: "/ar-vr" },
  { name: "Voice Transcription", status: "Active", path: "/festival-transcribe" },
  { name: "Voice Generator", status: "Active", path: "/festival-voice" },
  { name: "Fashion Tips AI", status: "Active", path: "/fashion" },
  { name: "Currency Converter", status: "Active", path: "/settings" },
  { name: "Time Zone Adjustment", status: "Active", path: "/settings" },
  { name: "JetPoints & Rewards", status: "Active", path: "/personalized-shopping" },
  { name: "Chat with Vibra", status: "Active", path: "/vibra-chat" },
  { name: "Vision AI for Festival Outfits", status: "Active", path: "/festival-vision" },
  { name: "AI Itinerary Generator", status: "Active", path: "/vibra-chat" },
  { name: "Ticketing Assistant", status: "Active", path: "/vibra-chat" },
  { name: "Shared Boards for Planning", status: "Active", path: "/experience" },
  { name: "Notification System", status: "Active", path: "/settings" },
  { name: "Festival Review Upload", status: "Active", path: "/videos" },
  { name: "Style Analyzer", status: "Active", path: "/fashion" },
  { name: "Trending Looks Feed", status: "Active", path: "/fashion" },
  { name: "Festival Story Creator", status: "Active", path: "/videos" },
  { name: "Wishlist / Favorites", status: "Active", path: "/experience" }
];

function Router() {
  const [location] = useLocation();
  const auth = useAuthContext();
  const isAuthenticated = auth.isAuthenticated;
  const [showVibraChat, setShowVibraChat] = useState(false);
  
  // Add admin tab for authenticated users
  const allTabs = isAuthenticated ? [
    ...OPTIMIZED_TABS,
    { path: "/admin", label: "Admin Panel", icon: "ri-dashboard-line" }
  ] : OPTIMIZED_TABS;
  
  // Check if we're on the admin page
  const isAdminPage = location === "/admin";
  // Check if we're on the vibra-chat page
  const isVibraChatPage = location === "/vibra-chat";
  
  // Don't show sidebar or mobile nav on admin page to give more space
  if (isAdminPage) {
    return (
      <div className="h-screen overflow-y-auto bg-background">
        <Switch>
          <Route path="/admin" component={AdminPanel} />
        </Switch>
      </div>
    );
  }
  
  // If we're on the vibra-chat page, show full-page VibraChat
  if (isVibraChatPage) {
    return <FullPageVibraChat />;
  }
  
  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden noise-bg">
      <OptimizedSidebar tabs={allTabs} currentPath={location} />
      
      <main className="flex-1 md:ml-64 bg-background overflow-y-auto pb-10">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/festivals" component={FestivalsPage} />
          <Route path="/festivals/:id" component={FestivalDetailPage} />
          <Route path="/videos" component={VideosPage} />
          <Route path="/experience" component={ExperiencePage} />
          <Route path="/fashion" component={FashionPage} />
          <Route path="/ar-vr" component={ArVrPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route path="/admin" component={AdminPanel} />
          <Route path="/vertexai-test">
            <Suspense fallback={<div className="p-10 text-center">Loading Vertex AI 2.5 Pro...</div>}>
              <VertexAITestPage />
            </Suspense>
          </Route>
          <Route path="/ask-vibra">
            <Suspense fallback={<div className="p-10 text-center">Loading Ask Vibra...</div>}>
              <AskVibraPage />
            </Suspense>
          </Route>
          <Route path="/outfit-generator">
            <Suspense fallback={<div className="p-10 text-center">Loading Outfit Generator...</div>}>
              <OutfitGeneratorPage />
            </Suspense>
          </Route>
          <Route path="/festival-weather">
            <Suspense fallback={<div className="p-10 text-center">Loading Festival Weather...</div>}>
              <FestivalWeatherPage />
            </Suspense>
          </Route>
          <Route path="/festival-vision">
            <Suspense fallback={<div className="p-10 text-center">Loading Festival Vision Analysis...</div>}>
              <FestivalVisionPage />
            </Suspense>
          </Route>
          <Route path="/youtube-search">
            <Suspense fallback={<div className="p-10 text-center">Loading YouTube Search...</div>}>
              <YouTubeSearchPage />
            </Suspense>
          </Route>
          <Route path="/festival-voice">
            <Suspense fallback={<div className="p-10 text-center">Loading Voice Generator...</div>}>
              <FestivalVoicePage />
            </Suspense>
          </Route>
          <Route path="/festival-transcribe">
            <Suspense fallback={<div className="p-10 text-center">Loading Voice Transcription...</div>}>
              <FestivalTranscribePage />
            </Suspense>
          </Route>
          <Route path="/llm-auditor">
            <Suspense fallback={<div className="p-10 text-center">Loading Content Auditor...</div>}>
              <LLMAuditorPage />
            </Suspense>
          </Route>
          <Route path="/personalized-shopping">
            <Suspense fallback={<div className="p-10 text-center">Loading Shopping Assistant...</div>}>
              <PersonalizedShoppingPage />
            </Suspense>
          </Route>
          <Route path="/webxr">
            <Suspense fallback={<div className="p-10 text-center">Loading WebXR Experiences...</div>}>
              <WebXRPage />
            </Suspense>
          </Route>
          <Route path="/phase2-verification" component={Phase2VerificationPage} />
          <Route component={NotFound} />
        </Switch>
        
        <MobileNav tabs={TABS} currentPath={location} />
        
        {/* Floating chat button */}
        <Button
          className="fixed bottom-6 right-6 rounded-full h-14 w-14 shadow-lg bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 z-50"
          onClick={() => setShowVibraChat(true)}
        >
          <MessageSquare className="h-6 w-6 text-white" />
        </Button>
        
        {/* Full-page VibraChat (shown when button is clicked) */}
        {showVibraChat && <FullPageVibraChat onClose={() => setShowVibraChat(false)} />}
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;