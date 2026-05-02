import React from 'react';
import Header from "@/components/layout/Header";
import { VertexAITester } from '@/components/vertex-ai/VertexAITester';

export default function VertexAITestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Vertex AI 2.5 Pro" />
      
      <main className="container px-4 py-8 mx-auto max-w-6xl">
        <VertexAITester />
      </main>
    </div>
  );
}