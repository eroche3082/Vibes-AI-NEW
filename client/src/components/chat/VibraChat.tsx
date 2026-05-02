import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mic, Send, Loader2, RefreshCw, ZapIcon, ImageIcon, ThumbsUp, ThumbsDown } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PaymentChatWidget } from './PaymentChatWidget';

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
}

interface Feature {
  id: string;
  name: string;
  description: string;
  endpoint?: string;
  available: boolean;
}

const AVAILABLE_FEATURES: Feature[] = [
  {
    id: 'outfit-generator',
    name: 'Festival Outfit Generator',
    description: 'Generate personalized festival outfit recommendations',
    endpoint: '/api/ai/vertex/outfit',
    available: true
  },
  {
    id: 'festival-weather',
    name: 'Festival Weather Recommendations',
    description: 'Get weather information and outfit recommendations for festivals',
    endpoint: '/api/ai/weather-recommendations',
    available: true
  },
  {
    id: 'festival-transcribe',
    name: 'Voice Transcription',
    description: 'Transcribe audio/speech to text',
    endpoint: '/api/speech-to-text',
    available: true
  },
  {
    id: 'festival-voice',
    name: 'Text to Speech',
    description: 'Convert text to natural-sounding speech',
    endpoint: '/api/text-to-speech',
    available: true
  },
  {
    id: 'youtube-search',
    name: 'Festival Video Search',
    description: 'Search for festival videos on YouTube',
    endpoint: '/api/youtube/search',
    available: true
  },
  {
    id: 'festival-vision',
    name: 'Image Analysis',
    description: 'Analyze festival images with AI',
    endpoint: '/api/vision/analyze-image',
    available: true
  },
  {
    id: 'llm-auditor',
    name: 'Content Auditor',
    description: 'Audit AI-generated content for inappropriate material',
    endpoint: '/api/ai/audit-content',
    available: true
  },
  {
    id: 'personalized-shopping',
    name: 'Shopping Assistant',
    description: 'Get personalized product recommendations',
    endpoint: '/api/ai/shopping-recommendations',
    available: true
  },
  {
    id: 'payment-intent',
    name: 'VibraShop',
    description: 'Purchase festival merchandise and products',
    endpoint: '/api/products',
    available: true
  },
  {
    id: 'ask-vibra',
    name: 'Ask Vibra AI Assistant',
    description: 'Get answers to questions about music festivals and more',
    endpoint: '/api/ai/vertex/message',
    available: true
  },
  {
    id: 'ticket-booking',
    name: 'Festival Ticket Booking',
    description: 'Book tickets for music festivals',
    endpoint: '/api/tickets',
    available: true
  },
  {
    id: 'festival-itinerary',
    name: 'Festival Itinerary Planning',
    description: 'Plan your festival schedule and get personalized recommendations',
    endpoint: '/api/ai/festival-itinerary',
    available: true
  },
  {
    id: 'custom-merch',
    name: 'Custom Festival Merchandise',
    description: 'Design and order custom festival merchandise',
    endpoint: '/api/ai/custom-merch',
    available: true
  },
  {
    id: 'virtual-try-on',
    name: 'Virtual Outfit Try-On',
    description: 'Virtually try on festival outfits',
    endpoint: '/api/ai/virtual-try-on',
    available: false
  },
  {
    id: 'ar-experience',
    name: 'AR Festival Experience',
    description: 'Experience festivals in augmented reality',
    endpoint: '/api/ar/experience',
    available: false
  },
  {
    id: 'festival-friends',
    name: 'Festival Friend Finder',
    description: 'Find friends attending the same festivals',
    endpoint: '/api/social/festival-friends',
    available: false
  }
];

// Helper function to generate unique IDs
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

