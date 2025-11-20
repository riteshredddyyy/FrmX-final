import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export default function Payouts() {
  const payoutHistory = [
    { id: 1, period: "October 2024", amount: "₹25,840", status: "Completed", date: "Oct 31, 2024" },
    { id: 2, period: "September 2024", amount: "₹18,920", status: "Completed", date: "Sep 30, 2024" },
    { id: 3, period: "August 2024", amount: "₹32,150", status: "Completed", date: "Aug 31, 2024" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-[#0A1A2F]">Payouts</h1>
        <p className="text-[#0A1A2F]/60 mt-2">View your earnings and payout history</p>
      </div>

      {/* Earnings Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-gradient-to-br from-emerald-50/80 to-emerald-100/40 border border-emerald-200/40 rounded-2xl">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[#0A1A2F]/60 text-sm font-medium mb-1">This Month</p>
              <p className="text-3xl font-bold text-[#0A1A2F]">₹8,450</p>
            </div>
            <div className="p-3 bg-emerald-100/60 rounded-xl">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <p className="text-xs text-emerald-600 font-medium">+12% vs last month</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50/80 to-blue-100/40 border border-blue-200/40 rounded-2xl">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[#0A1A2F]/60 text-sm font-medium mb-1">Pending</p>
              <p className="text-3xl font-bold text-[#0A1A2F]">₹3,200</p>
            </div>
            <div className="p-3 bg-blue-100/60 rounded-xl">
              <ArrowUpRight className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-blue-600 font-medium">Releasing soon</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50/80 to-purple-100/40 border border-purple-200/40 rounded-2xl">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[#0A1A2F]/60 text-sm font-medium mb-1">Total Earned</p>
              <p className="text-3xl font-bold text-[#0A1A2F]">₹76,910</p>
            </div>
            <div className="p-3 bg-purple-100/60 rounded-xl">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <p className="text-xs text-purple-600 font-medium">All time</p>
        </Card>
      </div>

      {/* Payout History */}
      <Card className="border border-slate-100/80 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100/60 bg-gradient-to-r from-slate-50/50 to-slate-50/30">
          <h3 className="font-semibold text-[#0A1A2F]">Payout History</h3>
        </div>
        <div className="divide-y divide-slate-100/60">
          {payoutHistory.map((payout, index) => (
            <motion.div
              key={payout.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors"
            >
              <div>
                <p className="font-semibold text-[#0A1A2F]">{payout.period}</p>
                <p className="text-xs text-[#0A1A2F]/60 mt-1">{payout.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[#0A1A2F]">{payout.amount}</p>
                <p className="text-xs text-emerald-600 font-medium">{payout.status}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
