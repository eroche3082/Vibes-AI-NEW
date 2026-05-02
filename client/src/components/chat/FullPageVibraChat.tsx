import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Mic, 
  Send, 
  Loader2, 
  X, 
  RefreshCw, 
  ZapIcon, 
  Camera,
  QrCode,
  Menu,
  MessageSquare,
  Music,
  Calendar,
  MapPin,
  User,
  Users,
  Ticket,
  CloudLightning,
  Image as ImageIcon,
  Video,
  Headphones,
  Share2,
  Settings,
  Radio,
} from 'lucide-react';
import MusicPlayer from '@/components/music/MusicPlayer';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { PaymentChatWidget } from './PaymentChatWidget';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";

// Interfaces for our data structures
interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  pending?: boolean;
  error?: boolean;
  actions?: {
    type: string;
    label: string;
    data?: any;
  }[];
  visualContent?: {
    type: 'image' | 'video' | 'card' | 'buttons' | 'product' | 'music-player';
    data: any;
  };
}

interface Feature {
  id: string;
  name: string;
  description: string;
  endpoint?: string;
  available: boolean;
  icon?: React.ReactNode;
}

interface UserProfile {
  name?: string;
  email?: string;
  language: string;
  preferences: {
    musicGenres: string[];
    stylePreferences: string[];
    festivalGoals: string[];
    travelLocation?: string;
    mood?: string;
    budget?: string;
    friendsAttending?: string;
  };
  onboardingComplete: boolean;
}

// Available features for the system
const AVAILABLE_FEATURES: Feature[] = [
  {
    id: 'music-player',
    name: 'Music Player',
    description: 'Listen to music and radio from multiple platforms',
    endpoint: '/api/music',
    available: true,
    icon: <Music className="h-5 w-5" />
  },
  {
    id: 'festival-finder',
    name: 'Festival Finder',
    description: 'Find festivals by vibe, artist, date, or location',
    endpoint: '/api/festivals',
    available: true,
    icon: <Radio className="h-5 w-5" />
  },
  {
    id: 'outfit-generator',
    name: 'Outfit Generator',
    description: 'Generate personalized festival outfit recommendations',
    endpoint: '/api/ai/vertex/outfit',
    available: true,
    icon: <User className="h-5 w-5" />
  },
  {
    id: 'festival-weather',
    name: 'Weather Forecast',
    description: 'Get weather information for festivals',
    endpoint: '/api/ai/weather-recommendations',
    available: true,
    icon: <CloudLightning className="h-5 w-5" />
  },
  {
    id: 'image-upload',
    name: 'Image Upload',
    description: 'Upload pictures or inspiration',
    endpoint: '/api/vision/analyze-image',
    available: true,
    icon: <ImageIcon className="h-5 w-5" />
  },
  {
    id: 'friend-finder',
    name: 'Friend Finder',
    description: 'Find friends attending the same events',
    endpoint: '/api/social/friends',
    available: true,
    icon: <Users className="h-5 w-5" />
  },
  {
    id: 'voice-memory',
    name: 'Voice Memory',
    description: 'Record and access voice memories',
    endpoint: '/api/speech-to-text',
    available: true,
    icon: <Mic className="h-5 w-5" />
  },
  {
    id: 'booking-manager',
    name: 'Booking Manager',
    description: 'Confirm and modify your bookings',
    endpoint: '/api/bookings',
    available: true,
    icon: <Calendar className="h-5 w-5" />
  },
  {
    id: 'qr-share',
    name: 'Vibe QR Share',
    description: 'Share your vibe code via QR',
    endpoint: '/api/qr',
    available: true,
    icon: <QrCode className="h-5 w-5" />
  },
  {
    id: 'calendar-sync',
    name: 'Calendar Sync',
    description: 'Sync your events to your calendar',
    endpoint: '/api/calendar',
    available: true,
    icon: <Calendar className="h-5 w-5" />
  },
  {
    id: 'live-stream',
    name: 'Live Streams',
    description: 'Access live streams of events',
    endpoint: '/api/streams',
    available: true,
    icon: <Video className="h-5 w-5" />
  },
  {
    id: 'ar-vr-mode',
    name: 'AR/VR Mode',
    description: 'Activate augmented or virtual reality for live events',
    endpoint: '/api/ar-vr',
    available: true,
    icon: <Headphones className="h-5 w-5" />
  },
  {
    id: 'youtube-search',
    name: 'Festival Videos',
    description: 'Search for festival videos on YouTube',
    endpoint: '/api/youtube/search',
    available: true,
    icon: <Video className="h-5 w-5" />
  },
  {
    id: 'connect-users',
    name: 'Connect Users',
    description: 'Connect with users based on your vibe',
    endpoint: '/api/connect',
    available: true,
    icon: <Share2 className="h-5 w-5" />
  },
  {
    id: 'payment-intent',
    name: 'VibraShop',
    description: 'Purchase festival merchandise and products',
    endpoint: '/api/products',
    available: true,
    icon: <Ticket className="h-5 w-5" />
  },
  {
    id: 'ticket-booking',
    name: 'Ticket Booking',
    description: 'Book tickets for music festivals',
    endpoint: '/api/tickets',
    available: true,
    icon: <Ticket className="h-5 w-5" />
  },
  {
    id: 'ask-vibra',
    name: 'Ask Vibra',
    description: 'Get answers to questions about music festivals and more',
    endpoint: '/api/ai/vertex/message',
    available: true,
    icon: <MessageSquare className="h-5 w-5" />
  }
];

