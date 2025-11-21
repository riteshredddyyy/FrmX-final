/**
 * Modern Microcopy Library
 * Simple, friendly, and personality-driven UI text
 */

export const microcopy = {
  // Authentication
  auth: {
    login: {
      title: 'Welcome back',
      subtitle: 'Pick up right where you left off',
      emailPlaceholder: 'you@example.com',
      passwordPlaceholder: 'Your password',
      forgotPassword: 'Forgot it?',
      submitButton: 'Sign in',
      noAccount: "Don't have an account?",
      signUpLink: 'Create one',
    },
    signup: {
      title: 'Join FrmX',
      subtitle: 'The smarter way to buy and sell produce',
      submitButton: 'Get started',
      hasAccount: 'Already have an account?',
      signInLink: 'Sign in instead',
    },
    logout: {
      button: 'Sign out',
      confirm: 'Sure you want to leave?',
    },
  },

  // Marketplace
  marketplace: {
    empty: {
      title: 'Nothing here yet',
      subtitle: 'Check back soon for fresh deals',
    },
    search: {
      placeholder: 'Search products...',
      noResults: {
        title: 'No matches',
        subtitle: 'Try a different search',
      },
      trending: 'Trending searches',
      recent: 'Recent',
    },
    filters: {
      button: 'Filter',
      clear: 'Clear all',
      apply: 'Apply',
      noFilters: 'No filters yet',
    },
    sort: {
      label: 'Sort by',
      options: {
        popular: 'Most popular',
        priceLow: 'Price: Low to high',
        priceHigh: 'Price: High to low',
        newest: 'Just added',
        trending: 'Trending',
      },
    },
  },

  // Product
  product: {
    addToCart: 'Add to cart',
    buyNow: 'Buy now',
    outOfStock: 'Sold out',
    lowStock: 'Only {count} left',
    viewDetails: 'View details',
    specifications: 'Details',
    certifications: 'Certifications',
    reviews: '{count} reviews',
    noReviews: 'No reviews yet. Be the first!',
    shareProduct: 'Share',
  },

  // Cart
  cart: {
    title: 'Your cart',
    empty: {
      title: 'Your cart is empty',
      subtitle: 'Start adding items you love',
      action: 'Browse marketplace',
    },
    subtotal: 'Subtotal',
    total: 'Total',
    checkout: 'Checkout',
    continue: 'Continue shopping',
    remove: 'Remove',
    updateQuantity: 'Update quantity',
  },

  // Checkout
  checkout: {
    title: 'Checkout',
    steps: {
      shipping: 'Shipping',
      payment: 'Payment',
      review: 'Review',
    },
    shipping: {
      title: 'Where should we send it?',
      addressPlaceholder: 'Your address',
      continueButton: 'Continue to payment',
    },
    payment: {
      title: 'How would you like to pay?',
      continueButton: 'Review order',
    },
    review: {
      title: 'Double-check everything',
      placeOrder: 'Place order',
      modifyOrder: 'Make changes',
    },
    success: {
      title: 'Order confirmed!',
      subtitle: "We'll send updates to your email",
      trackOrder: 'Track order',
    },
  },

  // Orders
  orders: {
    title: 'Your orders',
    empty: {
      title: 'No orders yet',
      subtitle: "Orders you place will show up here",
    },
    status: {
      pending: 'Processing',
      confirmed: 'Confirmed',
      shipped: 'On the way',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    },
    trackOrder: 'Track',
    orderAgain: 'Buy again',
    viewDetails: 'Details',
  },

  // Auction
  auction: {
    placeBid: 'Place bid',
    currentBid: 'Current bid',
    yourBid: 'Your bid',
    winning: "You're winning!",
    outbid: 'You were outbid',
    ended: 'Auction ended',
    endsIn: 'Ends in',
    reserveMet: 'Reserve met',
    reserveNotMet: 'Reserve not met',
    bidHistory: 'Bid history',
    noBids: 'No bids yet. Be the first!',
  },

  // Errors
  errors: {
    generic: 'Something went wrong',
    network: 'Check your connection',
    notFound: 'Page not found',
    unauthorized: 'Sign in to continue',
    serverError: 'Server hiccup. Try again?',
    validation: {
      required: 'This is required',
      email: 'Invalid email',
      phone: 'Invalid phone number',
      min: 'Too short',
      max: 'Too long',
    },
  },

  // Success Messages
  success: {
    addedToCart: 'Added to cart',
    orderPlaced: 'Order placed!',
    saved: 'Saved',
    updated: 'Updated',
    deleted: 'Deleted',
    copied: 'Copied',
  },

  // Common Actions
  actions: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    confirm: 'Confirm',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    retry: 'Try again',
    learnMore: 'Learn more',
    viewAll: 'View all',
    showMore: 'Show more',
    showLess: 'Show less',
  },

  // Loading States
  loading: {
    default: 'Loading...',
    products: 'Getting products...',
    saving: 'Saving...',
    processing: 'Processing...',
    uploading: 'Uploading...',
  },

  // Time
  time: {
    justNow: 'Just now',
    minutesAgo: '{count}m ago',
    hoursAgo: '{count}h ago',
    daysAgo: '{count}d ago',
    weeksAgo: '{count}w ago',
  },

  // Quality & Trust
  quality: {
    verified: 'Verified',
    premium: 'Premium',
    trusted: 'Trusted',
    fresh: 'Fresh',
    organic: 'Organic',
    fastShipping: 'Fast shipping',
    freeReturns: 'Free returns',
  },

  // Dashboard (Farmer/Admin)
  dashboard: {
    welcome: 'Welcome back, {name}',
    stats: {
      revenue: 'Revenue',
      orders: 'Orders',
      products: 'Products',
      customers: 'Customers',
    },
    quickActions: 'Quick actions',
    recentOrders: 'Recent orders',
    noData: 'No data yet',
  },

  // Notifications
  notifications: {
    title: 'Notifications',
    empty: 'All caught up!',
    markAllRead: 'Mark all read',
    types: {
      orderConfirmed: 'Order confirmed',
      orderShipped: 'Order shipped',
      orderDelivered: 'Order delivered',
      newMessage: 'New message',
      priceAlert: 'Price alert',
    },
  },
} as const;

/**
 * Helper to replace placeholders in microcopy
 */
export function fillTemplate(
  template: string,
  data: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    return String(data[key] ?? `{${key}}`);
  });
}

/**
 * Get time ago text
 */
export function getTimeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  const diffWeeks = Math.floor(diffMs / 604800000);

  if (diffMins < 1) return microcopy.time.justNow;
  if (diffMins < 60) return fillTemplate(microcopy.time.minutesAgo, { count: diffMins });
  if (diffHours < 24) return fillTemplate(microcopy.time.hoursAgo, { count: diffHours });
  if (diffDays < 7) return fillTemplate(microcopy.time.daysAgo, { count: diffDays });
  return fillTemplate(microcopy.time.weeksAgo, { count: diffWeeks });
}
