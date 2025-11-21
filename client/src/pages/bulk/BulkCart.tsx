import { useLocation } from "wouter";
import { ArrowLeft, Trash2, Calendar, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuyerType } from "@/hooks/useBuyerType";
import { useBulkCart } from "@/context/BulkCartContext";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

/**
 * BulkCart - Shopping cart for bulk buyers with bulk-specific features
 */
export default function BulkCart() {
  const [, setLocation] = useLocation();
  const { isBulk, isLoading } = useBuyerType();
  const { items, updateQuantity, removeFromCart, updateDeliveryDate, updateSpecialInstructions, total } = useBulkCart();

  // Redirect if not bulk buyer
  if (!isLoading && !isBulk) {
    setLocation("/home");
    return null;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-16 px-4 md:px-10">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setLocation("/bulk/market")}
            className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Marketplace
          </button>

          <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
            <h1 className="text-3xl font-bold text-neutral-900 mb-4">Your Bulk Cart</h1>
            <p className="text-neutral-600 mb-8">Your bulk cart is empty. Add items from the marketplace.</p>
            
            <Button
              onClick={() => setLocation("/bulk/market")}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setLocation("/bulk/market")}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>

        <h1 className="text-3xl font-semibold text-neutral-900 mb-8">Your Bulk Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.productId}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    {/* Product Image */}
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    )}

                    {/* Product Details */}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                        {item.name}
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        {/* Price Info */}
                        <div>
                          <p className="text-sm text-neutral-600 mb-1">Price per kg</p>
                          <p className="text-lg font-semibold text-neutral-900">
                            ₹{(item.selectedTier?.pricePerKg ?? item.pricePerKg).toFixed(2)}
                          </p>
                          {item.selectedTier && (
                            <p className="text-xs text-neutral-500">
                              Tier: {item.selectedTier.minQuantity}-{item.selectedTier.maxQuantity} kg
                            </p>
                          )}
                        </div>

                        {/* Quantity */}
                        <div>
                          <label className="text-sm text-neutral-600 block mb-1">
                            Quantity (kg)
                          </label>
                          <Input
                            type="number"
                            min="1"
                            max={item.maxAvailableKg}
                            value={item.quantityKg}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 1;
                              updateQuantity(item.productId, Math.min(val, item.maxAvailableKg));
                            }}
                            className="w-32"
                          />
                          <p className="text-xs text-neutral-500 mt-1">
                            Max: {item.maxAvailableKg} kg
                          </p>
                        </div>
                      </div>

                      {/* Requested Delivery Date */}
                      <div className="mb-4">
                        <label className="text-sm text-neutral-600 flex items-center gap-2 mb-1">
                          <Calendar className="w-4 h-4" />
                          Requested Delivery Date (Optional)
                        </label>
                        <Input
                          type="date"
                          value={item.requestedDeliveryDate || ""}
                          onChange={(e) => updateDeliveryDate(item.productId, e.target.value)}
                          className="max-w-xs"
                        />
                      </div>

                      {/* Special Instructions */}
                      <div className="mb-4">
                        <label className="text-sm text-neutral-600 flex items-center gap-2 mb-1">
                          <FileText className="w-4 h-4" />
                          Special Instructions (Optional)
                        </label>
                        <Textarea
                          value={item.specialInstructions || ""}
                          onChange={(e) => updateSpecialInstructions(item.productId, e.target.value)}
                          placeholder="e.g., Packaging requirements, quality specifications..."
                          className="max-w-md"
                          rows={2}
                        />
                      </div>

                      {/* Subtotal and Remove */}
                      <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                        <div>
                          <p className="text-sm text-neutral-600">Subtotal</p>
                          <p className="text-xl font-semibold text-neutral-900">
                            ₹{((item.selectedTier?.pricePerKg ?? item.pricePerKg) * item.quantityKg).toFixed(2)}
                          </p>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeFromCart(item.productId)}
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-neutral-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-700">
                    <span>Shipping</span>
                    <span className="text-neutral-600">Calculated at checkout</span>
                  </div>
                  <div className="pt-4 border-t border-neutral-200">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold text-neutral-900">Total</span>
                      <span className="font-bold text-neutral-900">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={() => setLocation("/bulk/checkout")}
                    className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                  >
                    Proceed to Checkout
                  </Button>
                  <Button
                    onClick={() => setLocation("/bulk/market")}
                    variant="outline"
                    className="w-full h-12"
                  >
                    Continue Shopping
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900 font-semibold mb-2">
                    Bulk Buyer Benefits
                  </p>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Volume-based pricing</li>
                    <li>• Credit terms available</li>
                    <li>• Flexible delivery scheduling</li>
                    <li>• Direct farmer relationships</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