// Onboarding questions for new users
const ONBOARDING_QUESTIONS = [
  {
    id: 'name',
    question: "What's your name?",
    field: 'name'
  },
  {
    id: 'email',
    question: "What's your email address?",
    field: 'email'
  },
  {
    id: 'language',
    question: "Do you prefer English? If not, which language would you prefer?",
    field: 'language'
  },
  {
    id: 'musicGenres',
    question: "What are your favorite music genres? (Select multiple if you'd like)",
    field: 'musicGenres',
    options: ['Electronic', 'Hip Hop', 'Rock', 'Pop', 'Indie', 'Jazz', 'Classical', 'Metal', 'Reggae', 'Country', 'R&B', 'Folk']
  },
  {
    id: 'stylePreferences',
    question: "What's your style preference for festival outfits?",
    field: 'stylePreferences',
    options: ['Bohemian', 'Edgy', 'Minimalist', 'Colorful', 'Vintage', 'Futuristic', 'Casual', 'Luxury']
  },
  {
    id: 'festivalGoals',
    question: "What are your main goals for attending festivals?",
    field: 'festivalGoals',
    options: ['See favorite artists', 'Discover new music', 'Meet people', 'Experience the atmosphere', 'Take photos', 'Dance all night', 'Relax and enjoy']
  },
  {
    id: 'travelLocation',
    question: "Where are you typically traveling from to attend festivals?",
    field: 'travelLocation'
  },
  {
    id: 'mood',
    question: "What kind of mood or experience are you looking for at festivals?",
    field: 'mood',
    options: ['Energetic', 'Relaxed', 'Spiritual', 'Social', 'Adventurous', 'Immersive', 'Creative']
  },
  {
    id: 'budget',
    question: "What's your typical budget for festival experiences?",
    field: 'budget',
    options: ['Budget-friendly', 'Mid-range', 'Luxury', 'VIP', 'No limits']
  },
  {
    id: 'friendsAttending',
    question: "Do you typically attend festivals with friends or solo?",
    field: 'friendsAttending',
    options: ['With friends', 'Solo', 'Mixture of both', 'Looking to make friends there']
  }
];

// Helper function to generate unique IDs
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

interface FullPageVibraChatProps {
  onClose?: () => void;
}

