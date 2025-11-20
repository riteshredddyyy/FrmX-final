// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users = /* @__PURE__ */ new Map();
  produce = /* @__PURE__ */ new Map();
  farms = /* @__PURE__ */ new Map();
  cartItems = /* @__PURE__ */ new Map();
  orders = /* @__PURE__ */ new Map();
  constructor() {
    this.initializeMockData();
  }
  // -------------------------
  // USER OPS
  // -------------------------
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find((u) => u.username === username);
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  // -------------------------
  // PRODUCE OPS
  // -------------------------
  async getAllProduce() {
    return Array.from(this.produce.values());
  }
  async getProduceById(id) {
    return this.produce.get(id);
  }
  /**
   * createProduce supports either:
   * - insertProduce.id provided by caller (used as-is), or
   * - fallback to slugified name if id not provided
   */
  async createProduce(insertProduce) {
    const providedId = insertProduce.id;
    const slugFromName = (insertProduce.name || "produce").toLowerCase().replace(/\s+/g, "-");
    const id = providedId || slugFromName;
    const produce2 = {
      ...insertProduce,
      id,
      // ensure priceHistory exists
      priceHistory: insertProduce.priceHistory || [{
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        price: (insertProduce.currentPrice || "0").toString()
      }]
    };
    this.produce.set(id, produce2);
    return produce2;
  }
  async updateProducePrice(id, currentPrice, percentChange) {
    const p = this.produce.get(id);
    if (!p) return;
    p.currentPrice = currentPrice;
    p.percentChange = percentChange;
    const history = p.priceHistory || [];
    history.push({
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      price: currentPrice
    });
    if (history.length > 100) history.shift();
    p.priceHistory = history;
    this.produce.set(id, p);
  }
  async updateProduceQuantity(id, quantityKg) {
    const p = this.produce.get(id);
    if (!p) return;
    p.quantityKg = quantityKg;
    this.produce.set(id, p);
  }
  // -------------------------
  // FARM OPS
  // -------------------------
  async getAllFarms() {
    return Array.from(this.farms.values());
  }
  async getFarmById(id) {
    return this.farms.get(id);
  }
  async createFarm(insertFarm) {
    const id = randomUUID();
    const farm = { ...insertFarm, id };
    this.farms.set(id, farm);
    return farm;
  }
  // -------------------------
  // CART OPS
  // -------------------------
  async getAllCartItems() {
    return Array.from(this.cartItems.values());
  }
  async getCartItemById(id) {
    return this.cartItems.get(id);
  }
  async addToCart(insertItem) {
    const existing = Array.from(this.cartItems.values()).find((i) => i.produceId === insertItem.produceId);
    if (existing) {
      existing.quantityKg += insertItem.quantityKg;
      this.cartItems.set(existing.id, existing);
      return existing;
    }
    const id = randomUUID();
    const cartItem = { ...insertItem, id };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }
  async updateCartItemQuantity(id, quantityKg) {
    const it = this.cartItems.get(id);
    if (!it) return;
    it.quantityKg = quantityKg;
    this.cartItems.set(id, it);
  }
  async removeFromCart(id) {
    this.cartItems.delete(id);
  }
  async clearCart() {
    this.cartItems.clear();
  }
  // -------------------------
  // ORDER OPS
  // -------------------------
  async getAllOrders() {
    return Array.from(this.orders.values());
  }
  async getOrderById(id) {
    return this.orders.get(id);
  }
  /**
   * createOrder: expand each item with produce name + image so frontend
   * doesn't need to re-lookup produce for order display.
   */
  async createOrder(insertOrder) {
    const expandedItems = await Promise.all(
      insertOrder.items.map(async (item) => {
        const produce2 = await this.getProduceById(item.produceId);
        return {
          ...item,
          name: produce2?.name || "Unknown",
          image: produce2?.image || "/images/placeholder.png"
        };
      })
    );
    const id = randomUUID();
    const order = {
      ...insertOrder,
      id,
      items: expandedItems,
      // <-- FIXED
      createdAt: /* @__PURE__ */ new Date()
    };
    this.orders.set(id, order);
    return order;
  }
  async updateOrderStatus(id, status) {
    const o = this.orders.get(id);
    if (!o) return;
    o.status = status;
    this.orders.set(id, o);
  }
  // -------------------------
  // Helpers
  // -------------------------
  generatePriceHistory(basePrice, volatility) {
    const out = [];
    let price = basePrice;
    const now = Date.now();
    for (let i = 30; i >= 0; i--) {
      const ts = new Date(now - i * 60 * 60 * 1e3);
      const change = (Math.random() - 0.5) * volatility;
      price = Math.max(price * (1 + change), basePrice * 0.8);
      out.push({ timestamp: ts.toISOString(), price: price.toFixed(2) });
    }
    return out;
  }
  // -------------------------
  // Seed / initial data
  // -------------------------
  initializeMockData() {
    const farms2 = [
      { name: "Green Valley Farms", rating: "4.8", location: "Punjab, India", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=GV" },
      { name: "Sunshine Organics", rating: "4.9", location: "Maharashtra, India", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=SO" },
      { name: "Fresh Harvest Co.", rating: "4.7", location: "Karnataka, India", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=FH" },
      { name: "Natural Farms Ltd.", rating: "4.6", location: "Tamil Nadu, India", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=NF" }
    ];
    const farmIds = farms2.map((f) => {
      const id = randomUUID();
      this.farms.set(id, { ...f, id });
      return id;
    });
    const produceSeed = [
      { id: "tomato-batch-a", name: "Tomato Batch A", description: "Fresh red tomatoes, perfect for salads and cooking. Harvested daily.", basePrice: 22, volatility: 0.02, qty: 128, farmId: farmIds[0], image: "/images/tomato-batch-a.png", tags: ["fresh", "vegetables", "organic"] },
      { id: "onion-premium", name: "Onion Premium", description: "Sweet onions with perfect texture. Great for all cooking methods.", basePrice: 38, volatility: 0.015, qty: 95, farmId: farmIds[1], image: "/images/onion-premium.png", tags: ["fresh", "premium", "vegetables"] },
      { id: "potato-fresh", name: "Potato Fresh", description: "High-quality potatoes ideal for frying, boiling, and baking.", basePrice: 29, volatility: 0.01, qty: 200, farmId: farmIds[0], image: "/images/potato-fresh.png", tags: ["fresh", "staple", "bulk"] },
      { id: "carrot-organic", name: "Carrot Organic", description: "Organic carrots packed with nutrients. Perfect for salads.", basePrice: 45, volatility: 0.025, qty: 75, farmId: farmIds[2], image: "/images/carrot-organic.png", tags: ["organic", "vegetables", "healthy"] },
      { id: "bell-pepper-green", name: "Bell Pepper Green", description: "Crisp green bell peppers with excellent flavor profile.", basePrice: 65, volatility: 0.03, qty: 60, farmId: farmIds[1], image: "/images/bell-pepper-green.png", tags: ["fresh", "premium", "vegetables"] },
      { id: "eggplant-premium", name: "Eggplant Premium", description: "Purple eggplants with smooth skin. Premium quality.", basePrice: 52, volatility: 0.02, qty: 85, farmId: farmIds[3], image: "/images/eggplant-premium.png", tags: ["fresh", "premium", "organic"] },
      { id: "cucumber-fresh", name: "Cucumber Fresh", description: "Crisp and refreshing cucumbers. Picked at peak ripeness.", basePrice: 35, volatility: 0.015, qty: 110, farmId: farmIds[2], image: "/images/cucumber-fresh.png", tags: ["fresh", "vegetables", "healthy"] },
      { id: "spinach-organic", name: "Spinach Organic", description: "Organic spinach leaves. Rich in iron and nutrients.", basePrice: 48, volatility: 0.035, qty: 45, farmId: farmIds[3], image: "/images/spinach-organic.png", tags: ["organic", "leafy", "healthy"] }
    ];
    for (const p of produceSeed) {
      const priceHistory = this.generatePriceHistory(p.basePrice, p.volatility);
      const basePrice = Number(p.basePrice);
      const produce2 = {
        id: p.id,
        name: p.name,
        description: p.description,
        currentPrice: basePrice.toString(),
        percentChange: (Math.random() * 2 - 1).toFixed(2),
        image: p.image,
        quantityKg: p.qty,
        harvestTime: new Date(Date.now() + Math.floor(Math.random() * 12 + 3) * 36e5),
        farmId: p.farmId,
        sentiment: "Medium",
        volatility: "Medium",
        priceHistory
      };
      this.produce.set(p.id, produce2);
    }
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var produce = pgTable("produce", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  currentPrice: decimal("current_price", { precision: 10, scale: 2 }).notNull(),
  percentChange: decimal("percent_change", { precision: 5, scale: 2 }).notNull(),
  image: text("image").notNull(),
  quantityKg: integer("quantity_kg").notNull(),
  harvestTime: timestamp("harvest_time").notNull(),
  farmId: varchar("farm_id").notNull(),
  sentiment: text("sentiment").notNull(),
  // 'High' | 'Medium' | 'Low'
  volatility: text("volatility").notNull(),
  // 'High' | 'Medium' | 'Low'
  priceHistory: jsonb("price_history").notNull()
  // Array of {timestamp, price} for charts
});
var insertProduceSchema = createInsertSchema(produce).omit({
  id: true
});
var farms = pgTable("farms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  location: text("location").notNull(),
  avatar: text("avatar").notNull()
});
var insertFarmSchema = createInsertSchema(farms).omit({
  id: true
});
var cartItems = pgTable("cart_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  produceId: varchar("produce_id").notNull(),
  quantityKg: integer("quantity_kg").notNull(),
  // Kilograms purchased
  pricePerKg: decimal("price_per_kg", { precision: 10, scale: 2 }).notNull()
  // Price per kg at time of adding
});
var insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true
});
var orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  items: jsonb("items").notNull(),
  // Array of {produceId, produceName, quantityKg, pricePerKg, image}
  status: text("status").notNull(),
  // 'listing' | 'harvest' | 'packed' | 'delivery' | 'delivered'
  deliveryAddress: text("delivery_address").notNull(),
  paymentMethod: text("payment_method").notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  deliveryFee: decimal("delivery_fee", { precision: 10, scale: 2 }).notNull(),
  platformFee: decimal("platform_fee", { precision: 10, scale: 2 }).notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  estimatedDelivery: timestamp("estimated_delivery").notNull()
});
var insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true
}).extend({
  estimatedDelivery: z.coerce.date()
  // Accept string or Date and coerce to Date
});
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("buyer"),
  // 'buyer' | 'farmer' | 'admin'
  buyerType: text("buyer_type").default("small"),
  // 'small' | 'bulk'
  email: text("email"),
  name: text("name"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});

