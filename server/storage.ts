// server/storage.ts
import { randomUUID } from "crypto";
import type {
  User, InsertUser,
  Produce, InsertProduce,
  Farm, InsertFarm,
  CartItem, InsertCartItem,
  Order, InsertOrder
} from "@shared/schema";
import seedData from "../client/src/data/seed/seed.json" assert { type: "json" };

/**
 * In-memory storage implementation that:
 * - Uses deterministic produce IDs matching image filenames
 * - Stores produce.image as `/images/<slug>.png`
 * - Ensures orders include produce.name and produce.image (so order summary shows images)
 * - Keeps API surface same as before
 */

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAllProduce(): Promise<Produce[]>;
  getProduceById(id: string): Promise<Produce | undefined>;
  createProduce(produce: InsertProduce): Promise<Produce>;
  updateProducePrice(id: string, currentPrice: string, percentChange: string): Promise<void>;
  updateProduceQuantity(id: string, quantityKg: number): Promise<void>;

  getAllFarms(): Promise<Farm[]>;
  getFarmById(id: string): Promise<Farm | undefined>;
  createFarm(farm: InsertFarm): Promise<Farm>;

  getAllCartItems(): Promise<CartItem[]>;
  getCartItemById(id: string): Promise<CartItem | undefined>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantityKg: number): Promise<void>;
  removeFromCart(id: string): Promise<void>;
  clearCart(): Promise<void>;

  getAllOrders(): Promise<Order[]>;
  getOrderById(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users = new Map<string, User>();
  private produce = new Map<string, Produce>();
  private farms = new Map<string, Farm>();
  private cartItems = new Map<string, CartItem>();
  private orders = new Map<string, Order>();

  constructor() {
    this.initializeMockData();
  }

  // -------------------------
  // USER OPS
  // -------------------------
  async getUser(id: string) {
    return this.users.get(id);
  }

  async getUserByUsername(username: string) {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser) {
    const id = randomUUID();
    const user: User = { ...(insertUser as any), id };
    this.users.set(id, user);
    return user;
  }

  // -------------------------
  // PRODUCE OPS
  // -------------------------
  async getAllProduce() {
    return Array.from(this.produce.values());
  }

  async getProduceById(id: string) {
    return this.produce.get(id);
  }

  /**
   * createProduce supports either:
   * - insertProduce.id provided by caller (used as-is), or
   * - fallback to slugified name if id not provided
   */
  async createProduce(insertProduce: InsertProduce) {
    const providedId = (insertProduce as any).id;
    const slugFromName = (insertProduce.name || "produce").toLowerCase().replace(/\s+/g, "-");
    const id = providedId || slugFromName;

    const produce: Produce = {
      ...(insertProduce as any),
      id,
      // ensure priceHistory exists
      priceHistory: (insertProduce as any).priceHistory || [{
        timestamp: new Date().toISOString(),
        price: (insertProduce.currentPrice || "0").toString()
      }]
    };

    this.produce.set(id, produce);
    return produce;
  }

  async updateProducePrice(id: string, currentPrice: string, percentChange: string) {
    const p = this.produce.get(id);
    if (!p) return;
    p.currentPrice = currentPrice;
    p.percentChange = percentChange;

    const history = (p.priceHistory as any[]) || [];
    history.push({
      timestamp: new Date().toISOString(),
      price: currentPrice
    });

    if (history.length > 100) history.shift();
    p.priceHistory = history;
    this.produce.set(id, p);
  }

  async updateProduceQuantity(id: string, quantityKg: number) {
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

  async getFarmById(id: string) {
    return this.farms.get(id);
  }

  async createFarm(insertFarm: InsertFarm) {
    const id = randomUUID();
    const farm: Farm = { ...(insertFarm as any), id };
    this.farms.set(id, farm);
    return farm;
  }

  // -------------------------
  // CART OPS
  // -------------------------
  async getAllCartItems() {
    return Array.from(this.cartItems.values());
  }

  async getCartItemById(id: string) {
    return this.cartItems.get(id);
  }

  async addToCart(insertItem: InsertCartItem) {
    const existing = Array.from(this.cartItems.values()).find(i => i.produceId === insertItem.produceId);
    if (existing) {
      existing.quantityKg += insertItem.quantityKg;
      this.cartItems.set(existing.id, existing);
      return existing;
    }

    const id = randomUUID();
    const cartItem: CartItem = { ...(insertItem as any), id };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantityKg: number) {
    const it = this.cartItems.get(id);
    if (!it) return;
    it.quantityKg = quantityKg;
    this.cartItems.set(id, it);
  }

  async removeFromCart(id: string) {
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

  async getOrderById(id: string) {
    return this.orders.get(id);
  }

  /**
   * createOrder: expand each item with produce name + image so frontend
   * doesn't need to re-lookup produce for order display.
   */
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
  // Expand each item with its produce name + image
  const expandedItems = await Promise.all(
    (insertOrder.items as any[]).map(async (item) => {
      const produce = await this.getProduceById(item.produceId);
      return {
        ...item,
        name: produce?.name || "Unknown",
        image: produce?.image || "/images/placeholder.png"
      };
    })
  );

  const id = randomUUID();

  const order: Order = {
    ...(insertOrder as any),
    id,
    items: expandedItems,     // <-- FIXED
    createdAt: new Date()
  };

  this.orders.set(id, order);
  return order;
}


  async updateOrderStatus(id: string, status: string) {
    const o = this.orders.get(id);
    if (!o) return;
    o.status = status;
    this.orders.set(id, o);
  }

  // -------------------------
  // Helpers
  // -------------------------
  private generatePriceHistory(basePrice: number, volatility: number) {
    const out: { timestamp: string, price: string }[] = [];
    let price = basePrice;
    const now = Date.now();
    for (let i = 30; i >= 0; i--) {
      const ts = new Date(now - i * 60 * 60 * 1000);
      const change = (Math.random() - 0.5) * volatility;
      price = Math.max(price * (1 + change), basePrice * 0.8);
      out.push({ timestamp: ts.toISOString(), price: price.toFixed(2) });
    }
    return out;
  }

  // -------------------------
  // Seed / initial data
  // -------------------------
  private initializeMockData() {
    // Load farms from seed data
    for (const farm of seedData.farms) {
      this.farms.set(farm.id, {
        id: farm.id,
        name: farm.name,
        rating: farm.rating,
        location: farm.location,
        avatar: farm.avatar
      });
    }

    // Load products from seed data
    for (const product of seedData.products) {
      this.produce.set(product.id, {
        id: product.id,
        name: product.name,
        description: product.description,
        currentPrice: product.currentPrice,
        percentChange: product.percentChange,
        image: product.image,
        quantityKg: product.quantityKg,
        harvestTime: new Date(product.harvestTime),
        farmId: product.farmId,
        sentiment: product.sentiment,
        volatility: product.volatility,
        priceHistory: product.priceHistory as any
      });
    }
  }
}

export const storage = new MemStorage();
