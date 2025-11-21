import { useLocation } from "wouter";
import { ArrowLeft, CreditCard, Building, Building2, Wallet, Calendar, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useBuyerType } from "@/hooks/useBuyerType";
import { useBulkCart } from "@/context/BulkCartContext";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

/**
 * BulkCheckout - Checkout flow for bulk orders with bulk-specific features
 * Includes credit terms, purchase orders, and bulk payment options
 */
export default function BulkCheckout() {
  const [, setLocation] = useLocation();
  const { isBulk, isLoading } = useBuyerType();
  const { items, total, checkout } = useBulkCart();
  const { toast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState("net30");
  const [creditTerms, setCreditTerms] = useState("net30");
  const [poNumber, setPoNumber] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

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

          <Card>
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-semibold text-neutral-900 mb-4">Cart is Empty</h1>
              <p className="text-neutral-600 mb-6">Add items to your cart before checking out.</p>
              <Button
                onClick={() => setLocation("/bulk/market")}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!billingAddress || !shippingAddress) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const address = {
        billing: billingAddress,
        shipping: shippingAddress,
      };

      const paymentInfo = {
        method: paymentMethod,
        poNumber: poNumber || undefined,
      };

      const creditTermsData = {
        terms: creditTerms,
        specialInstructions: specialInstructions || undefined,
      };

      await checkout(address, paymentInfo, creditTermsData);

      toast({
        title: "Order Placed Successfully!",
        description: "Your bulk order has been submitted for processing.",
      });
    } catch (error: any) {
      toast({
        title: "Checkout Failed",
        description: error.message || "An error occurred during checkout",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setLocation("/bulk/cart")}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </button>

        <h1 className="text-3xl font-semibold text-neutral-900 mb-8">Bulk Order Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Billing Address */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  <Building className="w-5 h-5 text-emerald-600" />
                  Billing Address
                </h2>
                <Textarea
                  value={billingAddress}
                  onChange={(e) => setBillingAddress(e.target.value)}
                  placeholder="Enter your company's billing address..."
                  rows={4}
                  className="w-full"
                  required
                />
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-emerald-600" />
                  Shipping Address
                </h2>
                <Textarea
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Enter delivery address..."
                  rows={4}
                  className="w-full"
                  required
                />
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-emerald-600" />
                  Payment Method
                </h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                      <RadioGroupItem value="net30" id="net30" />
                      <Label htmlFor="net30" className="flex items-center gap-3 cursor-pointer flex-1">
                        <Calendar className="w-5 h-5 text-neutral-600" />
                        <div>
                          <p className="font-semibold text-neutral-900">Net 30</p>
                          <p className="text-sm text-neutral-600">Payment due in 30 days</p>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                      <RadioGroupItem value="net60" id="net60" />
                      <Label htmlFor="net60" className="flex items-center gap-3 cursor-pointer flex-1">
                        <Calendar className="w-5 h-5 text-neutral-600" />
                        <div>
                          <p className="font-semibold text-neutral-900">Net 60</p>
                          <p className="text-sm text-neutral-600">Payment due in 60 days</p>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                      <RadioGroupItem value="wire" id="wire" />
                      <Label htmlFor="wire" className="flex items-center gap-3 cursor-pointer flex-1">
                        <Building className="w-5 h-5 text-neutral-600" />
                        <div>
                          <p className="font-semibold text-neutral-900">Wire Transfer</p>
                          <p className="text-sm text-neutral-600">Direct bank transfer</p>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5 text-neutral-600" />
                        <div>
                          <p className="font-semibold text-neutral-900">Corporate Card</p>
                          <p className="text-sm text-neutral-600">Company credit card</p>
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Purchase Order Number */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  Purchase Order (Optional)
                </h2>
                <Input
                  value={poNumber}
                  onChange={(e) => setPoNumber(e.target.value)}
                  placeholder="Enter PO number..."
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* Special Instructions */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  Special Instructions (Optional)
                </h2>
                <Textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Any special delivery or order instructions..."
                  rows={3}
                  className="w-full"
                />
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.productId} className="pb-4 border-b border-neutral-200">
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold text-neutral-900">{item.name}</span>
                        <span className="font-semibold text-neutral-900">
                          ₹{((item.selectedTier?.pricePerKg ?? item.pricePerKg) * item.quantityKg).toFixed(2)}
                        </span>
                      </div>
                      <div className="text-sm text-neutral-600">
                        {item.quantityKg} kg @ ₹{(item.selectedTier?.pricePerKg ?? item.pricePerKg).toFixed(2)}/kg
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-neutral-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-700">
                    <span>Shipping</span>
                    <span className="text-neutral-600">Calculated after order</span>
                  </div>
                  <div className="pt-3 border-t border-neutral-200">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold text-neutral-900">Total</span>
                      <span className="font-bold text-neutral-900">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    "Processing..."
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Place Order
                    </>
                  )}
                </Button>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900 font-semibold mb-2">
                    Bulk Order Benefits
                  </p>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Flexible payment terms</li>
                    <li>• Volume-based pricing</li>
                    <li>• Dedicated account manager</li>
                    <li>• Priority support</li>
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
