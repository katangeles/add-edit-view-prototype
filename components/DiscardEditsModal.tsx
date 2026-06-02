"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MODAL } from "@/lib/motion";

interface DiscardEditsModalProps {
  isOpen: boolean;
  onReturn: () => void;
  onDiscard: () => void;
}

export function DiscardEditsModal({
  isOpen,
  onReturn,
  onDiscard,
}: DiscardEditsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <motion.button
            type="button"
            aria-label="Close dialog backdrop"
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              isOpen ? MODAL.scrimEnter : MODAL.scrimExit
            }
            onClick={onReturn}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="discard-title"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1, transition: MODAL.enter }}
            exit={{ opacity: 0, transition: MODAL.exit }}
            className="relative z-10 w-full max-w-[796px] rounded bg-white pb-12 pl-12 pr-6 pt-6 shadow-xl"
          >
            <button
              type="button"
              onClick={onReturn}
              className="mb-1 ml-auto flex items-center gap-2 py-1.5 pl-3 text-base font-semibold leading-[22px] text-black"
            >
              Close
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="flex flex-col gap-8">
              <div className="flex max-w-[664px] flex-col gap-4 pr-[60px]">
                <h2
                  id="discard-title"
                  className="text-2xl font-semibold leading-8 text-black"
                >
                  Discard Edits
                </h2>
                <p className="text-base leading-6 text-black">
                  Are you sure you want to leave this page? You will lose any
                  unsaved changes.
                </p>
              </div>

              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={onReturn}
                  className="py-1.5 pr-2 text-base font-semibold leading-[22px] text-tripit-blue"
                >
                  Return To Edit Info
                </button>
                <button
                  type="button"
                  onClick={onDiscard}
                  className="rounded bg-tripit-blue px-6 py-3 text-base font-semibold leading-[22px] text-white"
                >
                  Discard Edits and Leave
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
