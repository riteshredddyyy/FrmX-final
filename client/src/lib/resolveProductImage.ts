/**
 * Image resolution utility
 * Provides fallback handling for product images
 */

export function resolveProductImage(imagePath?: string): string {
  if (!imagePath) {
    return "/images/fallback.svg";
  }

  // If it's already a full URL or starts with /, return as-is
  if (imagePath.startsWith("http") || imagePath.startsWith("/")) {
    return imagePath;
  }

  // Otherwise, prepend /images/
  return `/images/${imagePath}`;
}

export default resolveProductImage;
