/**
 * FrmX Unified Routing Configuration
 * 
 * Organization:
 * - /public/* - Landing, login, signup (no auth required)
 * - /marketplace - Buyer home and marketplace
 * - /user/* - Buyer-specific pages (cart, orders, profile)
 * - /admin/* - Admin dashboard and management
 */

export const ROUTES = {
  // Public routes (no auth required)
  PUBLIC: {
    HOME: "/",
    LOGIN: "/signin",
    SIGNUP: "/get-started",
    // Legacy routes (redirect to new ones)
    OLD_LOGIN: "/login",
    OLD_SIGNUP: "/signup",
  },

  // Buyer/User routes
  MARKETPLACE: "/marketplace",
  MARKETPLACE_LISTINGS: "/listings",
  MARKETPLACE_DETAIL: (id: string) => `/produce/${id}`,
  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDER_TRACKING: (id: string) => `/order/${id}`,
  USER_PROFILE: "/profile",
  USER_ORDERS: "/orders",

  // Bulk Buyer routes (exclusive to bulk buyers)
  BULK_HOME: "/bulk",
  BULK_MARKET: "/bulk/market",
  BULK_PRODUCT_DETAIL: (id: string) => `/bulk/product/${id}`,
  BULK_CART: "/bulk/cart",
  BULK_CHECKOUT: "/bulk/checkout",
  BULK_DASHBOARD: "/bulk/dashboard",

  // Farmer routes
  FARMER_HOME: "/farmer/dashboard",
  FARMER_LISTINGS: "/farmer/listings",
  FARMER_ADD_LISTING: "/farmer/add-listing",
  FARMER_ORDERS: "/farmer/orders",
  FARMER_PAYOUTS: "/farmer/payouts",
  FARMER_MESSAGES: "/farmer/messages",
  FARMER_SETTINGS: "/farmer/settings",

  // Admin routes
  ADMIN_HOME: "/admin/dashboard",
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_FARMERS: "/admin/farmers",
  ADMIN_BUYERS: "/admin/buyers",
  ADMIN_BATCHES: "/admin/batches",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_QUALITY: "/admin/quality",
  ADMIN_ALERTS: "/admin/alerts",
  ADMIN_SETTINGS: "/admin/settings",

  // Fallback
  NOT_FOUND: "/404",
};

/**
 * Role-based home routes
 */
export const ROLE_HOMES = {
  admin: ROUTES.ADMIN_HOME,
  farmer: ROUTES.FARMER_HOME,
  buyer: ROUTES.MARKETPLACE,
  public: ROUTES.PUBLIC.HOME,
} as const;

/**
 * Get redirect destination based on user role
 */
export function getRoleHome(role?: string) {
  return ROLE_HOMES[role as keyof typeof ROLE_HOMES] || ROUTES.PUBLIC.HOME;
}

/**
 * Check if route requires specific role
 */
export function getRequiredRole(path: string): string | null {
  if (path.startsWith("/admin")) return "admin";
  if (path.startsWith("/farmer")) return "farmer";
  if (path.startsWith("/marketplace") || path.startsWith("/cart") || path.startsWith("/checkout") || path.startsWith("/profile") || path.startsWith("/orders")) return "buyer";
  return null;
}
