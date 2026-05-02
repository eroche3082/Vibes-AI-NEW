import React from 'react';
import Header from "@/components/layout/Header";
import FestivalVoice from '@/components/ai/FestivalVoice';

export default function FestivalVoicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Festival Voice Generator" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <FestivalVoice />
      </main>
    </div>
  );
}