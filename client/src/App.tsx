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
import { useAuthContext } from "@/components/auth/AuthProvider";
import { getOptimizedTabs } from "@/data/optimizedTabs";

// Lazy-loaded components - AI & Tools
const VertexAITestPage = React.lazy(() => import("./pages/vertexai-test"));
const FirebaseAITestPage = React.lazy(() => import("./pages/FirebaseAITest"));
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
const SimpleChatTestPage = React.lazy(() => import("./pages/simple-chat-test"));

// Profile & User Management Pages
const ProfilePage = React.lazy(() => import("./pages/profile"));
const ProfileSettingsPage = React.lazy(() => import("./pages/profile-settings"));
const ProfileHistoryPage = React.lazy(() => import("./pages/profile-history"));
const ProfileBookmarksPage = React.lazy(() => import("./pages/profile-bookmarks"));
const ProfileNotificationsPage = React.lazy(() => import("./pages/profile-notifications"));

// Shopping & Payments
const ShopCheckoutPage = React.lazy(() => import("./pages/shop-checkout"));
const FestivalsMyTicketsPage = React.lazy(() => import("./pages/festivals-my-tickets"));

// Tools & Utilities
const ToolsMapsPage = React.lazy(() => import("./pages/tools-maps"));
const ToolsQRScannerPage = React.lazy(() => import("./pages/tools-qr-scanner"));

// Festival Features
const FestivalsFeedPage = React.lazy(() => import("./pages/festivals-feed"));

// Lazy-loaded components for routes that were previously directly imported
const DeploymentDashboard = React.lazy(() => import("@/pages/deployment-dashboard"));
const StripeHealth = React.lazy(() => import("@/pages/stripe-health"));
const Phase2VerificationPage = React.lazy(() => import("@/pages/phase2-verification"));
const SidebarComparisonPage = React.lazy(() => import("@/pages/sidebar-comparison"));


function Router() {
  const [location] = useLocation();
  const auth = useAuthContext();
  const isAuthenticated = auth.isAuthenticated;
  const [showVibraChat, setShowVibraChat] = useState(false);

  // Get optimized tabs structure from our new hierarchical data
  const optimizedTabs = getOptimizedTabs();

  // Add admin tab if user is authenticated (direct tab, not in the optimized structure)
  const adminTab = {
    path: "/admin",
    label: "Admin Panel",
    icon: "ri-admin-line"
  };

  // Complete tabs list including admin if authenticated
  const allTabs = isAuthenticated ? [...optimizedTabs, adminTab] : optimizedTabs;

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
          <Route path="/firebase-ai-test">
            <Suspense fallback={<div className="p-10 text-center">Loading Firebase AI Logic Test...</div>}>
              <FirebaseAITestPage />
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
          <Route path="/simple-chat-test">
            <Suspense fallback={<div className="p-10 text-center">Loading Simple Chat Test...</div>}>
              <SimpleChatTestPage />
            </Suspense>
          </Route>
          <Route path="/deployment-dashboard">
            <Suspense fallback={<div className="p-10 text-center">Loading Deployment Dashboard...</div>}>
              <DeploymentDashboard />
            </Suspense>
          </Route>
          <Route path="/stripe-health">
            <Suspense fallback={<div className="p-10 text-center">Loading Stripe Health Dashboard...</div>}>
              <StripeHealth />
            </Suspense>
          </Route>
          <Route path="/phase2-verification">
            <Suspense fallback={<div className="p-10 text-center">Loading Phase 2 Verification...</div>}>
              <Phase2VerificationPage />
            </Suspense>
          </Route>
          <Route path="/sidebar-comparison">
            <Suspense fallback={<div className="p-10 text-center">Loading Sidebar Comparison...</div>}>
              <SidebarComparisonPage />
            </Suspense>
          </Route>
          
          {/* Profile Routes */}
          <Route path="/profile">
            <Suspense fallback={<div className="p-10 text-center">Loading Profile...</div>}>
              <ProfilePage />
            </Suspense>
          </Route>
          <Route path="/profile/settings">
            <Suspense fallback={<div className="p-10 text-center">Loading Settings...</div>}>
              <ProfileSettingsPage />
            </Suspense>
          </Route>
          <Route path="/profile/history">
            <Suspense fallback={<div className="p-10 text-center">Loading Activity History...</div>}>
              <ProfileHistoryPage />
            </Suspense>
          </Route>
          <Route path="/profile/bookmarks">
            <Suspense fallback={<div className="p-10 text-center">Loading Bookmarks...</div>}>
              <ProfileBookmarksPage />
            </Suspense>
          </Route>
          <Route path="/profile/notifications">
            <Suspense fallback={<div className="p-10 text-center">Loading Notifications...</div>}>
              <ProfileNotificationsPage />
            </Suspense>
          </Route>
          
          {/* Shopping & Payment Routes */}
          <Route path="/shop/checkout">
            <Suspense fallback={<div className="p-10 text-center">Loading Payment History...</div>}>
              <ShopCheckoutPage />
            </Suspense>
          </Route>
          <Route path="/festivals/my-tickets">
            <Suspense fallback={<div className="p-10 text-center">Loading My Tickets...</div>}>
              <FestivalsMyTicketsPage />
            </Suspense>
          </Route>
          
          {/* Tools & Utilities Routes */}
          <Route path="/tools/maps">
            <Suspense fallback={<div className="p-10 text-center">Loading Travel Planner...</div>}>
              <ToolsMapsPage />
            </Suspense>
          </Route>
          <Route path="/tools/qr-scanner">
            <Suspense fallback={<div className="p-10 text-center">Loading QR Scanner...</div>}>
              <ToolsQRScannerPage />
            </Suspense>
          </Route>
          
          {/* Festival Feed Route */}
          <Route path="/festivals/feed">
            <Suspense fallback={<div className="p-10 text-center">Loading Festival Feed...</div>}>
              <FestivalsFeedPage />
            </Suspense>
          </Route>
          
          <Route component={NotFound} />
        </Switch>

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