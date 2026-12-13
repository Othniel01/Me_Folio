"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { y: "102%" },
  shown: (delay: number) => ({
    y: "0%",
    transition: { duration: 1.15, ease, delay },
  }),
};

const fade: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay },
  }),
};

/** One line of display type, revealed upward from behind a mask. */
export function RevealLine({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden py-[0.05em] -my-[0.05em] ${className}`}>
      <motion.span
        data-reveal
        className="block will-change-transform"
        variants={rise}
        custom={delay}
        initial={reduce ? false : "hidden"}
        animate="shown"
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Supporting text: a short fade with a few pixels of travel. */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal
      className={className}
      variants={fade}
      custom={delay}
      initial={reduce ? false : "hidden"}
      animate="shown"
    >
      {children}
    </motion.div>
  );
}

const MotionLink = motion.create(Link);

const rule: Variants = {
  rest: { scaleX: 0 },
  active: { scaleX: 1 },
};

/** Text link with a hairline that draws in on hover and focus. */
export function UnderlineLink({
  href,
  children,
  current = false,
  external = false,
  origin = "left",
  className = "",
}: {
  href: string;
  children: ReactNode;
  current?: boolean;
  external?: boolean;
  origin?: "left" | "right";
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <MotionLink
      href={href}
      aria-current={current ? "page" : undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-block ${className}`}
      initial={current ? "active" : "rest"}
      animate={current ? "active" : "rest"}
      whileHover="active"
      whileFocus="active"
    >
      {children}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px bg-ink"
        style={{ originX: origin === "left" ? 0 : 1 }}
        variants={rule}
        transition={reduce ? { duration: 0 } : { duration: 0.45, ease }}
      />
    </MotionLink>
  );
}
