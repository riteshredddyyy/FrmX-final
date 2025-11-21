/**
 * Premium Animation Utilities
 * Smooth easing curves and spring configurations
 */

export const premiumEasing = {
  // Smooth entrance
  enter: [0.4, 0.0, 0.2, 1],
  
  // Smooth exit  
  exit: [0.4, 0.0, 1, 1],
  
  // Elastic bounce
  bounce: [0.68, -0.55, 0.265, 1.55],
  
  // Apple-style smooth
  apple: [0.25, 0.1, 0.25, 1],
  
  // Expo smooth
  expo: [0.87, 0, 0.13, 1],
};

export const springConfigs = {
  // Gentle spring
  gentle: {
    type: 'spring',
    stiffness: 120,
    damping: 14,
  },
  
  // Responsive spring
  responsive: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
  },
  
  // Bouncy spring
  bouncy: {
    type: 'spring',
    stiffness: 400,
    damping: 10,
  },
  
  // Smooth spring
  smooth: {
    type: 'spring',
    stiffness: 200,
    damping: 25,
  },
} as const;

export const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: premiumEasing.enter,
    }
  },
};

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: premiumEasing.enter,
    }
  },
};

export const slideInVariants = {
  left: {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: premiumEasing.enter,
      }
    },
  },
  right: {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: premiumEasing.enter,
      }
    },
  },
  up: {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: premiumEasing.enter,
      }
    },
  },
  down: {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: premiumEasing.enter,
      }
    },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  },
};
