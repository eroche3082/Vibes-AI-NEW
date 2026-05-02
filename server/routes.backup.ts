import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFestivalSchema, insertUserSchema, insertTicketSchema, insertDesignSchema, insertExperienceSchema, insertVideoSchema } from "@shared/schema";
import { z } from "zod";
import { 
  createMuxAsset, 
  getMuxAsset, 
  deleteMuxAsset, 
  createPlaybackId, 
  getStreamUrl, 
  getThumbnailUrl,
  isMuxConfigured
} from "./mux";
import * as vertexAI from './vertexAI';

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  
  // Festivals routes
  app.get("/api/festivals", async (req: Request, res: Response) => {
    try {
      const status = req.query.status as string | undefined;
      
      let festivals;
      if (status) {
        festivals = await storage.getFestivalsByStatus(status);
      } else {
        festivals = await storage.getAllFestivals();
      }
      
      res.json(festivals);
    } catch (error) {
      res.status(500).json({ message: "Error fetching festivals" });
    }
  });

  app.get("/api/festivals/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid festival ID" });
      }
      
      const festival = await storage.getFestivalById(id);
      if (!festival) {
        return res.status(404).json({ message: "Festival not found" });
      }
      
      res.json(festival);
    } catch (error) {
      res.status(500).json({ message: "Error fetching festival" });
    }
  });

  app.post("/api/festivals", async (req: Request, res: Response) => {
    try {
      const festivalData = insertFestivalSchema.parse(req.body);
      const festival = await storage.createFestival(festivalData);
      res.status(201).json(festival);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid festival data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating festival" });
    }
  });

  // User routes
  app.post("/api/users", async (req: Request, res: Response) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(409).json({ message: "Username already exists" });
      }
      
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid user data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating user" });
    }
  });

  app.get("/api/users/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user" });
    }
  });

  // Tickets routes
  app.get("/api/users/:userId/tickets", async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      const tickets = await storage.getUserTickets(userId);
      res.json(tickets);
    } catch (error) {
      res.status(500).json({ message: "Error fetching tickets" });
    }
  });

  app.post("/api/tickets", async (req: Request, res: Response) => {
    try {
      const ticketData = insertTicketSchema.parse(req.body);
      const ticket = await storage.createTicket(ticketData);
      res.status(201).json(ticket);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid ticket data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating ticket" });
    }
  });

  // Designs routes
  app.get("/api/users/:userId/designs", async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      const designs = await storage.getUserDesigns(userId);
      res.json(designs);
    } catch (error) {
      res.status(500).json({ message: "Error fetching designs" });
    }
  });

  app.post("/api/designs", async (req: Request, res: Response) => {
    try {
      const designData = insertDesignSchema.parse(req.body);
      const design = await storage.createDesign(designData);
      res.status(201).json(design);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid design data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating design" });
    }
  });

  // Experiences routes
  app.get("/api/users/:userId/experiences", async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      const experiences = await storage.getUserExperiences(userId);
      res.json(experiences);
    } catch (error) {
      res.status(500).json({ message: "Error fetching experiences" });
    }
  });

  app.post("/api/experiences", async (req: Request, res: Response) => {
    try {
      const experienceData = insertExperienceSchema.parse(req.body);
      const experience = await storage.createExperience(experienceData);
      res.status(201).json(experience);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid experience data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating experience" });
    }
  });

  // Videos routes
  app.get("/api/videos", async (req: Request, res: Response) => {
    try {
      // Get all videos from all festivals
      const festivals = await storage.getAllFestivals();
      const allVideos = [];
      
      for (const festival of festivals) {
        const videos = await storage.getFestivalVideos(festival.id);
        allVideos.push(...videos);
      }
      
      res.json(allVideos);
    } catch (error) {
      res.status(500).json({ message: "Error fetching all videos" });
    }
  });
  
  app.get("/api/festivals/:festivalId/videos", async (req: Request, res: Response) => {
    try {
      const festivalId = parseInt(req.params.festivalId);
      if (isNaN(festivalId)) {
        return res.status(400).json({ message: "Invalid festival ID" });
      }
      
      const videos = await storage.getFestivalVideos(festivalId);
      res.json(videos);
    } catch (error) {
      res.status(500).json({ message: "Error fetching festival videos" });
    }
  });

  app.get("/api/users/:userId/videos", async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      const videos = await storage.getUserVideos(userId);
      res.json(videos);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user videos" });
    }
  });

  app.get("/api/videos/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid video ID" });
      }
      
      const video = await storage.getVideoById(id);
      if (!video) {
        return res.status(404).json({ message: "Video not found" });
      }
      
      res.json(video);
    } catch (error) {
      res.status(500).json({ message: "Error fetching video" });
    }
  });

  app.post("/api/videos", async (req: Request, res: Response) => {
    try {
      if (!isMuxConfigured()) {
        return res.status(503).json({ message: "MUX API not configured. Please set the environment variables." });
      }

      const videoData = insertVideoSchema.parse(req.body);
      
      // Create MUX asset if a video URL is provided
      if (videoData.videoUrl) {
        try {
          const asset = await createMuxAsset(videoData.videoUrl, videoData.title);
          videoData.muxAssetId = asset.id;
          
          // Create a playback ID
          const playbackResult = await createPlaybackId(asset.id);
          videoData.muxPlaybackId = playbackResult.id;
        } catch (muxError) {
          return res.status(500).json({ message: "Failed to create MUX asset", error: muxError instanceof Error ? muxError.message : String(muxError) });
        }
      } else {
        return res.status(400).json({ message: "Video URL is required" });
      }
      
      // Create video in storage
      const video = await storage.createVideo(videoData);
      res.status(201).json(video);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid video data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating video" });
    }
  });

  app.delete("/api/videos/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid video ID" });
      }
      
      const video = await storage.getVideoById(id);
      if (!video) {
        return res.status(404).json({ message: "Video not found" });
      }
      
      // Delete from MUX if it has an assetId
      if (video.muxAssetId) {
        try {
          await deleteMuxAsset(video.muxAssetId);
        } catch (muxError) {
          console.error("Failed to delete MUX asset:", muxError);
          // Continue with the deletion in our database even if MUX fails
        }
      }
      
      const deleted = await storage.deleteVideo(id);
      if (deleted) {
        res.status(204).send();
      } else {
        res.status(500).json({ message: "Failed to delete video" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error deleting video" });
    }
  });

  // API Vertex AI routes
  app.get("/api/vertex-ai/test", async (req: Request, res: Response) => {
    try {
      const result = await vertexAI.testConnection();
      res.json(result);
    } catch (error) {
      console.error("Error testing Vertex AI connection:", error);
      res.status(500).json({ 
        success: false, 
        message: "Error testing Vertex AI connection",
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  app.post("/api/vertex-ai/generate", async (req: Request, res: Response) => {
    try {
      const { prompt } = req.body;
      
      if (!prompt) {
        return res.status(400).json({ success: false, message: "Prompt is required" });
      }
      
      const result = await vertexAI.generateContent(prompt);
      res.json(result);
    } catch (error) {
      console.error("Error generating content with Vertex AI:", error);
      res.status(500).json({ 
        success: false, 
        message: "Error generating content with Vertex AI",
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });
  
  // Endpoint especial para mensajes de Vertex AI
  app.post("/api/ai/vertex/message", async (req: Request, res: Response) => {
    // Configuramos un timeout para evitar esperas muy largas
    const TIMEOUT_MS = 5000; // 5 segundos máximo
    let timeoutId: NodeJS.Timeout | null = null;
    
    // Promise con timeout para limitar el tiempo de espera
    const timeoutPromise = new Promise<any>((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error("La solicitud tardó demasiado tiempo en completarse"));
      }, TIMEOUT_MS);
    });
    
    try {
      // Permitimos recibir tanto formato messages como prompt directo
      const { messages, prompt, message } = req.body;
      let userMessage = '';
      
      // Determinar el mensaje del usuario - ahora también acepta 'message'
      if (prompt && typeof prompt === 'string') {
        // Si recibimos un prompt directo, lo usamos
        userMessage = prompt;
      } else if (message && typeof message === 'string') {
        // También aceptamos el parámetro 'message'
        userMessage = message;
      } else if (messages && Array.isArray(messages) && messages.length > 0) {
        // Si recibimos un array de mensajes, extraemos el último del usuario
        const userMsg = messages.find(msg => msg.role === 'user')?.content;
        if (userMsg) {
          userMessage = userMsg;
        } else {
          return res.status(400).json({ 
            success: false, 
            message: "Se requiere al menos un mensaje de usuario" 
          });
        }
      } else {
        // Si no hay prompt, message ni messages válidos
        return res.status(400).json({ 
          success: false, 
          message: "Se requiere un prompt/message o un array de mensajes con al menos un mensaje de usuario" 
        });
      }
      
      // Limitar longitud del mensaje para respuestas más rápidas
      if (userMessage.length > 200) {
        userMessage = userMessage.substring(0, 200);
      }
      
      // Competencia entre la respuesta y el timeout
      const result = await Promise.race([
        vertexAI.generateAssistantResponse(userMessage),
        timeoutPromise
      ]);
      
      // Cancelar el timeout si la respuesta llegó antes
      if (timeoutId) clearTimeout(timeoutId);
      
      res.json({
        success: true,
        text: result.text,
        message: {
          role: "assistant",
          content: result.text,
          model: result.model
        }
      });
    } catch (error) {
      console.error("Error procesando mensaje con Vertex AI:", error);
      
      // Limpiar el timeout si existe
      if (timeoutId) clearTimeout(timeoutId);
      
      // Enviar una respuesta rápida en caso de error
      res.status(500).json({ 
        success: false, 
        message: "Error procesando mensaje con Vertex AI: " + 
          (error instanceof Error ? error.message : String(error)),
        fallbackResponse: {
          role: "assistant",
          content: "Tomorrowland es uno de los festivales de música electrónica más grandes y famosos del mundo. Se celebra anualmente en Boom, Bélgica, y es conocido por sus impresionantes escenarios, efectos visuales y actuaciones de los mejores DJs internacionales.",
          model: "fallback"
        }
      });
    }
  });
  
  // Endpoint para generar diseño de outfit
  app.post("/api/ai/vertex/outfit", async (req: Request, res: Response) => {
    // Configuramos un timeout para evitar esperas muy largas
    const TIMEOUT_MS = 5000; // 5 segundos máximo
    let timeoutId: NodeJS.Timeout | null = null;
    
    // Promise con timeout para limitar el tiempo de espera
    const timeoutPromise = new Promise<any>((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error("La generación del outfit tardó demasiado tiempo en completarse"));
      }, TIMEOUT_MS);
    });
    
    try {
      const { festival, style, budget, preferences } = req.body;
      
      if (!festival || !style) {
        if (timeoutId) clearTimeout(timeoutId);
        return res.status(400).json({ 
          success: false, 
          message: "Se requiere festival y estilo para generar el diseño" 
        });
      }
      
      // Competencia entre la generación y el timeout
      const result = await Promise.race([
        vertexAI.generateOutfitDesign(
          festival,
          style,
          budget,
          preferences
        ),
        timeoutPromise
      ]);
      
      // Cancelar el timeout si la respuesta llegó antes
      if (timeoutId) clearTimeout(timeoutId);
      
      res.json({
        success: result.success,
        text: result.text,
        model: result.model
      });
    } catch (error) {
      console.error("Error generando diseño de outfit:", error);
      
      // Limpiar el timeout si existe
      if (timeoutId) clearTimeout(timeoutId);
      
      // Enviar una respuesta rápida en caso de error o timeout
      // Obtenemos los valores de la petición para personalizar la respuesta fallback
      const festivalName = festival || 'Tomorrowland';
      const styleType = style || 'futurista';
      const budgetAmount = budget || '300€';
      
      // Generamos una respuesta adaptada al festival y estilo
      let fallbackText = '';
      
      // Seleccionamos una plantilla según el estilo solicitado
      if (styleType.toLowerCase().includes('boho') || styleType.toLowerCase().includes('hippie')) {
        fallbackText = `Diseño Bohemio para ${festivalName}:

1. Prendas y accesorios:
   - Vestido/falda larga de estampado floral
   - Top o camisa holgada de algodón orgánico
   - Chaleco con flecos
   - Sandalias planas estilo gladiador
   - Sombrero de ala ancha
   - Bandana o pañuelo para el pelo

2. Colores:
   - Terracota natural (#CD5C35)
   - Verde salvia (#B2BEB5)
   - Beige arena (#F5F5DC)
   - Marrón tierra (#8B4513)

3. Tiendas recomendadas:
   - Free People para piezas bohemias
   - Urban Outfitters para accesorios
   - Etsy para piezas artesanales
   - Tiendas locales de segunda mano

4. Presupuesto aproximado (dentro de ${budgetAmount}):
   - Vestido/falda: 45€
   - Top/camisa: 30€
   - Chaleco: 35€
   - Calzado: 40€
   - Accesorios: 30€
   
5. Personalización:
   - Añade accesorios étnicos y artesanales
   - Apuesta por materiales naturales como algodón, yute y lino
   - Complementa con henna o tatuajes temporales de inspiración tribal`;
      } else if (styleType.toLowerCase().includes('futur') || styleType.toLowerCase().includes('cyber')) {
        fallbackText = `Diseño Futurista/Cyberpunk para ${festivalName}:

1. Prendas y accesorios:
   - Top metalizado o camiseta con cortes geométricos
   - Pantalones/shorts con detalles reflectantes
   - Chaqueta con hombreras pronunciadas o detalles LED
   - Botas plataforma con hebillas metálicas
   - Gafas de sol futuristas o visor LED
   - Guantes sin dedos con detalles metálicos

2. Colores:
   - Plateado metálico (#C0C0C0)
   - Negro profundo (#000000)
   - Neón eléctrico (#00FF00)
   - Azul digital (#0000FF)

3. Tiendas recomendadas:
   - ASOS para piezas base
   - Cyberdog para elementos futuristas
   - Etéreo Shop para accesorios cyberpunk
   - Amazon para componentes LED

4. Presupuesto aproximado (dentro de ${budgetAmount}):
   - Top/camiseta: 35€
   - Pantalones/shorts: 45€
   - Chaqueta: 90€
   - Calzado: 70€
   - Accesorios: 40€
   
5. Personalización:
   - Integra elementos tecnológicos como luces LED
   - Usa maquillaje con formas geométricas y metalizados
   - Considera un peinado con colores neón o plateados`;
      } else {
        // Estilo genérico festival adaptado a cualquier solicitud
        fallbackText = `Diseño ${styleType} para ${festivalName}:

1. Prendas y accesorios:
   - Camiseta/top ligero y cómodo
   - Shorts/pantalones frescos y funcionales
   - Chaqueta ligera para la noche
   - Calzado cómodo para bailar largas horas
   - Gorro/sombrero para protección solar
   - Bandolera o riñonera segura para efectos personales

2. Colores:
   - Colores vibrantes que reflejen tu personalidad
   - Tonos adaptados al estilo ${styleType}
   - Combinaciones que destaquen en ambiente festival

3. Tiendas recomendadas:
   - Tiendas locales especializadas en festivales
   - H&M y Zara para piezas básicas económicas
   - Plataformas online con variedad de estilos
   - Tiendas vintage para piezas únicas

4. Presupuesto aproximado (dentro de ${budgetAmount}):
   - Prendas superiores: 40€
   - Prendas inferiores: 45€
   - Calzado: 60€
   - Accesorios: 35€
   
5. Personalización:
   - Adapta el outfit según las condiciones climáticas del festival
   - Prioriza la comodidad para disfrutar la experiencia musical
   - Añade elementos únicos que reflejen tu personalidad`;
      }
      
      res.status(500).json({ 
        success: false, 
        message: "Error generando diseño de outfit: " + 
          (error instanceof Error ? error.message : String(error)),
        fallbackResponse: {
          text: fallbackText,
          model: "fallback"
        }
      });
    }
  });
  
  // Endpoint para generar prompts de imágenes
  app.post("/api/ai/vertex/image-prompt", async (req: Request, res: Response) => {
    try {
      const { description } = req.body;
      
      if (!description) {
        return res.status(400).json({ 
          success: false, 
          message: "Se requiere una descripción para generar el prompt de imagen" 
        });
      }
      
      // Generar prompt para imagen
      const result = await vertexAI.generateImagePrompt(description);
      
      res.json(result);
    } catch (error) {
      console.error("Error generando prompt de imagen:", error);
      res.status(500).json({ 
        success: false, 
        message: "Error generando prompt de imagen",
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
