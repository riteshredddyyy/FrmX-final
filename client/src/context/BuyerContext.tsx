import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type BuyerType = "retail" | "bulk";

interface BuyerContextType {
  buyerType: BuyerType;
  setBuyerType: (type: BuyerType) => void;
  isLoading: boolean;
}

const BuyerContext = createContext<BuyerContextType | undefined>(undefined);

const BUYER_TYPE_KEY = "frmx_buyer_type";

export function BuyerProvider({ children }: { children: ReactNode }) {
  const [buyerType, setBuyerTypeState] = useState<BuyerType>("retail");
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(BUYER_TYPE_KEY);
      if (stored === "bulk" || stored === "retail") {
        setBuyerTypeState(stored);
      } else {
        // Default to retail if invalid or missing
        setBuyerTypeState("retail");
        localStorage.setItem(BUYER_TYPE_KEY, "retail");
      }
    } catch (error) {
      console.error("Failed to load buyerType from localStorage:", error);
      setBuyerTypeState("retail");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Persist to localStorage whenever buyerType changes
  const setBuyerType = (type: BuyerType) => {
    try {
      localStorage.setItem(BUYER_TYPE_KEY, type);
      setBuyerTypeState(type);
    } catch (error) {
      console.error("Failed to save buyerType to localStorage:", error);
    }
  };

  return (
    <BuyerContext.Provider value={{ buyerType, setBuyerType, isLoading }}>
      {children}
    </BuyerContext.Provider>
  );
}

export function useBuyerContext() {
  const context = useContext(BuyerContext);
  if (!context) {
    throw new Error("useBuyerContext must be used within BuyerProvider");
  }
  return context;
}
