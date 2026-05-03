import {
  users, type User, type InsertUser,
  festivals, type Festival, type InsertFestival,
  tickets, type Ticket, type InsertTicket,
  designs, type Design, type InsertDesign,
  experiences, type Experience, type InsertExperience,
  videos, type Video, type InsertVideo,
  payments, type Payment, type InsertPayment,
  products, type Product, type InsertProduct,
  mapLocations, type MapLocation, type InsertMapLocation
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined>;
  updateUserFirebaseUid(userId: number, firebaseUid: string): Promise<User>;
  createUser(user: InsertUser): Promise<User>;
  updateUserStripeInfo(userId: number, stripeInfo: { stripeCustomerId: string, stripeSubscriptionId: string }): Promise<User>;
  updateUserSubscriptionStatus(userId: number, status: string): Promise<User>;

  // Festival operations
  getAllFestivals(): Promise<Festival[]>;
  getFestivalsByStatus(status: string): Promise<Festival[]>;
  getFestivalById(id: number): Promise<Festival | undefined>;
  createFestival(festival: InsertFestival): Promise<Festival>;

  // Ticket operations
  getUserTickets(userId: number): Promise<Ticket[]>;
  createTicket(ticket: InsertTicket): Promise<Ticket>;
  getTicketById(id: number): Promise<Ticket | undefined>;

  // Design operations
  getUserDesigns(userId: number): Promise<Design[]>;
  createDesign(design: InsertDesign): Promise<Design>;
  getDesignById(id: number): Promise<Design | undefined>;

  // Experience operations
  getUserExperiences(userId: number): Promise<Experience[]>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  getExperienceById(id: number): Promise<Experience | undefined>;

  // Video operations
  getFestivalVideos(festivalId: number): Promise<Video[]>;
  getUserVideos(userId: number): Promise<Video[]>;
  createVideo(video: InsertVideo): Promise<Video>;
  getVideoById(id: number): Promise<Video | undefined>;
  updateVideo(id: number, updates: Partial<Video>): Promise<Video | undefined>;
  deleteVideo(id: number): Promise<boolean>;

  // Payment operations
  createPayment(payment: InsertPayment): Promise<Payment>;
  getUserPayments(userId: number): Promise<Payment[]>;
  getPaymentById(id: number): Promise<Payment | undefined>;
  updatePaymentStatus(id: number, status: string): Promise<Payment | undefined>;

  // Product operations
  getAllProducts(): Promise<Product[]>;
  getProductById(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, updates: Partial<Product>): Promise<Product | undefined>;

  // Map Location operations
  getFestivalMapLocations(festivalId: number): Promise<MapLocation[]>;
  getMapLocationById(id: number): Promise<MapLocation | undefined>;
  createMapLocation(mapLocation: InsertMapLocation): Promise<MapLocation>;
  updateMapLocation(id: number, updates: Partial<MapLocation>): Promise<MapLocation | undefined>;
  deleteMapLocation(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private festivals: Map<number, Festival>;
  private tickets: Map<number, Ticket>;
  private designs: Map<number, Design>;
  private experiences: Map<number, Experience>;
  private videos: Map<number, Video>;
  private mapLocations: Map<number, MapLocation>;
  private payments: Map<number, Payment>;
  private products: Map<number, Product>;
  private userIdCounter: number;
  private festivalIdCounter: number;
  private ticketIdCounter: number;
  private designIdCounter: number;
  private experienceIdCounter: number;
  private videoIdCounter: number;
  private mapLocationIdCounter: number;
  private paymentIdCounter: number;
  private productIdCounter: number;

  constructor() {
    this.users = new Map();
    this.festivals = new Map();
    this.tickets = new Map();
    this.designs = new Map();
    this.experiences = new Map();
    this.videos = new Map();
    this.mapLocations = new Map();
    this.payments = new Map();
    this.products = new Map();
    this.userIdCounter = 1;
    this.festivalIdCounter = 1;
    this.ticketIdCounter = 1;
    this.designIdCounter = 1;
    this.experienceIdCounter = 1;
    this.videoIdCounter = 1;
    this.mapLocationIdCounter = 1;
    this.paymentIdCounter = 1;
    this.productIdCounter = 1;

    // Add some initial festival data
    this.initializeSampleFestivals();
    // Add some initial video data
    this.initializeSampleVideos();
    // Add some initial map location data
    this.initializeSampleMapLocations();
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.firebaseUid === firebaseUid,
    );
  }

  async updateUserFirebaseUid(userId: number, firebaseUid: string): Promise<User> {
    const user = this.users.get(userId);
    if (!user) throw new Error("User not found");
    const updatedUser = { ...user, firebaseUid };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = this.userIdCounter++;
    const newUser: User = { 
      ...user, 
      id, 
      createdAt: new Date(),
      firebaseUid: user.firebaseUid ?? null,
      displayName: user.displayName ?? null,
      profileImage: user.profileImage ?? null,
      bio: user.bio ?? null,
      preferences: user.preferences ?? null,
      stripeCustomerId: user.stripeCustomerId ?? null,
      stripeSubscriptionId: user.stripeSubscriptionId ?? null,
      subscriptionStatus: user.subscriptionStatus ?? null,
      subscriptionTier: user.subscriptionTier ?? null
    };
    this.users.set(id, newUser);
    return newUser;
  }

  async updateUserStripeInfo(userId: number, stripeInfo: { stripeCustomerId: string, stripeSubscriptionId: string }): Promise<User> {
    const user = this.users.get(userId);
    if (!user) throw new Error('User not found');
    
    const updatedUser = { 
      ...user, 
      stripeCustomerId: stripeInfo.stripeCustomerId,
      stripeSubscriptionId: stripeInfo.stripeSubscriptionId
    };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  async updateUserSubscriptionStatus(userId: number, status: string): Promise<User> {
    const user = this.users.get(userId);
    if (!user) throw new Error('User not found');
    
    const updatedUser = { ...user, subscriptionStatus: status };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  // Festival operations
  async getAllFestivals(): Promise<Festival[]> {
    return Array.from(this.festivals.values());
  }

  async getFestivalsByStatus(status: string): Promise<Festival[]> {
    return Array.from(this.festivals.values()).filter(
      (festival) => festival.status === status
    );
  }

  async getFestivalById(id: number): Promise<Festival | undefined> {
    return this.festivals.get(id);
  }

  async createFestival(festival: InsertFestival): Promise<Festival> {
    const id = this.festivalIdCounter++;
    const newFestival: Festival = { 
      ...festival, 
      id, 
      createdAt: new Date(),
      description: festival.description ?? null,
      imageUrl: festival.imageUrl ?? null,
      ticketPrice: festival.ticketPrice ?? null,
      capacity: festival.capacity ?? null,
      tags: festival.tags ?? null
    };
    this.festivals.set(id, newFestival);
    return newFestival;
  }

  // Ticket operations
  async getUserTickets(userId: number): Promise<Ticket[]> {
    return Array.from(this.tickets.values()).filter(
      (ticket) => ticket.userId === userId
    );
  }

  async createTicket(ticket: InsertTicket): Promise<Ticket> {
    const id = this.ticketIdCounter++;
    const newTicket: Ticket = { 
      ...ticket, 
      id, 
      purchaseDate: new Date(),
      isUsed: ticket.isUsed ?? null
    };
    this.tickets.set(id, newTicket);
    return newTicket;
  }

  async getTicketById(id: number): Promise<Ticket | undefined> {
    return this.tickets.get(id);
  }

  // Design operations
  async getUserDesigns(userId: number): Promise<Design[]> {
    return Array.from(this.designs.values()).filter(
      (design) => design.userId === userId
    );
  }

  async createDesign(design: InsertDesign): Promise<Design> {
    const id = this.designIdCounter++;
    const newDesign: Design = { 
      ...design, 
      id, 
      createdAt: new Date(),
      description: design.description ?? null,
      imageUrl: design.imageUrl ?? null,
      tags: design.tags ?? null,
      isPurchased: design.isPurchased ?? null
    };
    this.designs.set(id, newDesign);
    return newDesign;
  }

  async getDesignById(id: number): Promise<Design | undefined> {
    return this.designs.get(id);
  }

  // Experience operations
  async getUserExperiences(userId: number): Promise<Experience[]> {
    return Array.from(this.experiences.values()).filter(
      (experience) => experience.userId === userId
    );
  }

  async createExperience(experience: InsertExperience): Promise<Experience> {
    const id = this.experienceIdCounter++;
    const newExperience: Experience = { 
      ...experience, 
      id, 
      createdAt: new Date(),
      rating: experience.rating ?? null,
      review: experience.review ?? null,
      photos: experience.photos ?? null,
      mood: experience.mood ?? null
    };
    this.experiences.set(id, newExperience);
    return newExperience;
  }

  async getExperienceById(id: number): Promise<Experience | undefined> {
    return this.experiences.get(id);
  }

  // Video operations
  async getFestivalVideos(festivalId: number): Promise<Video[]> {
    return Array.from(this.videos.values()).filter(
      (video) => video.festivalId === festivalId
    );
  }

  async getUserVideos(userId: number): Promise<Video[]> {
    return Array.from(this.videos.values()).filter(
      (video) => video.uploadedBy === userId
    );
  }

  async createVideo(video: InsertVideo): Promise<Video> {
    const id = this.videoIdCounter++;
    const newVideo: Video = { 
      ...video, 
      id, 
      createdAt: new Date(),
      description: video.description ?? null,
      tags: video.tags ?? null,
      artistId: video.artistId ?? null,
      muxPlaybackId: video.muxPlaybackId ?? null,
      thumbnail: video.thumbnail ?? null,
      duration: video.duration ?? null,
      isPublished: video.isPublished ?? true,
      uploadedBy: video.uploadedBy ?? 1,
      viewCount: 0
    };
    this.videos.set(id, newVideo);
    return newVideo;
  }

  async getVideoById(id: number): Promise<Video | undefined> {
    return this.videos.get(id);
  }

  async updateVideo(id: number, updates: Partial<Video>): Promise<Video | undefined> {
    const video = this.videos.get(id);
    if (!video) return undefined;

    const updatedVideo = { ...video, ...updates };
    this.videos.set(id, updatedVideo);
    return updatedVideo;
  }

  async deleteVideo(id: number): Promise<boolean> {
    return this.videos.delete(id);
  }

  // Initialize sample festivals for demo purposes
  private initializeSampleFestivals() {
    const sampleFestivals: InsertFestival[] = [
      {
        name: "Electric Daisy Carnival",
        description: "The largest electronic dance music festival in North America",
        location: "Las Vegas, USA",
        country: "USA",
        startDate: new Date("2024-05-19"),
        endDate: new Date("2024-05-21"),
        imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=500&auto=format&fit=crop",
        ticketPrice: "$349+",
        status: "upcoming",
        genres: ["EDM", "House", "Techno", "Trance"],
        artists: [
          { name: "Martin Garrix", image: "https://example.com/martin.jpg" },
          { name: "Tiesto", image: "https://example.com/tiesto.jpg" },
          { name: "Armin van Buuren", image: "https://example.com/armin.jpg" }
        ],
        capacity: 150000,
        tags: ["electronic", "dance", "las vegas", "edc"]
      },
      {
        name: "Tomorrowland",
        description: "One of the biggest electronic music festivals held in Belgium",
        location: "Boom, Belgium",
        country: "Belgium",
        startDate: new Date("2024-07-21"),
        endDate: new Date("2024-07-30"),
        imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=500&auto=format&fit=crop",
        ticketPrice: "$490+",
        status: "upcoming",
        genres: ["EDM", "House", "Techno", "Hardstyle"],
        artists: [
          { name: "David Guetta", image: "https://example.com/david.jpg" },
          { name: "Dimitri Vegas & Like Mike", image: "https://example.com/dimitri.jpg" },
          { name: "Charlotte de Witte", image: "https://example.com/charlotte.jpg" }
        ],
        capacity: 400000,
        tags: ["electronic", "dance", "belgium", "tomorrowland"]
      },
      {
        name: "Coachella",
        description: "A music and arts festival featuring many genres of music including rock, pop, indie, hip hop and electronic",
        location: "Indio, California",
        country: "USA",
        startDate: new Date("2024-04-12"),
        endDate: new Date("2024-04-21"),
        imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=500&auto=format&fit=crop",
        ticketPrice: "$549+",
        status: "upcoming",
        genres: ["Pop", "Rock", "Hip Hop", "EDM", "Indie"],
        artists: [
          { name: "Billie Eilish", image: "https://example.com/billie.jpg" },
          { name: "The Weeknd", image: "https://example.com/weeknd.jpg" },
          { name: "Daft Punk", image: "https://example.com/daftpunk.jpg" }
        ],
        capacity: 250000,
        tags: ["music", "arts", "california", "coachella"]
      },
      {
        name: "Ultra Music Festival",
        description: "Experience the world's premier electronic music festival in the heart of downtown Miami, featuring the biggest names in EDM across 8 stunning stages.",
        location: "Miami, Florida",
        country: "USA",
        startDate: new Date("2024-03-28"),
        endDate: new Date("2024-03-30"),
        imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=700&auto=format&fit=crop",
        ticketPrice: "$399+",
        status: "upcoming",
        genres: ["EDM", "Techno", "House"],
        artists: [
          { name: "Carl Cox", image: "https://example.com/carl.jpg" },
          { name: "Alesso", image: "https://example.com/alesso.jpg" },
          { name: "Zedd", image: "https://example.com/zedd.jpg" }
        ],
        capacity: 165000,
        tags: ["electronic", "dance", "miami", "ultra"]
      }
    ];

    sampleFestivals.forEach(festival => {
      const id = this.festivalIdCounter++;
      this.festivals.set(id, { 
        ...festival, 
        id, 
        createdAt: new Date(),
        description: festival.description ?? null,
        imageUrl: festival.imageUrl ?? null,
        ticketPrice: festival.ticketPrice ?? null,
        capacity: festival.capacity ?? null,
        tags: festival.tags ?? null
      });
    });
  }

  // Initialize sample videos for demo purposes
  private initializeSampleVideos() {
    const sampleVideos: InsertVideo[] = [
      {
        title: "EDC Las Vegas 2023 Official Aftermovie",
        description: "Relive the magic of Electric Daisy Carnival Las Vegas 2023 with this official aftermovie featuring the best moments from the weekend.",
        videoUrl: "https://storage.googleapis.com/muxdemofiles/mux-video-intro.mp4",
        thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=500&auto=format&fit=crop",
        duration: 360, // 6 minutes
        festivalId: 1,
        uploadedBy: 1,
        tags: ["aftermovie", "highlights", "edc", "2023"],
        artistId: null,
        muxAssetId: "I1qceqnrPxVD00pKLPQa7KeiMx4H5QjRC9UeZM00UYhY",
        muxPlaybackId: "XdAMQm02e3z9gN00NYj8BH3roCj00geJi01PK00cT2JoTY",
        isPublished: true
      },
      {
        title: "Tomorrowland 2023 - Mainstage Highlights",
        description: "Experience the energy of Tomorrowland's iconic mainstage with this highlight reel featuring the biggest performances of 2023.",
        videoUrl: "https://storage.googleapis.com/muxdemofiles/mux-video-intro.mp4",
        thumbnail: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=500&auto=format&fit=crop",
        duration: 480, // 8 minutes
        festivalId: 2,
        uploadedBy: 1,
        tags: ["highlights", "mainstage", "tomorrowland", "2023"],
        artistId: null,
        muxAssetId: "w3NLRwDUXdgJGTwS5Q1jG02iIuSdUUOZ9OiIaazPfaM00",
        muxPlaybackId: "VZtzUzGRe02iT5CtRjj00MXJbq01q2JNDm6sspCynkj3E",
        isPublished: true
      },
      {
        title: "Coachella 2023: Billie Eilish Full Performance",
        description: "Watch Billie Eilish's complete headline performance from Coachella 2023, featuring her biggest hits and special guests.",
        videoUrl: "https://storage.googleapis.com/muxdemofiles/mux-video-intro.mp4",
        thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=500&auto=format&fit=crop",
        duration: 3600, // 60 minutes
        festivalId: 3,
        uploadedBy: 1,
        tags: ["performance", "full set", "billie eilish", "coachella", "2023"],
        artistId: 101,
        muxAssetId: "T02P3bOdVB9hFQnZZWcm8h02MezJtOVn1ixDx01jjdNrI",
        muxPlaybackId: "qvuGnZFM4EO00uIEaV6XggrU8BBDt8LpLXW01vXakXbg",
        isPublished: true
      },
      {
        title: "Ultra Miami 2023: Carl Cox Techno Set",
        description: "Experience the king of techno, Carl Cox, delivering a mind-blowing set at Ultra Miami 2023's Resistance stage.",
        videoUrl: "https://storage.googleapis.com/muxdemofiles/mux-video-intro.mp4",
        thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=500&auto=format&fit=crop",
        duration: 5400, // 90 minutes
        festivalId: 4,
        uploadedBy: 1,
        tags: ["techno", "carl cox", "resistance stage", "ultra", "2023"],
        artistId: 201,
        muxAssetId: "CdiH02e5ROxgLMvlNIlnEynW900QQ7r86T2A00uzLz8TQ",
        muxPlaybackId: "E8josZ7SrDX6ksQrEXJvnLDQgXQA5TeOy9x6zrEg5vs",
        isPublished: true
      }
    ];

    sampleVideos.forEach(video => {
      const id = this.videoIdCounter++;
      this.videos.set(id, { 
        ...video, 
        id, 
        createdAt: new Date(), 
        viewCount: 0,
        description: video.description ?? null,
        tags: video.tags ?? null,
        artistId: video.artistId ?? null,
        muxPlaybackId: video.muxPlaybackId ?? null,
        thumbnail: video.thumbnail ?? null,
        duration: video.duration ?? null,
        isPublished: video.isPublished ?? true
      });
    });
  }

  // Initialize sample map locations for demo purposes
  private initializeSampleMapLocations() {
    const sampleMapLocations: InsertMapLocation[] = [
      // EDC Las Vegas (festivalId: 1)
      {
        festivalId: 1,
        name: "Kinetic Field",
        locationType: "stage",
        description: "Main stage featuring the biggest EDM acts",
        xCoordinate: 250,
        yCoordinate: 150,
        icon: "star",
        color: "#ff1493",
        details: {
          capacity: 50000,
          events: [
            { time: "20:00", artist: "Tiesto" },
            { time: "22:00", artist: "Martin Garrix" },
            { time: "00:00", artist: "Armin van Buuren" }
          ]
        },
        isActive: true
      },
      {
        festivalId: 1,
        name: "Circuit Grounds",
        locationType: "stage",
        description: "Immersive 360-degree stage experience",
        xCoordinate: 400,
        yCoordinate: 200,
        icon: "music",
        color: "#00bfff",
        details: {
          capacity: 30000,
          events: [
            { time: "21:00", artist: "Alesso" },
            { time: "23:00", artist: "Zedd" },
            { time: "01:00", artist: "Kaskade" }
          ]
        },
        isActive: true
      },
      {
        festivalId: 1,
        name: "Main Entrance",
        locationType: "entrance",
        description: "Primary festival entry point",
        xCoordinate: 150,
        yCoordinate: 50,
        icon: "door-open",
        color: "#32cd32",
        details: {
          gates: ["GA", "VIP", "Artist"]
        },
        isActive: true
      },
      {
        festivalId: 1,
        name: "Food Village",
        locationType: "food",
        description: "Various food vendors and cuisines",
        xCoordinate: 300,
        yCoordinate: 100,
        icon: "utensils",
        color: "#ffa500",
        details: {
          vendors: ["Pizza Planet", "Sushi World", "Burrito Bros", "Smoothie Kings"]
        },
        isActive: true
      },

      // Tomorrowland (festivalId: 2)
      {
        festivalId: 2,
        name: "The Mainstage",
        locationType: "stage",
        description: "Iconic main stage with elaborate design",
        xCoordinate: 200,
        yCoordinate: 150,
        icon: "star",
        color: "#ff1493",
        details: {
          capacity: 60000,
          events: [
            { time: "19:00", artist: "David Guetta" },
            { time: "21:00", artist: "Dimitri Vegas & Like Mike" },
            { time: "23:00", artist: "Hardwell" }
          ]
        },
        isActive: true
      },
      {
        festivalId: 2,
        name: "Freedom Stage",
        locationType: "stage",
        description: "Indoor arena for epic sets",
        xCoordinate: 350,
        yCoordinate: 200,
        icon: "music",
        color: "#00bfff",
        details: {
          capacity: 15000,
          events: [
            { time: "20:00", artist: "Charlotte de Witte" },
            { time: "22:00", artist: "Adam Beyer" },
            { time: "00:00", artist: "Amelie Lens" }
          ]
        },
        isActive: true
      }
    ];

    sampleMapLocations.forEach(mapLocation => {
      const id = this.mapLocationIdCounter++;
      this.mapLocations.set(id, { 
        ...mapLocation, 
        id, 
        createdAt: new Date(),
        description: mapLocation.description ?? null,
        icon: mapLocation.icon ?? null,
        color: mapLocation.color ?? null,
        details: mapLocation.details ?? null,
        isActive: mapLocation.isActive ?? null
      });
    });
  }

  // Map Location operations
  async getFestivalMapLocations(festivalId: number): Promise<MapLocation[]> {
    return Array.from(this.mapLocations.values()).filter(
      (mapLocation) => mapLocation.festivalId === festivalId
    );
  }

  async getMapLocationById(id: number): Promise<MapLocation | undefined> {
    return this.mapLocations.get(id);
  }

  async createMapLocation(mapLocation: InsertMapLocation): Promise<MapLocation> {
    const id = this.mapLocationIdCounter++;
    const newMapLocation: MapLocation = { 
      ...mapLocation, 
      id, 
      createdAt: new Date(),
      description: mapLocation.description ?? null,
      icon: mapLocation.icon ?? null,
      color: mapLocation.color ?? null,
      details: mapLocation.details ?? null,
      isActive: mapLocation.isActive ?? null
    };
    this.mapLocations.set(id, newMapLocation);
    return newMapLocation;
  }

  async updateMapLocation(id: number, updates: Partial<MapLocation>): Promise<MapLocation | undefined> {
    const mapLocation = this.mapLocations.get(id);
    if (!mapLocation) return undefined;

    const updatedMapLocation = { ...mapLocation, ...updates };
    this.mapLocations.set(id, updatedMapLocation);
    return updatedMapLocation;
  }

  async deleteMapLocation(id: number): Promise<boolean> {
    return this.mapLocations.delete(id);
  }

  // Payment operations
  async createPayment(payment: InsertPayment): Promise<Payment> {
    const id = this.paymentIdCounter++;
    const newPayment: Payment = { 
      ...payment, 
      id, 
      createdAt: new Date(),
      status: payment.status ?? 'pending',
      stripePaymentIntentId: payment.stripePaymentIntentId ?? null,
      stripeInvoiceId: payment.stripeInvoiceId ?? null,
      currency: payment.currency ?? 'USD',
      metadata: payment.metadata ?? null
    };
    this.payments.set(id, newPayment);
    return newPayment;
  }

  async getUserPayments(userId: number): Promise<Payment[]> {
    return Array.from(this.payments.values()).filter(
      (payment) => payment.userId === userId
    );
  }

  async getPaymentById(id: number): Promise<Payment | undefined> {
    return this.payments.get(id);
  }

  async updatePaymentStatus(id: number, status: string): Promise<Payment | undefined> {
    const payment = this.payments.get(id);
    if (!payment) return undefined;

    const updatedPayment = { ...payment, status };
    this.payments.set(id, updatedPayment);
    return updatedPayment;
  }

  // Product operations
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = this.productIdCounter++;
    const newProduct: Product = { 
      ...product, 
      id, 
      createdAt: new Date(),
      description: product.description ?? null,
      imageUrl: product.imageUrl ?? null,
      category: product.category ?? null,
      stripePriceId: product.stripePriceId ?? null,
      isActive: product.isActive ?? true,
      inventory: product.inventory ?? null,
      metadata: product.metadata ?? null
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    const updatedProduct = { ...product, ...updates };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }
}

// Database Storage Implementation
export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.firebaseUid, firebaseUid));
    return user || undefined;
  }

  async updateUserFirebaseUid(userId: number, firebaseUid: string): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ firebaseUid })
      .where(eq(users.id, userId))
      .returning();
    if (!updatedUser) throw new Error("User not found");
    return updatedUser;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async updateUserStripeInfo(userId: number, stripeInfo: { stripeCustomerId: string, stripeSubscriptionId: string }): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({
        stripeCustomerId: stripeInfo.stripeCustomerId,
        stripeSubscriptionId: stripeInfo.stripeSubscriptionId,
        subscriptionStatus: 'active',
        subscriptionTier: 'premium' // Default to premium for now
      })
      .where(eq(users.id, userId))
      .returning();

    return updatedUser;
  }

  async updateUserSubscriptionStatus(userId: number, status: string): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ subscriptionStatus: status })
      .where(eq(users.id, userId))
      .returning();

    return updatedUser;
  }

  // Festival operations
  async getAllFestivals(): Promise<Festival[]> {
    return await db.select().from(festivals);
  }

  async getFestivalsByStatus(status: string): Promise<Festival[]> {
    return await db.select().from(festivals).where(eq(festivals.status, status));
  }

  async getFestivalById(id: number): Promise<Festival | undefined> {
    const [festival] = await db.select().from(festivals).where(eq(festivals.id, id));
    return festival || undefined;
  }

  async createFestival(festival: InsertFestival): Promise<Festival> {
    const [newFestival] = await db.insert(festivals).values(festival).returning();
    return newFestival;
  }

  // Ticket operations
  async getUserTickets(userId: number): Promise<Ticket[]> {
    return await db.select().from(tickets).where(eq(tickets.userId, userId));
  }

  async createTicket(ticket: InsertTicket): Promise<Ticket> {
    const [newTicket] = await db.insert(tickets).values(ticket).returning();
    return newTicket;
  }

  async getTicketById(id: number): Promise<Ticket | undefined> {
    const [ticket] = await db.select().from(tickets).where(eq(tickets.id, id));
    return ticket || undefined;
  }

  // Design operations
  async getUserDesigns(userId: number): Promise<Design[]> {
    return await db.select().from(designs).where(eq(designs.userId, userId));
  }

  async createDesign(design: InsertDesign): Promise<Design> {
    const [newDesign] = await db.insert(designs).values(design).returning();
    return newDesign;
  }

  async getDesignById(id: number): Promise<Design | undefined> {
    const [design] = await db.select().from(designs).where(eq(designs.id, id));
    return design || undefined;
  }

  // Experience operations
  async getUserExperiences(userId: number): Promise<Experience[]> {
    return await db.select().from(experiences).where(eq(experiences.userId, userId));
  }

  async createExperience(experience: InsertExperience): Promise<Experience> {
    const [newExperience] = await db.insert(experiences).values(experience).returning();
    return newExperience;
  }

  async getExperienceById(id: number): Promise<Experience | undefined> {
    const [experience] = await db.select().from(experiences).where(eq(experiences.id, id));
    return experience || undefined;
  }

  // Video operations
  async getFestivalVideos(festivalId: number): Promise<Video[]> {
    return await db.select().from(videos).where(eq(videos.festivalId, festivalId));
  }

  async getUserVideos(userId: number): Promise<Video[]> {
    return await db.select().from(videos).where(eq(videos.uploadedBy, userId));
  }

  async createVideo(video: InsertVideo): Promise<Video> {
    const [newVideo] = await db.insert(videos).values(video).returning();
    return newVideo;
  }

  async getVideoById(id: number): Promise<Video | undefined> {
    const [video] = await db.select().from(videos).where(eq(videos.id, id));
    return video || undefined;
  }

  async updateVideo(id: number, updates: Partial<Video>): Promise<Video | undefined> {
    const [updatedVideo] = await db
      .update(videos)
      .set(updates)
      .where(eq(videos.id, id))
      .returning();

    return updatedVideo || undefined;
  }

  async deleteVideo(id: number): Promise<boolean> {
    const result = await db.delete(videos).where(eq(videos.id, id));
    return result.rowCount > 0;
  }

  // Payment operations
  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [newPayment] = await db.insert(payments).values(payment).returning();
    return newPayment;
  }

  async getUserPayments(userId: number): Promise<Payment[]> {
    return await db.select().from(payments).where(eq(payments.userId, userId));
  }

  async getPaymentById(id: number): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment || undefined;
  }

  async updatePaymentStatus(id: number, status: string): Promise<Payment | undefined> {
    const [updatedPayment] = await db
      .update(payments)
      .set({ status })
      .where(eq(payments.id, id))
      .returning();

    return updatedPayment || undefined;
  }

  // Product operations
  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.isActive, true));
  }

  async getProductById(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product | undefined> {
    const [updatedProduct] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();

    return updatedProduct || undefined;
  }

  // Map Location operations
  async getFestivalMapLocations(festivalId: number): Promise<MapLocation[]> {
    return await db.select().from(mapLocations).where(eq(mapLocations.festivalId, festivalId));
  }

  async getMapLocationById(id: number): Promise<MapLocation | undefined> {
    const [mapLocation] = await db.select().from(mapLocations).where(eq(mapLocations.id, id));
    return mapLocation || undefined;
  }

  async createMapLocation(mapLocation: InsertMapLocation): Promise<MapLocation> {
    const [newMapLocation] = await db.insert(mapLocations).values(mapLocation).returning();
    return newMapLocation;
  }

  async updateMapLocation(id: number, updates: Partial<MapLocation>): Promise<MapLocation | undefined> {
    const result = await db
      .update(mapLocations)
      .set(updates)
      .where(eq(mapLocations.id, id))
      .returning();

    const updatedMapLocation = result[0];
    return updatedMapLocation || undefined;
  }

  async deleteMapLocation(id: number): Promise<boolean> {
    const result = await db
      .delete(mapLocations)
      .where(eq(mapLocations.id, id));

    return result.rowCount !== null && result.rowCount > 0;
  }
}

// Use database storage 
export const storage = new MemStorage();