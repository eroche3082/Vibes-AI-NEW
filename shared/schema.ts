import { pgTable, text, serial, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  firebaseUid: text("firebase_uid").unique(),
  displayName: text("display_name"),
  profileImage: text("profile_image"),
  bio: text("bio"),
  preferences: jsonb("preferences"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  subscriptionStatus: text("subscription_status"), // 'active', 'trialing', 'past_due', 'canceled', etc.
  subscriptionTier: text("subscription_tier"), // 'free', 'premium', 'pro'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

// Festivals and Events
export const festivals = pgTable("festivals", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  location: text("location").notNull(),
  country: text("country").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  imageUrl: text("image_url"),
  ticketPrice: text("ticket_price"),
  status: text("status").notNull(), // "upcoming", "ongoing", "past"
  genres: jsonb("genres").notNull(),
  artists: jsonb("artists").notNull(),
  capacity: integer("capacity"),
  tags: jsonb("tags"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFestivalSchema = createInsertSchema(festivals).omit({
  id: true,
  createdAt: true,
});

// User tickets
export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  festivalId: integer("festival_id").notNull(),
  ticketType: text("ticket_type").notNull(), // "general", "vip", "backstage"
  ticketCode: text("ticket_code").notNull(),
  purchaseDate: timestamp("purchase_date").defaultNow(),
  price: text("price").notNull(),
  isUsed: boolean("is_used").default(false),
});

export const insertTicketSchema = createInsertSchema(tickets).omit({
  id: true,
  purchaseDate: true,
});

// User fashion designs
export const designs = pgTable("designs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  designType: text("design_type").notNull(), // "shirt", "hat", "glasses", etc.
  imageUrl: text("image_url"),
  description: text("description"),
  tags: jsonb("tags"),
  isPurchased: boolean("is_purchased").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDesignSchema = createInsertSchema(designs).omit({
  id: true,
  createdAt: true,
});

// User experiences
export const experiences = pgTable("experiences", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  festivalId: integer("festival_id").notNull(),
  rating: integer("rating"),
  review: text("review"),
  photos: jsonb("photos"),
  mood: text("mood"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertExperienceSchema = createInsertSchema(experiences).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertFestival = z.infer<typeof insertFestivalSchema>;
export type Festival = typeof festivals.$inferSelect;

export type InsertTicket = z.infer<typeof insertTicketSchema>;
export type Ticket = typeof tickets.$inferSelect;

export type InsertDesign = z.infer<typeof insertDesignSchema>;
export type Design = typeof designs.$inferSelect;

export type InsertExperience = z.infer<typeof insertExperienceSchema>;
export type Experience = typeof experiences.$inferSelect;

// Festival videos (performances, highlights, etc.)
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  festivalId: integer("festival_id").notNull(),
  artistId: integer("artist_id"),
  muxAssetId: text("mux_asset_id").notNull(),
  muxPlaybackId: text("mux_playback_id"),
  duration: integer("duration"), // Duration in seconds
  thumbnail: text("thumbnail"),
  tags: jsonb("tags"),
  uploadedBy: integer("uploaded_by").notNull(),
  isPublished: boolean("is_published").default(true),
  viewCount: integer("view_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Extend the video schema for API requests to include the videoUrl field
// that will be used to create the Mux asset
export const insertVideoSchema = createInsertSchema(videos)
  .omit({
    id: true,
    createdAt: true,
    viewCount: true,
  })
  .extend({
    videoUrl: z.string().url().optional(),
  });

export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;

// Payment transactions
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  amount: integer("amount").notNull(), // Amount in cents
  currency: text("currency").notNull().default("usd"),
  status: text("status").notNull(), // 'succeeded', 'pending', 'failed'
  paymentType: text("payment_type").notNull(), // 'one-time', 'subscription'
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  stripeInvoiceId: text("stripe_invoice_id"),
  metadata: jsonb("metadata"), // Additional information about what was purchased
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type Payment = typeof payments.$inferSelect;

// Product items (merch, festival packages, etc.)
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  price: integer("price").notNull(), // Price in cents
  imageUrl: text("image_url"),
  category: text("category").notNull(), // 'merch', 'ticket', 'vip-package', etc.
  inventory: integer("inventory"), // null for unlimited
  stripePriceId: text("stripe_price_id"),
  isActive: boolean("is_active").default(true),
  metadata: jsonb("metadata"), // For festival relationship, sizes, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Festival map locations (stages, vendors, facilities, etc.)
export const mapLocations = pgTable("map_locations", {
  id: serial("id").primaryKey(),
  festivalId: integer("festival_id").notNull(),
  name: text("name").notNull(),
  locationType: text("location_type").notNull(), // "stage", "food", "restroom", "entrance", "vendor", etc.
  description: text("description"),
  xCoordinate: integer("x_coordinate").notNull(),
  yCoordinate: integer("y_coordinate").notNull(),
  icon: text("icon"), // Icon name or path
  color: text("color"), // Color for the icon or marker
  details: jsonb("details"), // Additional details like performances, opening hours, etc.
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMapLocationSchema = createInsertSchema(mapLocations).omit({
  id: true,
  createdAt: true,
});

export type InsertMapLocation = z.infer<typeof insertMapLocationSchema>;
export type MapLocation = typeof mapLocations.$inferSelect;
