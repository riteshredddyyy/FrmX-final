import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { useBuyerContext } from "@/context/BuyerContext";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { useLocation } from "wouter";
import { Trash2, ShoppingBag, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function CartNew() {
  const [, navigate] = useLocation();
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { buyerType } = useBuyerContext();

  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const handleQuantityChange = (productId: number, newQty: number, maxAvailable: number) => {
    const maxAllowed = buyerType === "retail" ? Math.min(50, maxAvailable) : maxAvailable;
    const finalQty = Math.max(1, Math.min(newQty, maxAllowed));
    
    setQuantities(prev => ({ ...prev, [productId]: finalQty }));
    updateQuantity(productId, finalQty);
  };

  const deliveryFee = total > 500 ? 0 : 50;
  const platformFee = total * 0.02;
  const grandTotal = total + deliveryFee + platformFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-16">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <motion.div 
              className="text-center max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center bg-emerald-50 border border-emerald-100">
                  <ShoppingBag className="w-12 h-12 text-emerald-500" />
                </div>
              </div>
              <h1 className="text-3xl font-semibold text-neutral-900 mb-4">
                Your cart is empty
              </h1>
              <p className="text-neutral-600 mb-10">
                Start adding fresh, premium produce from local farmers
              </p>
              <Button 
                onClick={() => navigate("/listings")} 
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-10 py-3 h-12"
              >
                Continue Shopping
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-neutral-900 mb-2">Your Cart</h1>
          <p className="text-neutral-600">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.productId} className="p-6 bg-white border-slate-200 shadow-sm">
                <div className="flex gap-6">
                  <img
                    src={resolveProductImage(item.image)}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                        <p className="text-sm text-slate-600">₹{item.pricePerKg.toFixed(2)}/kg</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.productId)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuantityChange(item.productId, item.quantityKg - 1, item.maxAvailableKg)}
                          disabled={item.quantityKg <= 1}
                          className="h-8 w-8"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <Input
                          type="number"
                          value={quantities[item.productId] ?? item.quantityKg}
                          onChange={(e) => handleQuantityChange(item.productId, parseInt(e.target.value) || 1, item.maxAvailableKg)}
                          className="w-20 text-center"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuantityChange(item.productId, item.quantityKg + 1, item.maxAvailableKg)}
                          disabled={item.quantityKg >= (buyerType === "retail" ? Math.min(50, item.maxAvailableKg) : item.maxAvailableKg)}
                          className="h-8 w-8"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <span className="text-sm text-slate-500">kg</span>
                      </div>
                      <p className="text-lg font-bold text-slate-900">
                        ₹{(item.pricePerKg * item.quantityKg).toFixed(2)}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Max available: {item.maxAvailableKg} kg
                      {buyerType === "retail" && " (Retail limit: 50 kg)"}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white border-slate-200 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Platform Fee (2%)</span>
                  <span>₹{platformFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-slate-200 pt-3 flex justify-between text-lg font-bold text-slate-900">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {deliveryFee > 0 && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-700">
                    Add ₹{(500 - total).toFixed(2)} more to get free delivery!
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <Button
                  onClick={() => navigate("/checkout")}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6"
                >
                  Proceed to Checkout
                </Button>
                <Button
                  onClick={() => navigate("/listings")}
                  variant="outline"
                  className="w-full border-slate-300 hover:bg-slate-50 text-slate-900"
                >
                  Continue Shopping
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
