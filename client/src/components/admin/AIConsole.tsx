import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: number;
}

interface AIConsoleProps {
  initialMessages?: Message[];
  onExecuteCommand?: (command: string) => void;
}

export function AIConsole({ 
  initialMessages = [],
  onExecuteCommand
}: AIConsoleProps) {
  const [messages, setMessages] = useState<Message[]>(
    initialMessages.length > 0 
      ? initialMessages 
      : [{ 
          role: "system", 
          content: "Vertex AI Copilot Console activated. I can help you with development tasks. Try commands like 'explain this file', 'create a new component', or 'fix this bug'.", 
          timestamp: Date.now() 
        }]
  );
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsProcessing(true);
    
    try {
      // Parse commands - in a real implementation, these would be handled by the backend
      const commandMatch = input.match(/^(read|explain|modify|create|delete|install|deploy|run|summarize)\\((.+?)\\)$/);
      
      if (commandMatch) {
        const [, command, params] = commandMatch;
        
        if (onExecuteCommand) {
          onExecuteCommand(`${command}(${params})`);
        }
        
        // Mock responses for demo purposes
        let response = "";
        
        switch (command) {
          case "read":
            response = `Content of file ${params}:\n\`\`\`\nThis is a mock file content. In a real implementation, this would read the actual file.\n\`\`\``;
            break;
          case "explain":
            response = `Explanation of ${params}:\n\nThis file is a React component that implements [feature]. It uses hooks for state management and connects to our API for data fetching.`;
            break;
          case "modify":
            response = `The file ${params} has been modified. In a real implementation, this would update the actual file.`;
            break;
          case "create":
            response = `New file ${params} has been created. In a real implementation, this would create the actual file.`;
            break;
          case "install":
            response = `Package ${params} has been installed. In a real implementation, this would run the package manager.`;
            break;
          default:
            response = `Command ${command} executed with params: ${params}. In a real implementation, this would perform the actual operation.`;
        }
        
        // Add AI response
        const aiMessage: Message = {
          role: "assistant",
          content: response,
          timestamp: Date.now()
        };
        
        setTimeout(() => {
          setMessages(prev => [...prev, aiMessage]);
          setIsProcessing(false);
        }, 1000);
        
      } else {
        // For non-command messages, simulate AI response
        let response = "";
        
        if (input.toLowerCase().includes("create")) {
          response = "I can help you create a new component or file. What would you like to create?";
        } else if (input.toLowerCase().includes("deploy")) {
          response = "I can help you deploy your application. Would you like to deploy to production or staging?";
        } else if (input.toLowerCase().includes("bug") || input.toLowerCase().includes("fix")) {
          response = "I'll help you debug that issue. Can you show me the error message or describe the problem in more detail?";
        } else {
          response = "I understand your request. In a full implementation, I'd connect to Vertex AI to provide a more helpful response. What specific development task can I help you with?";
        }
        
        // Add AI response
        const aiMessage: Message = {
          role: "assistant",
          content: response,
          timestamp: Date.now()
        };
        
        setTimeout(() => {
          setMessages(prev => [...prev, aiMessage]);
          setIsProcessing(false);
        }, 1000);
      }
      
    } catch (error) {
      console.error("Error processing message:", error);
      
      // Add error message
      const errorMessage: Message = {
        role: "system",
        content: "Sorry, there was an error processing your request. Please try again.",
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, errorMessage]);
      setIsProcessing(false);
      
      toast({
        title: "Error",
        description: "Failed to process your request. Please try again.",
        variant: "destructive"
      });
    }
  };

  const formatTimestamp = (timestamp?: number) => {
    if (!timestamp) return '';
    
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessageContent = (content: string) => {
    // Handle code blocks with syntax highlighting
    const formattedContent = content.replace(/```([a-z]*)\n([\s\S]*?)```/g, (_, language, code) => {
      return `<pre class="bg-secondary/20 p-2 rounded my-2 overflow-x-auto"><code>${code}</code></pre>`;
    });
    
    return <div dangerouslySetInnerHTML={{ __html: formattedContent.replace(/\n/g, '<br/>') }} />;
  };

  return (
    <div className="flex flex-col h-full border rounded-md bg-card">
      <div className="p-2 border-b bg-secondary/10 flex justify-between items-center">
        <h3 className="text-sm font-medium">Vertex AI Console</h3>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => {
            setMessages([{ 
              role: "system", 
              content: "Console cleared. How can I help you?", 
              timestamp: Date.now() 
            }]);
          }}
        >
          <i className="ri-eraser-line"></i>
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div 
            key={index} 
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div 
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === "user" 
                  ? "bg-primary/20 text-primary-foreground" 
                  : message.role === "system"
                    ? "bg-secondary/20 text-secondary-foreground"
                    : "bg-card border"
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold">
                  {message.role === "user" 
                    ? "You" 
                    : message.role === "system"
                      ? "System"
                      : "Vertex AI"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatTimestamp(message.timestamp)}
                </span>
              </div>
              <div className="text-sm">
                {renderMessageContent(message.content)}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSubmit} className="p-2 border-t">
        <div className="flex gap-2">
          <Textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command or ask a question... (e.g. 'explain(/src/App.tsx)' or 'Create a new API endpoint')"
            className="min-h-12 resize-none"
            disabled={isProcessing}
          />
          <Button 
            type="submit" 
            className="self-end"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <i className="ri-loader-4-line animate-spin"></i>
            ) : (
              <i className="ri-send-plane-fill"></i>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}