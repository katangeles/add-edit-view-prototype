export const FLIGHT = {
  expand: { duration: 0.28, ease: "easeOut" as const },
  collapse: { duration: 0.18, ease: "easeIn" as const },
  stagger: 0.03,
  chevron: { duration: 0.2, ease: "easeInOut" as const },
};

export const MORE_DETAILS = {
  expandFast: { duration: 0.24, ease: "easeOut" as const },
  expandSlow: { duration: 0.3, ease: "easeOut" as const },
  collapse: { duration: 0.2, ease: "easeIn" as const },
  cascadeOffset: 0.06,
  chevron: { duration: 0.2, ease: "easeInOut" as const },
};

export const MODAL = {
  enter: { duration: 0.18, ease: "easeOut" as const },
  exit: { duration: 0.12, ease: "easeIn" as const },
  scrimEnter: { duration: 0.15, ease: "linear" as const },
  scrimExit: { duration: 0.12, ease: "linear" as const },
};
