import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Produce, InsertCartItem } from "@shared/schema";

interface RetailAddToCartProps {
  product: Produce;
  quantity: number;
  onSuccess?: () => void;
}

export function RetailAddToCart({ product, quantity, onSuccess }: RetailAddToCartProps) {
  const { toast } = useToast();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      const cartItem: InsertCartItem = {
        produceId: product.id,
        quantityKg: quantity,
        pricePerKg: product.currentPrice,
      };

      const response = await apiRequest("POST", "/api/cart", {
        body: JSON.stringify(cartItem),
      });

      if (!response.ok) {
        throw new Error("Failed to add to cart");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: `${quantity}kg of ${product.name} added to your cart`,
      });
      onSuccess?.();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      });
    },
  });

  return (
    <Button
      size="lg"
      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
      onClick={() => addToCartMutation.mutate()}
      disabled={addToCartMutation.isPending || quantity < 1}
    >
      <ShoppingCart className="h-5 w-5 mr-2" />
      Add to Cart
    </Button>
  );
}
