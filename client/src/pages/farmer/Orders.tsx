import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function FarmerOrders() {
  const orders = [
    { id: "ORD-001", product: "Fresh Tomatoes", buyer: "Rajesh Patel", qty: "100 kg", total: "₹4,500", status: "Completed", date: "2 days ago" },
    { id: "ORD-002", product: "Organic Carrots", buyer: "Priya Sharma", qty: "50 kg", total: "₹1,600", status: "Shipped", date: "5 days ago" },
    { id: "ORD-003", product: "Premium Apples", buyer: "Amit Kumar", qty: "75 kg", total: "₹9,000", status: "Pending", date: "1 day ago" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-[#0A1A2F]">Orders</h1>
        <p className="text-[#0A1A2F]/60 mt-2">Track and manage your orders from verified buyers</p>
      </div>

      <Card className="border border-slate-100/80 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50/50 to-slate-50/30 border-b border-slate-100/60">
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Product</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Buyer</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Quantity</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Total</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#0A1A2F]/70 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/60">
              {orders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-sm text-[#0A1A2F] font-semibold">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-[#0A1A2F]">{order.product}</td>
                  <td className="px-6 py-4 text-sm text-[#0A1A2F]/70">{order.buyer}</td>
                  <td className="px-6 py-4 text-sm font-medium text-[#0A1A2F]">{order.qty}</td>
                  <td className="px-6 py-4 text-sm font-bold text-[#0A1A2F]">{order.total}</td>
                  <td className="px-6 py-4">
                    <Badge variant={
                      order.status === "Completed" ? "default" :
                      order.status === "Shipped" ? "secondary" : "outline"
                    }>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#0A1A2F]/60">{order.date}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}
