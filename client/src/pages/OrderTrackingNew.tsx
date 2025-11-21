import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Package, Truck, MapPin } from "lucide-react";
import { resolveProductImage } from "@/lib/resolveProductImage";

interface OrderItem {
  productId: number;
  name: string;
  quantityKg: number;
  pricePerKg: number;
  image?: string;
}

interface Order {
  id: string;
  orderDate: string;
  status: string;
  items: OrderItem[];
  total: number;
  deliveryAddress: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  estimatedDelivery: string;
}

export default function OrderTrackingNew() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: [`/api/orders/${params.id}`],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-16">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Skeleton className="h-10 w-64 mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-16">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Order not found</h1>
          <Button onClick={() => navigate("/listings")}>Back to Marketplace</Button>
        </div>
      </div>
    );
  }

  const statusSteps = [
    { label: "Order Placed", icon: CheckCircle2, completed: true },
    { label: "Processing", icon: Package, completed: order.status !== "pending" },
    { label: "Shipped", icon: Truck, completed: order.status === "shipped" || order.status === "delivered" },
    { label: "Delivered", icon: MapPin, completed: order.status === "delivered" },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pt-16">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Order Details</h1>
          <p className="text-slate-600">Order ID: {order.id}</p>
        </div>

        {/* Success Banner */}
        <Card className="p-6 bg-emerald-50 border-emerald-200 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-emerald-900">Order Placed Successfully!</h2>
              <p className="text-emerald-700">Order Date: {new Date(order.orderDate).toLocaleDateString()}</p>
            </div>
          </div>
        </Card>

        {/* Order Status Timeline */}
        <Card className="p-6 mb-8 bg-white border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Order Status</h2>
          <div className="relative">
            <div className="absolute top-6 left-6 right-6 h-0.5 bg-slate-200">
              <div 
                className="h-full bg-emerald-600 transition-all duration-500"
                style={{ 
                  width: `${(statusSteps.filter(s => s.completed).length - 1) / (statusSteps.length - 1) * 100}%` 
                }}
              />
            </div>
            <div className="relative flex justify-between">
              {statusSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    step.completed ? 'bg-emerald-600' : 'bg-slate-200'
                  }`}>
                    <step.icon className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-slate-400'}`} />
                  </div>
                  <p className={`mt-2 text-sm font-medium ${
                    step.completed ? 'text-slate-900' : 'text-slate-500'
                  }`}>
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Estimated Delivery:</strong> {new Date(order.estimatedDelivery).toLocaleDateString()}
            </p>
          </div>
        </Card>

        {/* Order Items */}
        <Card className="p-6 mb-8 bg-white border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Order Items</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.productId} className="flex gap-4 p-4 border border-slate-200 rounded-lg">
                <img
                  src={resolveProductImage(item.image)}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-600">₹{item.pricePerKg.toFixed(2)}/kg</p>
                  <p className="text-sm text-slate-600">Quantity: {item.quantityKg} kg</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">₹{(item.pricePerKg * item.quantityKg).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="flex justify-between text-lg font-bold text-slate-900">
              <span>Total Amount</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Delivery Address */}
        <Card className="p-6 mb-8 bg-white border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Delivery Address</h2>
          <div className="text-slate-600">
            <p className="font-semibold text-slate-900">{order.deliveryAddress.fullName}</p>
            <p>{order.deliveryAddress.phone}</p>
            <p>{order.deliveryAddress.addressLine1}</p>
            {order.deliveryAddress.addressLine2 && <p>{order.deliveryAddress.addressLine2}</p>}
            <p>{order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button onClick={() => navigate("/listings")} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
            Continue Shopping
          </Button>
          <Button onClick={() => navigate("/orders")} variant="outline" className="flex-1">
            View All Orders
          </Button>
        </div>
      </div>
    </div>
  );
}
