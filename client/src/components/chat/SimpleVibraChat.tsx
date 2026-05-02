import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mic, Send, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  pending?: boolean;
  error?: boolean;
}

// Helper function to generate unique IDs
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

export default function SimpleVibraChat() {
  // State for messages and input
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Refs for functionality
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  const { toast } = useToast();

  // Initialize chat with welcome message
  useEffect(() => {
    const welcomeMessage: Message = {
      id: 'welcome',
      role: 'assistant',
      content: "Hi there! I'm Vibra, your festival companion powered by Vertex AI. How can I help you today?",
      timestamp: new Date(),
    };
    
    setMessages([welcomeMessage]);
  }, []);
  
  // Auto scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Main function to handle sending messages
  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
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
      
      // Update the message with AI response content
      setMessages(prev => prev.map(msg => 
        msg.id === pendingId ? {
          ...msg,
          content: data.response,
          pending: false
        } : msg
      ));

    } catch (error) {
      console.error('Error processing message:', error);
      
      // Update the pending message to show error
      setMessages(prev => prev.map(msg => 
        msg.id === pendingId ? {
          ...msg,
          content: 'Sorry, I encountered an error processing your request. Please try again.',
          pending: false,
          error: true
        } : msg
      ));
      
      toast({
        title: "Error",
        description: "Failed to communicate with Vibra AI. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  // Handle key press (Enter to send message)
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      {/* Header */}
      <header className="p-4 border-b border-gray-800 bg-background">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="w-10 h-10 bg-primary/20">
              <AvatarImage src="/vibra-logo.png" alt="Vibra AI" />
              <AvatarFallback className="bg-primary text-primary-foreground">V</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-bold text-lg">Simple Vibra Chat</h1>
              <p className="text-xs text-muted-foreground">Powered by Gemini 1.5 Pro</p>
            </div>
          </div>
        </div>
      </header>
      
      {/* Chat Messages */}
      <div 
        ref={chatContainerRef}
        className="flex-1 p-4 overflow-y-auto space-y-4"
      >
        {messages.map((message) => (
          <div 
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[75%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-gray-800 text-gray-200'} rounded-lg p-3`}>
              {message.pending ? (
                <div className="flex items-center space-x-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Vibra is thinking...</span>
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{message.content}</div>
              )}
              <div className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="p-4 border-t border-gray-800 bg-gray-900">
        <div className="flex space-x-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Send a message..."
            className="flex-1 min-h-[50px] max-h-[100px] resize-none"
            disabled={isProcessing}
          />
          <Button 
            onClick={handleSendMessage}
            disabled={isProcessing || !input.trim()}
            className="h-[50px] w-[50px] p-2 rounded-lg"
          >
            <Send className="h-5 w-5" />
            <span className="sr-only">Send</span>
          </Button>
        </div>
      </div>
    </div>
  );
}