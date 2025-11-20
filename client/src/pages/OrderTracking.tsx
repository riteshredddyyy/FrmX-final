import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import type { Order } from "@shared/schema";
import { Check, Package, Truck, Home, ShoppingBag } from "lucide-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

const TRACKING_STEPS = [
  { 
    value: "listing", 
    label: "Listed", 
    subtext: "Order confirmed",
    icon: ShoppingBag 
  },
  { 
    value: "harvest", 
    label: "Harvested", 
    subtext: "Fresh from farm",
    icon: Check 
  },
  { 
    value: "packed", 
    label: "Packed", 
    subtext: "Quality checked",
    icon: Package 
  },
  { 
    value: "delivery", 
    label: "Out for Delivery", 
    subtext: "On the way",
    icon: Truck 
  },
  { 
    value: "delivered", 
    label: "Delivered", 
    subtext: "Enjoy fresh!",
    icon: Home 
  },
];

const STATUS_LABELS: Record<string, string> = {
  listing: "Order Confirmed",
  harvest: "Harvesting",
  packed: "Packed & Ready",
  delivery: "Out for Delivery",
  delivered: "Delivered",
};

export default function OrderTracking() {
  const { id } = useParams();
  
  // Local state for fake auto-progression
  const [localStatus, setLocalStatus] = useState<string | null>(null);

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ["/api/order", id],
    enabled: !!id,
  });

  // Initialize local status from order
  useEffect(() => {
    if (order && !localStatus) {
      setLocalStatus(order.status);
    }
  }, [order, localStatus]);

  // Fake auto-progression every 10 seconds
  useEffect(() => {
    if (!localStatus) return;

    const statusProgression = ["listing", "harvest", "packed", "delivery", "delivered"];
    const currentIndex = statusProgression.indexOf(localStatus);
    
    // Don't progress if already delivered
    if (currentIndex === -1 || currentIndex >= statusProgression.length - 1) {
      return;
    }

    const interval = setInterval(() => {
      const nextIndex = currentIndex + 1;
      if (nextIndex < statusProgression.length) {
        setLocalStatus(statusProgression[nextIndex]);
      }
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, [localStatus]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-32 w-full mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Skeleton className="h-64 w-full" />
            </div>
            <Skeleton className="h-96 w-full" />
          </div>
        </main>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-white">
        <main className="max-w-7xl mx-auto px-4 py-12">
          <p className="text-center text-lg text-muted-foreground">Order not found</p>
        </main>
      </div>
    );
  }

  const currentStatus = localStatus || order.status;
  const currentStatusIndex = TRACKING_STEPS.findIndex(s => s.value === currentStatus);
  const orderItems = (order.items as any[]) || [];
  const estimatedDelivery = new Date(order.estimatedDelivery);

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Status Card at Top */}
        <Card className="p-6 mb-6 shadow-sm" data-testid="card-status">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Status</p>
              <h2 className="text-3xl font-semibold mb-2" data-testid="text-current-status">
                {STATUS_LABELS[currentStatus]}
              </h2>
              <p className="text-muted-foreground" data-testid="text-estimated-delivery">
                {currentStatus === "delivered" 
                  ? "Your order has been delivered"
                  : `Expected delivery: ${format(estimatedDelivery, "MMM dd, h:mm a")}`
                }
              </p>
            </div>
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <Truck className="w-8 h-8 text-green-600" data-testid="icon-truck" />
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Tracking Timeline */}
          <div className="lg:col-span-2">
            <Card className="p-8 shadow-sm">
              <h3 className="text-xl font-semibold mb-8">Order Tracking</h3>
              
              {/* Horizontal Timeline */}
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200" style={{ marginLeft: '32px', marginRight: '32px' }}>
                  <div 
                    className="h-full bg-green-600 transition-all duration-500"
                    style={{ 
                      width: `${(currentStatusIndex / (TRACKING_STEPS.length - 1)) * 100}%` 
                    }}
                  />
                </div>

                {/* Timeline Steps */}
                <div className="relative flex justify-between">
                  {TRACKING_STEPS.map((step, index) => {
                    const isPast = index < currentStatusIndex;
                    const isCurrent = index === currentStatusIndex;
                    const isFuture = index > currentStatusIndex;
                    const Icon = step.icon;

                    return (
                      <div 
                        key={step.value} 
                        className="flex flex-col items-center flex-1"
                        data-testid={`step-${step.value}`}
                      >
                        {/* Circle Icon */}
                        <div 
                          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 ${
                            isCurrent 
                              ? 'bg-green-600 text-white ring-4 ring-green-100' 
                              : isPast 
                              ? 'bg-gray-400 text-white' 
                              : 'bg-gray-200 text-gray-400'
                          }`}
                          data-testid={`circle-${step.value}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>

                        {/* Step Label */}
                        <div className="mt-4 text-center max-w-[100px]">
                          <p 
                            className={`font-medium text-sm mb-1 ${
                              isCurrent 
                                ? 'text-green-600' 
                                : isPast 
                                ? 'text-gray-700' 
                                : 'text-gray-400'
                            }`}
                            data-testid={`label-${step.value}`}
                          >
                            {step.label}
                          </p>
                          <p 
                            className={`text-xs ${
                              isCurrent || isPast 
                                ? 'text-muted-foreground' 
                                : 'text-gray-300'
                            }`}
                            data-testid={`subtext-${step.value}`}
                          >
                            {step.subtext}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Auto-progress indicator */}
              <div className="mt-8 pt-6 border-t">
                <p className="text-xs text-muted-foreground text-center">
                  Status updates automatically every 10 seconds
                </p>
              </div>
            </Card>
          </div>

          {/* Right Side - Order Details */}
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-6">Order Details</h3>
              
              <div className="space-y-4">
                {/* Order ID */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Order ID</p>
                  <p className="font-medium text-sm" data-testid="text-order-id">
                    #{order.id.slice(0, 8)}
                  </p>
                </div>

                {/* Order Items */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Items</p>
                  <div className="space-y-3">
                    {orderItems.map((item: any, index: number) => {
                      return (
                        <div key={index} className="flex items-center gap-3" data-testid={`item-${index}`}>
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#f5f5f5] flex-shrink-0 shadow-sm">
                            <img 
                              src={resolveProductImage(item.image)}
                              alt={item.produceName}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = '/images/fallback.svg';
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm text-[#1F2937]">{item.produceName}</p>
                            <p className="text-xs text-[#4B5563]">
                              {item.quantityKg} kg × ₹{Number(item?.pricePerKg ?? 0).toFixed(2)}
                            </p>
                          </div>
                          <p className="font-bold text-sm text-[#1F2937]">
                            ₹{(Number(item?.pricePerKg ?? 0) * item.quantityKg).toFixed(2)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Pricing Breakdown */}
                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{Number(order?.subtotal ?? 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="text-green-600 font-medium">
                      {Number(order?.deliveryFee ?? 0) === 0 ? 'FREE' : `₹${Number(order?.deliveryFee ?? 0).toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span>₹{Number(order?.platformFee ?? 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-green-600" data-testid="text-total">
                      ₹{Number(order?.total ?? 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground mb-1">Delivery Address</p>
                  <p className="text-sm" data-testid="text-address">{order.deliveryAddress}</p>
                </div>

                {/* Order Date */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Order Date</p>
                  <p className="text-sm" data-testid="text-order-date">
                    {format(new Date(order.createdAt), "MMM dd, yyyy h:mm a")}
                  </p>
                </div>

                {/* Payment Method */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Payment Method</p>
                  <p className="text-sm capitalize" data-testid="text-payment">
                    {order.paymentMethod}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
