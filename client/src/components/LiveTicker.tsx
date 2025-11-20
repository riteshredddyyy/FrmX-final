import { useQuery } from "@tanstack/react-query";
import type { Produce } from "@shared/schema";
import { TrendingUp, TrendingDown } from "lucide-react";

export function LiveTicker() {
  const { data: produceItems = [] } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
    refetchInterval: 8000, // Refetch every 8 seconds to show live price updates
  });

  // Duplicate items for seamless infinite scroll effect
  const tickerItems = [...produceItems, ...produceItems, ...produceItems];

  return (
    <div className="bg-gray-900 text-white h-14 overflow-hidden relative border-b border-gray-800">
      <div className="absolute inset-0 flex items-center">
        <div className="flex animate-scroll gap-8 whitespace-nowrap">
          {tickerItems.map((item, index) => {
            const isPositive = parseFloat(item.percentChange) >= 0;
            return (
              <div 
                key={`${item.id}-${index}`} 
                className="flex items-center gap-2 px-4"
                data-testid={`ticker-item-${item.name}-${index}`}
              >
                <span className="font-medium text-lg">{item.name}</span>
                <span className="text-xl font-semibold">₹{Number(item?.currentPrice ?? 0).toFixed(2)}</span>
                <span className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {isPositive ? '▲' : '▼'}{Math.abs(Number(item?.percentChange ?? 0)).toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
      
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
