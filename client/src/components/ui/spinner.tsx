import { cn } from "@/lib/utils";

// Componente de spinner sin elementos circulares
export function Spinner({ className }: { className?: string }) {
  return (
    <div 
      className={cn(
        "inline-block h-4 w-4 animate-spin border-2 border-current border-t-transparent text-foreground", 
        className
      )}
      style={{ 
        // Usar bordes rectos en lugar de redondeados
        borderRadius: 0 
      }}
    >
      <span className="sr-only">Cargando...</span>
    </div>
  );
}