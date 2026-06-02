"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Chevron } from "@/components/ui/Chevron";
import { FLIGHT } from "@/lib/motion";

interface CollapsibleFlightSectionProps {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export function CollapsibleFlightSection({
  label,
  isOpen,
  onToggle,
  children,
}: CollapsibleFlightSectionProps) {
  return (
    <div className="flex flex-col gap-8">
      <button
        type="button"
        onClick={onToggle}
        className="flex h-[21px] items-center gap-1 self-start text-base font-semibold leading-[22px] text-tripit-blue"
      >
        {label}
        <Chevron isOpen={isOpen} transition={FLIGHT.chevron} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: FLIGHT.expand,
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: FLIGHT.collapse,
            }}
            className="overflow-hidden"
          >
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: {
                  transition: { staggerChildren: FLIGHT.stagger, delayChildren: 0 },
                },
                closed: {
                  transition: { staggerChildren: 0, staggerDirection: -1 },
                },
              }}
              className="flex flex-col gap-8 pb-1"
            >
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function StaggerItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        open: { opacity: 1, y: 0 },
        closed: { opacity: 0, y: -4 },
      }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
