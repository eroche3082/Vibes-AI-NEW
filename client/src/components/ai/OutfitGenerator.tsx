import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Loader2, SendIcon, SaveIcon, ShareIcon } from 'lucide-react';
import { generateOutfit } from "@/lib/vertexAI-client";
import { MUSIC_GENRES, FESTIVAL_TYPES, OUTFIT_STYLES } from "@/lib/constants";

interface OutfitGeneratorProps {
  initialFestival?: string;
}

export function OutfitGenerator({ initialFestival }: OutfitGeneratorProps) {
  const { toast } = useToast();
  const [festival, setFestival] = useState(initialFestival || '');
  const [style, setStyle] = useState('');
  const [budget, setBudget] = useState('');
  const [preferences, setPreferences] = useState('');
  const [generatedOutfit, setGeneratedOutfit] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Manejar generación de outfit
  const handleGenerateOutfit = async () => {
    if (!festival || !style) {
      toast({
        title: "Información incompleta",
        description: "Por favor ingresa el nombre del festival y selecciona un estilo.",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await generateOutfit(festival, style, preferences);
      
      if (response.success && response.description) {
        setGeneratedOutfit(response.description);
      } else {
        toast({
          title: "Error al generar outfit",
          description: response.error || "No se pudo generar el diseño de outfit.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error("Error generando outfit:", error);
      toast({
        title: "Error inesperado",
        description: "Ocurrió un error al comunicarse con la IA.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Manejar guardado de outfit (stub)
  const handleSaveOutfit = () => {
    // Implementación futura
    toast({
      title: "Outfit guardado",
      description: "Tu outfit ha sido guardado en tu colección.",
    });
  };
  
  // Manejar compartir outfit (stub)
  const handleShareOutfit = () => {
    // Implementación futura
    navigator.clipboard.writeText(generatedOutfit);
    toast({
      title: "Outfit copiado",
      description: "El diseño de outfit ha sido copiado al portapapeles.",
    });
  };
  
  // Formatear el texto para mostrar saltos de línea
  const formatOutfitText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i !== text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };
  
  return (
    <Card className="w-full h-full flex flex-col overflow-hidden shadow-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-orange-500 via-pink-500 to-violet-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">V</span>
          </div>
          Generador de Outfits con IA
        </CardTitle>
        <CardDescription>
          Crea el outfit perfecto para tu próximo festival con ayuda de IA
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-grow overflow-hidden p-4 grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="festival">Nombre del Festival</Label>
            <Input
              id="festival"
              placeholder="Ej: Tomorrowland, Electric Daisy Carnival..."
              value={festival}
              onChange={(e) => setFestival(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="style">Estilo Deseado</Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un estilo" />
              </SelectTrigger>
              <SelectContent>
                {OUTFIT_STYLES.map((style) => (
                  <SelectItem key={style.value} value={style.value}>
                    {style.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="budget">Presupuesto (opcional)</Label>
            <Input
              id="budget"
              placeholder="Ej: $200, Bajo presupuesto, Sin límite..."
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="preferences">Preferencias Adicionales (opcional)</Label>
            <Textarea
              id="preferences"
              placeholder="Colores preferidos, elementos a evitar, clima, cualquier detalle importante..."
              rows={3}
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
            />
          </div>
          
          <Button 
            onClick={handleGenerateOutfit} 
            className="w-full"
            disabled={isLoading || !festival || !style}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generando outfit...
              </>
            ) : (
              <>
                <SendIcon className="mr-2 h-4 w-4" />
                Generar Outfit
              </>
            )}
          </Button>
        </div>
        
        <div className="flex flex-col">
          <h3 className="font-medium text-sm mb-2">Diseño de Outfit</h3>
          <ScrollArea className="flex-grow max-h-[400px] overflow-auto border p-3 bg-background/50">
            {generatedOutfit ? (
              <div className="text-sm whitespace-pre-wrap">
                {formatOutfitText(generatedOutfit)}
              </div>
            ) : (
              <div className="text-muted-foreground text-center py-8">
                Aquí se mostrará el outfit generado por IA basado en tus preferencias
              </div>
            )}
          </ScrollArea>
          
          {generatedOutfit && (
            <div className="flex gap-2 mt-4">
              <Button variant="outline" onClick={handleSaveOutfit} className="flex-1">
                <SaveIcon className="mr-2 h-4 w-4" />
                Guardar
              </Button>
              <Button variant="outline" onClick={handleShareOutfit} className="flex-1">
                <ShareIcon className="mr-2 h-4 w-4" />
                Compartir
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default OutfitGenerator;