import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Mic, Square, Upload } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

interface TranscriptionResult {
  success: boolean;
  transcript?: string;
  confidence?: number;
  languageCode?: string;
  error?: string;
  message?: string;
}

const LANGUAGE_OPTIONS = [
  { value: 'en-US', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'es-ES', label: 'Spanish (Spain)' },
  { value: 'es-MX', label: 'Spanish (Mexico)' },
  { value: 'fr-FR', label: 'French' },
  { value: 'de-DE', label: 'German' },
  { value: 'pt-BR', label: 'Portuguese (Brazil)' },
  { value: 'it-IT', label: 'Italian' },
];

export default function FestivalTranscribe() {
  const [languageCode, setLanguageCode] = useState('en-US');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [transcription, setTranscription] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [activeTab, setActiveTab] = useState('record');
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const startRecording = async () => {
    try {
      setErrorMessage('');
      setTranscription(null);
      setConfidence(null);
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      setErrorMessage('Could not access microphone. Please check permissions.');
    }
  };
  
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // Stop timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      
      // Stop all audio tracks
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setErrorMessage('');
    setTranscription(null);
    setConfidence(null);
    
    if (file) {
      // Check file type
      if (!file.type.startsWith('audio/')) {
        setErrorMessage('Please upload an audio file.');
        return;
      }
      
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrorMessage('File size exceeds 10MB limit.');
        return;
      }
      
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
    }
  };
  
  const transcribeAudio = async () => {
    if (!audioUrl) {
      setErrorMessage('No audio available for transcription.');
      return;
    }
    
    try {
      setIsProcessing(true);
      setErrorMessage('');
      
      // Convert audio to base64
      const response = await fetch(audioUrl);
      const blob = await response.blob();
      
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      
      reader.onloadend = async () => {
        // Extract base64 data (remove the data URL prefix)
        const base64Audio = (reader.result as string).split(',')[1];
        
        try {
          const transcribeResponse = await fetch('/api/speech-to-text', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              audioContent: base64Audio,
              languageCode,
              sampleRateHertz: 44100 // Default sample rate
            }),
          });
          
          const data: TranscriptionResult = await transcribeResponse.json();
          
          if (transcribeResponse.ok && data.success) {
            setTranscription(data.transcript || 'No speech detected');
            setConfidence(data.confidence || 0);
          } else {
            setErrorMessage(data.error || data.message || 'Failed to transcribe audio');
          }
        } catch (error) {
          console.error('Error transcribing audio:', error);
          setErrorMessage('An error occurred during transcription');
        } finally {
          setIsProcessing(false);
        }
      };
      
      reader.onerror = () => {
        setErrorMessage('Error reading audio file');
        setIsProcessing(false);
      };
      
    } catch (error) {
      console.error('Error processing audio:', error);
      setErrorMessage('Error processing audio file');
      setIsProcessing(false);
    }
  };
  
  const clearAll = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
    setTranscription(null);
    setConfidence(null);
    setErrorMessage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 bg-black/50 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Festival Voice Transcription</CardTitle>
          <CardDescription>
            Record or upload audio to transcribe speech from interviews, festival announcements, or performances.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="record">Record Audio</TabsTrigger>
              <TabsTrigger value="upload">Upload Audio</TabsTrigger>
            </TabsList>
            
            <TabsContent value="record" className="space-y-4">
              <div className="flex flex-col items-center justify-center p-6 border border-zinc-800 rounded-lg bg-black/30">
                {isRecording ? (
                  <>
                    <div className="animate-pulse flex items-center justify-center w-16 h-16 rounded-full bg-red-500 mb-4">
                      <Square className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-lg font-medium mb-2">Recording...</p>
                    <p className="text-2xl font-bold mb-4">{formatTime(recordingTime)}</p>
                    <Button 
                      variant="destructive"
                      size="lg"
                      onClick={stopRecording}
                      className="px-8"
                    >
                      Stop Recording
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-zinc-800 hover:bg-purple-600 transition-colors mb-4 cursor-pointer"
                      onClick={startRecording}
                    >
                      <Mic className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-lg">Click to start recording</p>
                  </>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="upload" className="space-y-4">
              <div className="flex flex-col items-center justify-center p-6 border border-zinc-800 rounded-lg bg-black/30">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="audio-upload"
                />
                <label htmlFor="audio-upload" className="cursor-pointer">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-zinc-800 hover:bg-purple-600 transition-colors mb-4">
                      <Upload className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-lg">Click to upload audio</p>
                    <p className="text-xs text-zinc-400 mt-2">Supports WAV, MP3, M4A (Max: 10MB)</p>
                  </div>
                </label>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="language-select">Language</Label>
              <Select value={languageCode} onValueChange={setLanguageCode}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGE_OPTIONS.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {audioUrl && (
              <div className="space-y-2">
                <Label>Preview Audio</Label>
                <div className="rounded-lg bg-gradient-to-r from-violet-900/30 to-blue-900/30 p-4">
                  <audio src={audioUrl} controls className="w-full" />
                </div>
                <div className="flex justify-end space-x-2 mt-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={clearAll}
                  >
                    Clear
                  </Button>
                  <Button 
                    size="sm"
                    onClick={transcribeAudio}
                    disabled={isProcessing}
                    className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Transcribing...
                      </>
                    ) : (
                      'Transcribe'
                    )}
                  </Button>
                </div>
              </div>
            )}
            
            {errorMessage && (
              <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {transcription && (
        <Card className="border-0 bg-black/50 shadow-xl overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Transcription Result</CardTitle>
            {confidence !== null && (
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-zinc-400">Confidence</span>
                  <span className="text-sm font-medium">{Math.round(confidence * 100)}%</span>
                </div>
                <Progress value={confidence * 100} className="h-2" />
              </div>
            )}
          </CardHeader>
          <CardContent>
            <Textarea 
              value={transcription} 
              readOnly 
              className="min-h-32 bg-zinc-900/50"
              onChange={(e) => setTranscription(e.target.value)}
            />
          </CardContent>
          <CardFooter className="px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 flex justify-between">
            <p className="text-xs text-zinc-400">
              Language: {LANGUAGE_OPTIONS.find(l => l.value === languageCode)?.label || languageCode}
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs"
              onClick={() => {
                navigator.clipboard.writeText(transcription);
              }}
            >
              Copy to Clipboard
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}