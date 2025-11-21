/**
 * Motion utility functions
 * Helper functions for creating animation variants
 */

export function fadeInUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.5 }
    }
  };
}

export function fadeInLeft(delay = 0) {
  return {
    initial: { opacity: 0, x: -20 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { delay, duration: 0.5 }
    }
  };
}

export function fadeInRight(delay = 0) {
  return {
    initial: { opacity: 0, x: 20 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { delay, duration: 0.5 }
    }
  };
}

export function staggerContainer(staggerChildren = 0.1) {
  return {
    animate: {
      transition: {
        staggerChildren
      }
    }
  };
}

export function scaleInOut(delay = 0) {
  return {
    initial: { scale: 0.9, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: { delay, duration: 0.3 }
    },
    exit: {
      scale: 0.9,
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };
}

// Variant exports for components
export const fadeUpVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

export const staggerContainerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const staggerItemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

export const cardHoverVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.2 } }
};

// Easing constants
export const EASING = {
  ease: [0.25, 0.1, 0.25, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  smooth: [0.4, 0, 0.2, 1], // Smooth cubic-bezier easing
  spring: { type: "spring", stiffness: 300, damping: 30 }
};
