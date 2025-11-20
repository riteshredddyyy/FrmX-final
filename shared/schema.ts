import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ============================================================================
// PRODUCE SCHEMA - Individual produce batches with market pricing
// ============================================================================
export const produce = pgTable("produce", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  currentPrice: decimal("current_price", { precision: 10, scale: 2 }).notNull(),
  percentChange: decimal("percent_change", { precision: 5, scale: 2 }).notNull(),
  image: text("image").notNull(),
  quantityKg: integer("quantity_kg").notNull(),
  harvestTime: timestamp("harvest_time").notNull(),
  farmId: varchar("farm_id").notNull(),
  sentiment: text("sentiment").notNull(), // 'High' | 'Medium' | 'Low'
  volatility: text("volatility").notNull(), // 'High' | 'Medium' | 'Low'
  priceHistory: jsonb("price_history").notNull(), // Array of {timestamp, price} for charts
});

export const insertProduceSchema = createInsertSchema(produce).omit({
  id: true,
});

export type InsertProduce = z.infer<typeof insertProduceSchema>;
export type Produce = typeof produce.$inferSelect;

// ============================================================================
// FARM SCHEMA - Farm/farmer information
// ============================================================================
export const farms = pgTable("farms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  location: text("location").notNull(),
  avatar: text("avatar").notNull(),
});

export const insertFarmSchema = createInsertSchema(farms).omit({
  id: true,
});

export type InsertFarm = z.infer<typeof insertFarmSchema>;
export type Farm = typeof farms.$inferSelect;

// ============================================================================
// CART ITEM SCHEMA - Items in user's shopping cart
// ============================================================================
export const cartItems = pgTable("cart_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  produceId: varchar("produce_id").notNull(),
  quantityKg: integer("quantity_kg").notNull(), // Kilograms purchased
  pricePerKg: decimal("price_per_kg", { precision: 10, scale: 2 }).notNull(), // Price per kg at time of adding
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
});

export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type CartItem = typeof cartItems.$inferSelect;

// ============================================================================
// ORDER SCHEMA - Completed orders with tracking
// ============================================================================
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  items: jsonb("items").notNull(), // Array of {produceId, produceName, quantityKg, pricePerKg, image}
  status: text("status").notNull(), // 'listing' | 'harvest' | 'packed' | 'delivery' | 'delivered'
  deliveryAddress: text("delivery_address").notNull(),
  paymentMethod: text("payment_method").notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  deliveryFee: decimal("delivery_fee", { precision: 10, scale: 2 }).notNull(),
  platformFee: decimal("platform_fee", { precision: 10, scale: 2 }).notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  estimatedDelivery: timestamp("estimated_delivery").notNull(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
}).extend({
  estimatedDelivery: z.coerce.date(), // Accept string or Date and coerce to Date
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

// ============================================================================
// USERS SCHEMA - User accounts with buyer segmentation
// ============================================================================
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("buyer"), // 'buyer' | 'farmer' | 'admin'
  buyerType: text("buyer_type").default("small"), // 'small' | 'bulk'
  email: text("email"),
  name: text("name"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Export buyer types for use throughout app
export type BuyerType = "small" | "bulk";
export const BUYER_TYPES: readonly BuyerType[] = ["small", "bulk"];
export const MIN_BULK_QTY = 150; // kg
