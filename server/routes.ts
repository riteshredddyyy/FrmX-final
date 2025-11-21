import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema, insertOrderSchema } from "@shared/schema";
import { authRequired, generateToken, getTokenExpiry } from "./auth";
import seedData from "../client/src/data/seed/seed.json" assert { type: "json" };

// ============================================================================
// DYNAMIC PRICING ENGINE - Simulates real-time market fluctuations
// ============================================================================
let priceUpdateInterval: NodeJS.Timeout | null = null;

function startPricingEngine() {
  // Clear existing interval if any
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval);
  }

  // Update prices every 10-20 seconds
  const updatePrices = async () => {
    const allProduce = await storage.getAllProduce();
    
    for (const produce of allProduce) {
      // Generate random price movement (-1% to +1%)
      const changePercent = (Math.random() - 0.5) * 2;
      const currentPrice = parseFloat(produce.currentPrice);
      const newPrice = currentPrice * (1 + changePercent / 100);
      
      // Calculate new percent change
      const priceHistory = produce.priceHistory as any[];
      if (priceHistory.length > 1) {
        const oldPrice = parseFloat(priceHistory[priceHistory.length - 2].price);
        const totalChange = ((newPrice - oldPrice) / oldPrice) * 100;
        
        await storage.updateProducePrice(
          produce.id,
          newPrice.toFixed(2),
          totalChange.toFixed(2)
        );
      }
    }
  };

  // Initial update
  updatePrices();

  // Set interval for 10-20 seconds (random)
  const scheduleNextUpdate = () => {
    const delay = 10000 + Math.random() * 10000; // 10-20 seconds
    priceUpdateInterval = setTimeout(() => {
      updatePrices();
      scheduleNextUpdate();
    }, delay);
  };

  scheduleNextUpdate();
}

// ============================================================================
// ORDER STATUS SIMULATION - Automatically progress orders through stages
// ============================================================================
function startOrderStatusSimulation() {
  setInterval(async () => {
    const orders = await storage.getAllOrders();
    
    for (const order of orders) {
      if (order.status === "delivered") continue;
      
      // Randomly progress order status (10% chance every 10 seconds)
      if (Math.random() < 0.1) {
        const statusOrder = ["listing", "harvest", "packed", "delivery", "delivered"];
        const currentIndex = statusOrder.indexOf(order.status);
        
        if (currentIndex < statusOrder.length - 1) {
          const nextStatus = statusOrder[currentIndex + 1];
          await storage.updateOrderStatus(order.id, nextStatus);
        }
      }
    }
  }, 10000); // Check every 10 seconds
}

