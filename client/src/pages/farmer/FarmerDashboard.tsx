import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Star,
  Plus,
  Sprout,
  DollarSign,
  CheckCircle,
} from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { StatusChip } from '../../components/ui/StatusChip';
import { MiniChart } from '../../components/charts/MiniChart';
import { EntityTable } from '../../components/tables/EntityTable';
import { useFarmerDashboardData } from '../../hooks/useFarmerDashboardData';
import { PerformanceChart } from '../../components/charts/PerformanceChart';
import { QuickTips } from '../../components/farmer/QuickTips';
import {
  StatCard,
  TrendChart,
  BarChart,
  DashboardCard,
  QuickActionButton,
  ExportButton,
} from '@/components/dashboard';
import { useLocation } from 'wouter';

const weeklyRevenueData = [
  { name: 'Mon', value: 12000 },
  { name: 'Tue', value: 19000 },
  { name: 'Wed', value: 15000 },
  { name: 'Thu', value: 22000 },
  { name: 'Fri', value: 18000 },
  { name: 'Sat', value: 25000 },
  { name: 'Sun', value: 20000 },
];

const listingPerformanceData = [
  { name: 'Tomatoes', sales: 450, revenue: 45 },
  { name: 'Onions', sales: 380, revenue: 38 },
  { name: 'Potatoes', sales: 520, revenue: 42 },
  { name: 'Carrots', sales: 290, revenue: 29 },
  { name: 'Spinach', sales: 180, revenue: 27 },
];

const productPerformanceData = [
  { name: 'Tomatoes', value: 45000 },
  { name: 'Onions', value: 38000 },
  { name: 'Potatoes', value: 42000 },
  { name: 'Carrots', value: 29000 },
  { name: 'Spinach', value: 27000 },
];

const qualityScoreTrend = [
  { name: 'Week 1', value: 4.6 },
  { name: 'Week 2', value: 4.7 },
  { name: 'Week 3', value: 4.8 },
  { name: 'Week 4', value: 4.9 },
];

const upcomingHarvests = [
  { batchId: 'BTH-2025-001', produce: 'Tomatoes', quantity: 500, harvestDate: '2025-11-25', quality: 'A' },
  { batchId: 'BTH-2025-002', produce: 'Carrots', quantity: 350, harvestDate: '2025-11-28', quality: 'A+' },
  { batchId: 'BTH-2025-003', produce: 'Spinach', quantity: 200, harvestDate: '2025-12-01', quality: 'A' },
];

/**
 * FarmerDashboard - Premium S-tier redesign with FrmX light theme
 * Shows: KPI cards, Weekly Revenue chart, Active Batches, Recent Orders
 */
