import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus } from "lucide-react";

interface RetailQuantitySelectorProps {
  quantity: number;
  setQuantity: (q: number) => void;
  maxQuantity: number;
}

export function RetailQuantitySelector({
  quantity,
  setQuantity,
  maxQuantity,
}: RetailQuantitySelectorProps) {
  const increment = () => {
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <Card className="p-4 bg-neutral-50 border-neutral-200">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-700">Quantity (kg)</span>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={decrement}
            disabled={quantity <= 1}
            className="h-9 w-9 rounded-full"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-lg font-semibold min-w-[3ch] text-center">
            {quantity}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={increment}
            disabled={quantity >= maxQuantity}
            className="h-9 w-9 rounded-full"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
