import { useQuery } from "@tanstack/react-query";
import type { Produce, Farm } from "@shared/schema";

export function useProduct(productId: string | undefined) {
  const { data: product, isLoading: isLoadingProduct } = useQuery<Produce>({
    queryKey: ["/api/produce", productId],
    enabled: !!productId,
    refetchInterval: 8000,
  });

  const { data: farm, isLoading: isLoadingFarm } = useQuery<Farm>({
    queryKey: ["/api/farms", product?.farmId],
    enabled: !!product?.farmId,
  });

  const { data: allProducts = [] } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
    refetchInterval: 8000,
  });

  const isLoading = isLoadingProduct || isLoadingFarm;

  // Get similar products (same category or farm)
  const similarProducts = allProducts
    .filter((p) => p.id !== productId && p.farmId === product?.farmId)
    .slice(0, 4);

  return {
    product,
    farm,
    allProducts,
    similarProducts,
    isLoading,
  };
}