export default function FarmerDashboard() {
  const data = useFarmerDashboardData();
  const [, navigate] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 25 },
    },
  };

  // Active Batches columns
  const batchesColumns = [
    { key: 'batchNumber' as const, label: 'Batch ID', sortable: true, width: '18%' },
    { key: 'produce' as const, label: 'Produce', sortable: true, width: '18%' },
    {
      key: 'quantity' as const,
      label: 'Quantity',
      sortable: true,
      width: '14%',
      render: (value: any) => <span className="font-mono font-semibold">{value} kg</span>,
    },
    {
      key: 'quality' as const,
      label: 'Quality',
      width: '12%',
      render: (value: any) => (
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-emerald-50 text-[#10B981] font-bold text-xs uppercase tracking-wide">
          {value}
        </span>
      ),
    },
    {
      key: 'status' as const,
      label: 'Status',
      width: '15%',
      render: (value: any) => (
        <StatusChip
          label={value.charAt(0).toUpperCase() + value.slice(1)}
          status={value === 'active' ? 'success' : value === 'pending' ? 'pending' : 'info'}
          size="sm"
        />
      ),
    },
    {
      key: 'actions' as const,
      label: 'Actions',
      width: '23%',
      render: () => (
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-bold text-[#10B981] hover:bg-emerald-50 rounded-md transition-colors border border-[#10B981]/20">
            View
          </button>
          <button className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-md transition-colors border border-[#E4E4E7]">
            Edit
          </button>
        </div>
      ),
    },
  ];

  // Recent Orders columns
  const ordersColumns = [
    { key: 'orderNumber' as const, label: 'Order ID', sortable: true, width: '15%' },
    { key: 'buyer' as const, label: 'Buyer', sortable: true, width: '20%' },
    { key: 'produce' as const, label: 'Produce', sortable: true, width: '15%' },
    {
      key: 'quantity' as const,
      label: 'Quantity',
      sortable: true,
      width: '12%',
      render: (value: any) => `${value} kg`,
    },
    {
      key: 'status' as const,
      label: 'Status',
      width: '15%',
      render: (value: any) => (
        <StatusChip
          label={value.charAt(0).toUpperCase() + value.slice(1)}
          status={
            value === 'delivered'
              ? 'success'
              : value === 'shipped'
                ? 'info'
                : value === 'processing'
                  ? 'pending'
                  : 'warning'
          }
          size="sm"
        />
      ),
    },
    {
      key: 'date' as const,
      label: 'Date',
      width: '23%',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-white p-6 md:p-8 lg:p-10 space-y-8"
    >
      {/* Page Header - Strong Typography */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl md:text-[44px] font-extrabold text-slate-900 tracking-tight">My Dashboard</h1>
          <p className="text-slate-600 mt-2 text-base font-medium">Track your farm's performance and manage listings.</p>
        </div>
        <ExportButton 
          data={data.batches || []} 
          filename="farmer-data"
          label="Export All"
        />
      </motion.div>

      {/* KPI Cards Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          title="Total Earnings"
          value={`₹${data.totalRevenue?.toLocaleString() || '131,000'}`}
          icon={DollarSign}
          trend={{ value: 18.2, label: "vs last week" }}
          color="#10B981"
        />
        <StatCard
          title="Active Batches"
          value={data.activeBatches || 12}
          icon={Package}
          trend={{ value: 12.5, label: "vs last week" }}
          color="#3B82F6"
        />
        <StatCard
          title="Orders Today"
          value={data.ordersToday || 24}
          icon={ShoppingCart}
          trend={{ value: 8.1, label: "vs yesterday" }}
          color="#10B981"
        />
        <StatCard
          title="Quality Score"
          value="4.9/5.0"
          icon={Star}
          trend={{ value: 2.3, label: "vs last month" }}
          color="#F59E0B"
        />
      </motion.div>

      {/* Charts Row + Quick Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Trend Chart */}
        <div className="lg:col-span-2">
          <TrendChart
            data={weeklyRevenueData}
            title="Earnings Trend (7 Days)"
            color="#10B981"
            height={300}
          />
        </div>
        
        {/* Quick Actions Panel */}
        <DashboardCard title="Quick Actions">
          <div className="grid grid-cols-1 gap-3">
            <QuickActionButton
              label="Add New Batch"
              icon={Plus}
              onClick={() => navigate('/farmer/create-listing')}
              variant="primary"
            />
            <QuickActionButton
              label="Add Product"
              icon={Sprout}
              onClick={() => navigate('/farmer/create-listing')}
              variant="secondary"
            />
          </div>
        </DashboardCard>
      </motion.div>

      {/* Product Performance + Quality Score */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart
          data={productPerformanceData}
          title="Product Performance by Revenue"
          color="#10B981"
          height={280}
          formatValue={(value) => `₹${(value / 1000).toFixed(0)}k`}
        />
        <TrendChart
          data={qualityScoreTrend}
          title="Quality Score Trend"
          color="#F59E0B"
          height={280}
          formatValue={(value) => `${value.toFixed(1)}/5.0`}
        />
      </motion.div>

      {/* Tips Panel + Upcoming Harvests */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QuickTips />
        
        {/* Upcoming Harvests */}
        <div className="lg:col-span-2">
          <DashboardCard 
            title="Upcoming Harvest Batches"
            actions={
              <ExportButton 
                data={upcomingHarvests} 
                filename="upcoming-harvests"
              />
            }
          >
            <div className="space-y-4">
              {upcomingHarvests.map((harvest) => (
                <div key={harvest.batchId} className="flex items-center justify-between p-4 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-lg border border-slate-200/60">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-bold text-slate-900">{harvest.produce}</h4>
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-md bg-emerald-50 text-[#10B981] font-bold text-xs uppercase tracking-wide">
                        {harvest.quality}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Batch: <span className="font-mono font-semibold">{harvest.batchId}</span></p>
                    <p className="text-xs text-slate-500 mt-1">{harvest.quantity} kg • Harvest: {new Date(harvest.harvestDate).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-xs font-bold text-[#10B981] hover:bg-emerald-50 rounded-md transition-colors border border-[#10B981]/20">
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </motion.div>

        {/* Active Batches */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-[32px] font-bold text-slate-900">Active Batches</h2>
              <p className="text-sm text-slate-600 mt-1.5 font-medium">Your current produce batches</p>
            </div>
            <ExportButton 
              data={data.batches || []} 
              filename="active-batches"
            />
          </div>
          <div className="bg-white rounded-xl border border-[#E4E4E7] shadow-sm p-6">
            <EntityTable
              data={data.batches || []}
              columns={batchesColumns}
              hoverable
              striped
            />
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-[32px] font-bold text-slate-900">Recent Orders</h2>
              <p className="text-sm text-slate-600 mt-1.5 font-medium">Your latest orders and transactions</p>
            </div>
            <ExportButton 
              data={data.orders || []} 
              filename="recent-orders"
            />
          </div>
          <div className="bg-white rounded-xl border border-[#E4E4E7] shadow-sm p-6">
            <EntityTable
              data={data.orders || []}
              columns={ordersColumns}
              hoverable
              striped
            />
          </div>
        </motion.div>
    </motion.div>
  );
}