// server/auth.ts
import jwt from "jsonwebtoken";
var JWT_SECRET = process.env.JWT_SECRET || "frmx-secret-key-change-in-production";
function authRequired(role) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No authorization token" });
    }
    const token = authHeader.substring(7);
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      if (role && payload.role !== role) {
        return res.status(403).json({ message: "Insufficient permissions" });
      }
      req.user = {
        id: payload.id,
        role: payload.role
      };
      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
}
function generateToken(userId, role) {
  return jwt.sign(
    { id: userId, role },
    JWT_SECRET,
    { expiresIn: "24h" }
  );
}
function getTokenExpiry() {
  return Date.now() + 24 * 60 * 60 * 1e3;
}

// server/routes.ts
var priceUpdateInterval = null;
function startPricingEngine() {
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval);
  }
  const updatePrices = async () => {
    const allProduce = await storage.getAllProduce();
    for (const produce2 of allProduce) {
      const changePercent = (Math.random() - 0.5) * 2;
      const currentPrice = parseFloat(produce2.currentPrice);
      const newPrice = currentPrice * (1 + changePercent / 100);
      const priceHistory = produce2.priceHistory;
      if (priceHistory.length > 1) {
        const oldPrice = parseFloat(priceHistory[priceHistory.length - 2].price);
        const totalChange = (newPrice - oldPrice) / oldPrice * 100;
        await storage.updateProducePrice(
          produce2.id,
          newPrice.toFixed(2),
          totalChange.toFixed(2)
        );
      }
    }
  };
  updatePrices();
  const scheduleNextUpdate = () => {
    const delay = 1e4 + Math.random() * 1e4;
    priceUpdateInterval = setTimeout(() => {
      updatePrices();
      scheduleNextUpdate();
    }, delay);
  };
  scheduleNextUpdate();
}
function startOrderStatusSimulation() {
  setInterval(async () => {
    const orders2 = await storage.getAllOrders();
    for (const order of orders2) {
      if (order.status === "delivered") continue;
      if (Math.random() < 0.1) {
        const statusOrder = ["listing", "harvest", "packed", "delivery", "delivered"];
        const currentIndex = statusOrder.indexOf(order.status);
        if (currentIndex < statusOrder.length - 1) {
          const nextStatus = statusOrder[currentIndex + 1];
          await storage.updateOrderStatus(order.id, nextStatus);
        }
      }
    }
  }, 1e4);
}
async function registerRoutes(app2) {
  startPricingEngine();
  startOrderStatusSimulation();
  const demoUsers = {
    "farmer@frmx.com": {
      id: "farmer-1",
      password: "farmer123",
      name: "John Farmer",
      role: "farmer"
    },
    "admin@frmx.com": {
      id: "admin-1",
      password: "admin123",
      name: "Admin User",
      role: "admin"
    },
    "buyer@frmx.com": {
      id: "buyer-1",
      password: "buyer123",
      name: "Jane Buyer",
      role: "buyer"
    }
  };
  app2.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }
      const user = demoUsers[email];
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      const token = generateToken(user.id, user.role);
      const expiresAt = getTokenExpiry();
      res.json({
        id: user.id,
        name: user.name,
        role: user.role,
        token,
        expiresAt
      });
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });
  app2.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, name, role } = req.body;
      if (!email || !password || !name || !role) {
        return res.status(400).json({ message: "All fields required" });
      }
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      if (!["admin", "farmer", "buyer"].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }
      if (demoUsers[email]) {
        return res.status(409).json({ message: "Email already registered" });
      }
      const userId = `user-${Date.now()}`;
      demoUsers[email] = {
        id: userId,
        password,
        name,
        role
      };
      const token = generateToken(userId, role);
      const expiresAt = getTokenExpiry();
      res.json({
        id: userId,
        name,
        role,
        token,
        expiresAt
      });
    } catch (error) {
      console.error("Error signing up:", error);
      res.status(500).json({ message: "Signup failed" });
    }
  });
  app2.get("/api/produce", async (req, res) => {
    try {
      const produce2 = await storage.getAllProduce();
      const enrichedProduce = produce2.map((p) => ({
        ...p,
        currentPrice: Number(p.currentPrice) || 0,
        percentChange: Number(p.percentChange) || 0,
        quantityKg: Number(p.quantityKg) || 0,
        image: p.image || "/images/fallback.svg",
        description: p.description || "Fresh produce from local farm",
        name: p.name || "Unknown Product"
      }));
      res.json(enrichedProduce);
    } catch (error) {
      console.error("Error fetching produce:", error);
      res.status(500).json({ error: "Failed to fetch produce" });
    }
  });
  app2.get("/api/produce/:id", async (req, res) => {
    try {
      const produce2 = await storage.getProduceById(req.params.id);
      if (!produce2) {
        return res.status(404).json({ error: "Produce not found" });
      }
      const enrichedProduce = {
        ...produce2,
        currentPrice: Number(produce2.currentPrice) || 0,
        percentChange: Number(produce2.percentChange) || 0,
        quantityKg: Number(produce2.quantityKg) || 0,
        image: produce2.image || "/images/fallback.svg"
      };
      res.json(enrichedProduce);
    } catch (error) {
      console.error("Error fetching produce:", error);
      res.status(500).json({ error: "Failed to fetch produce" });
    }
  });
  app2.get("/api/farms/:id", async (req, res) => {
    try {
      const farm = await storage.getFarmById(req.params.id);
      if (!farm) {
        return res.status(404).json({ error: "Farm not found" });
      }
      res.json(farm);
    } catch (error) {
      console.error("Error fetching farm:", error);
      res.status(500).json({ error: "Failed to fetch farm" });
    }
  });
  app2.get("/api/cart", async (req, res) => {
    try {
      const cartItems2 = await storage.getAllCartItems();
      res.json(cartItems2);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });
  app2.post("/api/cart", async (req, res) => {
    try {
      const validatedData = insertCartItemSchema.parse(req.body);
      const produce2 = await storage.getProduceById(validatedData.produceId);
      if (!produce2) {
        return res.status(404).json({ error: "Produce not found" });
      }
      if (validatedData.quantityKg > produce2.quantityKg) {
        return res.status(400).json({
          error: `Insufficient stock. Only ${produce2.quantityKg} kg available`
        });
      }
      const cartItem = await storage.addToCart(validatedData);
      res.json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(400).json({ error: "Failed to add to cart" });
    }
  });
  app2.patch("/api/cart/:id", async (req, res) => {
    try {
      const { quantityKg } = req.body;
      if (typeof quantityKg !== "number" || quantityKg < 1) {
        return res.status(400).json({ error: "Invalid quantity" });
      }
      const cartItems2 = await storage.getAllCartItems();
      const cartItem = cartItems2.find((item) => item.id === req.params.id);
      if (!cartItem) {
        return res.status(404).json({ error: "Cart item not found" });
      }
      const produce2 = await storage.getProduceById(cartItem.produceId);
      if (!produce2) {
        return res.status(404).json({ error: "Produce not found" });
      }
      if (quantityKg > produce2.quantityKg) {
        return res.status(400).json({
          error: `Insufficient stock. Only ${produce2.quantityKg} kg available`
        });
      }
      await storage.updateCartItemQuantity(req.params.id, quantityKg);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });
  app2.delete("/api/cart/:id", async (req, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ error: "Failed to remove from cart" });
    }
  });
  app2.post("/api/order", authRequired(), async (req, res) => {
    try {
      console.log("Received order request:", JSON.stringify(req.body, null, 2));
      const validatedData = insertOrderSchema.parse(req.body);
      console.log("Validated order data:", validatedData);
      const orderItems = validatedData.items;
      for (const item of orderItems) {
        const produce2 = await storage.getProduceById(item.produceId);
        if (produce2) {
          const newQuantity = produce2.quantityKg - item.quantityKg;
          if (newQuantity < 0) {
            throw new Error(`Insufficient stock for ${produce2.name}. Available: ${produce2.quantityKg} kg, Requested: ${item.quantityKg} kg`);
          }
          await storage.updateProduceQuantity(item.produceId, newQuantity);
        }
      }
      const order = await storage.createOrder(validatedData);
      console.log("Order created successfully:", order.id);
      await storage.clearCart();
      res.json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      if (error instanceof Error) {
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
      }
      res.status(400).json({ error: "Failed to create order", details: error instanceof Error ? error.message : String(error) });
    }
  });
  app2.get("/api/order/:id", async (req, res) => {
    try {
      const order = await storage.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
