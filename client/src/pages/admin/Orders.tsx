import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Eye, Edit, X, Search } from "lucide-react";

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState("");

  const orders = [
    { id: "FX-127", product: "Tomato Batch A", buyer: "Raj Kumar", qty: 22, price: 22.00, total: 484, status: "Delivered", statusColor: "bg-emerald-500" },
    { id: "FX-128", product: "Onion Premium", buyer: "Priya Shah", qty: 15, price: 35.00, total: 525, status: "Out for Delivery", statusColor: "bg-blue-500" },
    { id: "FX-129", product: "Carrot Organic", buyer: "Amit Singh", qty: 10, price: 28.00, total: 280, status: "Packed", statusColor: "bg-amber-500" },
    { id: "FX-130", product: "Potato Grade A", buyer: "Sneha Desai", qty: 8, price: 18.00, total: 144, status: "Harvested", statusColor: "bg-orange-500" },
    { id: "FX-131", product: "Tomato Batch A", buyer: "Vikram Reddy", qty: 25, price: 22.00, total: 550, status: "Issue", statusColor: "bg-red-500" },
  ];

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 min-h-screen bg-white">
      {/* Header */}
      <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Orders Management</h1>
          <p className="text-slate-600 mb-6">View and manage all platform orders</p>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by order ID, product, or buyer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 bg-white border border-slate-200/60 rounded-lg text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              data-testid="input-search-orders"
            />
          </div>
      </div>

      {/* Orders Table */}
      <Card className="overflow-hidden bg-white border border-slate-200/60 rounded-lg shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200/60 bg-slate-50">
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Buyer</th>
                  <th className="text-center py-3 px-4 font-semibold text-sm text-slate-600">Qty (kg)</th>
                  <th className="text-center py-3 px-4 font-semibold text-sm text-slate-600">Price</th>
                  <th className="text-center py-3 px-4 font-semibold text-sm text-slate-600">Total</th>
                  <th className="text-center py-3 px-4 font-semibold text-sm text-slate-600">Status</th>
                  <th className="text-right py-3 px-4 font-semibold text-sm text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors" data-testid={`row-order-${order.id}`}>
                    <td className="py-4 px-4 font-medium text-slate-900" data-testid={`text-order-id-${order.id}`}>
                      {order.id}
                    </td>
                    <td className="py-4 px-4 text-slate-700" data-testid={`text-product-${order.id}`}>
                      {order.product}
                    </td>
                    <td className="py-4 px-4 text-slate-700" data-testid={`text-buyer-${order.id}`}>
                      {order.buyer}
                    </td>
                    <td className="py-4 px-4 text-center text-slate-700" data-testid={`text-qty-${order.id}`}>
                      {order.qty} kg
                    </td>
                    <td className="py-4 px-4 text-center text-slate-700" data-testid={`text-price-${order.id}`}>
                      ₹{Number(order?.price ?? 0).toFixed(2)}/kg
                    </td>
                    <td className="py-4 px-4 text-center font-semibold text-slate-900" data-testid={`text-total-${order.id}`}>
                      ₹{order.total}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Badge className={`${order.statusColor} text-white border-0 text-xs font-medium`} data-testid={`badge-status-${order.id}`}>
                        {order.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" className="hover:bg-slate-100" data-testid={`button-view-${order.id}`}>
                          <Eye className="w-4 h-4 text-slate-600" />
                        </Button>
                        <Button size="sm" variant="ghost" className="hover:bg-blue-50" data-testid={`button-edit-${order.id}`}>
                          <Edit className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button size="sm" variant="ghost" className="hover:bg-red-50" data-testid={`button-cancel-${order.id}`}>
                          <X className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </Card>
    </div>
  );
}
