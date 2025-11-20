import React from "react";
import { Header } from "@/components/Header";

interface BulkLayoutProps {
  children: React.ReactNode;
}

/**
 * BulkLayout - Dedicated layout for bulk buyer routes
 * Wraps bulk marketplace, product, cart, checkout, and dashboard pages
 * Uses FrmX light premium theme
 */
export function BulkLayout({ children }: BulkLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Main Content */}
      <main className="flex-1 pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center text-slate-600 text-sm">
            <p>© 2025 FrmX Bulk Marketplace. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
