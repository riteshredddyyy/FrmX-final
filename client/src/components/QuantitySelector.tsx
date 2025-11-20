import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  size?: "sm" | "default" | "lg";
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 999,
  step = 1,
  disabled = false,
  size = "default",
}: QuantitySelectorProps) {
  const handleDecrease = () => {
    const newValue = Math.max(min, value - step);
    onChange(newValue);
  };

  const handleIncrease = () => {
    const newValue = Math.min(max, value + step);
    onChange(newValue);
  };

  const sizeClasses = {
    sm: "h-7 w-7",
    default: "h-9 w-9",
    lg: "h-10 w-10",
  };

  const textSizeClasses = {
    sm: "text-sm w-10",
    default: "text-base w-12",
    lg: "text-lg w-14",
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        size="icon"
        variant="outline"
        onClick={handleDecrease}
        disabled={disabled || value <= min}
        className={sizeClasses[size]}
        data-testid="button-decrease-quantity"
      >
        <Minus className="w-4 h-4" />
      </Button>
      <span
        className={`font-semibold text-center ${textSizeClasses[size]}`}
        data-testid="text-quantity-value"
      >
        {value}
      </span>
      <Button
        type="button"
        size="icon"
        variant="outline"
        onClick={handleIncrease}
        disabled={disabled || value >= max}
        className={sizeClasses[size]}
        data-testid="button-increase-quantity"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
}
