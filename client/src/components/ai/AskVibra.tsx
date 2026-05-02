import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { sendVertexMessage } from "@/lib/vertexAI-client";
import { Loader2, SendIcon, MicIcon, ImageIcon } from 'lucide-react';

// Definición de tipos para mensajes
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Componente principal Ask Vibra
export function AskVibra() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-message",
      role: "assistant",
      content: "¡Hola! Soy Vibra AI, tu asistente para festivales, música y moda. ¿En qué puedo ayudarte hoy?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Scroll automático al enviar/recibir mensajes
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  // Generar ID único para mensajes
  const generateId = () => `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  
  // Manejar envío de mensaje
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);
    
    try {
      // Llamar a la API de Gemini 2.5 Pro
      const response = await sendVertexMessage(userMessage.content);
      
      if (response.success && response.message) {
        // Agregar respuesta del asistente
        const assistantMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: response.message.content,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, assistantMessage]);
      } else {
        // Manejar error
        setMessages(prev => [
          ...prev, 
          {
            id: generateId(),
            role: 'assistant',
            content: "Lo siento, tuve un problema al procesar tu solicitud. ¿Puedes intentarlo de nuevo?",
            timestamp: new Date()
          }
        ]);
        
        toast({
          title: "Error de conexión",
          description: response.error || "No se pudo conectar con el servicio de IA",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error("Error enviando mensaje:", error);
      
      // Agregar mensaje de error
      setMessages(prev => [
        ...prev, 
        {
          id: generateId(),
          role: 'assistant',
          content: "Lo siento, ha ocurrido un error inesperado. Por favor intenta más tarde.",
          timestamp: new Date()
        }
      ]);
      
      toast({
        title: "Error inesperado",
        description: "No se pudo completar la solicitud",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Manejar envío con Enter
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  // Formatear el texto para mostrar saltos de línea
  const formatMessageText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i !== text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };
  
  return (
    <Card className="w-full h-full flex flex-col overflow-hidden shadow-xl">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-purple-600 via-fuchsia-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">V</span>
          </div>
          Ask Vibra
        </CardTitle>
        <CardDescription>
          Tu asistente personal para festivales, música y moda
        </CardDescription>
      </CardHeader>
      
      <CardContent className="p-0 flex-grow overflow-hidden">
        <ScrollArea className="h-[calc(100%-1rem)] max-h-[500px] px-4">
          <div className="flex flex-col gap-4 py-4">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`
                    max-w-[80%] p-3
                    ${message.role === 'user' 
                      ? 'bg-gradient-to-r from-violet-500 to-purple-700 text-white' 
                      : 'bg-gray-800 text-white'
                    }
                  `}
                >
                  <div className="text-sm">{formatMessageText(message.content)}</div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </CardContent>
      
      <CardFooter className="pt-2 pb-4 flex items-end">
        <div className="flex flex-col w-full gap-2">
          <div className="flex items-center gap-2">
            <Textarea
              placeholder="Pregúntame sobre festivales, música, outfit recommendations..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-grow resize-none min-h-[60px]"
              disabled={isLoading}
              rows={2}
            />
            <Button 
              onClick={handleSendMessage} 
              className="h-14 w-14 flex-shrink-0 bg-primary hover:bg-primary/90"
              disabled={isLoading || !inputValue.trim()}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <SendIcon className="h-5 w-5" />
              )}
            </Button>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 px-2" title="Subir imagen (próximamente)">
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="h-8 px-2" title="Usar micrófono (próximamente)">
                <MicIcon className="h-4 w-4" />
              </Button>
            </div>
            <span className="text-xs text-muted-foreground">
              Powered by Gemini 2.5 Pro
            </span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

export default AskVibra;