import React from 'react';
import Header from "@/components/layout/Header";
import FestivalTranscribe from '@/components/ai/FestivalTranscribe';

export default function FestivalTranscribePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Festival Voice Transcription" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <FestivalTranscribe />
      </main>
    </div>
  );
}