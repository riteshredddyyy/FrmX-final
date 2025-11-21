/**
 * Market Intelligence Dashboard
 * Premium analytics view with insights, predictions, and trends
 */

import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { TrendingUp, TrendingDown, Activity, BarChart3, Zap, AlertTriangle } from 'lucide-react';
import { generateMarketInsights, predictPrice, calculateMarketHealth } from '@/services/marketIntelligence';
import { cn } from '@/lib/utils';
import type { Produce } from '@shared/schema';

export function MarketIntelligenceDashboard() {
  const { data: products = [] } = useQuery<Produce[]>({
    queryKey: ['/api/produce'],
  });

  const insights = generateMarketInsights(products);
  const marketHealth = calculateMarketHealth(insights);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Market Intelligence</h2>
          <p className="text-slate-600 mt-1">Real-time insights and predictions</p>
        </div>
        
        {/* Market Health Score */}
        <motion.div
          className="bg-white rounded-xl border border-slate-200 p-6 min-w-[200px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex items-center gap-3">
            <div className={cn(
              'p-3 rounded-lg',
              marketHealth >= 70 ? 'bg-emerald-100' : marketHealth >= 40 ? 'bg-amber-100' : 'bg-red-100'
            )}>
              <Activity className={cn(
                'w-6 h-6',
                marketHealth >= 70 ? 'text-emerald-600' : marketHealth >= 40 ? 'text-amber-600' : 'text-red-600'
              )} />
            </div>
            <div>
              <p className="text-sm text-slate-600">Market Health</p>
              <p className="text-2xl font-bold text-slate-900">{marketHealth}%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Volatility Index */}
        <MetricCard
          title="Volatility Index"
          value={insights.volatilityIndex.toFixed(1)}
          icon={<Zap className="w-5 h-5" />}
          color={insights.volatilityIndex > 70 ? 'red' : insights.volatilityIndex > 40 ? 'amber' : 'emerald'}
          trend={insights.volatilityIndex > 50 ? 'up' : 'down'}
        />

        {/* Trading Volume */}
        <MetricCard
          title="Trading Volume"
          value={`${(insights.tradingVolume / 1000).toFixed(1)}K`}
          icon={<BarChart3 className="w-5 h-5" />}
          color="blue"
          subtitle="Last 24h"
        />

        {/* Market Sentiment */}
        <MetricCard
          title="Market Sentiment"
          value={insights.marketSentiment}
          icon={insights.marketSentiment === 'bullish' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          color={insights.marketSentiment === 'bullish' ? 'emerald' : insights.marketSentiment === 'bearish' ? 'red' : 'slate'}
          capitalize
        />

        {/* Demand Trend */}
        <MetricCard
          title="Demand Trend"
          value={insights.demandTrend}
          icon={<Activity className="w-5 h-5" />}
          color={insights.demandTrend === 'increasing' ? 'emerald' : insights.demandTrend === 'decreasing' ? 'red' : 'slate'}
          capitalize
        />
      </div>

      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Risers */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-900">Top Risers (24h)</h3>
          </div>
          <div className="space-y-3">
            {insights.topRisers.map((product, index) => (
              <motion.div
                key={product.id}
                className="flex items-center justify-between p-3 bg-emerald-50/50 rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-400">#{index + 1}</span>
                  <div>
                    <p className="font-semibold text-slate-900">{product.name}</p>
                    <p className="text-sm text-slate-600">₹{product.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">
                    +{product.percentChange24h.toFixed(2)}%
                  </p>
                  <p className="text-xs text-slate-500">
                    Momentum: {product.momentum.toFixed(0)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Top Fallers */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-bold text-slate-900">Top Fallers (24h)</h3>
          </div>
          <div className="space-y-3">
            {insights.topFallers.map((product, index) => (
              <motion.div
                key={product.id}
                className="flex items-center justify-between p-3 bg-red-50/50 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-400">#{index + 1}</span>
                  <div>
                    <p className="font-semibold text-slate-900">{product.name}</p>
                    <p className="text-sm text-slate-600">₹{product.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">
                    {product.percentChange24h.toFixed(2)}%
                  </p>
                  <p className="text-xs text-slate-500">
                    Momentum: {product.momentum.toFixed(0)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Price Heatmap */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Category Performance Heatmap</h3>
        <div className="grid grid-cols-5 gap-4">
          {insights.priceHeatmap.map((item, index) => (
            <motion.div
              key={item.category}
              className={cn(
                'p-4 rounded-lg text-center',
                item.change > 5 ? 'bg-emerald-500' : 
                item.change > 0 ? 'bg-emerald-400' :
                item.change > -5 ? 'bg-red-400' : 'bg-red-500'
              )}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <p className="text-sm font-semibold text-white">{item.category}</p>
              <p className="text-2xl font-bold text-white mt-2">{item.value.toFixed(0)}</p>
              <p className="text-xs text-white/80 mt-1">
                {item.change > 0 ? '+' : ''}{item.change.toFixed(1)}%
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'emerald' | 'red' | 'blue' | 'amber' | 'slate';
  trend?: 'up' | 'down';
  subtitle?: string;
  capitalize?: boolean;
}

function MetricCard({ title, value, icon, color, trend, subtitle, capitalize }: MetricCardProps) {
  const colorClasses = {
    emerald: 'bg-emerald-100 text-emerald-600',
    red: 'bg-red-100 text-red-600',
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-amber-100 text-amber-600',
    slate: 'bg-slate-100 text-slate-600',
  };

  return (
    <motion.div
      className="bg-white rounded-xl border border-slate-200 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between">
        <div className={cn('p-2 rounded-lg', colorClasses[color])}>
          {icon}
        </div>
        {trend && (
          <div className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold',
            trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
          )}>
            {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-sm text-slate-600">{title}</p>
        <p className={cn(
          'text-2xl font-bold text-slate-900 mt-1',
          capitalize && 'capitalize'
        )}>
          {value}
        </p>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>
    </motion.div>
  );
}
