import React from 'react';
import Header from "@/components/layout/Header";
import { AskVibra } from '@/components/ai/AskVibra';

export default function AskVibraPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Ask Vibra" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 md:col-start-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2 text-gradient">Ask Vibra AI</h1>
              <p className="text-muted-foreground">
                Tu asistente personal impulsado por Gemini 2.5 Pro para todo lo relacionado con festivales, 
                música, moda y experiencias inmersivas. ¡Pregúntame lo que quieras!
              </p>
            </div>
            
            <AskVibra />
            
            <div className="mt-8 border-t border-gray-800 pt-6">
              <h2 className="text-xl font-semibold mb-3">Cosas que puedes preguntarme:</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <div className="glass-card p-3">
                  <p className="text-primary font-medium">🎵 Recomendaciones de festivales</p>
                  <p className="text-sm text-muted-foreground">
                    "¿Qué festivales me recomiendas si me gusta el techno, tengo $500 y vivo en Colombia?"
                  </p>
                </div>
                
                <div className="glass-card p-3">
                  <p className="text-primary font-medium">👗 Consejos de moda</p>
                  <p className="text-sm text-muted-foreground">
                    "¿Qué outfit me recomiendas para un festival de música electrónica al aire libre?"
                  </p>
                </div>
                
                <div className="glass-card p-3">
                  <p className="text-primary font-medium">✈️ Planificación de viaje</p>
                  <p className="text-sm text-muted-foreground">
                    "¿Cuál es la mejor forma de llegar a Tomorrowland desde México y dónde hospedarme?"
                  </p>
                </div>
                
                <div className="glass-card p-3">
                  <p className="text-primary font-medium">💃 Géneros musicales</p>
                  <p className="text-sm text-muted-foreground">
                    "Explícame la diferencia entre Techno, Tech House y Minimal Techno"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}