import React from 'react';
import Header from "@/components/layout/Header";
import PersonalizedShopping from '@/components/ai-agents/PersonalizedShopping';

export default function PersonalizedShoppingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Festival Shopping Assistant" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <PersonalizedShopping />
      </main>
    </div>
  );
}