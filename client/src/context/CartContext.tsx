import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { useBuyerContext } from "./BuyerContext";
import { useToast } from "@/hooks/use-toast";

export interface CartItem {
  productId: number;
  name: string;
  pricePerKg: number;
  quantityKg: number;
  maxAvailableKg: number;
  image?: string;
}

interface CartContextValue {
  items: CartItem[];
  addToCart: (item: CartItem) => Promise<void>;
  updateQuantity: (productId: number, quantityKg: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  checkout: (address: any, paymentInfo: any) => Promise<{ orderId: string }>;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem("frmx_cart");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [, navigate] = useLocation();
  const { buyerType } = useBuyerContext();
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem("frmx_cart", JSON.stringify(items));
  }, [items]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.pricePerKg * item.quantityKg, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantityKg, 0),
    [items]
  );

  async function addToCart(item: CartItem) {
    // Validate quantity against available stock
    if (item.quantityKg > item.maxAvailableKg) {
      throw new Error("Requested quantity exceeds available stock.");
    }

    // Enforce buyer type quantity limits
    if (buyerType === "retail" && item.quantityKg > 50) {
      throw new Error("Retail buyers cannot order more than 50 kg per product.");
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

        // Check retail limit
        if (buyerType === "retail" && newQty > 50) {
          toast({
            title: "Retail limit exceeded",
            description: "Retail buyers can order max 50 kg per product",
            variant: "destructive",
          });
          return prev;
        }

        return prev.map((p) =>
          p.productId === item.productId ? { ...p, quantityKg: newQty } : p
        );
      }
      return [...prev, item];
    });

    toast({
      title: "Added to cart",
      description: `${item.quantityKg} kg of ${item.name} added to cart`,
    });

    // Redirect to cart page
    navigate("/cart");
  }

  function updateQuantity(productId: number, quantityKg: number) {
    setItems((prev) =>
      prev.map((p) => (p.productId === productId ? { ...p, quantityKg } : p))
    );
  }

  function removeFromCart(productId: number) {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
    toast({
      title: "Item removed",
      description: "Product removed from cart",
    });
  }

  function clearCart() {
    setItems([]);
  }

  async function checkout(address: any, paymentInfo: any) {
    if (items.length === 0) {
      throw new Error("Cart is empty.");
    }

    const payload = { items, address, paymentInfo, buyerType };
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
    navigate(`/orders/${orderId}`);
    
    return { orderId };
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        checkout,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
