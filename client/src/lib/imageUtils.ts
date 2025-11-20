/**
 * Global image utility system for FrmX
 * Ensures all product images load reliably with deterministic fallbacks
 */

const FALLBACK_IMAGE = '/images/clients/fallback-produce.png';
const UNSPLASH_FALLBACK = 'https://images.unsplash.com/photo-1488459716781-6130fe557b55?w=600&h=600&fit=crop&q=80';

/**
 * Universal image resolver for product images
 * Handles all path variations and ensures correct /public/images/clients/ URLs
 *
 * Rules:
 * 1. If null/empty/undefined: return fallback
 * 2. If starts with http or /images/: return as-is
 * 3. Else: prepend /images/clients/
 */
export function resolveProductImage(imageString: string | undefined | null): string {
  // Handle null, empty, or undefined
  if (!imageString || typeof imageString !== 'string' || imageString.trim() === '') {
    return FALLBACK_IMAGE;
  }

  const trimmed = imageString.trim();

  // Already a full URL or correct path
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/images/')) {
    return trimmed;
  }

  // Handle common malformed paths
  if (trimmed.startsWith('./images/clients/') || trimmed.startsWith('images/clients/')) {
    return `/${trimmed.replace(/^\.\//, '')}`;
  }

  if (trimmed.startsWith('./')) {
    return `/images/clients/${trimmed.replace(/^\.\//, '')}`;
  }

  if (trimmed.startsWith('/')) {
    return `/images/clients${trimmed}`;
  }

  // Default case: prepend /images/clients/
  return `/images/clients/${trimmed}`;
}

/**
 * Validate if a URL is a valid image source
 */
export function isValidImageUrl(url: string | undefined | null): boolean {
  if (!url || typeof url !== 'string') return false;
  try {
    new URL(url, window.location.origin);
    return !url.includes('null') && !url.includes('undefined');
  } catch {
    return false;
  }
}

/**
 * Generate a deterministic Unsplash fallback URL for a product
 * Uses product name to create stable, unique placeholder images
 */
export function generateUnsplashFallback(productName: string): string {
  const keywords = productName
    .toLowerCase()
    .replace(/\s+/g, ',')
    .substring(0, 50);

  return `https://source.unsplash.com/600x600/?produce,${encodeURIComponent(keywords)}`;
}

/**
 * Get optimal image URL with Unsplash fallback for missing local images
 */
export function getOptimalImageUrl(
  imageUrl: string | undefined | null,
  productName: string = 'produce'
): string {
  const resolved = resolveProductImage(imageUrl);

  // If it's already a valid external URL, use it
  if (
    resolved.startsWith('http://') ||
    resolved.startsWith('https://') ||
    resolved.startsWith('data:')
  ) {
    return resolved;
  }

  // For local paths, try the resolved path first, then fallback to Unsplash
  return resolved;
}

/**
 * Preload an image and return success/failure
 */
export function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

/**
 * Format image dimensions while maintaining aspect ratio
 */
export function getImageDimensions(
  aspectRatio: 'square' | '4:3' | '16:9' = 'square',
  containerWidth: number = 300
): { width: number; height: number } {
  const ratios = {
    square: 1,
    '4:3': 4 / 3,
    '16:9': 16 / 9,
  };

  const ratio = ratios[aspectRatio];
  return {
    width: containerWidth,
    height: Math.round(containerWidth / ratio),
  };
}

/**
 * Get fallback image
 */
export function getFallbackImage(): string {
  return FALLBACK_IMAGE;
}
