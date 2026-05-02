import React from 'react';
import Header from "@/components/layout/Header";
import YouTubeSearch from '@/components/ai/YouTubeSearch';

export default function YouTubeSearchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Festival Video Search" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <YouTubeSearch />
      </main>
    </div>
  );
}