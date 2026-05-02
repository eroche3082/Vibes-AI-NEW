import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronDown, 
  ChevronUp, 
  X, 
  Send, 
  Mic, 
  Camera, 
  QrCode,
  LayoutGrid,
  MusicIcon,
  CalendarIcon,
  ShirtIcon,
  Globe,
  CloudSun,
  TicketIcon,
  CreditCard,
  Users
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface Message {
  id: string;
  content: string;
  type: 'user' | 'assistant';
  timestamp: Date;
  attachments?: any[];
  components?: React.ReactNode;
}

interface OnboardingData {
  name: string;
  email: string;
  language: string;
  musicPreference: string;
  plannedFestivals: string[];
  wantsOutfitSuggestions: boolean;
  wantsEnergyProfile: boolean;
  wantsARPreviews: boolean;
  wantsWeatherUpdates: boolean;
  wantsGroupCoordination: boolean;
}

const INITIAL_ONBOARDING: OnboardingData = {
  name: '',
  email: '',
  language: 'english',
  musicPreference: '',
  plannedFestivals: [],
  wantsOutfitSuggestions: true,
  wantsEnergyProfile: false,
  wantsARPreviews: true,
  wantsWeatherUpdates: true,
  wantsGroupCoordination: false
};

// Quick action buttons for common tasks
const QUICK_ACTIONS = [
  { icon: <MusicIcon className="h-4 w-4" />, label: 'Find Festivals', action: 'find_festivals' },
  { icon: <TicketIcon className="h-4 w-4" />, label: 'Buy Tickets', action: 'buy_tickets' },
  { icon: <ShirtIcon className="h-4 w-4" />, label: 'Style Outfit', action: 'style_outfit' },
  { icon: <CloudSun className="h-4 w-4" />, label: 'Weather', action: 'check_weather' },
  { icon: <Users className="h-4 w-4" />, label: 'Find Friends', action: 'find_friends' },
  { icon: <CreditCard className="h-4 w-4" />, label: 'Payments', action: 'manage_payments' },
];

// Initial messages including system welcome
const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    content: 'Hi there! I\'m Vibra, your festival assistant. I can help you find events, style outfits, manage tickets, and more!',
    type: 'assistant',
    timestamp: new Date(),
    components: (
      <div className="mt-2 grid grid-cols-3 gap-2">
        {QUICK_ACTIONS.map((action, index) => (
          <Button key={index} variant="outline" size="sm" className="flex items-center justify-center gap-1">
            {action.icon}
            <span className="text-xs">{action.label}</span>
          </Button>
        ))}
      </div>
    )
  }
];

