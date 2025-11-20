/**
 * Product Image Resolver
 * Handles all image paths with intelligent fallback logic
 * Ensures images always load without breaking
 */

export function resolveProductImage(imageString: string | null | undefined): string {
  // Handle null/undefined - use generic fallback
  if (!imageString) {
    return "/images/fallback.svg";
  }

  // Handle external URLs (HTTP/HTTPS) - pass through
  if (imageString.startsWith("http://") || imageString.startsWith("https://")) {
    return imageString;
  }

  // Handle already-resolved paths starting with /images/ - pass through
  if (imageString.startsWith("/images/")) {
    return imageString;
  }

  // Handle relative paths - map to /images/ directory
  if (imageString.length > 0) {
    return `/images/${imageString}`;
  }

  // Fallback for empty strings
  return "/images/fallback.svg";
}

export default resolveProductImage;

