import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Play, Pause, Volume2, VolumeX } from "lucide-react";

interface TextToSpeechResult {
  success: boolean;
  audioContent?: string; // Base64 encoded audio
  format?: string;
  voice?: string;
  languageCode?: string;
  error?: string;
}

const AVAILABLE_VOICES = [
  { id: 'en-US-Standard-A', name: 'Female (US) - Standard', gender: 'FEMALE', language: 'en-US' },
  { id: 'en-US-Standard-B', name: 'Male (US) - Standard', gender: 'MALE', language: 'en-US' },
  { id: 'en-US-Wavenet-A', name: 'Female (US) - Natural', gender: 'FEMALE', language: 'en-US' },
  { id: 'en-US-Wavenet-B', name: 'Male (US) - Natural', gender: 'MALE', language: 'en-US' },
  { id: 'en-GB-Standard-A', name: 'Female (UK) - Standard', gender: 'FEMALE', language: 'en-GB' },
  { id: 'en-GB-Standard-B', name: 'Male (UK) - Standard', gender: 'MALE', language: 'en-GB' },
  { id: 'es-ES-Standard-A', name: 'Female (Spain) - Standard', gender: 'FEMALE', language: 'es-ES' },
  { id: 'es-ES-Standard-B', name: 'Male (Spain) - Standard', gender: 'MALE', language: 'es-ES' }
];

export default function FestivalVoice() {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState('en-US-Standard-B');
  const [isConverting, setIsConverting] = useState(false);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const getSelectedVoiceDetails = () => {
    return AVAILABLE_VOICES.find(voice => voice.id === selectedVoice) || AVAILABLE_VOICES[0];
  };
  
  const convertTextToSpeech = async () => {
    if (!text.trim()) {
      setErrorMessage('Please enter some text to convert');
      return;
    }

    try {
      setIsConverting(true);
      setErrorMessage('');
      setAudioSrc(null);
      
      const voiceDetails = getSelectedVoiceDetails();
      
      const response = await fetch('/api/text-to-speech', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text.trim(),
          voice: voiceDetails.id,
          languageCode: voiceDetails.language,
          gender: voiceDetails.gender,
        }),
      });
      
      const data: TextToSpeechResult = await response.json();
      
      if (response.ok && data.success && data.audioContent) {
        // Create audio source from base64 encoded audio
        const audioSrc = `data:audio/mp3;base64,${data.audioContent}`;
        setAudioSrc(audioSrc);
        
        // Play the audio automatically
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play()
              .then(() => setIsPlaying(true))
              .catch(err => console.error('Error playing audio:', err));
          }
        }, 300);
      } else {
        setErrorMessage(data.error || 'Failed to convert text to speech');
      }
    } catch (error) {
      console.error('Error converting text to speech:', error);
      setErrorMessage('An error occurred during the conversion process');
    } finally {
      setIsConverting(false);
    }
  };
  
  const handlePlayPause = () => {
    if (!audioRef.current || !audioSrc) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play()
        .catch(err => console.error('Error playing audio:', err));
    }
    
    setIsPlaying(!isPlaying);
  };
  
  const handleMute = () => {
    if (!audioRef.current) return;
    
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };
  
  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 bg-black/50 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Festival Voice Generator</CardTitle>
          <CardDescription>
            Convert text to speech using AI voices. Create announcements or audio guides for your festival experience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="voice-select">Select Voice</Label>
              <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a voice" />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABLE_VOICES.map((voice) => (
                    <SelectItem key={voice.id} value={voice.id}>
                      {voice.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="text-input">Text to Convert</Label>
              <Textarea
                id="text-input"
                placeholder="Enter the text you want to convert to speech. Ideal for festival announcements or guides."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-32"
              />
              {errorMessage && (
                <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
              )}
            </div>
            
            <Button
              onClick={convertTextToSpeech}
              disabled={isConverting || !text.trim()}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
            >
              {isConverting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Converting...
                </>
              ) : (
                'Convert to Speech'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {audioSrc && (
        <Card className="border-0 bg-black/50 shadow-xl overflow-hidden">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="rounded-lg bg-gradient-to-r from-purple-900/30 to-blue-900/30 p-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-white">Generated Audio</h3>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="rounded-full w-10 h-10 p-0 flex items-center justify-center"
                      onClick={handleMute}
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      className="rounded-full w-10 h-10 p-0 flex items-center justify-center"
                      onClick={handlePlayPause}
                    >
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </Button>
                  </div>
                </div>
                <div className="mt-2">
                  <audio 
                    ref={audioRef}
                    src={audioSrc}
                    onEnded={handleAudioEnded}
                    controls 
                    className="w-full rounded"
                    style={{ height: '40px' }}
                  >
                    Your browser does not support the audio element.
                  </audio>
                </div>
              </div>
              <div className="text-sm text-zinc-400">
                <p>Voice: {getSelectedVoiceDetails().name}</p>
                <p className="mt-1">Text length: {text.trim().length} characters</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="px-6 py-4 border-t border-zinc-800 bg-zinc-900/50">
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs"
              onClick={() => {
                // Create a temporary anchor to trigger download
                const a = document.createElement('a');
                a.href = audioSrc;
                a.download = `festival-voice-${Date.now()}.mp3`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
            >
              Download Audio
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}