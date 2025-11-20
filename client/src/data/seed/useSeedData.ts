import seedData from './seed.json';

export interface Farm {
  id: string;
  name: string;
  location: string;
  rating: string;
  avatar: string;
  certifications: string[];
  established: string;
  area: string;
  story: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  currentPrice: string;
  percentChange: string;
  image: string;
  quantityKg: number;
  harvestTime: string;
  farmId: string;
  sentiment: string;
  volatility: string;
  priceHistory: Array<{ timestamp: string; price: number }>;
}

export interface OrderItem {
  produceId: string;
  produceName: string;
  quantityKg: number;
  pricePerKg: string;
  image: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  status: string;
  deliveryAddress: string;
  paymentMethod: string;
  subtotal: string;
  deliveryFee: string;
  platformFee: string;
  total: string;
  createdAt: string;
  estimatedDelivery: string;
}

export interface Batch {
  id: string;
  produceId: string;
  farmId: string;
  harvestDate: string;
  quantity: number;
  qualityGrade: string;
  moistureContent: string;
  qcStatus: string;
  qcNotes: string;
  storage: string;
  status: string;
}

export interface SeedData {
  farms: Farm[];
  products: Product[];
  orders: Order[];
  batches: Batch[];
}

/**
 * Custom hook to access seed data for development and testing
 * 
 * @returns Complete seed dataset with farms, products, orders, and batches
 * 
 * @example
 * ```tsx
 * const { farms, products, orders, batches } = useSeedData();
 * 
 * // Get all products
 * const allProducts = products;
 * 
 * // Filter products by farm
 * const farmProducts = products.filter(p => p.farmId === 'farm-1');
 * 
 * // Get product with price history
 * const productWithHistory = products.find(p => p.id === 'prod-1');
 * console.log(productWithHistory?.priceHistory);
 * ```
 */
export function useSeedData(): SeedData {
  return seedData as SeedData;
}

/**
 * Get products for a specific farm
 */
export function getProductsByFarm(farmId: string): Product[] {
  return seedData.products.filter((p: any) => p.farmId === farmId);
}

/**
 * Get farm details by ID
 */
export function getFarmById(farmId: string): Farm | undefined {
  return seedData.farms.find((f: any) => f.id === farmId);
}

/**
 * Get batch details for a product
 */
export function getBatchesByProduct(produceId: string): Batch[] {
  return seedData.batches.filter((b: any) => b.produceId === produceId);
}

/**
 * Get orders by status
 */
export function getOrdersByStatus(status: string): Order[] {
  return seedData.orders.filter((o: any) => o.status === status);
}

/**
 * Get product by ID with farm details
 */
export function getProductWithFarm(productId: string): { product: Product; farm: Farm } | null {
  const product = seedData.products.find((p: any) => p.id === productId);
  if (!product) return null;
  
  const farm = getFarmById(product.farmId);
  if (!farm) return null;
  
  return { product: product as Product, farm };
}

/**
 * Get trending products (high sentiment + positive price change)
 */
export function getTrendingProducts(): Product[] {
  return seedData.products.filter((p: any) => 
    p.sentiment === 'High' && parseFloat(p.percentChange) > 5
  ) as Product[];
}

/**
 * Get recent orders (last 7 days)
 */
export function getRecentOrders(days: number = 7): Order[] {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return seedData.orders.filter((o: any) => 
    new Date(o.createdAt) >= cutoffDate
  ) as Order[];
}

/**
 * Get statistics for dashboard
 */
export function getDashboardStats() {
  return {
    totalFarms: seedData.farms.length,
    totalProducts: seedData.products.length,
    totalOrders: seedData.orders.length,
    activeBatches: seedData.batches.filter((b: any) => b.status === 'active').length,
    averageFarmRating: (
      seedData.farms.reduce((sum: number, f: any) => sum + parseFloat(f.rating), 0) / 
      seedData.farms.length
    ).toFixed(1),
    totalInventory: seedData.products.reduce((sum: number, p: any) => sum + p.quantityKg, 0),
  };
}

export default useSeedData;
