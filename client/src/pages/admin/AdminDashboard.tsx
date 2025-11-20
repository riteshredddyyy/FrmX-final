import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Package,
  ShoppingCart,
  AlertCircle,
  DollarSign,
  CheckCircle,
  Activity,
} from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { StatusChip } from '../../components/ui/StatusChip';
import { MiniChart } from '../../components/charts/MiniChart';
import { EntityTable } from '../../components/tables/EntityTable';
import { useAdminDashboardData } from '../../hooks/useAdminDashboardData';
import { RevenueChart } from '../../components/charts/RevenueChart';
import {
  StatCard,
  TrendChart,
  BarChart,
  DonutChart,
  DashboardCard,
  DateRangeFilter,
  ExportButton,
} from '@/components/dashboard';

const revenueChartData = [
  { name: 'Mon', value: 24000 },
  { name: 'Tue', value: 22100 },
  { name: 'Wed', value: 29000 },
  { name: 'Thu', value: 32000 },
  { name: 'Fri', value: 28100 },
  { name: 'Sat', value: 35000 },
  { name: 'Sun', value: 31000 },
];

const transactionVolumeData = [
  { name: 'Mon', value: 145 },
  { name: 'Tue', value: 132 },
  { name: 'Wed', value: 168 },
  { name: 'Thu', value: 185 },
  { name: 'Fri', value: 155 },
  { name: 'Sat', value: 198 },
  { name: 'Sun', value: 172 },
];

const qcPassRateData = [
  { name: 'Week 1', value: 94.2 },
  { name: 'Week 2', value: 95.8 },
  { name: 'Week 3', value: 93.5 },
  { name: 'Week 4', value: 96.3 },
];

const topProductsData = [
  { name: 'Tomatoes', value: 45000 },
  { name: 'Onions', value: 38000 },
  { name: 'Potatoes', value: 42000 },
  { name: 'Carrots', value: 29000 },
  { name: 'Spinach', value: 27000 },
];

const categoryDistributionData = [
  { name: 'Vegetables', value: 145000 },
  { name: 'Fruits', value: 98000 },
  { name: 'Grains', value: 72000 },
  { name: 'Dairy', value: 54000 },
  { name: 'Others', value: 31000 },
];

/**
 * AdminDashboard - Premium S-tier redesign with FrmX light theme
 * Shows: KPI cards, Revenue/Transaction charts, QC analytics, Top products, Category distribution
 */