// Onboarding questions sequence
const ONBOARDING_QUESTIONS = [
  "What's your name?",
  "What's your email?",
  "Do you prefer English? (Yes/No)",
  "What kind of music/festival vibe do you enjoy?",
  "Which festivals are you planning to attend this year?",
  "Do you want AI outfit suggestions for each event?",
  "Should we match outfits to your energy and astrological profile?",
  "Would you like to enable AR previews of outfits?",
  "Do you want real-time weather updates for each event?",
  "Are you open to group travel coordination with friends?"
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [activeTab, setActiveTab] = useState('chat');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>(INITIAL_ONBOARDING);
  const [onboardingStep, setOnboardingStep] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Speech recognition setup
  const recognition = useRef<any>(null);
  if (typeof window !== 'undefined') {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition && !recognition.current) {
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = false;
      recognition.current.lang = 'en-US';
      recognition.current.interimResults = false;
      recognition.current.maxAlternatives = 1;

      recognition.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
      };

      recognition.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
        toast({
          title: "Speech Recognition Error",
          description: `Error: ${event.error}`,
          variant: "destructive"
        });
      };

      recognition.current.onend = () => {
        setIsRecording(false);
      };
    }
  }

  // Auto-scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Toggle chat widget open/closed
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && onboardingStep === null) {
      // Check if onboarding is needed (e.g., if first visit)
      checkOnboardingStatus();
    }
  };

  // Check if user needs onboarding
  const checkOnboardingStatus = () => {
    // Check localStorage or API for onboarding status
    const hasCompletedOnboarding = localStorage.getItem('vibraOnboardingComplete') === 'true';
    if (!hasCompletedOnboarding) {
      // Start onboarding at step 0
      startOnboarding();
    }
  };

  // Start the onboarding process
  const startOnboarding = () => {
    setOnboardingStep(0);
    addAssistantMessage(ONBOARDING_QUESTIONS[0]);
  };

  // Process onboarding response
  const processOnboardingResponse = (response: string) => {
    if (onboardingStep === null) return;
    
    // Update onboarding data based on current step
    const newOnboardingData = { ...onboardingData };
    
    switch (onboardingStep) {
      case 0: // Name
        newOnboardingData.name = response;
        break;
      case 1: // Email
        newOnboardingData.email = response;
        break;
      case 2: // Language preference
        if (response.toLowerCase().includes('no')) {
          // Add language selection options
          addAssistantMessage(
            "Which language would you prefer?", 
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Button size="sm" variant="outline" onClick={() => selectLanguage('spanish')}>Spanish</Button>
              <Button size="sm" variant="outline" onClick={() => selectLanguage('french')}>French</Button>
              <Button size="sm" variant="outline" onClick={() => selectLanguage('portuguese')}>Portuguese</Button>
              <Button size="sm" variant="outline" onClick={() => selectLanguage('german')}>German</Button>
            </div>
          );
          return; // Don't advance to next question yet
        }
        break;
      case 3: // Music preference
        newOnboardingData.musicPreference = response;
        break;
      case 4: // Planned festivals
        newOnboardingData.plannedFestivals = response.split(',').map(f => f.trim());
        break;
      case 5: // Outfit suggestions
        newOnboardingData.wantsOutfitSuggestions = response.toLowerCase().includes('yes');
        break;
      case 6: // Energy profile
        newOnboardingData.wantsEnergyProfile = response.toLowerCase().includes('yes');
        break;
      case 7: // AR previews
        newOnboardingData.wantsARPreviews = response.toLowerCase().includes('yes');
        break;
      case 8: // Weather updates
        newOnboardingData.wantsWeatherUpdates = response.toLowerCase().includes('yes');
        break;
      case 9: // Group coordination
        newOnboardingData.wantsGroupCoordination = response.toLowerCase().includes('yes');
        completeOnboarding(newOnboardingData);
        return; // Onboarding complete
    }
    
    setOnboardingData(newOnboardingData);
    
    // Move to next question
    const nextStep = onboardingStep + 1;
    setOnboardingStep(nextStep);
    
    // If we have more questions, ask the next one
    if (nextStep < ONBOARDING_QUESTIONS.length) {
      addAssistantMessage(ONBOARDING_QUESTIONS[nextStep]);
    }
  };

  // Handle language selection during onboarding
  const selectLanguage = (language: string) => {
    const newOnboardingData = { ...onboardingData, language };
    setOnboardingData(newOnboardingData);
    
    // Continue with next onboarding question
    const nextStep = onboardingStep! + 1;
    setOnboardingStep(nextStep);
    addAssistantMessage(ONBOARDING_QUESTIONS[nextStep]);
  };

  // Complete the onboarding process
  const completeOnboarding = (data: OnboardingData) => {
    // Save onboarding data
    localStorage.setItem('vibraOnboardingComplete', 'true');
    localStorage.setItem('vibraOnboardingData', JSON.stringify(data));
    
    // Send data to API
    try {
      apiRequest('POST', '/api/user/onboarding', data);
    } catch (error) {
      console.error('Failed to save onboarding data', error);
    }
    
    // Mark onboarding as complete
    setOnboardingStep(null);
    
    // Thank the user and welcome them
    addAssistantMessage(
      `Thanks ${data.name}! Your preferences have been saved. I'm here to help you with festivals, outfits, tickets, and more. What would you like to do first?`,
      <div className="mt-2 grid grid-cols-3 gap-2">
        {QUICK_ACTIONS.map((action, index) => (
          <Button key={index} variant="outline" size="sm" className="flex items-center justify-center gap-1" onClick={() => handleQuickAction(action.action)}>
            {action.icon}
            <span className="text-xs">{action.label}</span>
          </Button>
        ))}
      </div>
    );
  };

  // Add a user message to the chat
  const addUserMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      type: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  // Add an assistant message to the chat
  const addAssistantMessage = (content: string, components?: React.ReactNode) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      type: 'assistant',
      timestamp: new Date(),
      components
    };
    setMessages(prev => [...prev, newMessage]);
  };

  // Handle sending a message
  const sendMessage = async () => {
    if (!message.trim()) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // If in onboarding mode, process response differently
    if (onboardingStep !== null) {
      processOnboardingResponse(message);
      setMessage('');
      return;
    }
    
    // Normal chat mode
    setIsLoading(true);
    
    try {
      // Call API to get response from Vertex AI
      const response = await apiRequest('POST', '/api/vibra-chat/message', { 
        message,
        context: {
          name: onboardingData.name || localStorage.getItem('vibraUserName') || 'user',
          history: messages.slice(-10).map(m => ({ role: m.type, content: m.content }))
        }
      });
      
      const data = await response.json();
      
      // Add assistant response
      addAssistantMessage(data.text, generateComponentsForResponse(data));
    } catch (error) {
      console.error('Error sending message', error);
      addAssistantMessage("I'm sorry, I couldn't process your request. Please try again.");
    } finally {
      setIsLoading(false);
      setMessage('');
    }
  };

  // Generate UI components based on response type
  const generateComponentsForResponse = (data: any) => {
    if (!data.components || !data.components.type) return null;
    
    switch (data.components.type) {
      case 'festival_list':
        return (
          <div className="grid grid-cols-1 gap-3 mt-3">
            {data.components.festivals.map((festival: any, i: number) => (
              <Card key={i} className="overflow-hidden">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-md"></div>
                    <div>
                      <h4 className="font-semibold">{festival.name}</h4>
                      <p className="text-xs text-gray-500">{festival.date} • {festival.location}</p>
                      <div className="flex gap-1 mt-1">
                        <Badge variant="secondary" className="text-xs">{festival.genre}</Badge>
                        {festival.tickets && <Badge variant="outline" className="text-xs">Tickets available</Badge>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button size="sm">View All Festivals</Button>
          </div>
        );
      
      case 'outfit_suggestion':
        return (
          <div className="grid grid-cols-2 gap-2 mt-3">
            {data.components.outfits.map((outfit: any, i: number) => (
              <div key={i} className="rounded-md overflow-hidden bg-gray-50 p-2">
                <div className="aspect-square bg-gray-100 rounded-md mb-2"></div>
                <p className="text-xs font-medium">{outfit.name}</p>
                <p className="text-xs text-gray-500">${outfit.price}</p>
              </div>
            ))}
            <Button size="sm" className="col-span-2 mt-2">Try in AR</Button>
          </div>
        );
      
      case 'tickets':
        return (
          <div className="mt-3 space-y-3">
            {data.components.tickets.map((ticket: any, i: number) => (
              <Card key={i}>
                <CardContent className="p-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{ticket.type}</h4>
                      <p className="text-xs text-gray-500">{ticket.festival}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${ticket.price}</p>
                      <Button size="sm" variant="outline" className="mt-1">Buy</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  // Handle quick action buttons
  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'find_festivals':
        setMessage('Find festivals near me this summer');
        break;
      case 'buy_tickets':
        setMessage('I want to buy tickets for Electric Daisy Carnival');
        break;
      case 'style_outfit':
        setMessage('Help me style an outfit for a techno festival');
        break;
      case 'check_weather':
        setMessage('What will the weather be like at Tomorrowland?');
        break;
      case 'find_friends':
        setMessage('Find friends attending Ultra Music Festival');
        break;
      case 'manage_payments':
        setMessage('Show my recent ticket purchases');
        break;
    }
    
    // Auto send after a short delay
    setTimeout(() => {
      sendMessage();
    }, 300);
  };

  // Toggle voice recording
  const toggleRecording = () => {
    if (isRecording) {
      recognition.current?.stop();
    } else {
      recognition.current?.start();
      setIsRecording(true);
    }
  };

  // Handle opening camera for QR code scanning
  const openCamera = () => {
    toast({
      title: "Camera Access",
      description: "Camera access is not yet implemented.",
    });
  };

  // Handle opening QR code scanner
  const openQRScanner = () => {
    toast({
      title: "QR Scanner",
      description: "QR code scanning is not yet implemented.",
    });
  };

  // Toggle between windowed and fullscreen mode
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`fixed ${isOpen ? 'bottom-4' : 'bottom-0'} right-4 z-50 transition-all duration-300 ease-in-out flex flex-col items-end`}>
      {/* Main Chat Window */}
      {isOpen && (
        <Card className={`${isFullscreen ? 'fixed inset-0 rounded-none' : 'w-[380px] h-[550px] mb-4'} transition-all duration-200 shadow-lg flex flex-col`}>
          {/* Chat Header */}
          <div className="p-3 border-b flex justify-between items-center bg-primary text-primary-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 border-2 border-white">
                <div className="bg-gradient-to-r from-blue-400 to-purple-500 h-full w-full flex items-center justify-center text-white font-bold">
                  V
                </div>
              </Avatar>
              <div>
                <h3 className="font-bold">Vibra AI</h3>
                <div className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-green-500 mr-1"></span>
                  <span className="text-xs">Online</span>
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={toggleFullscreen}
                className="h-7 w-7 text-white/80 hover:text-white hover:bg-white/10"
              >
                {isFullscreen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={toggleChat}
                className="h-7 w-7 text-white/80 hover:text-white hover:bg-white/10"
              >
                <X size={16} />
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="chat" className="flex flex-col flex-1" onValueChange={setActiveTab}>
            <TabsList className="px-3 pt-2 justify-start">
              <TabsTrigger value="chat" className="text-sm">Chat</TabsTrigger>
              <TabsTrigger value="explore" className="text-sm">Explore</TabsTrigger>
              <TabsTrigger value="status" className="text-sm">Status</TabsTrigger>
            </TabsList>
            
            {/* Chat Tab Content */}
            <TabsContent value="chat" className="flex-1 flex flex-col mt-0 pt-0">
              {/* Messages Area */}
              <ScrollArea className="flex-1 p-3">
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.type === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-lg p-3 ${
                          msg.type === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                        {msg.components && (
                          <div className="mt-2">{msg.components}</div>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="p-3 border-t mt-auto">
                <div className="flex gap-2">
                  <Button 
                    size="icon" 
                    variant="outline"
                    onClick={toggleRecording}
                    className={`flex-shrink-0 ${isRecording ? 'bg-red-50 text-red-500 border-red-200' : ''}`}
                  >
                    <Mic size={18} />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="outline"
                    onClick={openCamera}
                    className="flex-shrink-0"
                  >
                    <Camera size={18} />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="outline"
                    onClick={openQRScanner}
                    className="flex-shrink-0"
                  >
                    <QrCode size={18} />
                  </Button>
                  <div className="flex-1 flex items-center gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      className="flex-1"
                    />
                    <Button 
                      size="icon" 
                      onClick={sendMessage}
                      disabled={isLoading || !message.trim()}
                    >
                      <Send size={18} />
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Explore Tab Content */}
            <TabsContent value="explore" className="flex-1 p-3 mt-0 pt-0">
              <h3 className="font-medium mb-3">Quick Actions</h3>
              <div className="grid grid-cols-3 gap-3">
                {QUICK_ACTIONS.map((action, index) => (
                  <Button 
                    key={index} 
                    variant="outline" 
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => handleQuickAction(action.action)}
                  >
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      {action.icon}
                    </div>
                    <span className="text-xs">{action.label}</span>
                  </Button>
                ))}
              </div>
              
              <h3 className="font-medium mt-4 mb-3">Popular Festivals</h3>
              <div className="space-y-3">
                <Card className="overflow-hidden">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gray-100 rounded-md"></div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold">Electric Daisy Carnival</h4>
                        <p className="text-xs text-gray-500">May 19-21, 2025 • Las Vegas</p>
                      </div>
                      <Button size="sm" variant="outline">Info</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card className="overflow-hidden">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gray-100 rounded-md"></div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold">Tomorrowland</h4>
                        <p className="text-xs text-gray-500">July 17-26, 2025 • Belgium</p>
                      </div>
                      <Button size="sm" variant="outline">Info</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card className="overflow-hidden">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gray-100 rounded-md"></div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold">Ultra Music Festival</h4>
                        <p className="text-xs text-gray-500">March 28-30, 2025 • Miami</p>
                      </div>
                      <Button size="sm" variant="outline">Info</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Status Tab Content */}
            <TabsContent value="status" className="flex-1 p-3 mt-0 pt-0">
              <h3 className="font-medium mb-3">System Status</h3>
              <Card>
                <CardContent className="p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Assistant Name</span>
                    <span className="text-sm font-medium">Vibra</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Status</span>
                    <Badge variant="outline" className="bg-green-100 text-green-800">ACTIVE</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Vertex AI</span>
                    <Badge variant="outline" className="text-xs">Gemini 2.5 Pro – Connected</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Voice</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">Enabled</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Camera/QR</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">Enabled</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">AR Preview</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">Enabled</Badge>
                  </div>
                </CardContent>
              </Card>
              
              <h3 className="font-medium mt-4 mb-2">Available Services</h3>
              <div className="grid grid-cols-2 gap-2">
                <Badge className="justify-center py-1">Festival Search</Badge>
                <Badge className="justify-center py-1">Ticketing</Badge>
                <Badge className="justify-center py-1">Outfit Stylist</Badge>
                <Badge className="justify-center py-1">Mux Streaming</Badge>
                <Badge className="justify-center py-1">Rewards</Badge>
                <Badge className="justify-center py-1">AR Preview</Badge>
              </div>
              
              <h3 className="font-medium mt-4 mb-2">Languages</h3>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  <span>English</span>
                </Button>
                <Button size="sm" variant="outline" className="flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  <span>Spanish</span>
                </Button>
                <Button size="sm" variant="outline" className="flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  <span>French</span>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      )}
      
      {/* Chat Toggle Button */}
      <Button
        onClick={toggleChat}
        className={`h-14 w-14 rounded-full shadow-lg transition-all duration-300 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </Button>
    </div>
  );
}