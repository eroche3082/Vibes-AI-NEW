import React from 'react';
import Header from "@/components/layout/Header";
import FestivalWeather from '@/components/ai/FestivalWeather';

export default function FestivalWeatherPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Festival Weather Planner" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <FestivalWeather />
      </main>
    </div>
  );
}