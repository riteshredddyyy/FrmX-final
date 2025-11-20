import { useMemo } from 'react';

export interface AdminDashboardData {
  stats: {
    totalFarmers: number;
    activeBatches: number;
    totalOrders: number;
    revenue: number;
  };
  // Aliases for easier access
  totalOrders: number;
  activeBatches: number;
  totalGMV: number;
  orders: Array<{
    id: string;
    orderNumber: string;
    buyer: string;
    produce: string;
    quantity: number;
    price: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered';
    date: string;
  }>;
  topProduce: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    trend: number;
  }>;
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    buyer: string;
    produce: string;
    quantity: number;
    price: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered';
    date: string;
  }>;
  batches: Array<{
    id: string;
    batchNumber: string;
    farmer: string;
    produce: string;
    quantity: number;
    quality: 'A' | 'B' | 'C';
    status: 'pending' | 'approved' | 'rejected';
  }>;
}

export function useAdminDashboardData(): AdminDashboardData {
  return useMemo(() => {
    const recentOrders = [
      {
        id: '1',
        orderNumber: 'ORD-2024-001',
        buyer: 'Fresh Mart Delhi',
        produce: 'Tomatoes',
        quantity: 500,
        price: 22500,
        status: 'delivered' as const,
        date: '2024-01-15',
      },
      {
        id: '2',
        orderNumber: 'ORD-2024-002',
        buyer: 'Metro Wholesale',
        produce: 'Onions',
        quantity: 300,
        price: 10500,
        status: 'shipped' as const,
        date: '2024-01-14',
      },
      {
        id: '3',
        orderNumber: 'ORD-2024-003',
        buyer: 'Quick Deliver',
        produce: 'Potatoes',
        quantity: 800,
        price: 24000,
        status: 'processing' as const,
        date: '2024-01-13',
      },
      {
        id: '4',
        orderNumber: 'ORD-2024-004',
        buyer: 'Organic Plus',
        produce: 'Carrots',
        quantity: 200,
        price: 11000,
        status: 'pending' as const,
        date: '2024-01-12',
      },
      {
        id: '5',
        orderNumber: 'ORD-2024-005',
        buyer: 'City Grocers',
        produce: 'Tomatoes',
        quantity: 400,
        price: 18000,
        status: 'delivered' as const,
        date: '2024-01-11',
      },
    ];

    return {
      stats: {
        totalFarmers: 2847,
        activeBatches: 342,
        totalOrders: 5234,
        revenue: 2847500,
      },
      // Aliases for easier access
      totalOrders: 5234,
      activeBatches: 342,
      totalGMV: 2847500,
      orders: recentOrders,
      topProduce: [
        { id: '1', name: 'Tomatoes', quantity: 12500, price: 45, trend: 12 },
        { id: '2', name: 'Onions', quantity: 9800, price: 35, trend: -5 },
        { id: '3', name: 'Potatoes', quantity: 15200, price: 30, trend: 8 },
        { id: '4', name: 'Carrots', quantity: 7600, price: 55, trend: 15 },
      ],
      recentOrders,
      batches: [
        {
          id: '1',
          batchNumber: 'BATCH-001',
          farmer: 'Rajesh Kumar',
          produce: 'Tomatoes',
          quantity: 2000,
          quality: 'A',
          status: 'approved',
        },
        {
          id: '2',
          batchNumber: 'BATCH-002',
          farmer: 'Priya Singh',
          produce: 'Onions',
          quantity: 1500,
          quality: 'A',
          status: 'approved',
        },
        {
          id: '3',
          batchNumber: 'BATCH-003',
          farmer: 'Amit Patel',
          produce: 'Potatoes',
          quantity: 3000,
          quality: 'B',
          status: 'pending',
        },
        {
          id: '4',
          batchNumber: 'BATCH-004',
          farmer: 'Deepak Sharma',
          produce: 'Carrots',
          quantity: 1000,
          quality: 'A',
          status: 'approved',
        },
      ],
    };
  }, []);
}

export default useAdminDashboardData;