export default function VibraChat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi there! I'm Vibra AI, your festival companion. How can I assist you today? I can help with outfit recommendations, weather forecasts for festivals, finding videos, analyzing images, and much more!",
      timestamp: new Date(),
      actions: [
        { type: 'suggestion', label: 'Recommend a festival outfit' },
        { type: 'suggestion', label: 'Search for festival videos' },
        { type: 'suggestion', label: 'Shop for festival merchandise' }
      ]
    }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('chat');
  const [showPaymentWidget, setShowPaymentWidget] = useState(false);
  const [userId, setUserId] = useState<number>(1); // Default user ID for demo purposes
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  
  const { toast } = useToast();
  
  // Auto scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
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
    
    // Create pending assistant message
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
      // Get previous messages for context (limit to last 5 for performance)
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
        if (matchedFeature.id === 'outfit-generator') {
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
        } else if (matchedFeature.id === 'festival-vision') {
          actions = [
            { type: 'link', label: 'Analyze festival photos', data: { route: '/festival-vision' } },
          ];
        } else if (matchedFeature.id === 'payment-intent') {
          // Show payment widget with delay to ensure UI is updated properly
          setTimeout(() => {
            setShowPaymentWidget(true);
          }, 500);
          
          actions = [
            { type: 'suggestion', label: 'Show me festival merchandise' },
            { type: 'suggestion', label: 'I want to buy a VIP package' }
          ];
        }
      } else {
        // Add generic actions
        actions = [
          { type: 'suggestion', label: 'Help me find festival outfits' },
          { type: 'suggestion', label: 'Shop for festival merchandise' }
        ];
      }
      
      // Update the pending message with the actual response from Vertex AI
      setMessages(prev => 
        prev.map(message => 
          message.id === pendingId 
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
          message.id === pendingId 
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
  
  // Function to match user message to specific features
  const matchFeatureFromMessage = (message: string): Feature | null => {
    const lowerMessage = message.toLowerCase();
    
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
      return AVAILABLE_FEATURES.find(f => f.id === 'festival-vision') || null;
    }
    
    // Match voice/transcription related queries
    if (lowerMessage.includes('transcribe') || lowerMessage.includes('speech to text') || lowerMessage.includes('convert audio')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'festival-transcribe') || null;
    }
    
    // Match text to speech related queries
    if (lowerMessage.includes('text to speech') || lowerMessage.includes('speak') || lowerMessage.includes('voice')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'festival-voice') || null;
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
    
    // Default to Ask Vibra for general questions
    if (lowerMessage.includes('what') || lowerMessage.includes('how') || lowerMessage.includes('why') || lowerMessage.includes('who') || lowerMessage.includes('when')) {
      return AVAILABLE_FEATURES.find(f => f.id === 'ask-vibra') || null;
    }
    
    return null;
  };
  
  // Function to handle feature-specific responses
  const handleFeatureSpecificResponse = async (feature: Feature, message: string): Promise<string> => {
    // These would normally be API calls to the respective endpoints
    switch (feature.id) {
      case 'outfit-generator':
        return "Based on your question, I've generated some festival outfit recommendations for you. I suggest a vibrant tie-dye crop top with high-waisted denim shorts, layered necklaces, and comfortable boots. Add a fringed kimono for style and sun protection. Would you like more specific recommendations based on a particular festival or style preference?";
      
      case 'festival-weather':
        return "I've checked the weather forecast for the upcoming festival. The temperature will range from 75°F to 85°F during the day and drop to around 60°F at night. There's a 20% chance of light rain on the second day. I recommend bringing a light jacket for the evenings and a poncho just in case. Would you like outfit recommendations based on this weather?";
      
      case 'youtube-search':
        return "I found several popular festival videos that match your search. The top results include highlight reels from last year's event, artist performances, and crowd reaction videos. You can view all the results in the YouTube Search section, or I can provide more specific videos if you tell me what artists or aspects you're most interested in.";
      
      case 'festival-vision':
        return "I can analyze festival photos for you. Please upload an image in the Festival Vision section, or you can send it directly here. I'll identify elements like crowd size, stage setup, fashion trends, and even estimate the time of day from the lighting conditions.";
      
      case 'festival-transcribe':
        return "I can transcribe audio recordings for you. This is perfect for recording song ideas, saving voice notes about festival experiences, or transcribing interviews with artists. You can record directly in the Voice Transcription section or upload an audio file.";
      
      case 'festival-voice':
        return "I can convert text to speech with different voice options. This is useful for creating announcements, sharing information with friends who prefer listening over reading, or creating audio notes for your festival plans. What text would you like me to convert?";
      
      case 'ticket-booking':
        return "I can help you book festival tickets. Which festival are you interested in attending? I'll need information like the number of tickets, preferred ticket type (General Admission, VIP, etc.), and your contact details to complete the booking process.";
      
      case 'personalized-shopping':
        return "I can recommend festival merchandise and outfits based on your style preferences. Would you prefer bohemian, edgy, minimalist, or colorful festival wear? I can also recommend specific items like hydration packs, comfortable shoes, or accessories that enhance your festival experience.";
        
      case 'payment-intent':
        // Trigger payment widget
        setTimeout(() => {
          setShowPaymentWidget(true);
        }, 500);
        return "I can help you shop for festival merchandise and products! I've opened our VibraShop where you can browse and purchase items. Let me know if you're looking for something specific like apparel, accessories, or camping gear.";
      
      case 'ask-vibra':
        return "Great question! As your festival companion, I'm happy to provide information about music festivals, artists, venues, travel tips, and more. Is there a specific aspect of festival culture you'd like to learn more about?";
      
      default:
        return "I understand you're interested in this topic. While I don't have specific information tailored to your request, I can provide general guidance and recommendations. Could you provide more details about what you're looking for?";
    }
  };
  
  // Function to generate conversational responses
  const generateConversationalResponse = (message: string): string => {
    const greetings = ['hi', 'hello', 'hey', 'greetings', 'howdy'];
    const lowerMessage = message.toLowerCase();
    
    // Handle greetings
    if (greetings.some(greeting => lowerMessage.includes(greeting))) {
      return "Hello there! I'm Vibra AI, your festival companion. How can I help you today? I can assist with outfit recommendations, weather information, video searches, image analysis, and much more!";
    }
    
    // Handle thanks
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're welcome! I'm happy to help. Is there anything else you'd like assistance with?";
    }
    
    // Handle capabilities questions
    if (lowerMessage.includes('what can you do') || lowerMessage.includes('help me') || lowerMessage.includes('capabilities')) {
      return "I can help you with many aspects of your festival experience! I can recommend outfits, check weather forecasts, search for videos, analyze images, transcribe audio, generate speech, book tickets, shop for merchandise, and answer general questions about festivals. What would you like help with today?";
    }
    
    // Default response for unrecognized queries
    return "I'm not sure I understand your request. I can help with festival outfits, weather information, video searches, image analysis, audio transcription, text-to-speech conversion, ticket booking, shopping recommendations, and general festival questions. Could you please rephrase or specify what you'd like assistance with?";
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    // Small delay to show the suggestion being set in the input before sending
    setTimeout(() => {
      handleSendMessage();
    }, 300);
  };
  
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
                  message.id === pendingId 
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
                  message.id === pendingId 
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
                  message.id === pendingId 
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
          } finally {
            setIsProcessing(false);
          }
        };
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      toast({
        title: '🎤 Recording started',
        description: 'Speak clearly and press the button again to stop.',
      });
    } catch (error) {
      console.error('Error starting recording:', error);
      toast({
        title: 'Microphone Error',
        description: 'Could not access your microphone. Please check permissions.',
        variant: 'destructive'
      });
    }
  };
  
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // Stop all audio tracks
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      
      toast({
        title: '✓ Recording stopped',
        description: 'Processing your voice message...',
      });
    }
  };
  
  const handleRecordToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };
  
  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Hi there! I'm Vibra AI, your festival companion. How can I assist you today? I can help with outfit recommendations, weather forecasts for festivals, finding videos, analyzing images, and much more!",
        timestamp: new Date(),
        actions: [
          { type: 'suggestion', label: 'Recommend a festival outfit' },
          { type: 'suggestion', label: 'Search for festival videos' },
          { type: 'suggestion', label: 'Weather forecast for Coachella' }
        ]
      }
    ]);
    
    toast({
      title: 'Chat cleared',
      description: 'All previous messages have been removed.',
    });
  };
  
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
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
  
  return (
    <div className="flex flex-col h-full">
      {/* Payment Widget */}
      {showPaymentWidget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <PaymentChatWidget 
            userId={userId} 
            onClose={() => setShowPaymentWidget(false)}
            onPaymentComplete={handlePaymentComplete}
          />
        </div>
      )}
      
      <Tabs defaultValue="chat" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chat" className="flex-1 flex flex-col h-full">
          <div className="relative flex-1 overflow-y-auto px-2 py-4 space-y-6" style={{ maxHeight: 'calc(100vh - 250px)' }}>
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
                      <AvatarFallback className="bg-primary text-white">VA</AvatarFallback>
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
                    
                    <div className="text-xs text-muted-foreground">
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                  
                  {message.role === 'user' && (
                    <Avatar className="h-8 w-8 mt-1">
                      <AvatarFallback className="bg-zinc-800">U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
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
                  placeholder="Type a message or ask for help..."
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
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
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
            
            <div className="mt-2 text-xs text-center text-muted-foreground">
              Vibra AI Assistant powered by Vertex AI
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="features" className="h-full overflow-y-auto space-y-4" style={{ maxHeight: 'calc(100vh - 150px)' }}>
          <div className="bg-muted/40 rounded-lg p-4">
            <h3 className="text-lg font-medium mb-2">Available Features</h3>
            <p className="text-muted-foreground text-sm mb-4">
              You can activate these features directly through chat by asking about them.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {AVAILABLE_FEATURES.filter(f => f.available).map(feature => (
                <div key={feature.id} className="border rounded-md p-3 bg-background/50 hover:bg-background/80 transition-colors">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">{feature.name}</h4>
                    <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/30">
                      Active
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                  <Button 
                    variant="ghost"
                    size="sm"
                    className="mt-2 text-xs"
                    onClick={() => {
                      setActiveTab('chat');
                      handleSuggestionClick(`Help me with ${feature.name.toLowerCase()}`);
                    }}
                  >
                    Try it in chat
                  </Button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-muted/40 rounded-lg p-4">
            <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
            <p className="text-muted-foreground text-sm mb-4">
              These features are currently in development.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {AVAILABLE_FEATURES.filter(f => !f.available).map(feature => (
                <div key={feature.id} className="border rounded-md p-3 bg-background/50">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">{feature.name}</h4>
                    <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/30">
                      Coming Soon
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}