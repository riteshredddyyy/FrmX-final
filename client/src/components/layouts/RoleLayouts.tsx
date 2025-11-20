import { ReactNode } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";

interface LayoutProps {
  children: ReactNode;
}

/**
 * PublicLayout - For landing page (with header)
 */
export function PublicLayout({ children }: LayoutProps) {
  const [location] = useLocation();
  
  // Hide header on auth pages
  const hideHeader = location === "/signin" 
                  || location === "/get-started" 
                  || location === "/login" 
                  || location === "/signup";

  return (
    <div className="min-h-screen bg-white">
      {!hideHeader && <Header />}
      <div className="pt-16">
        {children}
      </div>
    </div>
  );
}

/**
 * BuyerLayout - For marketplace and buyer-specific pages
 */
export function BuyerLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        {children}
      </div>
    </div>
  );
}
