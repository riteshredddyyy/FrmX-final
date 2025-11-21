import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export interface BulkCartItem {
  productId: number;
  name: string;
  pricePerKg: number;
  quantityKg: number;
  maxAvailableKg: number;
  image?: string;
  // Bulk-specific fields
  selectedTier?: {
    minQuantity: number;
    maxQuantity: number;
    pricePerKg: number;
  };
  requestedDeliveryDate?: string;
  specialInstructions?: string;
}

interface BulkCartContextValue {
  items: BulkCartItem[];
  addToCart: (item: BulkCartItem) => Promise<void>;
  updateQuantity: (productId: number, quantityKg: number) => void;
  updateDeliveryDate: (productId: number, date: string) => void;
  updateSpecialInstructions: (productId: number, instructions: string) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  checkout: (address: any, paymentInfo: any, creditTerms?: any) => Promise<{ orderId: string }>;
  total: number;
  itemCount: number;
}

const BulkCartContext = createContext<BulkCartContextValue | undefined>(undefined);

export function BulkCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BulkCartItem[]>(() => {
    try {
      const raw = localStorage.getItem("frmx_bulk_cart");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [, navigate] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem("frmx_bulk_cart", JSON.stringify(items));
  }, [items]);

  const total = useMemo(
    () => items.reduce((sum, item) => {
      const price = item.selectedTier?.pricePerKg ?? item.pricePerKg;
      return sum + price * item.quantityKg;
    }, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantityKg, 0),
    [items]
  );

  async function addToCart(item: BulkCartItem) {
    // Validate quantity against available stock
    if (item.quantityKg > item.maxAvailableKg) {
      throw new Error("Requested quantity exceeds available stock.");
    }

    setItems((prev) => {
      const existing = prev.find((p) => p.productId === item.productId);
      if (existing) {
        const newQty = existing.quantityKg + item.quantityKg;
        
        // Check total doesn't exceed max
        if (newQty > item.maxAvailableKg) {
          toast({
            title: "Stock limit exceeded",
            description: `Only ${item.maxAvailableKg} kg available`,
            variant: "destructive",
          });
          return prev;
        }

        return prev.map((p) =>
          p.productId === item.productId 
            ? { ...p, quantityKg: newQty, selectedTier: item.selectedTier } 
            : p
        );
      }
      return [...prev, item];
    });

    toast({
      title: "Added to bulk cart",
      description: `${item.quantityKg} kg of ${item.name} added to cart`,
    });

    // Redirect to bulk cart page
    navigate("/bulk/cart");
  }

  function updateQuantity(productId: number, quantityKg: number) {
    setItems((prev) =>
      prev.map((p) => (p.productId === productId ? { ...p, quantityKg } : p))
    );
  }

  function updateDeliveryDate(productId: number, date: string) {
    setItems((prev) =>
      prev.map((p) => 
        p.productId === productId 
          ? { ...p, requestedDeliveryDate: date } 
          : p
      )
    );
  }

  function updateSpecialInstructions(productId: number, instructions: string) {
    setItems((prev) =>
      prev.map((p) => 
        p.productId === productId 
          ? { ...p, specialInstructions: instructions } 
          : p
      )
    );
  }

  function removeFromCart(productId: number) {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
    toast({
      title: "Item removed",
      description: "Product removed from bulk cart",
    });
  }

  function clearCart() {
    setItems([]);
  }

  async function checkout(address: any, paymentInfo: any, creditTerms?: any) {
    if (items.length === 0) {
      throw new Error("Cart is empty.");
    }

    const payload = { 
      items, 
      address, 
      paymentInfo, 
      creditTerms,
      buyerType: "bulk" 
    };
    
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Checkout failed");
    }

    const { orderId, updatedStocks } = await response.json();

    // Clear cart after successful checkout
    clearCart();

    // Store updated stocks for UI refresh
    localStorage.setItem("frmx_updatedStocks", JSON.stringify(updatedStocks));

    // Navigate to order tracking
    navigate(`/bulk/orders/${orderId}`);
    
    return { orderId };
  }

  return (
    <BulkCartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        updateDeliveryDate,
        updateSpecialInstructions,
        removeFromCart,
        clearCart,
        checkout,
        total,
        itemCount,
      }}
    >
      {children}
    </BulkCartContext.Provider>
  );
}

export function useBulkCart() {
  const ctx = useContext(BulkCartContext);
  if (!ctx) throw new Error("useBulkCart must be used within BulkCartProvider");
  return ctx;
}
