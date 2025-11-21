import { useBuyerContext } from "@/context/BuyerContext";
import { useEffect } from "react";
import { useLocation } from "wouter";

export type BuyerType = "bulk" | "retail";

export function useBuyerType() {
  const { buyerType, isLoading } = useBuyerContext();
  const [, setLocation] = useLocation();

  const isBulk = buyerType === "bulk";
  const isRetail = buyerType === "retail";

  // Force redirect if accessing wrong route type
  const requireBulk = () => {
    if (!isBulk && !isLoading) {
      setLocation("/");
    }
  };

  const requireRetail = () => {
    if (!isRetail && !isLoading) {
      setLocation("/bulk");
    }
  };

  return {
    buyerType,
    isBulk,
    isRetail,
    isLoading,
    requireBulk,
    requireRetail,
  };
}
