/**
 * Order Book Display Component
 * Shows real-time buy/sell orders for a product
 */

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useMarketData } from '@/hooks/useMarketData';
import { cn } from '@/lib/utils';

interface OrderBookProps {
  productId: string;
  className?: string;
}

export function OrderBook({ productId, className }: OrderBookProps) {
  const { orderBook } = useMarketData({ 
    productId, 
    enabled: true, 
    includeOrderBook: true 
  });

  if (!orderBook || orderBook.length === 0) {
    return (
      <div className={cn('bg-white rounded-xl border border-slate-200 p-6', className)}>
        <h3 className="text-lg font-bold text-slate-900 mb-4">Order Book</h3>
        <p className="text-sm text-slate-500">No recent orders</p>
      </div>
    );
  }

  const buyOrders = orderBook.filter(o => o.type === 'buy').slice(0, 5);
  const sellOrders = orderBook.filter(o => o.type === 'sell').slice(0, 5);

  return (
    <div className={cn('bg-white rounded-xl border border-slate-200 p-6', className)}>
      <h3 className="text-lg font-bold text-slate-900 mb-4">Order Book</h3>

      <div className="grid grid-cols-2 gap-4">
        {/* Buy Orders */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-600">Bids</span>
          </div>
          <div className="space-y-2">
            {buyOrders.map((order, index) => (
              <motion.div
                key={`buy-${index}`}
                className="flex justify-between items-center p-2 bg-emerald-50/50 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <span className="text-sm font-bold text-emerald-700">
                  ₹{order.price.toFixed(2)}
                </span>
                <span className="text-xs text-slate-600">
                  {order.quantity} kg
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sell Orders */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TrendingDown className="w-4 h-4 text-red-600" />
            <span className="text-sm font-semibold text-red-600">Asks</span>
          </div>
          <div className="space-y-2">
            {sellOrders.map((order, index) => (
              <motion.div
                key={`sell-${index}`}
                className="flex justify-between items-center p-2 bg-red-50/50 rounded-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <span className="text-sm font-bold text-red-700">
                  ₹{order.price.toFixed(2)}
                </span>
                <span className="text-xs text-slate-600">
                  {order.quantity} kg
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