// ============================================================================
// API ROUTES
// ============================================================================
export async function registerRoutes(app: Express): Promise<Server> {
  // Start the pricing engine and order simulation
  startPricingEngine();
  startOrderStatusSimulation();

  // ============================================================================
  // AUTHENTICATION ROUTES
  // ============================================================================
  
  // Demo users for testing
  const demoUsers: Record<string, { id: string; password: string; name: string; role: "admin" | "farmer" | "buyer"; buyerType?: string }> = {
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

  // Login endpoint
  app.post("/api/auth/login", async (req, res) => {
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

  // Signup endpoint
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, name, role, buyerType } = req.body;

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

      // Set default buyerType for buyers if not provided
      const finalBuyerType = role === "buyer" ? (buyerType || "retail") : undefined;

      // Create new user (in-memory for demo)
      const userId = `user-${Date.now()}`;
      demoUsers[email] = {
        id: userId,
        password,
        name,
        role,
        buyerType: finalBuyerType
      };

      const token = generateToken(userId, role);
      const expiresAt = getTokenExpiry();

      res.json({
        id: userId,
        name,
        role,
        buyerType: finalBuyerType,
        token,
        expiresAt
      });
    } catch (error) {
      console.error("Error signing up:", error);
      res.status(500).json({ message: "Signup failed" });
    }
  });

  // ============================================================================
  // PRODUCE ROUTES
  // ============================================================================
  
  // Get all produce - ensure full product objects with numeric validation
  app.get("/api/produce", async (req, res) => {
    try {
      const produce = await storage.getAllProduce();
      
      // Ensure all products have complete data with numeric types
      const enrichedProduce = produce.map(p => ({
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

  // Get single produce by ID
  app.get("/api/produce/:id", async (req, res) => {
    try {
      const produce = await storage.getProduceById(req.params.id);
      if (!produce) {
        return res.status(404).json({ error: "Produce not found" });
      }
      
      // Ensure numeric types
      const enrichedProduce = {
        ...produce,
        currentPrice: Number(produce.currentPrice) || 0,
        percentChange: Number(produce.percentChange) || 0,
        quantityKg: Number(produce.quantityKg) || 0,
        image: produce.image || "/images/fallback.svg"
      };
      
      res.json(enrichedProduce);
    } catch (error) {
      console.error("Error fetching produce:", error);
      res.status(500).json({ error: "Failed to fetch produce" });
    }
  });

  // ============================================================================
  // FARM ROUTES
  // ============================================================================
  
  // Get all farms
  app.get("/api/farms", async (req, res) => {
    try {
      const farms = await storage.getAllFarms();
      res.json(farms);
    } catch (error) {
      console.error("Error fetching farms:", error);
      res.status(500).json({ error: "Failed to fetch farms" });
    }
  });
  
  // Get farm by ID
  app.get("/api/farms/:id", async (req, res) => {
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

  // ============================================================================
  // CART ROUTES
  // ============================================================================
  
  // Get all cart items
  app.get("/api/cart", async (req, res) => {
    try {
      const cartItems = await storage.getAllCartItems();
      res.json(cartItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  // Add item to cart
  app.post("/api/cart", async (req, res) => {
    try {
      const validatedData = insertCartItemSchema.parse(req.body);
      
      // Validate stock availability
      const produce = await storage.getProduceById(validatedData.produceId);
      if (!produce) {
        return res.status(404).json({ error: "Produce not found" });
      }
      
      if (validatedData.quantityKg > produce.quantityKg) {
        return res.status(400).json({ 
          error: `Insufficient stock. Only ${produce.quantityKg} kg available` 
        });
      }
      
      const cartItem = await storage.addToCart(validatedData);
      res.json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(400).json({ error: "Failed to add to cart" });
    }
  });

  // Update cart item quantity
  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const { quantityKg } = req.body;
      
      if (typeof quantityKg !== "number" || quantityKg < 1) {
        return res.status(400).json({ error: "Invalid quantity" });
      }

      // Get cart items to find the produce ID for validation
      const cartItems = await storage.getAllCartItems();
      const cartItem = cartItems.find((item: any) => item.id === req.params.id);
      
      if (!cartItem) {
        return res.status(404).json({ error: "Cart item not found" });
      }
      
      // Validate stock availability
      const produce = await storage.getProduceById(cartItem.produceId);
      if (!produce) {
        return res.status(404).json({ error: "Produce not found" });
      }
      
      if (quantityKg > produce.quantityKg) {
        return res.status(400).json({ 
          error: `Insufficient stock. Only ${produce.quantityKg} kg available` 
        });
      }

      await storage.updateCartItemQuantity(req.params.id, quantityKg);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  // Remove item from cart
  app.delete("/api/cart/:id", async (req, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ error: "Failed to remove from cart" });
    }
  });

  // ============================================================================
  // ORDER ROUTES
  // ============================================================================
  
  // Create order
  app.post("/api/order", authRequired(), async (req, res) => {
    try {
      console.log("Received order request:", JSON.stringify(req.body, null, 2));
      const validatedData = insertOrderSchema.parse(req.body);
      console.log("Validated order data:", validatedData);
      
      // Deduct stock for each item in the order
      const orderItems = validatedData.items as any[];
      for (const item of orderItems) {
        const produce = await storage.getProduceById(item.produceId);
        if (produce) {
          const newQuantity = produce.quantityKg - item.quantityKg;
          if (newQuantity < 0) {
            throw new Error(`Insufficient stock for ${produce.name}. Available: ${produce.quantityKg} kg, Requested: ${item.quantityKg} kg`);
          }
          // Update produce stock in storage
          await storage.updateProduceQuantity(item.produceId, newQuantity);
        }
      }
      
      const order = await storage.createOrder(validatedData);
      console.log("Order created successfully:", order.id);
      
      // Clear cart after successful order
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

  // Get order by ID
  app.get("/api/order/:id", async (req, res) => {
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

  // ============================================================================
  // SEED DATA ROUTES - Expose batches and orders from seed data
  // ============================================================================
  
  // Get all batches from seed data
  app.get("/api/batches", async (req, res) => {
    try {
      res.json(seedData.batches);
    } catch (error) {
      console.error("Error fetching batches:", error);
      res.status(500).json({ error: "Failed to fetch batches" });
    }
  });

  // Get batch by ID
  app.get("/api/batches/:id", async (req, res) => {
    try {
      const batch = seedData.batches.find(b => b.id === req.params.id);
      if (!batch) {
        return res.status(404).json({ error: "Batch not found" });
      }
      res.json(batch);
    } catch (error) {
      console.error("Error fetching batch:", error);
      res.status(500).json({ error: "Failed to fetch batch" });
    }
  });

  // Get all orders from seed data (demo orders)
  app.get("/api/orders/demo", async (req, res) => {
    try {
      res.json(seedData.orders);
    } catch (error) {
      console.error("Error fetching demo orders:", error);
      res.status(500).json({ error: "Failed to fetch demo orders" });
    }
  });

  // ============================================================================
  // CHECKOUT & ORDER ROUTES
  // ============================================================================
  
  // Global revenue tracker and order storage
  let totalRevenue = 0;
  const orders: any[] = [];

  // POST /api/checkout - Process checkout, create order, update inventory & revenue
  app.post("/api/checkout", async (req, res) => {
    try {
      const { items, address, paymentInfo, buyerType } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      if (!address || !address.fullName || !address.phone || !address.addressLine1) {
        return res.status(400).json({ message: "Complete delivery address required" });
      }

      // Get current produce data
      const produce = await storage.getAllProduce();
      const updatedStocks: any[] = [];
      let orderTotal = 0;

      // Validate stock and calculate total
      for (const cartItem of items) {
        const product = produce.find(p => p.id === cartItem.productId);
        
        if (!product) {
          return res.status(404).json({ message: `Product ${cartItem.productId} not found` });
        }

        const availableQty = Number(product.quantityKg) || 0;
        
        if (cartItem.quantityKg > availableQty) {
          return res.status(400).json({ 
            message: `Insufficient stock for ${product.name}. Available: ${availableQty} kg` 
          });
        }

        // Validate buyer type limits
        if (buyerType === "retail" && cartItem.quantityKg > 50) {
          return res.status(400).json({ 
            message: `Retail buyers cannot order more than 50 kg of ${product.name}` 
          });
        }

        orderTotal += cartItem.pricePerKg * cartItem.quantityKg;

        // Prepare stock update
        const newQty = availableQty - cartItem.quantityKg;
        updatedStocks.push({
          productId: product.id,
          newQty: Math.max(0, newQty),
          productName: product.name
        });
      }

      // Add delivery and platform fees
      const deliveryFee = orderTotal > 500 ? 0 : 50;
      const platformFee = orderTotal * 0.02;
      const grandTotal = orderTotal + deliveryFee + platformFee;

      // Create order
      const orderId = `order-${Date.now()}`;
      const orderDate = new Date().toISOString();
      const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(); // 5 days

      const order = {
        id: orderId,
        orderDate,
        status: "pending",
        items: items.map((item: any) => ({
          productId: item.productId,
          name: item.name,
          quantityKg: item.quantityKg,
          pricePerKg: item.pricePerKg,
          image: item.image
        })),
        total: grandTotal,
        deliveryAddress: address,
        paymentMethod: paymentInfo.method || "cod",
        estimatedDelivery
      };

      // Store order
      orders.push(order);

      // Update inventory for each product
      for (const update of updatedStocks) {
        await storage.updateProduceQuantity(update.productId.toString(), update.newQty);
      }

      // Update revenue
      totalRevenue += grandTotal;

      console.log(`✅ Order ${orderId} created. Total: ₹${grandTotal.toFixed(2)}. New revenue: ₹${totalRevenue.toFixed(2)}`);

      res.json({
        orderId,
        updatedStocks,
        order
      });
    } catch (error) {
      console.error("Error during checkout:", error);
      res.status(500).json({ message: "Checkout failed" });
    }
  });

  // GET /api/orders/:id - Get order by ID
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = orders.find(o => o.id === req.params.id);
      
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  // GET /api/revenue - Get total revenue
  app.get("/api/revenue", async (req, res) => {
    try {
      res.json({ totalRevenue, orderCount: orders.length });
    } catch (error) {
      console.error("Error fetching revenue:", error);
      res.status(500).json({ message: "Failed to fetch revenue" });
    }
  });


  const httpServer = createServer(app);
  return httpServer;
}