export default function AdminDashboard() {
  const data = useAdminDashboardData();
  const [dateRange, setDateRange] = useState({ from: new Date(new Date().setDate(new Date().getDate() - 30)), to: new Date() });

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

  // Today's Orders columns
  const ordersColumns = [
    { key: 'orderNumber' as const, label: 'Order ID', sortable: true, width: '12%' },
    { key: 'buyer' as const, label: 'Customer', sortable: true, width: '20%' },
    { key: 'produce' as const, label: 'Product', sortable: true, width: '15%' },
    {
      key: 'quantity' as const,
      label: 'Qty',
      sortable: true,
      width: '10%',
      render: (value: any) => <span className="font-mono font-semibold">{value} kg</span>,
    },
    {
      key: 'price' as const,
      label: 'Amount',
      sortable: true,
      width: '13%',
      render: (value: any) => <span className="font-mono font-bold text-slate-900">₹{value.toLocaleString()}</span>,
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
      width: '15%',
    },
  ];

  // Active Batches columns
  const batchesColumns = [
    { key: 'batchNumber' as const, label: 'Batch ID', sortable: true, width: '12%' },
    { key: 'farmer' as const, label: 'Farmer', sortable: true, width: '18%' },
    { key: 'produce' as const, label: 'Produce', sortable: true, width: '15%' },
    {
      key: 'quantity' as const,
      label: 'Quantity',
      sortable: true,
      width: '12%',
      render: (value: any) => <span className="font-mono font-semibold">{value} kg</span>,
    },
    {
      key: 'quality' as const,
      label: 'Quality',
      width: '10%',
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
      width: '18%',
      render: () => (
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-bold text-[#10B981] hover:bg-emerald-50 rounded-md transition-colors border border-[#10B981]/20">
            Review
          </button>
          <button className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-md transition-colors border border-[#E4E4E7]">
            Details
          </button>
        </div>
      ),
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
            <h1 className="text-4xl md:text-[44px] font-extrabold text-slate-900 tracking-tight">Dashboard</h1>
            <p className="text-slate-600 mt-2 text-base font-medium">Welcome back, Admin. Here's your market overview.</p>
          </div>
          <div className="flex items-center gap-3">
            <DateRangeFilter onRangeChange={setDateRange} />
            <ExportButton 
              data={data.orders || []} 
              filename="admin-dashboard"
              label="Export All"
            />
          </div>
        </motion.div>

        {/* KPI Cards Grid - New StatCard components */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <StatCard
            title="Total Revenue"
            value={`₹${data.totalGMV?.toLocaleString() || '201,000'}`}
            icon={DollarSign}
            trend={{ value: 12.5, label: "vs last week" }}
            color="#10B981"
          />
          <StatCard
            title="Total Transactions"
            value={data.totalOrders || 1155}
            icon={Activity}
            trend={{ value: 8.2, label: "vs last week" }}
            color="#3B82F6"
          />
          <StatCard
            title="Active Batches"
            value={data.activeBatches || 43}
            icon={Package}
            trend={{ value: 5.1, label: "vs last week" }}
            color="#10B981"
          />
          <StatCard
            title="QC Pass Rate"
            value="95.3%"
            icon={CheckCircle}
            trend={{ value: 2.4, label: "vs last month" }}
            color="#F59E0B"
          />
        </motion.div>

        {/* Charts Grid - Row 1: Revenue + Transactions */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart
            data={revenueChartData}
            title="Revenue Trend (7 Days)"
            color="#10B981"
            height={280}
          />
          <TrendChart
            data={transactionVolumeData}
            title="Transaction Volume (7 Days)"
            color="#3B82F6"
            height={280}
            formatValue={(value) => `${value} orders`}
          />
        </motion.div>

        {/* Charts Grid - Row 2: QC Pass Rate + Top Products */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart
            data={qcPassRateData}
            title="QC Pass Rate Trend"
            color="#F59E0B"
            height={280}
            formatValue={(value) => `${value.toFixed(1)}%`}
          />
          <BarChart
            data={topProductsData}
            title="Top 5 Products by Revenue"
            color="#10B981"
            height={280}
            formatValue={(value) => `₹${(value / 1000).toFixed(0)}k`}
          />
        </motion.div>

        {/* Category Distribution Donut Chart */}
        <motion.div variants={itemVariants}>
          <DonutChart
            data={categoryDistributionData}
            title="Revenue by Category"
            height={300}
            formatValue={(value) => `₹${(value / 1000).toFixed(0)}k`}
          />
        </motion.div>

        {/* Main Grid: Orders + Produce + Batches */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left: Today's Orders (2 columns) */}
          <div className="xl:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl md:text-[32px] font-bold text-slate-900">Today's Orders</h2>
                <p className="text-sm text-slate-600 mt-1.5 font-medium">Recent transactions and order status</p>
              </div>
              <ExportButton 
                data={data.orders || []} 
                filename="todays-orders"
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
          </div>

          {/* Right: Top Moving Produce */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl md:text-[32px] font-bold text-slate-900">Top Produce</h2>
              <p className="text-sm text-slate-600 mt-1.5 font-medium">Best selling items today</p>
            </div>
            <div className="bg-white rounded-xl border border-[#E4E4E7] shadow-sm p-6 space-y-4">
              {data.topProduce?.slice(0, 5).map((item: any, idx: number) => (
                <div key={idx} className="flex items-between justify-between pb-3 border-b border-border-light last:pb-0 last:border-0">
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{item.name}</p>
                    <p className="text-xs text-slate-500 font-mono">{item.quantity} kg sold</p>
                  </div>
                  <p className="font-bold text-[#10B981] font-mono">₹{item.revenue?.toLocaleString() || 0}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Active Batches Table */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-[32px] font-bold text-slate-900">Active Batches</h2>
              <p className="text-sm text-slate-600 mt-1.5 font-medium">All batches currently in the system</p>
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
    </motion.div>
  );
}
