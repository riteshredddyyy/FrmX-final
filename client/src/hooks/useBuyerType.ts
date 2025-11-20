import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import type { BuyerType } from "@shared/schema";

/**
 * Hook to check buyer type and control access
 */
export function useBuyerType() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const buyerType: BuyerType = (user?.buyerType as BuyerType) || "small";
  const isBulk = buyerType === "bulk";
  const isSmall = buyerType === "small";

  /**
   * Require bulk buyer type - redirect if not
   */
  const requireBulk = (redirectTo: string = "/") => {
    if (!isBulk) {
      setLocation(redirectTo);
      return false;
    }
    return true;
  };

  /**
   * Require small buyer type - redirect if not
   */
  const requireSmall = (redirectTo: string = "/") => {
    if (!isSmall) {
      setLocation(redirectTo);
      return false;
    }
    return true;
  };

  return {
    buyerType,
    isBulk,
    isSmall,
    requireBulk,
    requireSmall,
  };
}
