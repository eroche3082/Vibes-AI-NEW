import React from 'react';
import Header from "@/components/layout/Header";
import { OutfitGenerator } from '@/components/ai/OutfitGenerator';

export default function OutfitGeneratorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Outfit Generator" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-gradient">Diseña tu Look con IA</h1>
            <p className="text-muted-foreground">
              Nuestro generador de outfits impulsado por Gemini 2.5 Pro creará para ti el look perfecto 
              para cualquier festival o evento musical, adaptado a tus preferencias y estilo personal.
            </p>
          </div>
          
          <OutfitGenerator />
          
          <div className="mt-8 border-t border-gray-800 pt-6">
            <h2 className="text-xl font-semibold mb-4">Características del Generador de Outfits</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="glass-card p-4">
                <h3 className="text-lg font-medium text-primary mb-2">Personalización Completa</h3>
                <p className="text-sm text-muted-foreground">
                  Adapta tu outfit según el festival, tu presupuesto, el clima, y tus preferencias personales.
                </p>
              </div>
              
              <div className="glass-card p-4">
                <h3 className="text-lg font-medium text-primary mb-2">Recomendaciones de Marcas</h3>
                <p className="text-sm text-muted-foreground">
                  Recibe sugerencias de marcas específicas y tiendas donde conseguir cada prenda.
                </p>
              </div>
              
              <div className="glass-card p-4">
                <h3 className="text-lg font-medium text-primary mb-2">Paletas de Colores</h3>
                <p className="text-sm text-muted-foreground">
                  Obtén combinaciones de colores armoniosas con códigos hexadecimales precisos.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-gray-800 pt-6">
            <h2 className="text-xl font-semibold mb-3">Próximamente</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-800 bg-gradient-to-r from-zinc-900 to-gray-800/50">
                <p className="font-medium text-primary">Generación de Imágenes</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Visualiza tu outfit con imágenes generadas por IA basadas en tus preferencias.
                </p>
              </div>
              
              <div className="p-4 border border-gray-800 bg-gradient-to-r from-zinc-900 to-gray-800/50">
                <p className="font-medium text-primary">Integración con Tiendas</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Compra directamente los artículos recomendados con enlaces a tiendas online.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}