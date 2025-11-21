/**
 * Bulk Pricing Engine
 * Calculates volume-based pricing tiers for bulk purchases
 */

export const MIN_BULK_QUANTITY = 150;

export interface PriceTier {
  minQuantity: number;
  maxQuantity: number | null;
  pricePerKg: number;
  discount: number;
  label: string;
}

export function calculateBulkPrice(basePrice: number, quantity: number): number {
  const tiers = getBulkPriceTiers(basePrice);
  const tier = tiers.find(
    (t) => quantity >= t.minQuantity && (t.maxQuantity === null || quantity <= t.maxQuantity)
  );

  return tier ? tier.pricePerKg : basePrice;
}

export function getBulkPriceTiers(basePrice: number): PriceTier[] {
  return [
    {
      minQuantity: 150,
      maxQuantity: 499,
      pricePerKg: basePrice,
      discount: 0,
      label: "Standard"
    },
    {
      minQuantity: 500,
      maxQuantity: 999,
      pricePerKg: basePrice * 0.95,
      discount: 5,
      label: "Volume"
    },
    {
      minQuantity: 1000,
      maxQuantity: 4999,
      pricePerKg: basePrice * 0.90,
      discount: 10,
      label: "Wholesale"
    },
    {
      minQuantity: 5000,
      maxQuantity: null,
      pricePerKg: basePrice * 0.85,
      discount: 15,
      label: "Enterprise"
    }
  ];
}

export function getTotalPrice(basePrice: number, quantity: number): number {
  const pricePerKg = calculateBulkPrice(basePrice, quantity);
  return pricePerKg * quantity;
}

export function getSavings(basePrice: number, quantity: number): number {
  const standardTotal = basePrice * quantity;
  const bulkTotal = getTotalPrice(basePrice, quantity);
  return standardTotal - bulkTotal;
}

export function formatBulkPrice(price: number): string {
  return `₹${price.toFixed(2)}`;
}

export function formatPricePer100kg(pricePerKg: number): string {
  const pricePer100kg = pricePerKg * 100;
  return `₹${pricePer100kg.toFixed(2)}/100kg`;
}
