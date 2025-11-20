import { useMemo } from 'react';

export interface FarmerDashboardData {
  stats: {
    activeBatches: number;
    totalRevenue: number;
    pendingOrders: number;
    rating: number;
  };
  // Aliases for easier access
  totalRevenue: number;
  activeBatches: number;
  ordersToday: number;
  orders: Array<{
    id: string;
    orderNumber: string;
    buyer: string;
    produce: string;
    quantity: number;
    price: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'completed';
    date: string;
  }>;
  batches: Array<{
    id: string;
    batchNumber: string;
    produce: string;
    quantity: number;
    quality: 'A' | 'B' | 'C';
    status: 'pending' | 'approved' | 'rejected';
    postedDate: string;
  }>;
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    buyer: string;
    produce: string;
    quantity: number;
    price: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'completed';
    date: string;
  }>;
  earnings: Array<{
    date: string;
    amount: number;
  }>;
}

export function useFarmerDashboardData(): FarmerDashboardData {
  return useMemo(() => {
    const recentOrders = [
      {
        id: '1',
        orderNumber: 'ORD-F001',
        buyer: 'Fresh Mart',
        produce: 'Tomatoes',
        quantity: 200,
        price: 9000,
        status: 'completed' as const,
        date: '2024-01-15',
      },
      {
        id: '2',
        orderNumber: 'ORD-F002',
        buyer: 'Metro Store',
        produce: 'Onions',
        quantity: 150,
        price: 5250,
        status: 'shipped' as const,
        date: '2024-01-14',
      },
      {
        id: '3',
        orderNumber: 'ORD-F003',
        buyer: 'Quick Grocers',
        produce: 'Carrots',
        quantity: 100,
        price: 5500,
        status: 'pending' as const,
        date: '2024-01-13',
      },
    ];

    return {
      stats: {
        activeBatches: 8,
        totalRevenue: 458500,
        pendingOrders: 3,
        rating: 4.8,
      },
      // Aliases for easier access
      totalRevenue: 458500,
      activeBatches: 8,
      ordersToday: 3,
      orders: recentOrders,
      batches: [
      {
        id: '1',
        batchNumber: 'BATCH-F001',
        produce: 'Tomatoes',
        quantity: 500,
        quality: 'A',
        status: 'approved',
        postedDate: '2024-01-15',
      },
      {
        id: '2',
        batchNumber: 'BATCH-F002',
        produce: 'Onions',
        quantity: 800,
        quality: 'A',
        status: 'approved',
        postedDate: '2024-01-14',
      },
      {
        id: '3',
        batchNumber: 'BATCH-F003',
        produce: 'Carrots',
        quantity: 300,
        quality: 'B',
        status: 'pending',
        postedDate: '2024-01-12',
      },
      {
        id: '4',
        batchNumber: 'BATCH-F004',
        produce: 'Potatoes',
        quantity: 1200,
        quality: 'A',
        status: 'approved',
        postedDate: '2024-01-10',
      },
    ],
    recentOrders,
    earnings: [
      { date: 'Mon', amount: 25000 },
      { date: 'Tue', amount: 31000 },
      { date: 'Wed', amount: 28500 },
      { date: 'Thu', amount: 35200 },
      { date: 'Fri', amount: 42800 },
      { date: 'Sat', amount: 38600 },
      { date: 'Sun', amount: 29300 },
    ],
    };
  }, []);
}

export default useFarmerDashboardData;
