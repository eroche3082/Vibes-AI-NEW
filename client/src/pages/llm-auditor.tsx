import React from 'react';
import Header from "@/components/layout/Header";
import LLMAuditor from '@/components/ai-agents/LLMAuditor';

export default function LLMAuditorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="LLM Content Auditor" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <LLMAuditor />
      </main>
    </div>
  );
}