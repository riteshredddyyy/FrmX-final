import type { Produce, BuyerType, MIN_BULK_QTY } from "@shared/schema";

export const MIN_BULK_QUANTITY = 150; // kg

export interface TieredPrice {
  min: number;
  max?: number;
  pricePerKg: number;
}

export interface PricingBreakdown {
  itemId: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  discountAmount: number;
  discountPercent: number;
  error?: {
    code: string;
    message: string;
  };
}

export interface ComputePricingResult {
  items: PricingBreakdown[];
  totalQuantity: number;
  subtotal: number;
  totalDiscount: number;
  total: number;
  validationErrors: any[];
  isValid: boolean;
}

/**
 * Get tiered price based on quantity
 */
export function getTieredPrice(tieredPricing: TieredPrice[] | undefined, quantity: number): number | null {
  if (!tieredPricing || !Array.isArray(tieredPricing) || tieredPricing.length === 0) {
    return null;
  }

  const sorted = [...tieredPricing].sort((a, b) => a.min - b.min);

  for (const tier of sorted) {
    if (tier.max !== undefined && tier.max !== null) {
      if (quantity >= tier.min && quantity <= tier.max) {
        return tier.pricePerKg;
      }
    } else {
      if (quantity >= tier.min) {
        return tier.pricePerKg;
      }
    }
  }

  return null;
}

/**
 * Compute price for a single product
 */
export function computeProductPrice(
  product: Produce,
  quantity: number,
  buyerType: BuyerType
): PricingBreakdown {
  const qty = Number(quantity);
  const productId = product.id || "";

  // Input validation
  if (isNaN(qty) || qty <= 0) {
    return {
      itemId: `item-${productId}`,
      productId,
      productName: product.name,
      quantity: qty,
      unitPrice: 0,
      subtotal: 0,
      discountAmount: 0,
      discountPercent: 0,
      error: {
        code: "INVALID_QUANTITY",
        message: "Quantity must be a positive number",
      },
    };
  }

  // Retail pricing for small buyers
  if (buyerType === "small") {
    const retailPrice = Number(product.currentPrice || 0);
    return {
      itemId: `item-${productId}`,
      productId,
      productName: product.name,
      quantity: qty,
      unitPrice: retailPrice,
      subtotal: retailPrice * qty,
      discountAmount: 0,
      discountPercent: 0,
    };
  }

  // Bulk pricing for bulk buyers - enforce 150 kg minimum
  if (qty < MIN_BULK_QUANTITY) {
    return {
      itemId: `item-${productId}`,
      productId,
      productName: product.name,
      quantity: qty,
      unitPrice: 0,
      subtotal: 0,
      discountAmount: 0,
      discountPercent: 0,
      error: {
        code: "BULK_MIN_QTY",
        message: `Minimum bulk order is ${MIN_BULK_QUANTITY} kg. You have ${qty} kg. Add ${MIN_BULK_QUANTITY - qty} kg more.`,
      },
    };
  }

  // Determine bulk unit price: tiered > bulk_price_per_kg > (retail * 0.9)
  let bulkPrice: number;

  // Check tiered pricing first (if available)
  if ((product as any).tiered_pricing) {
    const tieredPrice = getTieredPrice((product as any).tiered_pricing as TieredPrice[], qty);
    if (tieredPrice !== null) {
      bulkPrice = tieredPrice;
    } else if ((product as any).bulk_price_per_kg) {
      bulkPrice = Number((product as any).bulk_price_per_kg);
    } else {
      // Default 10% discount off retail
      bulkPrice = Number(product.currentPrice || 0) * 0.9;
    }
  } else if ((product as any).bulk_price_per_kg) {
    bulkPrice = Number((product as any).bulk_price_per_kg);
  } else {
    // Default 10% discount off retail
    bulkPrice = Number(product.currentPrice || 0) * 0.9;
  }

  const retailPrice = Number(product.currentPrice || 0);
  const subtotal = bulkPrice * qty;
  const retailSubtotal = retailPrice * qty;
  const discountAmount = retailSubtotal - subtotal;
  const discountPercent = retailSubtotal > 0 ? (discountAmount / retailSubtotal) * 100 : 0;

  return {
    itemId: `item-${productId}`,
    productId,
    productName: product.name,
    quantity: qty,
    unitPrice: bulkPrice,
    subtotal,
    discountAmount,
    discountPercent: Math.round(discountPercent * 100) / 100,
  };
}

/**
 * Main: Compute pricing for cart items
 */
export function computeBulkPrice(
  items: Array<{ product: Produce; quantity: number }>,
  buyerType: BuyerType
): ComputePricingResult {
  const pricingBreakdown = items.map(({ product, quantity }) =>
    computeProductPrice(product, quantity, buyerType)
  );

  const validationErrors = pricingBreakdown
    .filter((item) => item.error)
    .map((item) => item.error);

  const validItems = pricingBreakdown.filter((item) => !item.error);

  const totalQuantity = validItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = validItems.reduce((sum, item) => sum + item.subtotal, 0);
  const totalDiscount = validItems.reduce((sum, item) => sum + item.discountAmount, 0);

  return {
    items: pricingBreakdown,
    totalQuantity,
    subtotal,
    totalDiscount,
    total: subtotal,
    validationErrors,
    isValid: validationErrors.length === 0,
  };
}

/**
 * Format price display: ₹ per kg
 */
export function formatBulkPrice(price: number): string {
  return `₹${price.toFixed(2)}/kg`;
}

/**
 * Format price per 100 kg display
 */
export function formatPricePer100kg(price: number): string {
  return `₹${(price * 100).toFixed(2)}/100kg`;
}
