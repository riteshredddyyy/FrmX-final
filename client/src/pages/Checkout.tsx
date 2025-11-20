import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { CartItem, Produce, InsertOrder } from "@shared/schema";
import { CreditCard, Wallet, Building2, MapPin, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { SPACING, TYPOGRAPHY, ANIMATION, GRADIENTS, COLOR_PALETTE, RADIUS, SHADOWS, CARD_STYLES } from "@/lib/designSystem";
import { ROUTES } from "@/lib/routes";
import { SmartBackButton } from "@/components/navigation";

const checkoutSchema = z.object({
  address: z.string().min(10, "Address must be at least 10 characters"),
  city: z.string().min(2, "City is required"),
  pincode: z.string().regex(/^\d{6}$/, "Pincode must be 6 digits"),
  phone: z.string().regex(/^\d{10}$/, "Phone must be 10 digits"),
  paymentMethod: z.enum(["card", "upi", "netbanking"]),
  deliverySlot: z.enum(["morning", "afternoon", "evening"]),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const deliverySlots = [
  { id: "morning", time: "8:00 AM - 12:00 PM", fee: 0, recommended: true },
  { id: "afternoon", time: "12:00 PM - 4:00 PM", fee: 20, recommended: false },
  { id: "evening", time: "4:00 PM - 8:00 PM", fee: 30, recommended: false },
];

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: cartItems = [], isLoading } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
  });

  const { data: produceItems = [] } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
    refetchInterval: 8000,
  });

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      address: "",
      city: "",
      pincode: "",
      phone: "",
      paymentMethod: "upi",
      deliverySlot: "morning",
    },
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => {
    const produce = produceItems.find(p => p.id === item.produceId);
    const currentPrice = produce ? Number(produce?.currentPrice ?? 0) : Number(item?.pricePerKg ?? 0);
    return sum + (currentPrice * item.quantityKg);
  }, 0);

  const selectedSlot = deliverySlots.find(s => s.id === form.watch("deliverySlot"));
  const deliveryFee = selectedSlot ? selectedSlot.fee : 0;
  const platformFee = subtotal * 0.02;
  const total = subtotal + deliveryFee + platformFee;

  const placeOrderMutation = useMutation({
    mutationFn: async (data: CheckoutFormData) => {
      try {
        const orderItems = cartItems.map(item => {
          const produce = produceItems.find(p => p.id === item.produceId);
          const price = produce ? Number(produce?.currentPrice ?? 0) : Number(item?.pricePerKg ?? 0);
          return {
            produceId: item.produceId,
            produceName: produce?.name || "",
            quantityKg: item.quantityKg,
            pricePerKg: price.toFixed(2),
            image: produce?.image || "",
          };
        });

        const deliveryAddress = `${data.address}, ${data.city}, ${data.pincode}. Phone: ${data.phone}`;
        
        const order: InsertOrder = {
          items: orderItems,
          status: "listing",
          deliveryAddress,
          paymentMethod: data.paymentMethod,
          subtotal: subtotal.toFixed(2),
          deliveryFee: deliveryFee.toFixed(2),
          platformFee: platformFee.toFixed(2),
          total: total.toFixed(2),
          estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        };

        const response = await apiRequest("POST", "/api/order", order);
        const createdOrder = await response.json();
        return createdOrder;
      } catch (error) {
        console.error("Order creation error:", error);
        throw error;
      }
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Order placed successfully!",
        description: "Your order has been confirmed",
      });
      setLocation(`${ROUTES.ORDER_TRACKING}?id=${data.id}`.replace(/:id/, data.id));
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to place order",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <main className="max-w-7xl mx-auto px-4 py-12">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="h-96 w-full" />
            </div>
            <Skeleton className="h-64 w-full" />
          </div>
        </main>
      </div>
    );
  }

  if (cartItems.length === 0) {
    setLocation(ROUTES.CART);
    return null;
  }

  return (
    <div className={`min-h-screen ${GRADIENTS.BG_SOFT}`}>
      <main className={`${SPACING.CONTAINER_MAX} mx-auto ${SPACING.SECTION_PX} ${SPACING.SECTION_PY_SM}`}>
        {/* Back Button */}
        <div className="mb-6">
          <SmartBackButton />
        </div>
        <motion.h1 
          className={`${TYPOGRAPHY.H2} mb-12 text-slate-900`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          data-testid="text-checkout-title"
        >
          Complete Your Order
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Checkout Form */}
          <motion.div 
            className="lg:col-span-2 space-y-6"
            variants={ANIMATION.staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => placeOrderMutation.mutate(data))} className="space-y-6">
                {/* Delivery Address */}
                <motion.div variants={ANIMATION.staggerItem}>
                  <div className={`${CARD_STYLES.WITH_PAD} ${RADIUS.ROUNDED} ${SHADOWS.CARD}`}>
                    <div className="flex items-center justify-between mb-8">
                      <h2 className={`${TYPOGRAPHY.H4} text-slate-900`}>Delivery Address</h2>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        type="button" 
                        className={`border-slate-300 text-slate-700 hover:bg-slate-50 ${RADIUS.PILL}`}
                        data-testid="button-change-address"
                      >
                        Change
                      </Button>
                    </div>
                    
                    <div className="space-y-5">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={`${TYPOGRAPHY.BODY_SM} font-bold text-slate-700`}>Street Address</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your full address" 
                                {...field}
                                className={`h-12 border-slate-300 focus:ring-2 ${RADIUS.ROUNDED}`}
                                data-testid="input-address"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-5">
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={`${TYPOGRAPHY.BODY_SM} font-bold text-slate-700`}>City</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="State" 
                                  {...field}
                                  className={`h-12 border-slate-300 focus:ring-2 ${RADIUS.ROUNDED}`}
                                  data-testid="input-state"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="pincode"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={`${TYPOGRAPHY.BODY_SM} font-bold text-slate-700`}>Pincode</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="123456" 
                                  {...field}
                                  className={`h-12 border-slate-300 focus:ring-2 ${RADIUS.ROUNDED}`}
                                  data-testid="input-pincode"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={`${TYPOGRAPHY.BODY_SM} font-bold text-slate-700`}>Phone Number</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="9876543210" 
                                {...field}
                                className={`h-12 border-slate-300 focus:ring-2 ${RADIUS.ROUNDED}`}
                                data-testid="input-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Delivery Slots */}
                <Card className="p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-6">Choose Delivery Slot</h2>
                  
                  <FormField
                    control={form.control}
                    name="deliverySlot"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup 
                            value={field.value} 
                            onValueChange={field.onChange}
                            className="grid grid-cols-1 gap-4"
                          >
                            {deliverySlots.map((slot) => (
                              <div 
                                key={slot.id}
                                onClick={() => field.onChange(slot.id)}
                                className={`relative flex items-center p-4 border-2 rounded-xl hover-elevate cursor-pointer transition-all ${
                                  field.value === slot.id ? 'border-green-600 bg-green-50' : 'border-gray-200'
                                }`}
                                data-testid={`slot-${slot.id}`}
                              >
                                <RadioGroupItem value={slot.id} id={slot.id} className="sr-only" />
                                <div className="flex items-center justify-between w-full">
                                  <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                      field.value === slot.id ? 'bg-green-600' : 'bg-gray-100'
                                    }`}>
                                      <Clock className={`w-6 h-6 ${field.value === slot.id ? 'text-white' : 'text-gray-400'}`} />
                                    </div>
                                    <div>
                                      <p className="font-medium text-base" data-testid={`text-slot-time-${slot.id}`}>{slot.time}</p>
                                      <p className="text-sm text-muted-foreground" data-testid={`text-slot-fee-${slot.id}`}>
                                        {slot.fee === 0 ? 'Free Delivery' : `+₹${slot.fee} delivery fee`}
                                      </p>
                                    </div>
                                  </div>
                                  {slot.recommended && (
                                    <Badge className="bg-green-600 text-white" data-testid={`badge-recommended-${slot.id}`}>Recommended</Badge>
                                  )}
                                </div>
                              </div>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </Card>

                {/* Payment Method */}
                <Card className="p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
                  
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup 
                            value={field.value} 
                            onValueChange={field.onChange}
                            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                          >
                            <div 
                              onClick={() => field.onChange("upi")}
                              className={`flex flex-col items-center p-6 border-2 rounded-xl hover-elevate cursor-pointer transition-all ${
                                field.value === "upi" ? 'border-green-600 bg-green-50' : 'border-gray-200'
                              }`}
                              data-testid="payment-upi"
                            >
                              <RadioGroupItem value="upi" id="upi" className="sr-only" />
                              <Wallet className={`w-10 h-10 mx-auto mb-3 ${
                                field.value === "upi" ? 'text-green-600' : 'text-gray-400'
                              }`} data-testid="icon-payment-upi" />
                              <p className="font-medium" data-testid="text-payment-upi">UPI</p>
                              <p className="text-xs text-muted-foreground mt-1">Google Pay, PhonePe</p>
                            </div>

                            <div 
                              onClick={() => field.onChange("card")}
                              className={`flex flex-col items-center p-6 border-2 rounded-xl hover-elevate cursor-pointer transition-all ${
                                field.value === "card" ? 'border-green-600 bg-green-50' : 'border-gray-200'
                              }`}
                              data-testid="payment-card"
                            >
                              <RadioGroupItem value="card" id="card" className="sr-only" />
                              <CreditCard className={`w-10 h-10 mx-auto mb-3 ${
                                field.value === "card" ? 'text-green-600' : 'text-gray-400'
                              }`} data-testid="icon-payment-card" />
                              <p className="font-medium" data-testid="text-payment-card">Card</p>
                              <p className="text-xs text-muted-foreground mt-1">Credit / Debit</p>
                            </div>

                            <div 
                              onClick={() => field.onChange("netbanking")}
                              className={`flex flex-col items-center p-6 border-2 rounded-xl hover-elevate cursor-pointer transition-all ${
                                field.value === "netbanking" ? 'border-green-600 bg-green-50' : 'border-gray-200'
                              }`}
                              data-testid="payment-netbanking"
                            >
                              <RadioGroupItem value="netbanking" id="netbanking" className="sr-only" />
                              <Building2 className={`w-10 h-10 mx-auto mb-3 ${
                                field.value === "netbanking" ? 'text-green-600' : 'text-gray-400'
                              }`} data-testid="icon-payment-netbanking" />
                              <p className="font-medium" data-testid="text-payment-netbanking">Net Banking</p>
                              <p className="text-xs text-muted-foreground mt-1">All major banks</p>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </Card>

                <Button 
                  type="submit" 
                  className="w-full bg-green-600 text-white rounded-xl h-14 text-lg font-semibold" 
                  disabled={placeOrderMutation.isPending}
                  data-testid="button-place-order"
                >
                  {placeOrderMutation.isPending ? "Placing Order..." : `Place Order - ₹${total.toFixed(2)}`}
                </Button>
              </form>
            </Form>
          </motion.div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => {
                  const produce = produceItems.find(p => p.id === item.produceId);
                  if (!produce) return null;

                  return (
                    <div key={item.id} className="flex gap-3" data-testid={`summary-item-${item.id}`}>
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                        <img
                         src={resolveProductImage(produce.image)}
                         alt={produce.name}
                         className="w-full h-full object-cover"
                         onError={(e) => {
                           e.currentTarget.src = '/images/fallback.svg';
                         }}
                         />

                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{produce.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.quantityKg} kg × ₹{Number(produce?.currentPrice ?? 0).toFixed(2)}
                        </p>
                      </div>
                      <span className="font-medium">
                        ₹{(Number(produce?.currentPrice ?? 0) * item.quantityKg).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-4 space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium" data-testid="text-summary-subtotal">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="font-medium" data-testid="text-summary-delivery-fee">
                    {deliveryFee === 0 ? <span className="text-green-600">FREE</span> : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Platform Fee</span>
                  <span className="font-medium" data-testid="text-summary-platform-fee">₹{platformFee.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t pt-4 flex justify-between items-center">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-green-600" data-testid="text-summary-total">
                  ₹{total.toFixed(2)}
                </span>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

