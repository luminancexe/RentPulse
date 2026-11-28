"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Subtle fixed top scroll indicator driven purely by compositor `scaleX`.
 * Automatically omitted when the user prefers reduced motion.
 */
export function ScrollProgressBar({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-forest via-terracotta to-forest/80 ${className}`}
    />
  );
}

interface RevealSectionProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
}

/**
 * Scroll-triggered editorial reveal using compositor `opacity` and `y` translation.
 * Uses `amount: "some"` so tall sections still trigger cleanly on short viewports.
 */
export function RevealSection({
  children,
  delay = 0,
  distance = 16,
  className = "",
  ...rest
}: RevealSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0.01, y: distance }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.42,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

const gridContainerVariants = {
  hidden: {},
  visible: (custom: { staggerDelay: number; delayChildren: number }) => ({
    transition: {
      staggerChildren: custom.staggerDelay,
      delayChildren: custom.delayChildren,
    },
  }),
};

/**
 * Coordinated container for staggered card and pillar entrances.
 */
export function StaggerGrid({
  children,
  className = "",
  staggerDelay = 0.055,
  delayChildren = 0.03,
  ...rest
}: StaggerGridProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={gridContainerVariants}
      custom={{ staggerDelay, delayChildren }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const staggerItemVariants = {
  hidden: { opacity: 0.01, y: 14, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.36,
      ease: EDITORIAL_EASE,
    },
  },
};

interface StaggerItemProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  className?: string;
  enableHoverLift?: boolean;
}

/**
 * Staggered child item with optional subtle tactile lift on pointer hover.
 */
export function StaggerItem({
  children,
  className = "",
  enableHoverLift = false,
  ...rest
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerItemVariants}
      whileHover={
        enableHoverLift
          ? {
              y: -3,
              transition: { duration: 0.2, ease: EDITORIAL_EASE },
            }
          : undefined
      }
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
