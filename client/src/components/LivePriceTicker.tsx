import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  name: string;
  price: number;
  change: number;
  unit: string;
}

export function LivePriceTicker() {
  const [items] = useState<TickerItem[]>([
    { name: "Wheat", price: 2450, change: 2.3, unit: "₹/quintal" },
    { name: "Rice", price: 3200, change: -1.2, unit: "₹/quintal" },
    { name: "Tomatoes", price: 45, change: 5.7, unit: "₹/kg" },
    { name: "Onions", price: 38, change: -3.4, unit: "₹/kg" },
    { name: "Potatoes", price: 28, change: 1.8, unit: "₹/kg" },
    { name: "Cotton", price: 7800, change: 4.2, unit: "₹/quintal" },
    { name: "Sugarcane", price: 3100, change: -0.8, unit: "₹/ton" },
    { name: "Corn", price: 1950, change: 3.1, unit: "₹/quintal" },
  ]);

  // Duplicate items for seamless loop
  const tickerItems = [...items, ...items];

  return (
    <div className="fixed top-[72px] left-0 right-0 z-40 glass-premium border-b border-white/20 overflow-hidden">
      <div className="flex items-center gap-1 animate-ticker hover:pause-animation">
        {tickerItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-6 py-2 whitespace-nowrap border-r border-white/10"
          >
            <span className="text-sm font-semibold text-navy">{item.name}</span>
            <span className="text-sm font-bold text-emerald-600">
              {item.price.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500">{item.unit}</span>
            <div
              className={`flex items-center gap-1 text-xs font-medium ${
                item.change >= 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {item.change >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{Math.abs(item.change)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