export default function FullPageVibraChat({ onClose }: FullPageVibraChatProps = {}) {
  // State for messages and input
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isFullPageMode, setIsFullPageMode] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('chat');
  const [showPaymentWidget, setShowPaymentWidget] = useState(false);
  const [userId, setUserId] = useState<number>(1); // Default user ID for demo purposes
  const [isFirstVisit, setIsFirstVisit] = useState(true);
  const [currentOnboardingIndex, setCurrentOnboardingIndex] = useState(0);
  const [onboardingProgress, setOnboardingProgress] = useState(0);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    language: 'English',
    preferences: {
      musicGenres: [],
      stylePreferences: [],
      festivalGoals: [],
    },
    onboardingComplete: false
  });
  
  // Refs for functionality
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  const { toast } = useToast();
  
  // Initialize chat with welcome message
  useEffect(() => {
    if (isFirstVisit) {
      // First message introducing Vibra AI
      const welcomeMessage: Message = {
        id: 'welcome',
        role: 'assistant',
        content: "Hi there! I'm Vibra, your festival companion powered by Vertex AI 2.5 Pro. I can help you discover festivals, recommend outfits, check weather, find friends, and much more. Let's get started with a few questions to personalize your experience.",
        timestamp: new Date(),
        actions: [
          { type: 'suggestion', label: 'Start Onboarding' },
          { type: 'suggestion', label: 'Skip for Now' }
        ]
      };
      
      setMessages([welcomeMessage]);
      
      // If we're using onboarding, add the first question
      if (currentOnboardingIndex === 0 && !userProfile.onboardingComplete) {
        setTimeout(() => {
          const firstQuestion = ONBOARDING_QUESTIONS[0];
          const questionMessage: Message = {
            id: generateId(),
            role: 'assistant',
            content: firstQuestion.question,
            timestamp: new Date(),
            actions: firstQuestion.options 
              ? firstQuestion.options.map(option => ({ type: 'suggestion', label: option })) 
              : []
          };
          setMessages(prev => [...prev, questionMessage]);
        }, 1000);
      }
    }
  }, [isFirstVisit]);
  
  // Auto scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Handle onboarding progress
  useEffect(() => {
    if (currentOnboardingIndex > 0) {
      const progress = Math.min(100, (currentOnboardingIndex / ONBOARDING_QUESTIONS.length) * 100);
      setOnboardingProgress(progress);
    }
  }, [currentOnboardingIndex]);
  
  // Main function to handle sending messages
  const handleSendMessage = async () => {
    if (!input.trim() && !isRecording) return;
    
    // Create user message
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };
    
    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    // If in onboarding mode, handle the response to onboarding questions
    if (!userProfile.onboardingComplete && currentOnboardingIndex < ONBOARDING_QUESTIONS.length) {
      handleOnboardingResponse(userMessage.content);
      return;
    }
    
    // Create pending assistant message for normal chat
    const pendingId = generateId();
    const pendingMessage: Message = {
      id: pendingId,
      role: 'assistant',
      content: '...',
      timestamp: new Date(),
      pending: true
    };
    
    setMessages(prev => [...prev, pendingMessage]);
    setIsProcessing(true);
    
    try {
      // Get previous messages for context (limit to last 10 for performance)
      const messageHistory = messages
        .filter(msg => msg.role === 'user' || msg.role === 'assistant')
        .slice(-10)
        .map(msg => ({
          role: msg.role,
          content: msg.content
        }));
      
      // Process the user's request using the Vibra AI Chat API
      const response = await fetch('/api/vibra-chat/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          history: messageHistory
        }),
      });
      
      if (!response.ok) {
        throw new Error(`API responded with status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Process the user's request and determine the appropriate action
      const matchedFeature = matchFeatureFromMessage(userMessage.content);
      
      // Generate action suggestions based on the response and matched feature
      let actions: any[] = [];
      
      if (matchedFeature) {
        // Add relevant actions based on the feature
        if (matchedFeature.id === 'music-player') {
          actions = [
            { type: 'suggestion', label: 'Play some festival music' },
            { type: 'suggestion', label: 'Find EDM radio stations' }
          ];
          
          // Set up visual content for the completionMessage
          const completionMessage = {
            ...pendingMessage,
            pending: false,
            content: data.response,
            actions: actions,
            visualContent: {
              type: 'music-player' as const,
              data: { component: 'music-player' }
            }
          };
          
          // Update the message with content
          setMessages(prev => prev.map(msg => 
            msg.id === pendingMessage.id ? completionMessage : msg
          ));
          
          setIsProcessing(false);
          return; // Exit early as we've handled this message
        } else if (matchedFeature.id === 'outfit-generator') {
          actions = [
            { type: 'link', label: 'View full outfit recommendations', data: { route: '/outfit-generator' } },
            { type: 'suggestion', label: 'What should I wear to a desert festival?' }
          ];
        } else if (matchedFeature.id === 'youtube-search') {
          actions = [
            { type: 'link', label: 'View all videos', data: { route: '/youtube-search' } },
            { type: 'suggestion', label: 'Find Tomorrowland highlights' }
          ];
        } else if (matchedFeature.id === 'festival-weather') {
          actions = [
            { type: 'link', label: 'View detailed weather', data: { route: '/festival-weather' } },
            { type: 'suggestion', label: 'What should I wear in rainy weather?' }
          ];
        } else if (matchedFeature.id === 'image-upload') {
          actions = [
            { type: 'link', label: 'Upload a festival photo', data: { route: '/festival-vision' } },
          ];
        } else if (matchedFeature.id === 'payment-intent' || matchedFeature.id === 'ticket-booking') {
          // Show payment widget with delay to ensure UI is updated properly
          setTimeout(() => {
            setShowPaymentWidget(true);
          }, 500);
          
          actions = [
            { type: 'suggestion', label: 'Show me festival merchandise' },
            { type: 'suggestion', label: 'I want to buy a VIP package' }
          ];
        } else if (matchedFeature.id === 'friend-finder') {
          actions = [
            { type: 'link', label: 'Find festival friends', data: { route: '/friends' } },
            { type: 'suggestion', label: "Who's going to EDC Las Vegas?" }
          ];
        }
      } else {
        // Add generic actions
        actions = [
          { type: 'suggestion', label: 'Find festivals near me' },
          { type: 'suggestion', label: 'Help me choose an outfit' }
        ];
      }
      
      // Update the pending message with the actual response from Vertex AI
      setMessages(prev => 
        prev.map(message => 
          message.id === pendingMessage.id 
            ? { 
                ...message, 
                content: data.response || "I apologize, but I was unable to generate a response.", 
                pending: false,
                actions: actions
              } 
            : message
        )
      );
    } catch (error) {
      console.error('Error processing message:', error);
      
      // Update the pending message to show the error
      setMessages(prev => 
        prev.map(message => 
          message.id === pendingMessage.id 
            ? { 
                ...message, 
                content: 'Sorry, I encountered an error while processing your request. Please try again.', 
                pending: false,
                error: true
              } 
            : message
        )
      );
      
      toast({
        title: 'Error',
        description: 'Failed to process your request. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  // Handle response to onboarding questions
  const handleOnboardingResponse = (response: string) => {
    const currentQuestion = ONBOARDING_QUESTIONS[currentOnboardingIndex];
    let nextIndex = currentOnboardingIndex + 1;
    
    // Update user profile based on response
    if (currentQuestion.field === 'name') {
      setUserProfile(prev => ({ ...prev, name: response }));
    } else if (currentQuestion.field === 'email') {
      setUserProfile(prev => ({ ...prev, email: response }));
    } else if (currentQuestion.field === 'language') {
      // Handle language preference
      let language = 'English';
      if (response.toLowerCase() !== 'yes' && response.toLowerCase() !== 'english') {
        language = response;
      }
      setUserProfile(prev => ({ ...prev, language }));
    } else if (currentQuestion.field === 'musicGenres') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          musicGenres: [...prev.preferences.musicGenres, response]
        }
      }));
    } else if (currentQuestion.field === 'stylePreferences') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          stylePreferences: [...prev.preferences.stylePreferences, response]
        }
      }));
    } else if (currentQuestion.field === 'festivalGoals') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          festivalGoals: [...prev.preferences.festivalGoals, response]
        }
      }));
    } else if (currentQuestion.field === 'travelLocation') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          travelLocation: response
        }
      }));
    } else if (currentQuestion.field === 'mood') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          mood: response
        }
      }));
    } else if (currentQuestion.field === 'budget') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          budget: response
        }
      }));
    } else if (currentQuestion.field === 'friendsAttending') {
      setUserProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          friendsAttending: response
        }
      }));
    }
    
    // Move to next question or complete onboarding
    if (nextIndex < ONBOARDING_QUESTIONS.length) {
      setCurrentOnboardingIndex(nextIndex);
      
      setTimeout(() => {
        const nextQuestion = ONBOARDING_QUESTIONS[nextIndex];
        const questionMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: nextQuestion.question,
          timestamp: new Date(),
          actions: nextQuestion.options 
            ? nextQuestion.options.map(option => ({ type: 'suggestion', label: option })) 
            : []
        };
        setMessages(prev => [...prev, questionMessage]);
      }, 500);
    } else {
      // Onboarding complete
      setUserProfile(prev => ({ ...prev, onboardingComplete: true }));
      
      // Add completion message
      setTimeout(() => {
        const completionMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: `Great! Thanks for sharing your preferences, ${userProfile.name || 'friend'}. I'll use this information to personalize your festival experience. What would you like to explore first?`,
          timestamp: new Date(),
          actions: [
            { type: 'suggestion', label: 'Find festivals near me' },
            { type: 'suggestion', label: 'Recommend an outfit' },
            { type: 'suggestion', label: 'Check upcoming events' }
          ]
        };
        setMessages(prev => [...prev, completionMessage]);
      }, 500);
    }
  };
  
  // Function to match user message to specific features
  const matchFeatureFromMessage = (message: string): Feature | null => {
    const lowerMessage = message.toLowerCase();
    
    // Match music player queries
    if (lowerMessage.includes('music player') || 
        lowerMessage.includes('play music') || 
        lowerMessage.includes('listen to music') || 
        lowerMessage.includes('radio') || 
        lowerMessage.includes('spotify') || 
        lowerMessage.includes('apple music') || 
        lowerMessage.includes('soundcloud') || 
        lowerMessage.includes('play song') || 
        lowerMessage.includes('playlist') || 
        lowerMessage.includes('music streaming') ||
        lowerMessage.includes('dj') ||
        lowerMessage.includes('track')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'music-player') || null;
    }
    
    // Match outfit related queries
    if (lowerMessage.includes('outfit') || lowerMessage.includes('wear') || lowerMessage.includes('fashion') || lowerMessage.includes('clothing')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'outfit-generator') || null;
    }
    
    // Match weather related queries
    if (lowerMessage.includes('weather') || lowerMessage.includes('temperature') || lowerMessage.includes('rain') || lowerMessage.includes('forecast')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'festival-weather') || null;
    }
    
    // Match video search related queries
    if (lowerMessage.includes('video') || lowerMessage.includes('youtube') || lowerMessage.includes('watch') || lowerMessage.includes('stream')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'youtube-search') || null;
    }
    
    // Match image analysis related queries
    if (lowerMessage.includes('photo') || lowerMessage.includes('image') || lowerMessage.includes('picture') || lowerMessage.includes('analyze')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'image-upload') || null;
    }
    
    // Match voice/transcription related queries
    if (lowerMessage.includes('transcribe') || lowerMessage.includes('speech to text') || lowerMessage.includes('convert audio') || lowerMessage.includes('voice memory')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'voice-memory') || null;
    }
    
    // Match festival finder queries
    if (lowerMessage.includes('find festival') || lowerMessage.includes('discover event') || lowerMessage.includes('music event') || lowerMessage.includes('concert')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'festival-finder') || null;
    }
    
    // Match friend finder queries
    if (lowerMessage.includes('friend') || lowerMessage.includes('people') || lowerMessage.includes('social') || lowerMessage.includes('who is going')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'friend-finder') || null;
    }
    
    // Match payment and shopping related queries
    if (lowerMessage.includes('payment') || 
        lowerMessage.includes('pay') || 
        lowerMessage.includes('store') || 
        lowerMessage.includes('shop') || 
        lowerMessage.includes('buy') || 
        lowerMessage.includes('purchase') || 
        lowerMessage.includes('order') || 
        lowerMessage.includes('checkout') || 
        lowerMessage.includes('merchandise') || 
        lowerMessage.includes('merch')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'payment-intent') || null;
    }
    
    // Match ticket booking related queries
    if (lowerMessage.includes('ticket') || lowerMessage.includes('book') || lowerMessage.includes('reserve')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'ticket-booking') || null;
    }
    
    // Match AR/VR related queries
    if (lowerMessage.includes('ar') || lowerMessage.includes('vr') || lowerMessage.includes('virtual') || lowerMessage.includes('augmented') || lowerMessage.includes('reality')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'ar-vr-mode') || null;
    }
    
    // Default to Ask Vibra for general questions
    if (lowerMessage.includes('what') || lowerMessage.includes('how') || lowerMessage.includes('why') || lowerMessage.includes('who') || lowerMessage.includes('when')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'ask-vibra') || null;
    }
    
    return null;
  };
  
  // Handle recording voice input
  const handleRecordToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };
  
  // Start voice recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        
        // Convert to base64
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        
        reader.onloadend = async () => {
          try {
            setIsProcessing(true);
            
            // Add a user message showing recording was sent
            const userMessage: Message = {
              id: generateId(),
              role: 'user',
              content: '🎤 Voice message sent',
              timestamp: new Date()
            };
            
            setMessages(prev => [...prev, userMessage]);
            
            // Create pending assistant message
            const pendingId = generateId();
            const pendingMessage: Message = {
              id: pendingId,
              role: 'assistant',
              content: 'Transcribing your message...',
              timestamp: new Date(),
              pending: true
            };
            
            setMessages(prev => [...prev, pendingMessage]);
            
            // Extract base64 data
            const base64Audio = (reader.result as string).split(',')[1];
            
            // Call the speech-to-text API
            const transcriptionResponse = await fetch('/api/speech-to-text', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                audioContent: base64Audio,
                languageCode: 'en-US'
              })
            });
            
            if (!transcriptionResponse.ok) {
              throw new Error(`Transcription API responded with status: ${transcriptionResponse.status}`);
            }
            
            const transcriptionResult = await transcriptionResponse.json();
            
            if (transcriptionResult.success) {
              // Now process the transcribed text using the chat API
              const transcribedText = transcriptionResult.transcript;
              
              // Update the pending message with the transcription
              setMessages(prev => 
                prev.map(message => 
                  message.id === pendingMessage.id 
                    ? { 
                        ...message, 
                        content: `Transcribed: "${transcribedText}"`,
                        pending: true
                      } 
                    : message
                )
              );
              
              // Get previous messages for context
              const messageHistory = messages
                .filter(msg => msg.role === 'user' || msg.role === 'assistant')
                .slice(-10)
                .map(msg => ({
                  role: msg.role,
                  content: msg.content
                }));
              
              // Process with Vibra AI Chat
              const chatResponse = await fetch('/api/vibra-chat/message', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  message: transcribedText,
                  history: messageHistory
                }),
              });
              
              if (!chatResponse.ok) {
                throw new Error(`Chat API responded with status: ${chatResponse.status}`);
              }
              
              const chatData = await chatResponse.json();
              
              // Determine matched feature for suggestion actions
              const matchedFeature = matchFeatureFromMessage(transcribedText);
              
              // Generate suggestions based on the transcribed text
              let actions: any[] = [];
              
              if (matchedFeature && matchedFeature.id === 'outfit-generator') {
                actions = [
                  { type: 'link', label: 'View full outfit recommendations', data: { route: '/outfit-generator' } },
                  { type: 'suggestion', label: 'Show me festival outfit ideas' }
                ];
              } else if (matchedFeature && matchedFeature.id === 'festival-weather') {
                actions = [
                  { type: 'link', label: 'Check detailed weather', data: { route: '/festival-weather' } },
                  { type: 'suggestion', label: 'What should I wear for rain?' }
                ];
              } else {
                actions = [
                  { type: 'suggestion', label: 'Help me find festival outfits' },
                  { type: 'suggestion', label: 'Tell me about EDC' }
                ];
              }
              
              // Update the pending message with the final response
              setMessages(prev => 
                prev.map(message => 
                  message.id === pendingMessage.id 
                    ? { 
                        ...message, 
                        content: `I heard: "${transcribedText}"\n\n${chatData.response}`, 
                        pending: false,
                        actions: actions
                      } 
                    : message
                )
              );
            } else {
              // Update with error message
              setMessages(prev => 
                prev.map(message => 
                  message.id === pendingMessage.id 
                    ? { 
                        ...message, 
                        content: "I couldn't transcribe your voice message clearly. Could you please type your question or try recording again in a quieter environment?", 
                        pending: false,
                        error: true
                      } 
                    : message
                )
              );
            }
          } catch (error) {
            console.error('Error processing voice message:', error);
            toast({
              title: 'Error',
              description: 'Failed to process your voice message. Please try again.',
              variant: 'destructive'
            });
            
            // Update with error message
            setMessages(prev => 
              prev.map(message => 
                message.id === pendingMessage.id 
                  ? { 
                      ...message, 
                      content: "Sorry, I encountered an error processing your voice message. Please try again.", 
                      pending: false,
                      error: true
                    } 
                  : message
              )
            );
          } finally {
            setIsProcessing(false);
          }
        };
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      toast({
        title: 'Recording started',
        description: 'Speak clearly and press the mic button again when finished.',
      });
    } catch (error) {
      console.error('Error starting recording:', error);
      toast({
        title: 'Microphone Error',
        description: 'Could not access your microphone. Check permissions and try again.',
        variant: 'destructive'
      });
    }
  };
  
  // Stop voice recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // Stop all tracks in the stream
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      
      toast({
        title: 'Recording stopped',
        description: 'Processing your voice message...',
      });
    }
  };
  
  // Handle click on suggestion
  const handleSuggestionClick = (suggestion: string) => {
    // If suggestion is to start onboarding and we haven't started yet
    if (suggestion === 'Start Onboarding' && currentOnboardingIndex === 0) {
      // Already handled by initial useEffect
      return;
    }
    
    // If suggestion is to skip onboarding
    if (suggestion === 'Skip for Now') {
      setUserProfile(prev => ({ ...prev, onboardingComplete: true }));
      
      // Add a message acknowledging the skip
      const skipMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: "No problem! We can personalize your experience later. How can I help you today?",
        timestamp: new Date(),
        actions: [
          { type: 'suggestion', label: 'Find festivals near me' },
          { type: 'suggestion', label: 'Recommend an outfit' }
        ]
      };
      
      setMessages(prev => [...prev, skipMessage]);
      return;
    }
    
    // For normal suggestions, set the input and send
    setInput(suggestion);
    
    // Small delay to show the suggestion being set in the input before sending
    setTimeout(() => {
      handleSendMessage();
    }, 300);
  };
  
  // Open camera for photo input
  const handleCameraClick = () => {
    // Implementation for camera functionality
    toast({
      title: 'Camera Feature',
      description: 'The camera feature is coming soon!',
    });
  };
  
  // Open QR code scanner
  const handleQrCodeClick = () => {
    // Implementation for QR code scanner
    toast({
      title: 'QR Scanner',
      description: 'The QR code scanner feature is coming soon!',
    });
  };
  
  // Clear chat history
  const clearChat = () => {
    setMessages([{
      id: 'welcome-reset',
      role: 'assistant',
      content: "I've cleared our conversation history. How can I help you now?",
      timestamp: new Date(),
      actions: [
        { type: 'suggestion', label: 'Find festivals near me' },
        { type: 'suggestion', label: 'Recommend an outfit' }
      ]
    }]);
  };
  
  // Handler for payment completion
  const handlePaymentComplete = (message: string) => {
    // Add a new message from the assistant about the successful payment
    const newMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: message,
      timestamp: new Date(),
      actions: [
        { type: 'suggestion', label: 'Show me more products' },
        { type: 'suggestion', label: 'Tell me about my purchase' }
      ]
    };
    
    setMessages(prev => [...prev, newMessage]);
    setShowPaymentWidget(false);
  };
  
  // Format time for display
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };
  
  // Toggle between full-page and widget mode
  const toggleChatSize = () => {
    setIsFullPageMode(!isFullPageMode);
  };
  
  // Render the main component UI
  return (
    <div className={`relative transition-all duration-300 ease-in-out ${isFullPageMode ? 'fixed inset-0 z-50 bg-background' : 'fixed bottom-4 right-4 w-96 h-96 z-50 shadow-lg rounded-xl'}`}>
      {/* Payment Widget Overlay */}
      {showPaymentWidget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <PaymentChatWidget 
            userId={userId} 
            onClose={() => setShowPaymentWidget(false)}
            onPaymentComplete={handlePaymentComplete}
          />
        </div>
      )}
      
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-gradient-to-r from-purple-600 to-pink-500 text-white p-3 shadow-md">
        <div className="flex items-center">
          <Avatar className="h-8 w-8 mr-2">
            <AvatarImage src="/vibra-avatar.png" alt="Vibra AI" />
            <AvatarFallback className="bg-primary text-white">VB</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="font-bold">Vibra AI Assistant</h1>
            <p className="text-xs">Powered by Vertex AI 2.5 Pro</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {isFullPageMode && onClose && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-white/20" 
              onClick={onClose}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </Button>
          )}
          {isFullPageMode && (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-lg font-medium">Festival Assistant</h3>
                    <p className="text-sm text-muted-foreground">Access all Vibra AI features</p>
                  </div>
                  
                  <div className="space-y-1">
                    {AVAILABLE_FEATURES.map(feature => (
                      <Button
                        key={feature.id}
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => {
                          handleSuggestionClick(`Help me with ${feature.name.toLowerCase()}`);
                        }}
                      >
                        <span className="mr-2">{feature.icon}</span>
                        <span>{feature.name}</span>
                      </Button>
                    ))}
                  </div>
                  
                  {userProfile.name && (
                    <div className="pt-6 border-t">
                      <div className="flex items-center">
                        <Avatar className="h-10 w-10 mr-2">
                          <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{userProfile.name}</p>
                          <p className="text-sm text-muted-foreground">{userProfile.email}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-1 pt-6 border-t">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="voice-mode">Voice Mode</Label>
                      <Switch id="voice-mode" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="night-mode">Night Mode</Label>
                      <Switch id="night-mode" />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white"
            onClick={toggleChatSize}
          >
            {isFullPageMode ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      
      {/* Onboarding Progress Bar (only shown during onboarding) */}
      {!userProfile.onboardingComplete && currentOnboardingIndex > 0 && (
        <div className="px-4 py-2 bg-muted/30">
          <div className="flex justify-between text-xs mb-1">
            <span>Personalizing your experience</span>
            <span>{currentOnboardingIndex}/{ONBOARDING_QUESTIONS.length}</span>
          </div>
          <Progress value={onboardingProgress} className="h-1" />
        </div>
      )}
      
      {/* Main Chat Area */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-6"
        style={{ 
          height: isFullPageMode 
            ? 'calc(100vh - 180px)' 
            : 'calc(100% - 150px)',
          maxHeight: isFullPageMode 
            ? 'calc(100vh - 180px)' 
            : 'calc(100% - 150px)'
        }}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`flex gap-3 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarImage src="/vibra-avatar.png" alt="Vibra AI" />
                  <AvatarFallback className="bg-primary text-white">VB</AvatarFallback>
                </Avatar>
              )}
              
              <div className="space-y-2">
                <div
                  className={`px-4 py-2.5 rounded-xl ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : message.error
                        ? 'bg-red-500/10 border border-red-500/30 text-foreground'
                        : 'bg-muted text-foreground'
                  }`}
                >
                  {message.pending ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Thinking...</span>
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  )}
                </div>
                
                {/* Visual content if any */}
                {message.visualContent && (
                  <div className="mt-2">
                    {message.visualContent.type === 'image' && (
                      <img 
                        src={message.visualContent.data.url} 
                        alt={message.visualContent.data.alt || "Image"} 
                        className="rounded-lg max-w-full max-h-60 object-cover"
                      />
                    )}
                    
                    {message.visualContent.type === 'music-player' && (
                      <div className="mt-2">
                        <MusicPlayer />
                      </div>
                    )}
                    
                    {message.visualContent.type === 'card' && (
                      <Card className="w-full max-w-md">
                        <CardContent className="p-4">
                              {message.visualContent.data.title && (
                                <h3 className="font-medium">{message.visualContent.data.title}</h3>
                              )}
                              {message.visualContent.data.description && (
                                <p className="text-sm text-muted-foreground">{message.visualContent.data.description}</p>
                              )}
                              {message.visualContent.data.image && (
                                <img 
                                  src={message.visualContent.data.image} 
                                  alt={message.visualContent.data.title || "Card image"} 
                                  className="rounded-lg mt-2 max-w-full max-h-40 object-cover"
                                />
                              )}
                            </CardContent>
                          </Card>
                    )}
                    
                    {message.visualContent.type === 'buttons' && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {message.visualContent.data.map((button: any, i: number) => (
                          <Button 
                            key={i}
                            variant={button.primary ? "default" : "outline"}
                            size="sm"
                            onClick={() => button.action()}
                          >
                            {button.label}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Action suggestions */}
                {message.actions && message.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {message.actions.map((action, i) => (
                      action.type === 'suggestion' ? (
                        <Badge
                          key={i}
                          variant="outline"
                          className="cursor-pointer hover:bg-primary/20 transition-colors p-2"
                          onClick={() => handleSuggestionClick(action.label)}
                        >
                          {action.label}
                        </Badge>
                      ) : action.type === 'link' ? (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="cursor-pointer hover:bg-secondary/80 transition-colors p-2"
                          onClick={() => window.location.href = action.data?.route || '#'}
                        >
                          <ZapIcon className="h-3 w-3 mr-1" />
                          {action.label}
                        </Badge>
                      ) : null
                    ))}
                  </div>
                )}
                
                {/* Timestamp */}
                <div className="text-xs text-muted-foreground">
                  {formatTime(message.timestamp)}
                </div>
              </div>
              
              {message.role === 'user' && (
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarFallback className="bg-zinc-800">
                    {userProfile.name ? userProfile.name.charAt(0) : 'U'}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="border-t p-4 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handleRecordToggle}
            className={`flex-shrink-0 ${isRecording ? 'bg-red-500 text-white hover:bg-red-600' : ''}`}
            disabled={isProcessing}
          >
            <Mic className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={handleCameraClick}
            className="flex-shrink-0"
            disabled={isProcessing || isRecording}
          >
            <Camera className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={handleQrCodeClick}
            className="flex-shrink-0"
            disabled={isProcessing || isRecording}
          >
            <QrCode className="h-4 w-4" />
          </Button>
          
          <div className="relative flex-1">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Message Vibra AI..."
              className="pr-10 py-2 min-h-10 h-10 max-h-32 resize-none"
              disabled={isProcessing || isRecording}
            />
          </div>
          
          <Button
            onClick={handleSendMessage}
            className="flex-shrink-0"
            disabled={!input.trim() || isProcessing || isRecording}
          >
            {isProcessing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="flex-shrink-0">
                <Menu className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={clearChat}>
                <RefreshCw className="h-4 w-4 mr-2" />
                <span>Clear chat</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Floating button for minimized mode */}
      {!isFullPageMode && (
        <Button 
          className="fixed bottom-4 right-4 rounded-full h-12 w-12 shadow-lg"
          onClick={() => setIsFullPageMode(true)}
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}