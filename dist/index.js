// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";

// client/src/data/seed/seed.json
var seed_default = {
  farms: [
    {
      id: "farm-1",
      name: "Green Valley Organic Farms",
      location: "Punjab, India",
      rating: "4.9",
      avatar: "/images/farms/green-valley.jpg",
      certifications: ["Organic India", "FSSAI", "ISO 22000"],
      established: "1998",
      area: "120 acres",
      story: "Family-owned organic farm specializing in premium vegetables and grains for three generations."
    },
    {
      id: "farm-2",
      name: "Sunrise Fresh Produce",
      location: "Maharashtra, India",
      rating: "4.8",
      avatar: "/images/farms/sunrise.jpg",
      certifications: ["Organic India", "Green Certified"],
      established: "2005",
      area: "85 acres",
      story: "Modern farming techniques combined with traditional wisdom to produce the freshest fruits and vegetables."
    },
    {
      id: "farm-3",
      name: "Golden Harvest Co-op",
      location: "Haryana, India",
      rating: "4.7",
      avatar: "/images/farms/golden-harvest.jpg",
      certifications: ["FSSAI", "Sustainable Farms"],
      established: "2010",
      area: "200 acres",
      story: "Cooperative of 50+ farmers committed to sustainable agriculture and fair trade practices."
    },
    {
      id: "farm-4",
      name: "Organic Fields Ltd",
      location: "Kerala, India",
      rating: "4.9",
      avatar: "/images/farms/organic-fields.jpg",
      certifications: ["Organic India", "Eco Alliance", "Rainforest Alliance"],
      established: "2001",
      area: "95 acres",
      story: "Tropical organic farming with focus on coconut, spices, and exotic fruits."
    },
    {
      id: "farm-5",
      name: "Heritage Grains Farm",
      location: "Rajasthan, India",
      rating: "4.6",
      avatar: "/images/farms/heritage.jpg",
      certifications: ["FSSAI", "ISO 22000"],
      established: "1985",
      area: "300 acres",
      story: "Preserving ancient grain varieties while using modern organic farming methods."
    },
    {
      id: "farm-6",
      name: "Pure Earth Organics",
      location: "Uttar Pradesh, India",
      rating: "4.8",
      avatar: "/images/farms/pure-earth.jpg",
      certifications: ["Organic India", "Green Certified", "FSSAI"],
      established: "2008",
      area: "150 acres",
      story: "Certified organic farm growing premium vegetables with zero chemical fertilizers."
    },
    {
      id: "farm-7",
      name: "Mountain Fresh Produce",
      location: "Himachal Pradesh, India",
      rating: "4.7",
      avatar: "/images/farms/mountain-fresh.jpg",
      certifications: ["FSSAI", "Sustainable Farms"],
      established: "2012",
      area: "60 acres",
      story: "High-altitude organic farming producing the finest apples, plums, and berries."
    },
    {
      id: "farm-8",
      name: "Coastal Farms Group",
      location: "Tamil Nadu, India",
      rating: "4.5",
      avatar: "/images/farms/coastal.jpg",
      certifications: ["FSSAI"],
      established: "2015",
      area: "110 acres",
      story: "Specializing in tropical fruits and vegetables with innovative irrigation systems."
    },
    {
      id: "farm-9",
      name: "EcoHarvest Collective",
      location: "Karnataka, India",
      rating: "4.9",
      avatar: "/images/farms/ecoharvest.jpg",
      certifications: ["Organic India", "Eco Alliance", "Green Certified"],
      established: "2003",
      area: "175 acres",
      story: "Award-winning sustainable farm using solar power and rainwater harvesting."
    },
    {
      id: "farm-10",
      name: "Royal Fields Estate",
      location: "Gujarat, India",
      rating: "4.6",
      avatar: "/images/farms/royal-fields.jpg",
      certifications: ["FSSAI", "ISO 22000"],
      established: "1992",
      area: "250 acres",
      story: "Large-scale organic farming with state-of-the-art processing and storage facilities."
    }
  ],
  products: [
    {
      id: "prod-1",
      name: "Organic Tomatoes",
      description: "Premium vine-ripened tomatoes from certified organic farm. Rich flavor and perfect for salads.",
      currentPrice: "45.00",
      percentChange: "12.50",
      image: "/images/products/tomatoes.jpg",
      quantityKg: 450,
      harvestTime: "2025-11-18T06:00:00Z",
      farmId: "farm-1",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 40 },
        { timestamp: "2025-11-15", price: 41 },
        { timestamp: "2025-11-16", price: 42 },
        { timestamp: "2025-11-17", price: 43 },
        { timestamp: "2025-11-18", price: 44 },
        { timestamp: "2025-11-19", price: 45 },
        { timestamp: "2025-11-20", price: 45 }
      ]
    },
    {
      id: "prod-2",
      name: "Red Onions",
      description: "Fresh red onions with strong flavor. Perfect for cooking and raw consumption.",
      currentPrice: "38.00",
      percentChange: "8.50",
      image: "/images/products/onions.jpg",
      quantityKg: 620,
      harvestTime: "2025-11-17T05:30:00Z",
      farmId: "farm-2",
      sentiment: "High",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 35 },
        { timestamp: "2025-11-15", price: 36 },
        { timestamp: "2025-11-16", price: 36 },
        { timestamp: "2025-11-17", price: 37 },
        { timestamp: "2025-11-18", price: 37 },
        { timestamp: "2025-11-19", price: 38 },
        { timestamp: "2025-11-20", price: 38 }
      ]
    },
    {
      id: "prod-3",
      name: "Potatoes",
      description: "High-quality potatoes suitable for all cooking methods. Fresh from harvest.",
      currentPrice: "28.00",
      percentChange: "-3.20",
      image: "/images/products/potatoes.jpg",
      quantityKg: 890,
      harvestTime: "2025-11-15T07:00:00Z",
      farmId: "farm-3",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 29 },
        { timestamp: "2025-11-15", price: 29 },
        { timestamp: "2025-11-16", price: 28.5 },
        { timestamp: "2025-11-17", price: 28.5 },
        { timestamp: "2025-11-18", price: 28 },
        { timestamp: "2025-11-19", price: 28 },
        { timestamp: "2025-11-20", price: 28 }
      ]
    },
    {
      id: "prod-4",
      name: "Fresh Carrots",
      description: "Sweet and crunchy organic carrots. Rich in vitamins and antioxidants.",
      currentPrice: "42.00",
      percentChange: "15.20",
      image: "/images/products/carrots.jpg",
      quantityKg: 340,
      harvestTime: "2025-11-19T06:30:00Z",
      farmId: "farm-1",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 36.5 },
        { timestamp: "2025-11-15", price: 37 },
        { timestamp: "2025-11-16", price: 38 },
        { timestamp: "2025-11-17", price: 39 },
        { timestamp: "2025-11-18", price: 40 },
        { timestamp: "2025-11-19", price: 41 },
        { timestamp: "2025-11-20", price: 42 }
      ]
    },
    {
      id: "prod-5",
      name: "Baby Spinach",
      description: "Tender baby spinach leaves. Perfect for salads and smoothies.",
      currentPrice: "95.00",
      percentChange: "5.50",
      image: "/images/products/spinach.jpg",
      quantityKg: 180,
      harvestTime: "2025-11-20T05:00:00Z",
      farmId: "farm-6",
      sentiment: "Medium",
      volatility: "High",
      priceHistory: [
        { timestamp: "2025-11-14", price: 90 },
        { timestamp: "2025-11-15", price: 91 },
        { timestamp: "2025-11-16", price: 92 },
        { timestamp: "2025-11-17", price: 93 },
        { timestamp: "2025-11-18", price: 94 },
        { timestamp: "2025-11-19", price: 95 },
        { timestamp: "2025-11-20", price: 95 }
      ]
    },
    {
      id: "prod-6",
      name: "Green Capsicum",
      description: "Fresh bell peppers with crisp texture. Great for stir-fries and salads.",
      currentPrice: "68.00",
      percentChange: "10.20",
      image: "/images/products/capsicum.jpg",
      quantityKg: 275,
      harvestTime: "2025-11-19T06:00:00Z",
      farmId: "farm-2",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 61.7 },
        { timestamp: "2025-11-15", price: 63 },
        { timestamp: "2025-11-16", price: 64 },
        { timestamp: "2025-11-17", price: 65 },
        { timestamp: "2025-11-18", price: 66 },
        { timestamp: "2025-11-19", price: 67 },
        { timestamp: "2025-11-20", price: 68 }
      ]
    },
    {
      id: "prod-7",
      name: "Cauliflower",
      description: "Premium white cauliflower heads. Fresh and nutritious.",
      currentPrice: "35.00",
      percentChange: "6.80",
      image: "/images/products/cauliflower.jpg",
      quantityKg: 420,
      harvestTime: "2025-11-18T07:00:00Z",
      farmId: "farm-3",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 32.8 },
        { timestamp: "2025-11-15", price: 33 },
        { timestamp: "2025-11-16", price: 33.5 },
        { timestamp: "2025-11-17", price: 34 },
        { timestamp: "2025-11-18", price: 34 },
        { timestamp: "2025-11-19", price: 35 },
        { timestamp: "2025-11-20", price: 35 }
      ]
    },
    {
      id: "prod-8",
      name: "Organic Lettuce",
      description: "Crisp green lettuce perfect for fresh salads. Grown without pesticides.",
      currentPrice: "78.00",
      percentChange: "12.00",
      image: "/images/products/lettuce.jpg",
      quantityKg: 145,
      harvestTime: "2025-11-20T05:30:00Z",
      farmId: "farm-1",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 69.6 },
        { timestamp: "2025-11-15", price: 71 },
        { timestamp: "2025-11-16", price: 73 },
        { timestamp: "2025-11-17", price: 75 },
        { timestamp: "2025-11-18", price: 76 },
        { timestamp: "2025-11-19", price: 77 },
        { timestamp: "2025-11-20", price: 78 }
      ]
    },
    {
      id: "prod-9",
      name: "Broccoli",
      description: "Fresh broccoli florets packed with nutrients. Perfect for healthy meals.",
      currentPrice: "72.00",
      percentChange: "8.50",
      image: "/images/products/broccoli.jpg",
      quantityKg: 230,
      harvestTime: "2025-11-19T06:30:00Z",
      farmId: "farm-6",
      sentiment: "Medium",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 66.4 },
        { timestamp: "2025-11-15", price: 68 },
        { timestamp: "2025-11-16", price: 69 },
        { timestamp: "2025-11-17", price: 70 },
        { timestamp: "2025-11-18", price: 71 },
        { timestamp: "2025-11-19", price: 72 },
        { timestamp: "2025-11-20", price: 72 }
      ]
    },
    {
      id: "prod-10",
      name: "Cucumber",
      description: "Fresh and crunchy cucumbers. Great for salads and pickles.",
      currentPrice: "32.00",
      percentChange: "4.20",
      image: "/images/products/cucumber.jpg",
      quantityKg: 510,
      harvestTime: "2025-11-18T06:00:00Z",
      farmId: "farm-2",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 30.7 },
        { timestamp: "2025-11-15", price: 31 },
        { timestamp: "2025-11-16", price: 31 },
        { timestamp: "2025-11-17", price: 31.5 },
        { timestamp: "2025-11-18", price: 32 },
        { timestamp: "2025-11-19", price: 32 },
        { timestamp: "2025-11-20", price: 32 }
      ]
    },
    {
      id: "prod-11",
      name: "Alphonso Mangoes",
      description: "Premium Alphonso mangoes from Ratnagiri. Sweet and aromatic.",
      currentPrice: "285.00",
      percentChange: "18.50",
      image: "/images/products/mangoes.jpg",
      quantityKg: 320,
      harvestTime: "2025-11-17T07:00:00Z",
      farmId: "farm-2",
      sentiment: "High",
      volatility: "High",
      priceHistory: [
        { timestamp: "2025-11-14", price: 240.5 },
        { timestamp: "2025-11-15", price: 250 },
        { timestamp: "2025-11-16", price: 260 },
        { timestamp: "2025-11-17", price: 270 },
        { timestamp: "2025-11-18", price: 275 },
        { timestamp: "2025-11-19", price: 280 },
        { timestamp: "2025-11-20", price: 285 }
      ]
    },
    {
      id: "prod-12",
      name: "Bananas (Robusta)",
      description: "Fresh robusta bananas. Perfect ripeness for immediate consumption.",
      currentPrice: "42.00",
      percentChange: "5.00",
      image: "/images/products/bananas.jpg",
      quantityKg: 680,
      harvestTime: "2025-11-19T06:00:00Z",
      farmId: "farm-8",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 40 },
        { timestamp: "2025-11-15", price: 40 },
        { timestamp: "2025-11-16", price: 41 },
        { timestamp: "2025-11-17", price: 41 },
        { timestamp: "2025-11-18", price: 41.5 },
        { timestamp: "2025-11-19", price: 42 },
        { timestamp: "2025-11-20", price: 42 }
      ]
    },
    {
      id: "prod-13",
      name: "Organic Apples",
      description: "Crisp Himalayan apples. Naturally sweet with perfect crunch.",
      currentPrice: "145.00",
      percentChange: "7.80",
      image: "/images/products/apples.jpg",
      quantityKg: 425,
      harvestTime: "2025-11-16T08:00:00Z",
      farmId: "farm-7",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 134.5 },
        { timestamp: "2025-11-15", price: 137 },
        { timestamp: "2025-11-16", price: 140 },
        { timestamp: "2025-11-17", price: 142 },
        { timestamp: "2025-11-18", price: 143 },
        { timestamp: "2025-11-19", price: 144 },
        { timestamp: "2025-11-20", price: 145 }
      ]
    },
    {
      id: "prod-14",
      name: "Pomegranates",
      description: "Juicy pomegranates packed with antioxidants. Premium quality.",
      currentPrice: "165.00",
      percentChange: "10.50",
      image: "/images/products/pomegranates.jpg",
      quantityKg: 290,
      harvestTime: "2025-11-18T06:30:00Z",
      farmId: "farm-2",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 149.3 },
        { timestamp: "2025-11-15", price: 153 },
        { timestamp: "2025-11-16", price: 157 },
        { timestamp: "2025-11-17", price: 160 },
        { timestamp: "2025-11-18", price: 162 },
        { timestamp: "2025-11-19", price: 164 },
        { timestamp: "2025-11-20", price: 165 }
      ]
    },
    {
      id: "prod-15",
      name: "Guavas",
      description: "Fresh and aromatic guavas. Rich in vitamin C.",
      currentPrice: "55.00",
      percentChange: "3.80",
      image: "/images/products/guavas.jpg",
      quantityKg: 385,
      harvestTime: "2025-11-19T07:00:00Z",
      farmId: "farm-8",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 53 },
        { timestamp: "2025-11-15", price: 53 },
        { timestamp: "2025-11-16", price: 54 },
        { timestamp: "2025-11-17", price: 54 },
        { timestamp: "2025-11-18", price: 54.5 },
        { timestamp: "2025-11-19", price: 55 },
        { timestamp: "2025-11-20", price: 55 }
      ]
    },
    {
      id: "prod-16",
      name: "Papayas",
      description: "Sweet and ripe papayas. Perfect for breakfast and desserts.",
      currentPrice: "48.00",
      percentChange: "6.70",
      image: "/images/products/papayas.jpg",
      quantityKg: 440,
      harvestTime: "2025-11-18T06:00:00Z",
      farmId: "farm-2",
      sentiment: "Medium",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 45 },
        { timestamp: "2025-11-15", price: 45.5 },
        { timestamp: "2025-11-16", price: 46 },
        { timestamp: "2025-11-17", price: 46.5 },
        { timestamp: "2025-11-18", price: 47 },
        { timestamp: "2025-11-19", price: 47.5 },
        { timestamp: "2025-11-20", price: 48 }
      ]
    },
    {
      id: "prod-17",
      name: "Grapes (Green)",
      description: "Seedless green grapes. Sweet and refreshing.",
      currentPrice: "125.00",
      percentChange: "8.70",
      image: "/images/products/grapes.jpg",
      quantityKg: 215,
      harvestTime: "2025-11-17T07:30:00Z",
      farmId: "farm-2",
      sentiment: "High",
      volatility: "Medium",
      priceHistory: [
        { timestamp: "2025-11-14", price: 115 },
        { timestamp: "2025-11-15", price: 117 },
        { timestamp: "2025-11-16", price: 119 },
        { timestamp: "2025-11-17", price: 121 },
        { timestamp: "2025-11-18", price: 123 },
        { timestamp: "2025-11-19", price: 124 },
        { timestamp: "2025-11-20", price: 125 }
      ]
    },
    {
      id: "prod-18",
      name: "Watermelons",
      description: "Juicy and sweet watermelons. Perfect for summer.",
      currentPrice: "24.00",
      percentChange: "4.30",
      image: "/images/products/watermelons.jpg",
      quantityKg: 950,
      harvestTime: "2025-11-16T06:00:00Z",
      farmId: "farm-8",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 23 },
        { timestamp: "2025-11-15", price: 23 },
        { timestamp: "2025-11-16", price: 23.5 },
        { timestamp: "2025-11-17", price: 23.5 },
        { timestamp: "2025-11-18", price: 24 },
        { timestamp: "2025-11-19", price: 24 },
        { timestamp: "2025-11-20", price: 24 }
      ]
    },
    {
      id: "prod-19",
      name: "Basmati Rice",
      description: "Premium aged basmati rice. Long grain and aromatic.",
      currentPrice: "82.00",
      percentChange: "-2.40",
      image: "/images/products/basmati-rice.jpg",
      quantityKg: 1200,
      harvestTime: "2025-10-15T08:00:00Z",
      farmId: "farm-5",
      sentiment: "Medium",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 84 },
        { timestamp: "2025-11-15", price: 84 },
        { timestamp: "2025-11-16", price: 83.5 },
        { timestamp: "2025-11-17", price: 83 },
        { timestamp: "2025-11-18", price: 82.5 },
        { timestamp: "2025-11-19", price: 82 },
        { timestamp: "2025-11-20", price: 82 }
      ]
    },
    {
      id: "prod-20",
      name: "Brown Rice",
      description: "Organic brown rice. High in fiber and nutrients.",
      currentPrice: "68.00",
      percentChange: "1.50",
      image: "/images/products/brown-rice.jpg",
      quantityKg: 850,
      harvestTime: "2025-10-20T08:00:00Z",
      farmId: "farm-5",
      sentiment: "Low",
      volatility: "Low",
      priceHistory: [
        { timestamp: "2025-11-14", price: 67 },
        { timestamp: "2025-11-15", price: 67 },
        { timestamp: "2025-11-16", price: 67.5 },
        { timestamp: "2025-11-17", price: 67.5 },
        { timestamp: "2025-11-18", price: 68 },
        { timestamp: "2025-11-19", price: 68 },
        { timestamp: "2025-11-20", price: 68 }
      ]
    }
  ],
  orders: [
    {
      id: "order-1",
      items: [
        { produceId: "prod-1", produceName: "Organic Tomatoes", quantityKg: 10, pricePerKg: "45.00", image: "/images/products/tomatoes.jpg" },
        { produceId: "prod-2", produceName: "Red Onions", quantityKg: 15, pricePerKg: "38.00", image: "/images/products/onions.jpg" }
      ],
      status: "delivered",
      deliveryAddress: "123 MG Road, Bangalore, Karnataka - 560001",
      paymentMethod: "UPI",
      subtotal: "1020.00",
      deliveryFee: "50.00",
      platformFee: "25.00",
      total: "1095.00",
      createdAt: "2025-11-10T10:30:00Z",
      estimatedDelivery: "2025-11-12T18:00:00Z"
    },
    {
      id: "order-2",
      items: [
        { produceId: "prod-11", produceName: "Alphonso Mangoes", quantityKg: 5, pricePerKg: "285.00", image: "/images/products/mangoes.jpg" }
      ],
      status: "delivered",
      deliveryAddress: "45 Park Street, Mumbai, Maharashtra - 400001",
      paymentMethod: "Card",
      subtotal: "1425.00",
      deliveryFee: "75.00",
      platformFee: "35.00",
      total: "1535.00",
      createdAt: "2025-11-08T14:20:00Z",
      estimatedDelivery: "2025-11-10T16:00:00Z"
    },
    {
      id: "order-3",
      items: [
        { produceId: "prod-3", produceName: "Potatoes", quantityKg: 25, pricePerKg: "28.00", image: "/images/products/potatoes.jpg" },
        { produceId: "prod-10", produceName: "Cucumber", quantityKg: 10, pricePerKg: "32.00", image: "/images/products/cucumber.jpg" }
      ],
      status: "delivery",
      deliveryAddress: "78 Civil Lines, Delhi - 110054",
      paymentMethod: "UPI",
      subtotal: "1020.00",
      deliveryFee: "60.00",
      platformFee: "30.00",
      total: "1110.00",
      createdAt: "2025-11-18T09:15:00Z",
      estimatedDelivery: "2025-11-21T17:00:00Z"
    },
    {
      id: "order-4",
      items: [
        { produceId: "prod-13", produceName: "Organic Apples", quantityKg: 8, pricePerKg: "145.00", image: "/images/products/apples.jpg" }
      ],
      status: "packed",
      deliveryAddress: "12 Residency Road, Pune, Maharashtra - 411001",
      paymentMethod: "Net Banking",
      subtotal: "1160.00",
      deliveryFee: "55.00",
      platformFee: "30.00",
      total: "1245.00",
      createdAt: "2025-11-19T11:45:00Z",
      estimatedDelivery: "2025-11-22T18:00:00Z"
    },
    {
      id: "order-5",
      items: [
        { produceId: "prod-5", produceName: "Baby Spinach", quantityKg: 3, pricePerKg: "95.00", image: "/images/products/spinach.jpg" },
        { produceId: "prod-8", produceName: "Organic Lettuce", quantityKg: 2, pricePerKg: "78.00", image: "/images/products/lettuce.jpg" }
      ],
      status: "harvest",
      deliveryAddress: "56 Sector 17, Chandigarh - 160017",
      paymentMethod: "UPI",
      subtotal: "441.00",
      deliveryFee: "40.00",
      platformFee: "20.00",
      total: "501.00",
      createdAt: "2025-11-20T08:30:00Z",
      estimatedDelivery: "2025-11-23T16:00:00Z"
    },
    {
      id: "order-6",
      items: [
        { produceId: "prod-19", produceName: "Basmati Rice", quantityKg: 50, pricePerKg: "82.00", image: "/images/products/basmati-rice.jpg" }
      ],
      status: "delivered",
      deliveryAddress: "89 Anna Salai, Chennai, Tamil Nadu - 600002",
      paymentMethod: "Card",
      subtotal: "4100.00",
      deliveryFee: "100.00",
      platformFee: "100.00",
      total: "4300.00",
      createdAt: "2025-11-05T13:00:00Z",
      estimatedDelivery: "2025-11-08T18:00:00Z"
    },
    {
      id: "order-7",
      items: [
        { produceId: "prod-4", produceName: "Fresh Carrots", quantityKg: 12, pricePerKg: "42.00", image: "/images/products/carrots.jpg" },
        { produceId: "prod-7", produceName: "Cauliflower", quantityKg: 8, pricePerKg: "35.00", image: "/images/products/cauliflower.jpg" }
      ],
      status: "delivered",
      deliveryAddress: "34 Camac Street, Kolkata, West Bengal - 700017",
      paymentMethod: "UPI",
      subtotal: "784.00",
      deliveryFee: "50.00",
      platformFee: "25.00",
      total: "859.00",
      createdAt: "2025-11-12T10:00:00Z",
      estimatedDelivery: "2025-11-14T17:00:00Z"
    },
    {
      id: "order-8",
      items: [
        { produceId: "prod-14", produceName: "Pomegranates", quantityKg: 6, pricePerKg: "165.00", image: "/images/products/pomegranates.jpg" }
      ],
      status: "listing",
      deliveryAddress: "67 Connaught Place, New Delhi - 110001",
      paymentMethod: "Card",
      subtotal: "990.00",
      deliveryFee: "60.00",
      platformFee: "30.00",
      total: "1080.00",
      createdAt: "2025-11-20T15:30:00Z",
      estimatedDelivery: "2025-11-24T18:00:00Z"
    },
    {
      id: "order-9",
      items: [
        { produceId: "prod-6", produceName: "Green Capsicum", quantityKg: 5, pricePerKg: "68.00", image: "/images/products/capsicum.jpg" },
        { produceId: "prod-9", produceName: "Broccoli", quantityKg: 4, pricePerKg: "72.00", image: "/images/products/broccoli.jpg" }
      ],
      status: "delivered",
      deliveryAddress: "23 Banjara Hills, Hyderabad, Telangana - 500034",
      paymentMethod: "Net Banking",
      subtotal: "628.00",
      deliveryFee: "45.00",
      platformFee: "20.00",
      total: "693.00",
      createdAt: "2025-11-15T12:20:00Z",
      estimatedDelivery: "2025-11-17T16:00:00Z"
    },
    {
      id: "order-10",
      items: [
        { produceId: "prod-12", produceName: "Bananas (Robusta)", quantityKg: 20, pricePerKg: "42.00", image: "/images/products/bananas.jpg" }
      ],
      status: "delivered",
      deliveryAddress: "101 Lake Road, Jaipur, Rajasthan - 302001",
      paymentMethod: "UPI",
      subtotal: "840.00",
      deliveryFee: "50.00",
      platformFee: "25.00",
      total: "915.00",
      createdAt: "2025-11-13T09:45:00Z",
      estimatedDelivery: "2025-11-15T18:00:00Z"
    }
  ],
  batches: [
    {
      id: "batch-1",
      produceId: "prod-1",
      farmId: "farm-1",
      harvestDate: "2025-11-18",
      quantity: 450,
      qualityGrade: "A+",
      moistureContent: "94%",
      qcStatus: "Passed",
      qcNotes: "Excellent color and firmness. No defects.",
      storage: "Cold storage at 10\xB0C",
      status: "active"
    },
    {
      id: "batch-2",
      produceId: "prod-2",
      farmId: "farm-2",
      harvestDate: "2025-11-17",
      quantity: 620,
      qualityGrade: "A",
      moistureContent: "89%",
      qcStatus: "Passed",
      qcNotes: "Good size uniformity. Minor surface blemishes.",
      storage: "Ambient storage with ventilation",
      status: "active"
    },
    {
      id: "batch-3",
      produceId: "prod-3",
      farmId: "farm-3",
      harvestDate: "2025-11-15",
      quantity: 890,
      qualityGrade: "A",
      moistureContent: "80%",
      qcStatus: "Passed",
      qcNotes: "Standard quality. Good for all purposes.",
      storage: "Cool dark storage",
      status: "active"
    },
    {
      id: "batch-4",
      produceId: "prod-11",
      farmId: "farm-2",
      harvestDate: "2025-11-17",
      quantity: 320,
      qualityGrade: "A+",
      moistureContent: "85%",
      qcStatus: "Passed",
      qcNotes: "Premium grade. Perfect ripeness and aroma.",
      storage: "Controlled atmosphere at 13\xB0C",
      status: "active"
    },
    {
      id: "batch-5",
      produceId: "prod-13",
      farmId: "farm-7",
      harvestDate: "2025-11-16",
      quantity: 425,
      qualityGrade: "A+",
      moistureContent: "84%",
      qcStatus: "Passed",
      qcNotes: "Crisp texture. Excellent sugar content.",
      storage: "Cold storage at 2\xB0C",
      status: "active"
    },
    {
      id: "batch-6",
      produceId: "prod-19",
      farmId: "farm-5",
      harvestDate: "2025-10-15",
      quantity: 1200,
      qualityGrade: "A+",
      moistureContent: "12%",
      qcStatus: "Passed",
      qcNotes: "Aged 6 months. Perfect aroma development.",
      storage: "Dry storage with humidity control",
      status: "active"
    },
    {
      id: "batch-7",
      produceId: "prod-5",
      farmId: "farm-6",
      harvestDate: "2025-11-20",
      quantity: 180,
      qualityGrade: "A",
      moistureContent: "92%",
      qcStatus: "Passed",
      qcNotes: "Tender leaves. No pest damage.",
      storage: "Refrigerated at 4\xB0C",
      status: "active"
    },
    {
      id: "batch-8",
      produceId: "prod-14",
      farmId: "farm-2",
      harvestDate: "2025-11-18",
      quantity: 290,
      qualityGrade: "A+",
      moistureContent: "78%",
      qcStatus: "Passed",
      qcNotes: "Deep red arils. High antioxidant content.",
      storage: "Cool storage at 5\xB0C",
      status: "active"
    },
    {
      id: "batch-9",
      produceId: "prod-6",
      farmId: "farm-2",
      harvestDate: "2025-11-19",
      quantity: 275,
      qualityGrade: "A",
      moistureContent: "93%",
      qcStatus: "Passed",
      qcNotes: "Firm and glossy. Good shelf life.",
      storage: "Refrigerated at 8\xB0C",
      status: "active"
    },
    {
      id: "batch-10",
      produceId: "prod-18",
      farmId: "farm-8",
      harvestDate: "2025-11-16",
      quantity: 950,
      qualityGrade: "A",
      moistureContent: "92%",
      qcStatus: "Passed",
      qcNotes: "Sweet and juicy. Good sugar brix level.",
      storage: "Ambient storage",
      status: "active"
    },
    {
      id: "batch-11",
      produceId: "prod-4",
      farmId: "farm-1",
      harvestDate: "2025-11-19",
      quantity: 340,
      qualityGrade: "A+",
      moistureContent: "88%",
      qcStatus: "Passed",
      qcNotes: "Bright orange color. High beta-carotene.",
      storage: "Cold storage at 4\xB0C",
      status: "active"
    },
    {
      id: "batch-12",
      produceId: "prod-20",
      farmId: "farm-5",
      harvestDate: "2025-10-20",
      quantity: 850,
      qualityGrade: "A",
      moistureContent: "13%",
      qcStatus: "Passed",
      qcNotes: "Intact bran layer. High fiber content.",
      storage: "Dry storage",
      status: "active"
    },
    {
      id: "batch-13",
      produceId: "prod-8",
      farmId: "farm-1",
      harvestDate: "2025-11-20",
      quantity: 145,
      qualityGrade: "A+",
      moistureContent: "95%",
      qcStatus: "Passed",
      qcNotes: "Crisp and fresh. Perfect for salads.",
      storage: "Refrigerated at 2\xB0C",
      status: "active"
    },
    {
      id: "batch-14",
      produceId: "prod-9",
      farmId: "farm-6",
      harvestDate: "2025-11-19",
      quantity: 230,
      qualityGrade: "A",
      moistureContent: "90%",
      qcStatus: "Passed",
      qcNotes: "Tight florets. Good color retention.",
      storage: "Refrigerated at 4\xB0C",
      status: "active"
    },
    {
      id: "batch-15",
      produceId: "prod-7",
      farmId: "farm-3",
      harvestDate: "2025-11-18",
      quantity: 420,
      qualityGrade: "A",
      moistureContent: "92%",
      qcStatus: "Passed",
      qcNotes: "White and compact heads. No discoloration.",
      storage: "Cold storage at 6\xB0C",
      status: "active"
    }
  ]
};

