/**
 * Premium Motion System for FrmX
 * Apple + Fintech cinematic animations, parallax, text stagger, micro-interactions
 */

import type { Variants, TargetAndTransition } from "framer-motion";

// ========================================
// EASING CURVES (Premium motion)
// ========================================
export const EASING = {
  smooth: [0.25, 0.46, 0.45, 0.94], // cubic-bezier
  elastic: [0.34, 1.56, 0.64, 1], // elastic
  sharp: [0.33, 0, 0.67, 1], // ease-in-out
};

// ========================================
// FADE & SLIDE ANIMATIONS
// ========================================
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASING.smooth,
    },
  },
};

export const fadeSlideLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: EASING.smooth,
    },
  },
};

export const fadeSlideRightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// STAGGERED CONTAINER (for lists/grids)
// ========================================
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// CARD HOVER LIFT EFFECT (Premium)
// ========================================
export const cardHoverVariants: Variants = {
  rest: {
    y: 0,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
  },
  hover: {
    y: -8,
    boxShadow: "0 24px 48px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(212, 184, 124, 0.15)",
    transition: {
      duration: 0.26,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ========================================
// SCALE & FADE VARIANTS
// ========================================
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// TEXT SPLIT STAGGER (letter-by-letter)
// ========================================
export const textStaggerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.025,
    },
  },
};

export const textCharVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// PAGE TRANSITION VARIANTS
// ========================================
export const pageTransitionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: EASING.smooth,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: EASING.sharp,
    },
  },
};

// ========================================
// BUTTON TAP ANIMATION
// ========================================
export const buttonTapVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 },
};

// ========================================
// GLOW PULSE ANIMATION
// ========================================
export const glowPulseVariants: Variants = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(27, 138, 78, 0.3)",
      "0 0 40px rgba(27, 138, 78, 0.6)",
      "0 0 20px rgba(27, 138, 78, 0.3)",
    ],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// ORB DRIFT ANIMATION (slow, infinite)
// ========================================
export const orbDriftVariants: Variants = {
  animate: {
    y: [0, -30, 0],
    x: [0, 20, 0],
    transition: {
      duration: 14,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ========================================
// PARALLAX HELPER: Scroll-triggered animations
// ========================================
export const parallaxVariants = (offset: number): Variants => ({
  hidden: { opacity: 0, y: offset },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASING.smooth,
    },
  },
});

// ========================================
// MICRO-INTERACTIONS: Tilt & Shadow (CSS-based helper)
// ========================================
export const getTiltTransform = (
  mouseX: number,
  mouseY: number,
  rect: DOMRect
): string => {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const rotateX = (mouseY - centerY) * 0.01; // 1-2° tilt
  const rotateY = (mouseX - centerX) * -0.01;
  return `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
};

// ========================================
// HERO COMPRESSION ON SCROLL
// ========================================
export const heroCompressionVariants: Variants = {
  initial: { scale: 1 },
  compressed: {
    scale: 0.97,
    transition: {
      duration: 0.5,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// SMOOTH PRICE ANIMATION
// ========================================
export const priceChangeVariants: Variants = {
  initial: { opacity: 0.5, scale: 0.95 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: EASING.smooth,
    },
  },
};

// ========================================
// UTILITY: Delay animation helper
// ========================================
export const delayedTransition = (delay: number) => ({
  transition: {
    delay,
    duration: 0.8,
    ease: EASING.smooth,
  },
});
