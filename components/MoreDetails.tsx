"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Chevron } from "@/components/ui/Chevron";
import { FormField } from "@/components/ui/FormField";
import { MORE_DETAILS } from "@/lib/motion";

export type MoreDetailsCategory =
  | "passengers"
  | "airline"
  | "booking"
  | "travelAgency";

const CATEGORY_LABELS: Record<MoreDetailsCategory, string> = {
  passengers: "Passengers",
  airline: "Airline Info",
  booking: "Booking Info",
  travelAgency: "Travel Agency Info",
};

const EXPAND_DURATIONS: Record<MoreDetailsCategory, typeof MORE_DETAILS.expandFast> = {
  passengers: MORE_DETAILS.expandFast,
  airline: MORE_DETAILS.expandFast,
  booking: MORE_DETAILS.expandSlow,
  travelAgency: MORE_DETAILS.expandSlow,
};

interface MoreDetailsProps {
  openSections: Record<MoreDetailsCategory, boolean>;
  onToggleSection: (id: MoreDetailsCategory) => void;
  onToggleAll: () => void;
  allExpanded: boolean;
  cascadeDelays: Record<MoreDetailsCategory, number>;
  onFieldChange: () => void;
}

function CategoryContent({
  category,
  onFieldChange,
}: {
  category: MoreDetailsCategory;
  onFieldChange: () => void;
}) {
  switch (category) {
    case "passengers":
      return (
        <div className="flex flex-col gap-6">
          <p className="text-base font-semibold leading-[22px] text-black">
            Passenger 1
          </p>
          <FormField
            label="Name"
            placeholder="Enter Passenger Name"
            onChange={onFieldChange}
          />
          <FormField
            label="Ticket Number"
            placeholder="Enter Ticket Number"
            onChange={onFieldChange}
          />
          <FormField
            label="Loyalty Program Number"
            placeholder="Enter Loyalty Program Number"
            onChange={onFieldChange}
          />
          <button
            type="button"
            className="flex items-center gap-2 self-start text-sm text-tripit-blue"
          >
            <span className="flex size-6 items-center justify-center rounded-full border border-tripit-blue text-tripit-blue">
              +
            </span>
            Add Another Passenger
          </button>
        </div>
      );
    case "airline":
      return (
        <div className="flex flex-col gap-6">
          <FormField
            label="Airline Phone"
            placeholder="Enter Airline Phone"
            onChange={onFieldChange}
          />
          <FormField
            label="Airline Website"
            placeholder="Enter Airline Website"
            onChange={onFieldChange}
          />
          <FormField
            label="Check-in URL"
            placeholder="Enter Check-in URL"
            onChange={onFieldChange}
          />
        </div>
      );
    case "booking":
      return (
        <div className="flex flex-col gap-6">
          <FormField
            label="Booking Site"
            placeholder="Enter Booking Site"
            onChange={onFieldChange}
          />
          <FormField
            label="Booking ID"
            placeholder="Enter Booking ID"
            onChange={onFieldChange}
          />
          <FormField
            label="Booking Phone"
            placeholder="Enter Booking Phone"
            onChange={onFieldChange}
          />
          <FormField
            label="Booking URL"
            placeholder="Enter Booking URL"
            onChange={onFieldChange}
          />
          <FormField
            label="Record Locator"
            placeholder="Enter Record Locator"
            onChange={onFieldChange}
          />
        </div>
      );
    case "travelAgency":
      return (
        <div className="flex flex-col gap-6">
          <FormField
            label="Agency Name"
            placeholder="Enter Agency Name"
            onChange={onFieldChange}
          />
          <FormField
            label="Agency Phone"
            placeholder="Enter Agency Phone"
            onChange={onFieldChange}
          />
          <FormField
            label="Agency Email"
            placeholder="Enter Agency Email"
            onChange={onFieldChange}
          />
          <FormField
            label="Agent Name"
            placeholder="Enter Agent Name"
            onChange={onFieldChange}
          />
        </div>
      );
  }
}

function MoreDetailsRow({
  category,
  isOpen,
  onToggle,
  cascadeDelay,
  onFieldChange,
}: {
  category: MoreDetailsCategory;
  isOpen: boolean;
  onToggle: () => void;
  cascadeDelay: number;
  onFieldChange: () => void;
}) {
  const expandTransition = {
    ...EXPAND_DURATIONS[category],
    delay: isOpen ? cascadeDelay : 0,
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-4">
        <p className="flex-1 text-base font-semibold leading-[22px] text-black">
          {CATEGORY_LABELS[category]}
        </p>
        <button
          type="button"
          onClick={onToggle}
          className="flex h-[21px] shrink-0 items-center gap-1 text-base font-semibold leading-[22px] text-tripit-blue"
        >
          {isOpen ? "Show less" : "Show more"}
          <Chevron isOpen={isOpen} transition={MORE_DETAILS.chevron} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: expandTransition,
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                ...MORE_DETAILS.collapse,
                delay: cascadeDelay,
              },
            }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              <CategoryContent category={category} onFieldChange={onFieldChange} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const CATEGORIES: MoreDetailsCategory[] = [
  "passengers",
  "airline",
  "booking",
  "travelAgency",
];

export function MoreDetails({
  openSections,
  onToggleSection,
  onToggleAll,
  allExpanded,
  cascadeDelays,
  onFieldChange,
}: MoreDetailsProps) {
  return (
    <section className="rounded border border-tripit-border px-6 py-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-6">
          <h2 className="flex-1 text-lg font-semibold leading-6 text-black">
            More Details
          </h2>
          <button
            type="button"
            onClick={onToggleAll}
            className="flex h-[21px] items-center gap-1 text-base font-semibold leading-[22px] text-tripit-blue"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
            <Chevron isOpen={allExpanded} transition={MORE_DETAILS.chevron} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {CATEGORIES.map((category, index) => (
            <div key={category}>
              {index > 0 && <hr className="mb-4 border-0 border-t border-tripit-border" />}
              <MoreDetailsRow
                category={category}
                isOpen={openSections[category]}
                onToggle={() => onToggleSection(category)}
                cascadeDelay={cascadeDelays[category]}
                onFieldChange={onFieldChange}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