// server/storage.ts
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
    for (const farm of seed_default.farms) {
      this.farms.set(farm.id, {
        id: farm.id,
        name: farm.name,
        rating: farm.rating,
        location: farm.location,
        avatar: farm.avatar
      });
    }
    for (const product of seed_default.products) {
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
        priceHistory: product.priceHistory
      });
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
  app2.get("/api/farms", async (req, res) => {
    try {
      const farms2 = await storage.getAllFarms();
      res.json(farms2);
    } catch (error) {
      console.error("Error fetching farms:", error);
      res.status(500).json({ error: "Failed to fetch farms" });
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
  app2.get("/api/batches", async (req, res) => {
    try {
      res.json(seed_default.batches);
    } catch (error) {
      console.error("Error fetching batches:", error);
      res.status(500).json({ error: "Failed to fetch batches" });
    }
  });
  app2.get("/api/batches/:id", async (req, res) => {
    try {
      const batch = seed_default.batches.find((b) => b.id === req.params.id);
      if (!batch) {
        return res.status(404).json({ error: "Batch not found" });
      }
      res.json(batch);
    } catch (error) {
      console.error("Error fetching batch:", error);
      res.status(500).json({ error: "Failed to fetch batch" });
    }
  });
  app2.get("/api/orders/demo", async (req, res) => {
    try {
      res.json(seed_default.orders);
    } catch (error) {
      console.error("Error fetching demo orders:", error);
      res.status(500).json({ error: "Failed to fetch demo orders" });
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
