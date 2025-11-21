import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

interface BulkPriceTableProps {
  basePrice: number;
}

export function BulkPriceTable({ basePrice }: BulkPriceTableProps) {
  const [, setLocation] = useLocation();
  
  const tiers = [
    { min: 100, max: 499, discount: 0.05, label: "Starter", color: "text-blue-400 border-blue-400/30" },
    { min: 500, max: 999, discount: 0.1, label: "Standard", color: "text-emerald-400 border-emerald-400/30" },
    { min: 1000, max: 4999, discount: 0.15, label: "Premium", color: "text-purple-400 border-purple-400/30" },
    { min: 5000, max: Infinity, discount: 0.2, label: "Enterprise", color: "text-amber-400 border-amber-400/30" },
  ];

  const handleRowClick = (minQty: number) => {
    setLocation(`/marketplace?minQuantity=${minQty}`);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200">
      <Table>
        <TableHeader>
          <TableRow className="bg-neutral-100 border-neutral-200 hover:bg-neutral-100">
            <TableHead className="text-neutral-900 font-semibold">Tier</TableHead>
            <TableHead className="text-neutral-900 font-semibold">Quantity (kg)</TableHead>
            <TableHead className="text-neutral-900 font-semibold">Discount</TableHead>
            <TableHead className="text-neutral-900 font-semibold text-right">Price/kg</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tiers.map((tier, index) => {
            const discountedPrice = basePrice * (1 - tier.discount);
            const isEven = index % 2 === 0;
            return (
              <TableRow 
                key={tier.label} 
                className={`border-b border-neutral-200 cursor-pointer transition-colors ${
                  isEven ? "bg-white hover:bg-slate-50" : "bg-slate-50 hover:bg-slate-100"
                }`}
                onClick={() => handleRowClick(tier.min)}
              >
                <TableCell>
                  <Badge variant="outline" className={`${tier.color} font-medium`}>
                    {tier.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-neutral-700 font-medium">
                  {tier.min.toLocaleString()} - {tier.max === Infinity ? "∞" : tier.max.toLocaleString()}
                </TableCell>
                <TableCell className="text-sm text-emerald-600 font-semibold">
                  {(tier.discount * 100).toFixed(0)}%
                </TableCell>
                <TableCell className="text-right font-bold text-neutral-900">
                  ₹{discountedPrice.toFixed(2)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
