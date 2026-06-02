"use client";

import { motion, type Transition } from "framer-motion";

interface ChevronProps {
  isOpen: boolean;
  transition?: Transition;
  className?: string;
}

export function Chevron({
  isOpen,
  transition = { duration: 0.2, ease: "easeInOut" },
  className = "text-tripit-blue",
}: ChevronProps) {
  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      animate={{ rotate: isOpen ? 180 : 0 }}
      transition={transition}
      className={className}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
