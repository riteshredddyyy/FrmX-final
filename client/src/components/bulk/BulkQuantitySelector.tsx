import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AlertCircle } from "lucide-react";

interface BulkQuantitySelectorProps {
  quantity: number;
  setQuantity: (q: number) => void;
  moq: number;
  maxQuantity: number;
}

export function BulkQuantitySelector({
  quantity,
  setQuantity,
  moq,
  maxQuantity,
}: BulkQuantitySelectorProps) {
  const handleChange = (value: string) => {
    const num = parseInt(value) || moq;
    if (num >= moq && num <= maxQuantity) {
      setQuantity(num);
    }
  };

  const quickSelections = [100, 500, 1000, 5000];

  return (
    <div className="space-y-4">
      <div>
        <Input
          type="number"
          value={quantity}
          onChange={(e) => handleChange(e.target.value)}
          min={moq}
          max={maxQuantity}
          className="text-lg font-semibold bg-neutral-800 border-neutral-700 text-white"
        />
        <p className="text-xs text-neutral-500 mt-2">
          MOQ: {moq} kg • Max: {maxQuantity.toLocaleString()} kg
        </p>
      </div>

      {quantity < moq && (
        <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-400">
            Minimum order quantity is {moq} kg
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        {quickSelections.map((value) => (
          <Button
            key={value}
            variant="outline"
            size="sm"
            onClick={() => setQuantity(value)}
            disabled={value > maxQuantity}
            className="bg-neutral-800 border-neutral-700 hover:bg-neutral-700"
          >
            {value.toLocaleString()} kg
          </Button>
        ))}
      </div>
    </div>
  );
}
