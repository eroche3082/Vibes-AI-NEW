import React from 'react';
import Header from "@/components/layout/Header";
import FestivalVision from '@/components/ai/FestivalVision';

export default function FestivalVisionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Festival Vision Analysis" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <FestivalVision />
      </main>
    </div>
  );
}